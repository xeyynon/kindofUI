/* ---------- Header and footer ---------- */
/* 'Skip to the library' goes to the first section that is showing (a search or section filter can hide Visual styles) */
document.querySelectorAll('.kh-skip[href="#styles"]').forEach(l => l.addEventListener('click', e => { const t = [...document.querySelectorAll('section.group')].find(s => !s.hidden && s.querySelector('article.demo:not([hidden])')); if (!t || t.id === 'styles') return; e.preventDefault(); t.setAttribute('tabindex', '-1'); t.scrollIntoView(); t.focus({ preventScroll: true }); }));
(() => {
  const root = document.documentElement, dark = matchMedia('(prefers-color-scheme: dark)'), btn = $('#kh-theme');
  const mode = () => root.getAttribute('data-theme') || (dark.matches ? 'dark' : 'light');
  const sync = () => { const m = mode(); btn.dataset.mode = m; btn.setAttribute('aria-label', m === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); };
  /* Switching theme: dark spreads out of the icon as a circle; going back to light, the dark shrinks back into the icon.
     Uses the View Transitions API; without it, or with reduced motion, the theme simply switches. */
  btn.addEventListener('click', () => {
    const next = mode() === 'dark' ? 'light' : 'dark';
    const apply = () => { root.setAttribute('data-theme', next); try { localStorage.setItem('kui-theme', next); } catch (_) {} sync(); };
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
    const b = btn.getBoundingClientRect(), x = Math.round(b.left + b.width / 2), y = Math.round(b.top + b.height / 2);
    const r = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));
    const toDark = next === 'dark', small = `circle(0px at ${x}px ${y}px)`, big = `circle(${r}px at ${x}px ${y}px)`;
    root.classList.toggle('vt-soak', !toDark); root.classList.add('vt-run');   // vt-run: no colour transitions and no demo animations while the circle moves
    const t = document.startViewTransition(apply);
    t.ready.then(() => root.animate({ clipPath: toDark ? [small, big] : [big, small] }, { duration: 480, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: toDark ? '::view-transition-new(root)' : '::view-transition-old(root)' })).catch(() => {});
    t.finished.finally(() => root.classList.remove('vt-soak', 'vt-run'));
  });
  dark.addEventListener('change', sync); sync();
  const mac = /mac|iphone|ipad/i.test((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '');
  $('#kh-kbd').textContent = mac ? '\u2318 K' : 'Ctrl K';
  addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') { e.preventDefault(); const q = $('#q'); q.focus(); q.select(); } });
  $('#kf-top').addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
})();

