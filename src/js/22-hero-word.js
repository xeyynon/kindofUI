/* ---------- Hero heading: rotating word ---------- */
/* Calm by design. It gives the line a moment, goes through the words once, settles back on "designed"
   and then stays still. It gives way to the person: any scroll, key press or click ends it, and it holds still under the pointer. */
(() => {
  const slot = $('.kh-rot'); if (!slot || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const words = ['designed', 'styled', 'structured', 'navigated', 'composed', 'animated', 'tested'], first = $('em', slot), h1 = slot.closest('h1');
  const els = words.map((w, k) => { if (!k) return first; const e = document.createElement('em'); e.textContent = w; slot.append(e); return e; });
  slot.classList.add('is-live'); first.classList.add('on');
  const READ_FIRST = 1000, DWELL = 2800, RESUME = 1200;
  let i = 0, step = 0, timer = null, done = false, hold = false, seen = false, onScreen = true;
  const fit = () => { slot.style.width = els[i].offsetWidth + 'px'; };
  const show = (n, animate = true) => { const cur = els[i], nxt = els[n]; slot.classList.toggle('go', animate); slot.style.width = Math.max(cur.offsetWidth, nxt.offsetWidth) + 'px'; cur.classList.remove('on'); if (animate) cur.classList.add('out'); nxt.classList.remove('out'); nxt.classList.add('on'); i = n; if (!animate) { cur.classList.remove('out'); fit(); return; } setTimeout(fit, 450); setTimeout(() => cur.classList.remove('out'), 450 + 600); };
  const stop = () => clearTimeout(timer);
  const schedule = ms => { stop(); if (!done && !hold && onScreen && !document.hidden) timer = setTimeout(next, ms); };
  const next = () => { step++; show(step % els.length); if (step % els.length === 0) { done = true; return; } schedule(DWELL); };
  const settle = () => { if (done) return; done = true; stop(); if (i !== 0) show(0, onScreen); };   // the person started doing something: finish quietly
  fit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); addEventListener('resize', fit);
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) { schedule(seen ? RESUME : READ_FIRST); seen = true; } else stop(); }).observe(slot);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : schedule(RESUME)));
  h1.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hold = true; stop(); } });
  h1.addEventListener('pointerleave', () => { hold = false; schedule(RESUME); });
  const y0 = scrollY;   // a scroll the browser makes by itself (restoring a position) is not the person at work
  ['wheel', 'keydown', 'pointerdown', 'touchstart'].forEach(ev => addEventListener(ev, settle, { passive: true, once: true }));
  addEventListener('scroll', () => { if (Math.abs(scrollY - y0) > 80) settle(); }, { passive: true });
})();

