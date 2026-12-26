/* "See it go wrong" on a pattern page. The build puts SCENE (the scene of this page) and SEE (the bad state of a part that is there already) before this code.
   A page without one of them does not get the lines between "starts" and "ends" for it. */
const land = {}, newTab = e => e.ctrlKey || e.metaKey || e.shiftKey, fonts = document.fonts.ready;
/* the scene starts */
{
  const sec = document.getElementById('k-wrong'), st = sec.querySelector('.kw-st'), line = sec.querySelector('.kw-say'), B = [...sec.querySelectorAll('.kw-bar button')]; let H, say;
  const tell = () => { const t = say?.(); if (t && line.textContent !== t) line.textContent = t; };
  const draw = bad => { H?.stop?.(); st.onclick = st.oninput = null; B.forEach((b, i) => { b.ariaPressed = !i === bad; });
    H = { q: s => st.querySelector(s), all: s => [...st.querySelectorAll(s)], say: tell,
      vis: (list, box = st) => { const b = box.getBoundingClientRect(); return list.filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height && e.checkVisibility() && Math.max(b.top - r.top, r.bottom - b.bottom, b.left - r.left, r.right - b.right) <= 1; }).length; } };
    say = SCENE.run(st, bad, H); tell(); };
  sec.hidden = false; B.forEach((b, i) => b.addEventListener('click', () => draw(!i)));
  /* the links starts */
  /* a link of a scene goes nowhere, but Ctrl and a click still open a tab, as on each page */
  st.addEventListener('click', e => { const a = e.target.closest('a[href^="#k-wrong"]'); if (a && !newTab(e)) e.preventDefault(); });
  /* the links ends */
  let wait = 0; const soon = () => { cancelAnimationFrame(wait); wait = requestAnimationFrame(tell); };
  ['click', 'input', 'change', 'submit', 'keyup', 'scroll', 'toggle'].forEach(t => st.addEventListener(t, soon, true)); addEventListener('resize', soon); fonts.then(soon);
  draw(true); land['k-wrong'] = () => { draw(true); return [sec, st]; };
}
/* the scene ends */
/* the see starts */
land['k-see'] = () => {
  /* the pair starts */
  if (SEE.at === 'pair') { const s = document.querySelector('[data-pair]'), st = s.querySelector('.kp-st'), line = s.querySelector('.kp-say');
    const bad = [...s.querySelectorAll('[data-v]')].find(b => { b.click(); return st.hasAttribute('data-bad'); }); if (!bad) return [s, st];
    SEE.go({ q: x => st.querySelector(x), all: x => [...st.querySelectorAll(x)] }, t => { line.textContent = t; }); return [s, st]; }
  /* the pair ends */
  const d = document.querySelector('.k-demo'), st = d.querySelector('.stage'); let line = document.querySelector('.kw-seen');
  if (!line) { line = document.createElement('p'); line.className = 'kw-seen'; line.setAttribute('role', 'status'); d.after(line); }
  const later = SEE.go({ q: x => st.querySelector(x), all: x => [...st.querySelectorAll(x)] }, t => { line.textContent = t; }); if (later) setTimeout(later[1], later[0]); return [d, null];
};
/* the see ends */
/* the address names what to show. The page can still move while its fonts load, so it goes there again, but not after the visitor scrolls */
const go = () => { const f = land[location.hash.slice(1)]; if (!f) return; const [to, st] = f(); let mine = true; ['wheel', 'keydown', 'pointerdown'].forEach(t => addEventListener(t, () => { mine = false; }));
  const move = () => { if (mine) to.scrollIntoView({ behavior: 'instant' }); }, twice = () => { move(); requestAnimationFrame(move); }; move(); if (st) st.focus({ preventScroll: true }); addEventListener('load', twice); fonts.then(twice); };
go(); addEventListener('hashchange', go);
/* the same link a second time does not change the address */
document.querySelector('.k-facts').addEventListener('click', e => { if (e.target.href === location.href && !newTab(e)) { e.preventDefault(); go(); } });
