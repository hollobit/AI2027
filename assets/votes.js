/* AI 2027 forecast votes (▲ recommend / ▼ not recommend) and the reader-vote ranking. No dependencies.
 * build_forecast_pages.py copies this file to site/assets/votes.js and fills https://wjpiywycwydaemwfbfzx.supabase.co / sb_publishable_5RQlPCn6pqBNV8xf8wmHDA_rrWSuse2 from data/vote_config.json.
 * Backend: Supabase (supabase/votes.sql) — anonymous sign-in per browser, one vote per forecast via rpc cast_vote,
 * public per-forecast totals in view vote_totals. Without a config the page works in local mode (this browser only).
 * Markup it fills: any .vote[data-fid="F27-…"] (list cells <td class="vote">, per-forecast page <span class="vote vbig">), ranking table <tbody id="vrank"> + <script id="fx"> JSON,
 * status line #vstatus, field filter #vf.
 */
(function () {
  'use strict';
  const CFG = { url: 'https://wjpiywycwydaemwfbfzx.supabase.co', key: 'sb_publishable_5RQlPCn6pqBNV8xf8wmHDA_rrWSuse2' };
  const ON = /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(CFG.url) && CFG.key.length > 20;
  const LS_SESSION = 'ai27vote.session', LS_MINE = 'ai27vote.mine', SS_TOTALS = 'ai27vote.totals';
  const FID = /^F27-\d{2}-\d{3}$/;

  function load(store, k) { try { return JSON.parse(store.getItem(k) || 'null'); } catch (e) { return null; } }
  function keep(store, k, v) { try { store.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked: keep in memory */ } }

  let totals = {};                       // fid -> {up, down, net}
  let mine = load(localStorage, LS_MINE) || {};   // fid -> 1 | -1
  const busy = new Set();

  async function api(path, opt, token) {
    const res = await fetch(CFG.url + path, Object.assign({}, opt, {
      headers: { apikey: CFG.key, Authorization: 'Bearer ' + (token || CFG.key), 'Content-Type': 'application/json' },
    }));
    if (!res.ok) throw new Error(res.status + ' ' + (await res.text()).slice(0, 200));
    const t = await res.text();
    return t ? JSON.parse(t) : null;
  }

  function saveSession(r) {
    if (!r || !r.access_token) throw new Error('no session');
    keep(localStorage, LS_SESSION, { access_token: r.access_token, refresh_token: r.refresh_token,
      expires_at: r.expires_at || Math.floor(Date.now() / 1000) + (r.expires_in || 3600) });
    return r.access_token;
  }

  /** Access token; signs this browser in anonymously on the first vote only (browsing never creates a user). */
  async function token(create) {
    const s = load(localStorage, LS_SESSION);
    if (s && s.expires_at > Date.now() / 1000 + 60) return s.access_token;
    if (s && s.refresh_token) {
      try { return saveSession(await api('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: s.refresh_token }) })); }
      catch (e) { /* refresh failed: fall through */ }
    }
    if (!create) return null;
    return saveSession(await api('/auth/v1/signup', { method: 'POST', body: '{}' }));
  }

  function status(msg) { const el = document.getElementById('vstatus'); if (el) el.textContent = msg; }

  function totalVotes() { return Object.values(totals).reduce((a, t) => a + t.up + t.down, 0); }

  function summary() {
    if (!ON) {
      status('집계 서버 연결 전이라 추천은 이 브라우저에만 저장됩니다. 추천 순위도 내 추천만 보여 줍니다.');
    } else {
      const n = Object.values(totals).filter(t => t.up + t.down > 0).length;
      status((n ? '지금까지 ' + n + '개 전망에 ' + totalVotes() + '표. ' : '아직 독자 추천이 없습니다. ') + '▲/▼를 다시 누르면 취소됩니다. 한 브라우저에서 전망마다 한 표입니다.');
    }
  }

  function cell(td) {
    const fid = td.dataset.fid;
    const my = mine[fid] || 0;
    const t = ON ? (totals[fid] || { up: 0, down: 0, net: 0 }) : { up: my > 0 ? 1 : 0, down: my < 0 ? 1 : 0, net: my };
    td.textContent = '';
    const mk = (v, sym, label) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = v > 0 ? 'vu' : 'vd'; b.textContent = sym;
      b.setAttribute('aria-label', label); b.setAttribute('aria-pressed', String(my === v));
      b.disabled = busy.has(fid);
      b.addEventListener('click', () => vote(fid, my === v ? 0 : v));
      return b;
    };
    const n = document.createElement('span');
    n.className = 'vn'; n.textContent = String(t.net);
    n.title = '추천 ' + t.up + ' · 비추천 ' + t.down;
    td.append(mk(1, '▲', fid + ' 추천'), n, mk(-1, '▼', fid + ' 비추천'));
    if (td.classList.contains('vbig')) {           // per-forecast page: show the split and the reader's own vote
      const d = document.createElement('span');
      d.className = 'vdet';
      d.textContent = '추천 ' + t.up + ' · 비추천 ' + t.down + (my ? (my > 0 ? ' · 내 추천: ▲' : ' · 내 추천: ▼') : '') + (ON ? '' : ' (이 브라우저만)');
      td.append(d);
    }
  }

  function renderCells(fid) {
    document.querySelectorAll(fid ? '.vote[data-fid="' + fid + '"]' : '.vote[data-fid]').forEach(cell);
  }

  function bump(fid, from, to) {
    const t = Object.assign({ up: 0, down: 0, net: 0 }, totals[fid]);
    if (from === 1) t.up--; if (from === -1) t.down--;
    if (to === 1) t.up++; if (to === -1) t.down++;
    t.net = t.up - t.down;
    totals[fid] = t;
  }

  async function vote(fid, value) {
    if (!FID.test(fid) || busy.has(fid)) return;
    const before = mine[fid] || 0;
    bump(fid, before, value);
    if (value) mine[fid] = value; else delete mine[fid];
    busy.add(fid); renderCells(fid);
    try {
      if (ON) await api('/rest/v1/rpc/cast_vote', { method: 'POST', body: JSON.stringify({ p_fid: fid, p_value: value }) }, await token(true));
      keep(localStorage, LS_MINE, mine);
      keep(sessionStorage, SS_TOTALS, { at: Date.now(), totals: totals });
      summary();
    } catch (e) {
      bump(fid, value, before);
      if (before) mine[fid] = before; else delete mine[fid];
      status('추천을 저장하지 못했습니다. 잠시 뒤 다시 눌러 주세요.');
      console.warn('[ai27vote]', e);
    } finally {
      busy.delete(fid); renderCells(fid); rankTable();
    }
  }

  async function fetchTotals() {
    const c = load(sessionStorage, SS_TOTALS);
    if (c && Date.now() - c.at < 60000) { totals = c.totals; return; }
    const rows = await api('/rest/v1/vote_totals?select=fid,up,down,net', { method: 'GET' });
    totals = {};
    (rows || []).forEach(r => { if (FID.test(r.fid)) totals[r.fid] = { up: r.up | 0, down: r.down | 0, net: r.net | 0 }; });
    keep(sessionStorage, SS_TOTALS, { at: Date.now(), totals: totals });
  }

  async function fetchMine() {
    const t = await token(false);
    if (!t) return;
    const rows = await api('/rest/v1/forecast_votes?select=fid,value', { method: 'GET' }, t);
    mine = {};
    (rows || []).forEach(r => { if (FID.test(r.fid)) mine[r.fid] = r.value; });
    keep(localStorage, LS_MINE, mine);
  }

  /* ---------- reader-vote ranking page ---------- */
  let FX = null;
  function rankTable() {
    const body = document.getElementById('vrank');
    if (!body) return;
    if (!FX) { try { FX = JSON.parse(document.getElementById('fx').textContent); } catch (e) { FX = []; } }
    const field = (document.getElementById('vf') || {}).value || '';
    const src = ON ? totals : Object.fromEntries(Object.entries(mine).map(([f, v]) => [f, { up: v > 0 ? 1 : 0, down: v < 0 ? 1 : 0, net: v }]));
    const rows = FX.filter(x => src[x[0]] && (!field || x[1] === field))
      .map(x => ({ x: x, t: src[x[0]] }))
      .sort((a, b) => b.t.net - a.t.net || b.t.up - a.t.up || a.t.down - b.t.down || (a.x[0] < b.x[0] ? -1 : 1));
    body.textContent = '';
    let rank = 0, prev = null;
    rows.forEach((r, i) => {
      const k = r.t.net + '/' + r.t.up + '/' + r.t.down;
      if (k !== prev) { rank = i + 1; prev = k; }
      const tr = document.createElement('tr');
      tr.id = 'v-' + r.x[0];
      const td = (text, cls) => { const c = document.createElement('td'); if (cls) c.className = cls; c.textContent = text; tr.append(c); return c; };
      td(String(rank), 'id');
      const idc = td('', 'id'); const a = document.createElement('a'); a.href = r.x[0] + '.html'; a.textContent = r.x[0]; idc.append(a);
      td(r.x[1], 'fld');
      td(r.x[2], 'st');
      td(String(r.t.up)); td(String(r.t.down));
      const tot = r.t.up + r.t.down;
      td(tot ? Math.round(100 * r.t.up / tot) + '%' : '—');
      td(r.x[3] + ' · ' + r.x[4] + '%');
      const v = td('', 'vote'); v.dataset.fid = r.x[0]; cell(v);
      body.append(tr);
    });
    const empty = document.getElementById('vempty');
    if (empty) empty.hidden = rows.length > 0;
    const n = document.getElementById('vn');
    if (n) n.textContent = rows.length + '건';
  }

  async function init() {
    renderCells();
    rankTable();
    const vf = document.getElementById('vf');
    if (vf) vf.addEventListener('input', rankTable);
    summary();
    if (!ON) return;
    try {
      await Promise.all([fetchTotals(), fetchMine().catch(e => console.warn('[ai27vote] mine', e))]);
      renderCells(); rankTable(); summary();
    } catch (e) {
      status('추천 집계를 불러오지 못했습니다. 추천 버튼은 그대로 쓸 수 있습니다.');
      console.warn('[ai27vote]', e);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
