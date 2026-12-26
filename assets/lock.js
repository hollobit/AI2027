/* Password unlock for protected dashboard datasets (written by scripts/protect_site.py). */
window.AI27LOCK = (function () {
  const SALT = "FgziE+1bnAAP2tSvsIYobg==", ITER = 310000, KS = "ai27k", ids = ["forecast_evidence"];
  const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const ub64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b)));
  async function derive(pw) {
    const m = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"]);
    return crypto.subtle.deriveBits({ name: "PBKDF2", salt: b64(SALT), iterations: ITER, hash: "SHA-256" }, m, 256);
  }
  async function dec(raw, payload) {
    const z = payload.startsWith("z1:"); if (z) payload = payload.slice(3);   // gzip before encryption
    const k = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]);
    const buf = b64(payload); const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: buf.slice(0, 12) }, k, buf.slice(12));
    return z ? new Response(new Blob([pt]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer() : pt;
  }
  function cached() { try { const v = sessionStorage.getItem(KS) || localStorage.getItem(KS); return v ? b64(v).buffer : null; } catch (e) { return null; } }
  async function loadJSON(url, raw) {
    const k = raw || cached(); if (!k) throw new Error("locked");
    const t = await (await fetch(url, { cache: "no-cache" })).text();
    return JSON.parse(new TextDecoder().decode(await dec(k, t.trim())));
  }
  function wire() {
    document.querySelectorAll("form[data-lock]").forEach((f) => {
      const id = f.dataset.lock, st = f.querySelector("[role=status]");
      if (cached()) return; f.hidden = false;
      f.addEventListener("submit", async (ev) => {
        ev.preventDefault(); st.textContent = "확인 중…";
        try { const raw = await derive(f.pw.value);
          await loadJSON("data/" + id + ".json.enc", raw);
          try { sessionStorage.setItem(KS, ub64(raw)); } catch (e) {}
          f.hidden = true; if (window.dash && dash.refresh) dash.refresh(id);
        } catch (e) { st.textContent = "암호가 맞지 않습니다."; }
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire); else wire();
  return { ids, loadJSON };
})();
