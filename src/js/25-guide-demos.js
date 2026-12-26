/* ---------- Three guides have a demo that follows the answers. The table, the scenes and the runner are in src/decide/. The page loads them (patterns/guide-demos.js) when one of these guides opens ---------- */
(() => {
  const root = $('#tools'), which = root && root._which, flow = which && $('.tl-flow', root); if (!flow || !/^http/.test(location.protocol)) return;   /* a copy of this page on a disk has no such file */
  const box = document.createElement('section'); let draw = null, busy = false; box.className = 'gd'; box.hidden = true; box.setAttribute('aria-label', 'Try the choice'); flow.after(box);
  const load = () => new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/patterns/guide-demos.js'; s.onload = ok; s.onerror = () => { s.remove(); no(); }; document.head.append(s); });
  const look = async () => { box.hidden = !/^(confirm|modalpage|hide)$/.test(which.at()[0]); if (busy) return;
    if (!box.hidden && !draw) { busy = true; try { await load(); draw = window.kuiGuideDemos(box, which); } catch (_) { box.textContent = 'The demo did not load. Check the network, then open the guide again.'; } busy = false; }
    if (draw) draw(); };
  new MutationObserver(look).observe(flow, { childList: true }); look();
})();
