/* ---------- Navigation ---------- */
// dropdown menu: Enter, Space or Down Arrow opens it on the first item; arrows, Home and End move; Escape closes it and focus returns
(() => { const b = $('#dd-btn'), m = $('#dd-menu'); if (!b) return; const it = $$('[role=menuitem]', m);
  const open = (v, to) => { m.hidden = !v; b.setAttribute('aria-expanded', v); if (to) to.focus(); };
  b.addEventListener('click', () => m.hidden ? open(true, it[0]) : open(false));
  b.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(true, it[e.key === 'ArrowDown' ? 0 : it.length - 1]); }
    else if (e.key === 'Escape' && !m.hidden) { e.preventDefault(); e.stopPropagation(); open(false); } });
  it.forEach(x => x.addEventListener('click', () => open(false, b)));
  m.addEventListener('keydown', e => { const i = it.indexOf(document.activeElement), n = it.length, k = { ArrowDown: (i + 1) % n, ArrowUp: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (k !== undefined) { e.preventDefault(); it[k].focus(); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); open(false, b); } else if (e.key === 'Tab') open(false); });
})();

// mega menu: a button shows and hides the panel; the entries are links, so Tab reaches each one; Escape closes it
(() => { const b = $('#mg-btn'), p = $('#mg-p'); if (!b) return;
  const open = (v, back) => { p.hidden = !v; b.setAttribute('aria-expanded', v); if (back) b.focus(); };
  b.addEventListener('click', () => open(p.hidden));
  $('.s-mega').addEventListener('keydown', e => { if (e.key === 'Escape' && !p.hidden) { e.preventDefault(); e.stopPropagation(); open(false, true); } });
  $$('.s-mega a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); if (p.contains(a)) open(false, true); }));   // demo links go nowhere
})();

on('#fabph .main', 'click', e => { const o = $('#fabph').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); });

// table of contents + scroll spy
(() => { const ct = $('#toc-ct'); if (!ct) return; const bs = $$('#toc-nav button'); const hs = bs.map(b => $('#' + b.dataset.t));
  bs.forEach((b, i) => b.addEventListener('click', () => { ct.scrollTo({ top: hs[i].offsetTop - 14, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); hs[i].focus({ preventScroll: true }); }));
  ct.addEventListener('scroll', () => { let k = 0; hs.forEach((h, i) => { if (h.offsetTop - 30 <= ct.scrollTop) k = i; }); if (ct.scrollTop > 0 && ct.scrollTop + ct.clientHeight >= ct.scrollHeight - 1) k = hs.length - 1; bs.forEach((b, i) => { b.classList.toggle('on', i === k); b.setAttribute('aria-current', i === k); }); }, { passive: true });
})();

// back to top
(() => { const s = $('#btt-s'), l = $('#btt-l'), b = $('#btt'), h = $('.s-btt .hint'); if (!s) return;
  const n = ['Kurta', 'Sneakers', 'Tote', 'Watch', 'Scarf', 'Jeans', 'Shirt', 'Cap', 'Wallet', 'Sandals', 'Jacket', 'Saree', 'Belt', 'Mug', 'Lamp', 'Rug', 'Vase', 'Pillow', 'Bottle', 'Backpack', 'Hoodie', 'Socks', 'Earrings', 'Planter'];
  l.innerHTML = n.map((x, i) => `<div style="background:hsl(${i * 37 % 360} 50% 33%)">${x}</div>`).join('');
  s.addEventListener('scroll', () => { b.hidden = s.scrollTop < 120; h.hidden = s.scrollTop >= 120; }, { passive: true });
  b.addEventListener('click', () => { s.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); s.focus({ preventScroll: true }); });
})();

// search-first
(() => { const d = [['Paneer butter masala', 'Recipe'], ['Palak paneer', 'Recipe'], ['Paneer', 'Ingredient'], ['Pav bhaji', 'Recipe'], ['Poha', 'Recipe'], ['Masala chai', 'Recipe'], ['Chef Anita Rao', 'Chef'], ['Dal makhani', 'Recipe'], ['Dosa batter', 'Recipe'], ['Chef Rohan Iyer', 'Chef'], ['Peas', 'Ingredient'], ['Quick breakfast ideas', 'Collection']];
  const i = $('#sf-in'), ul = $('#sf-list'); if (!i) return;
  const r = () => { const q = i.value.trim().toLowerCase(); const f = q ? d.filter(x => x[0].toLowerCase().includes(q)).slice(0, 4) : d.slice(0, 3);
    ul.innerHTML = (q ? '' : '<li style="color:#6e6e6e;font-size:10px">Trending</li>') + (f.length ? f.map(x => `<li><b style="font-weight:500">${x[0]}</b><span>${x[1]}</span></li>`).join('') : '<li style="color:#6e6e6e">No results. Try "paneer" or "chai".</li>'); return q ? f.length === 1 ? '1 result' : (f.length || 'No') + ' results' : ''; };
    const say = $('.s-sf [role=status]'), go = () => { say.textContent = r(); };
  i.addEventListener('input', go); $$('.s-sf .rc button').forEach(b => b.addEventListener('click', () => { i.value = b.textContent; go(); i.focus(); })); r();
})();

  // skip link: a press moves the focus over the menu, to the content
  $$('[data-skip]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); $(a.getAttribute('href')).focus({ preventScroll: true }); }));
