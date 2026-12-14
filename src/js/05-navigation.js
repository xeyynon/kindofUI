/* ---------- Navigation ---------- */
on('#dd-btn', 'click', e => { const m = $('#dd-menu'); m.hidden = !m.hidden; e.currentTarget.setAttribute('aria-expanded', !m.hidden); });
on('#fabph .main', 'click', e => { const o = $('#fabph').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); });

// table of contents + scroll spy
(() => { const ct = $('#toc-ct'); if (!ct) return; const bs = $$('#toc-nav button'); const hs = bs.map(b => document.getElementById(b.dataset.t));
  bs.forEach((b, i) => b.addEventListener('click', () => ct.scrollTo({ top: hs[i].offsetTop - 14, behavior: 'smooth' })));
  ct.addEventListener('scroll', () => { let k = 0; hs.forEach((h, i) => { if (h.offsetTop - 30 <= ct.scrollTop) k = i; }); bs.forEach((b, i) => b.classList.toggle('on', i === k)); }, { passive: true });
})();

// back to top
(() => { const s = $('#btt-s'), l = $('#btt-l'), b = $('#btt'), h = $('.s-btt .hint'); if (!s) return;
  const n = ['Kurta', 'Sneakers', 'Tote', 'Watch', 'Scarf', 'Jeans', 'Shirt', 'Cap', 'Wallet', 'Sandals', 'Jacket', 'Saree', 'Belt', 'Mug', 'Lamp', 'Rug', 'Vase', 'Pillow', 'Bottle', 'Backpack', 'Hoodie', 'Socks', 'Earrings', 'Planter'];
  l.innerHTML = n.map((x, i) => `<div style="background:hsl(${i * 37 % 360} 50% 45%)">${x}</div>`).join('');
  s.addEventListener('scroll', () => { b.hidden = s.scrollTop < 120; h.hidden = s.scrollTop >= 120; }, { passive: true });
  b.addEventListener('click', () => s.scrollTo({ top: 0, behavior: 'smooth' }));
})();

// search-first
(() => { const d = [['Paneer butter masala', 'Recipe'], ['Palak paneer', 'Recipe'], ['Paneer', 'Ingredient'], ['Pav bhaji', 'Recipe'], ['Poha', 'Recipe'], ['Masala chai', 'Recipe'], ['Chef Anita Rao', 'Chef'], ['Dal makhani', 'Recipe'], ['Dosa batter', 'Recipe'], ['Chef Rohan Iyer', 'Chef'], ['Peas', 'Ingredient'], ['Quick breakfast ideas', 'Collection']];
  const i = $('#sf-in'), ul = $('#sf-list'); if (!i) return;
  const r = () => { const q = i.value.trim().toLowerCase(); const f = q ? d.filter(x => x[0].toLowerCase().includes(q)).slice(0, 5) : d.slice(0, 4);
    ul.innerHTML = (q ? '' : '<li style="color:#999;font-size:10px">Trending</li>') + (f.length ? f.map(x => `<li><b style="font-weight:500">${x[0]}</b><span>${x[1]}</span></li>`).join('') : '<li style="color:#999">No results. Try "paneer" or "chai".</li>'); };
  i.addEventListener('input', r); $$('.s-sf .rc button').forEach(b => b.addEventListener('click', () => { i.value = b.textContent; r(); i.focus(); })); r();
})();

