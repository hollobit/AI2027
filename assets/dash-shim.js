/*
 * Minimal standalone stand-in for the claude.ai Data dashboard runtime (`dash`),
 * so the same page code runs on GitHub Pages. Datasets load from data/<id>.json.
 */
(function () {
  'use strict';
  const DATA_DIR = 'data/';
  const store = Object.create(null);   // id -> {status, data, message}
  const calcs = Object.create(null);   // id -> {inputs, fn}
  const calcCache = Object.create(null);
  const draws = [];                    // {name, fn}
  const listeners = [];
  let started = false;
  let rafPending = false;

  function load(id) {
    if (store[id] || calcs[id]) return;
    store[id] = { status: 'loading', data: [] };
    const LOCK = window.AI27LOCK;
    if (LOCK && LOCK.ids.indexOf(id) >= 0) {   // password-protected dataset (data/<id>.json.enc)
      LOCK.loadJSON(DATA_DIR + encodeURIComponent(id) + '.json.enc')
        .then((rows) => { const data = Array.isArray(rows) ? rows : (rows && rows.rows) || rows;
          store[id] = { status: 'ok', data, columns: Array.isArray(data) && data[0] ? Object.keys(data[0]) : [] }; })
        .catch(() => { store[id] = { status: 'locked', data: [], message: 'locked' }; })
        .then(() => { Object.keys(calcCache).forEach((k) => delete calcCache[k]); schedule(); });
      return;
    }
    fetch(DATA_DIR + encodeURIComponent(id) + '.json', { cache: 'no-cache' })
      .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then((rows) => {
        const data = Array.isArray(rows) ? rows : (rows && rows.rows) || rows;
        store[id] = { status: 'ok', data, columns: Array.isArray(data) && data[0] ? Object.keys(data[0]) : [] };
      })
      .catch((err) => {
        console.error('[dash-shim] failed to load', id, err);
        store[id] = { status: 'error', data: [], message: String(err) };
      })
      .then(() => { Object.keys(calcCache).forEach((k) => delete calcCache[k]); schedule(); });
  }

  function calcResult(id) {
    if (calcCache[id]) return calcCache[id];
    const c = calcs[id];
    const inputs = c.inputs.map((i) => dash.data(i));
    if (inputs.some((s) => s.status === 'error')) return { status: 'error', data: null };
    if (inputs.some((s) => s.status !== 'ok')) return { status: 'loading', data: null };
    try {
      const out = c.fn(...inputs.map((s) => s.data));
      calcCache[id] = { status: 'ok', data: out };
    } catch (err) {
      console.error('[dash-shim] calc failed', id, err);
      calcCache[id] = { status: 'error', data: null, message: String(err) };
    }
    return calcCache[id];
  }

  function runDraw(d) {
    document.querySelectorAll('[data-draw="' + d.name + '"]').forEach((el) => {
      try { d.fn(el); decorateFids(el); fidCodes(el); } catch (err) { console.error('[dash-shim] draw failed', d.name, err); }
    });
  }

  /* forecast-ID buttons for lists and tables drawn from data (rows carry `fid`, set by scripts/apply_probs.py).
     Each drawn item is matched to its row by the row's text, so sorting or filtering in the draw code does not matter. */
  const FID_KEYS = ['text', 'forecast', 'change', 'contribution', 'issue', 'problem', 'target', 'event', 'type', 'outlook', 'agenda', 'measure', 'detail', 'impact'];
  const norm = (t) => String(t).replace(/\s+/g, ' ').trim();
  /* report-copied cells carry the markdown code as text (' · `F27-03-029`'): drop it where the row already has the
     button, else turn it into one */
  const FID_TXT = /\s*·?\s*`(F27-\d\d-\d{3})`/g;
  function fidCodes(el) {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const hits = [];
    for (let n = w.nextNode(); n; n = w.nextNode()) if (n.nodeValue.includes('`F27-')) hits.push(n);
    hits.forEach((n) => {
      const row = n.parentElement.closest('tr, li') || n.parentElement;
      const frag = document.createDocumentFragment(); let last = 0; const v = n.nodeValue;
      for (const m of v.matchAll(FID_TXT)) {
        frag.append(v.slice(last, m.index)); last = m.index + m[0].length;
        if (row.querySelector('a.ai27-fid[href$="/' + m[1] + '.html"]')) continue;
        const a = document.createElement('a'); a.className = 'ai27-fid'; a.href = 'forecasts/' + m[1] + '.html'; a.textContent = m[1]; a.title = '전망 상세 보기';
        frag.append(' ', a);
      }
      frag.append(v.slice(last)); n.replaceWith(frag);
    });
  }

  function decorateFids(el) {
    const host = el.closest('[data-source]'); if (!host) return;
    const rows = []; const loose = [];   // loose: rows with a probability but no report forecast (dashboard-only)
    host.getAttribute('data-source').split(/\s+/).forEach((src) => {
      const st = store[src];
      if (st && st.status === 'ok' && Array.isArray(st.data)) st.data.forEach((r) => {
        if (!r) return;
        const ks = FID_KEYS.map((x) => r[x]).filter((v) => typeof v === 'string' && norm(v).length >= 6).map((v) => norm(v).slice(0, 24));
        if (!ks.length) return;
        if (r.fid) rows.push([ks, r.fid]);
        else if ('likelihood' in r || 'prob' in r) loose.push(ks);
      });
    });
    if (!rows.length && !loose.length) return;
    const items = /^(UL|OL|TBODY)$/.test(el.tagName) ? el.children : el.querySelectorAll('li, tr');
    for (const it of items) {
      if (it.querySelector('.ai27-fid')) continue;
      const txt = norm(it.textContent);
      let key = null;
      const hit = rows.find(([ks]) => (key = ks.find((k) => txt.includes(k))));
      if (!hit) {
        if (!it.querySelector('.ai27-nofid') && loose.some((ks) => (key = ks.find((k) => txt.includes(k))))) {
          const cell = [...it.children].find((c) => norm(c.textContent).includes(key)) || it;
          const t = document.createElement('span');
          t.className = 'ai27-nofid'; t.textContent = '참고';
          t.title = '대시보드 참고 항목: 보고서에 같은 전망이 없어 고유번호가 없습니다. 확률 앞의 ~는 가능성 라벨의 기본값(높음 80·중간 50·낮음 20)입니다.';
          cell.append(' ', t);
        }
        continue;
      }
      const cell = [...it.children].find((c) => norm(c.textContent).includes(key)) || it;
      const a = document.createElement('a');
      a.className = 'ai27-fid'; a.href = 'forecasts/' + hit[1] + '.html'; a.textContent = hit[1]; a.title = '전망 상세 보기';
      cell.append(' ', a);
    }
  }

  function runAll() {
    rafPending = false;
    listeners.forEach((fn) => { try { fn(); } catch (err) { console.error(err); } });
    draws.forEach(runDraw);
    document.querySelectorAll('[data-draw].dash-skeleton').forEach((el) => {
      const src = (el.getAttribute('data-source') || '').split(/\s+/).filter(Boolean);
      if (src.length && src.every((s) => dash.data(s).status !== 'loading')) el.classList.remove('dash-skeleton');
    });
  }

  function schedule() {
    if (!started || rafPending) return;
    rafPending = true;
    requestAnimationFrame(runAll);
  }

  const COLORS = Array.from({ length: 8 }, (_, i) => 'var(--chart-' + i + ')');

  window.dash = {
    colors: COLORS,
    data(id) {
      if (calcs[id]) return calcResult(id);
      if (!store[id]) load(id);
      return store[id];
    },
    calc(id, spec) { calcs[id] = { inputs: spec.inputs || [], fn: spec.fn }; (spec.inputs || []).forEach((i) => { if (!calcs[i]) load(i); }); },
    loader() {},
    draw(name, fn) {
      if (typeof fn === 'function') { draws.push({ name, fn }); if (started) schedule(); return; }
      if (fn && typeof fn === 'object' && fn.update) {
        const spec = fn; const made = new WeakMap();
        draws.push({ name, fn: (el) => { if (!made.has(el)) made.set(el, spec.mount ? spec.mount(el) : undefined); spec.update(el, made.get(el)); } });
        if (started) schedule(); return;
      }
      draws.filter((d) => d.name === name).forEach(runDraw);
    },
    onData(fn) { listeners.push(fn); if (started) schedule(); },
    params() { return {}; },
    setParams() {}, resetParams() {}, setLink() {},
    refresh(id) { delete store[id]; load(id); },
  };

  function start() {
    started = true;
    document.querySelectorAll('[data-source]').forEach((el) => {
      el.getAttribute('data-source').split(/\s+/).filter(Boolean).forEach((s) => dash.data(s));
    });
    schedule();
    let t = null;
    window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(schedule, 150); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else setTimeout(start, 0);
})();
