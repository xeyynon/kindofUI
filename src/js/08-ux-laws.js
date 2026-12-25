/* ---------- UX laws ---------- */
(() => { const t0 = {};
  $$('.s-fitts .go').forEach(b => b.addEventListener('click', () => { t0[b.dataset.p] = performance.now(); $('#ft-' + b.dataset.p).textContent = 'Now click OK…'; }));
  $$('.s-fitts .tg3').forEach(b => b.addEventListener('click', () => { const p = b.dataset.p; if (!t0[p]) return; const ms = Math.round(performance.now() - t0[p]); t0[p] = 0; $('#ft-' + p).textContent = `${ms} ms`; }));
})();
$$('.s-doh .ld2').forEach(b => b.addEventListener('click', () => { const o = b.nextElementSibling, ms = +b.dataset.ms, t = performance.now(), say = o.nextElementSibling; o.innerHTML = '<span class="sp4"></span>'; say.textContent = 'Loading photos';
  setTimeout(() => { o.innerHTML = Array.from({ length: 6 }, (_, i) => `<i style="background:hsl(${200 + i * 25} 70% 70%)"></i>`).join('') + `<span>Loaded in ${Math.round(performance.now() - t).toLocaleString()} ms</span>`; say.textContent = 'Photos loaded'; }, ms); }));

