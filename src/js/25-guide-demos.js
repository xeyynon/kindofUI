/* ---------- Three guides have a demo that follows the answers. The table, the scenes and the runner are in src/decide/. The page loads them (patterns/guide-demos.js) when one of these guides opens ---------- */
(() => {
  const root = $('#tools'), which = root && root._which, flow = which && $('.tl-flow', root); if (!flow || !/^http/.test(location.protocol)) return;   /* a copy of this page on a disk has no such file */
  const box = document.createElement('section'); let draw = null, busy = false; box.className = 'gd'; box.hidden = true; box.setAttribute('aria-label', 'Try the choice'); flow.after(box);
  const load = () => new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/patterns/guide-demos.js'; s.onload = ok; s.onerror = () => { s.remove(); no(); }; document.head.append(s); });
  /* the address of a guide: ?tool=which&guide=confirm&reply=10&pick=act. reply: the number of each reply. pick: the choice in the demo, for the guides that have one. A reply that leads nowhere opens the first question, and an unknown pick gives the choice that fits */
  const DEMO = /^(confirm|modalpage|hide)$/, P = new URLSearchParams(location.search), way = P.get('reply') || '', name = which.at()[0], asked = P.get('guide') || ''; let used = name === asked.toLowerCase();
  root._at = () => { const [guide, path] = which.at(); return used ? { guide, reply: path.join(''), pick: DEMO.test(guide) && which.pick } : {}; };
  which.save = () => { used = true; root._save(); };
  if (used && way) { let n = root._agent.topics.find(t => t[0] === name)[2]; const ok = [...way].every(c => (n = n.q && /\d/.test(c) && n.a[c] && n.a[c][1])); if (ok) { which.go([...way].map(Number)); if (!n.q) which.pick = P.get('pick'); } }
  const look = async () => { box.hidden = !DEMO.test(which.at()[0]); if (busy) return;
    if (!box.hidden && !draw) { busy = true; try { await load(); draw = window.kuiGuideDemos(box, which); } catch (_) { box.textContent = 'The demo did not load. Check the network, then open the guide again.'; } busy = false; }
    if (draw) draw(); };
  new MutationObserver(async () => { await look(); which.save(); }).observe(flow, { childList: true });
  /* a link with a name, a reply or a pick that we do not have: the address changes to what the page shows. Any other link stays as it is */
  look().then(() => { const now = root._at(); if (P.get('tool') === 'which' && asked && ['guide', 'reply', 'pick'].some(k => P.has(k) && P.get(k) !== (now[k] || ''))) root._save(); });
})();
