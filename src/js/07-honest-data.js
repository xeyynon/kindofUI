/* ---------- Honest data: the switch works with CSS alone. Only the cut list needs a script, to show the rest of the rows. ---------- */
(() => { const s = $('.s-hdcut'); if (!s) return; const b = $('.more', s), rest = $$('.x', s);
  b.addEventListener('click', () => { const all = b.getAttribute('aria-expanded') !== 'true'; rest.forEach(r => { r.hidden = !all; }); b.setAttribute('aria-expanded', all);
    b.textContent = all ? 'Show only 4' : 'Show all 12'; $('.ct', s).textContent = `Showing ${all ? 12 : 4} of 12 orders`; }); })();
