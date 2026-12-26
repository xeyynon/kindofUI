/* ---------- Layouts ---------- */
on('#g12-btn', 'click', e => { const c = $('#g12-cols'); c.hidden = !c.hidden; e.currentTarget.textContent = c.hidden ? 'Show columns' : 'Hide columns'; });

// list-detail
(() => { const m = [
    ['Ananya Kapoor', 'Design review moved', 'Hi team, the design review is now at 4 PM in Room 3. Please bring the latest pricing page mockups.', '10:42 AM'],
    ['Rohan Shah', 'Final icons', 'Attached are the final icon exports in SVG and PNG at 1x, 2x and 3x.', '9:15 AM'],
    ['Billing', 'Your invoice for October', 'Your invoice of ₹4,720 is ready. It will be charged to the card ending 0926 on 10 Nov.', 'Yesterday'],
    ['Kavya', 'Lunch on Friday?', 'Thinking of the new South Indian place near the office. Does 1 PM work for you?', 'Mon']];
  const ul = $('#ld-list'), dt = $('#ld-dt'); if (!ul) return;
  ul.innerHTML = m.map(x => `<li><button><b>${x[0]}</b><span>${x[1]}</span></button></li>`).join('');
  const show = i => { [...ul.children].forEach((li, j) => { li.classList.toggle('on', i === j); li.firstChild.setAttribute('aria-current', i === j); }); const x = m[i];
    dt.innerHTML = `<small>${x[3]}</small><h5 role="none">${x[1]}</h5><b>${x[0]}</b><p>${x[2]}</p>`; };
  [...ul.children].forEach((li, i) => li.firstChild.addEventListener('click', () => show(i))); show(0);
})();

// kanban
// the same moves without a drag: Up and Down move a card in its column, Left and Right move it to the column beside it; or press a card, then press the new place (WCAG 2.5.7)
(() => { const kb = $('.s-kb'); if (!kb) return; const say = $('#kb-say'), cols = $$('.cards', kb), name = c => c.firstChild.textContent.trim(); let up = null;
  const pick = c => { if (up) { up.classList.remove('up'); up.setAttribute('aria-pressed', 'false'); } up = c; if (c) { c.classList.add('up'); c.setAttribute('aria-pressed', 'true'); say.textContent = name(c) + ' picked up. Choose the new place.'; } };
  /* put a card in a list, before another card or at the end, and say its new place */
  const tell = c => { const list = c.parentNode; kbCount(); say.textContent = `${name(c)} moved to ${list.previousElementSibling.firstChild.textContent.trim()}, position ${[...list.children].indexOf(c) + 1} of ${list.children.length}`; };
  const put = (c, list, next) => { list.insertBefore(c, next); c.focus(); tell(c); };
  dragItems(kb, { item: '.kc', list: '.cards', began: () => pick(null), ended: tell });
  kb.addEventListener('click', e => { const c = e.target.closest('.kc'), col = e.target.closest('.col'); if (!up) { if (c) pick(c); return; } if (!col) return; const m = up; pick(null); if (c === m) return;
    const list = $('.cards', col), L = [...list.children]; put(m, list, !c ? null : L.includes(m) && L.indexOf(m) < L.indexOf(c) ? c.nextElementSibling : c); });
  kb.addEventListener('keydown', e => { const c = e.target.closest('.kc'); if (!c) return; const list = c.parentNode, i = [...list.children].indexOf(c), k = cols.indexOf(list), d = getComputedStyle(kb).direction === 'rtl' ? -1 : 1, side = { ArrowLeft: cols[k - d], ArrowRight: cols[k + d] }[e.key];
    if (e.key === 'Escape') { if (!up) return; e.stopPropagation(); pick(null); say.textContent = 'Nothing moved.'; } else if (e.key === 'Enter' || e.key === ' ') { if (!e.repeat) c.click(); } else if (!/^Arrow/.test(e.key)) return;
    else if (side) put(c, side, side.children[i] || null); else if (e.key === 'ArrowUp' && i) put(c, list, list.children[i - 1]); else if (e.key === 'ArrowDown' && c.nextElementSibling) put(c, list, list.children[i + 2] || null);
    e.preventDefault(); });
})();

// carousel
(() => { const tr = $('#car-tr'), d = $('#car-d'); if (!tr) return; const n = tr.children.length;
  d.innerHTML = Array.from({ length: n }, (_, i) => `<button aria-label="Slide ${i + 1}"></button>`).join(''); const dots = [...d.children];
  /* in a right-to-left page scrollLeft counts down from 0 */
  const cur = () => Math.round(Math.abs(tr.scrollLeft) / (tr.clientWidth + 10)), side = () => getComputedStyle(tr).direction === 'rtl' ? -1 : 1;
  const go = i => tr.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * (tr.clientWidth + 10) * side(), behavior: 'smooth' });
  const upd = () => { const i = cur(); dots.forEach((b, j) => { b.classList.toggle('on', i === j); if (i === j) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); };
  tr.addEventListener('scroll', upd, { passive: true }); dots.forEach((b, i) => b.addEventListener('click', () => go(i)));
  on('#car-p', 'click', () => go(cur() - 1)); on('#car-n', 'click', () => go(cur() + 1)); upd();
})();

// shelves
(() => { const r = $$('.s-shelf .tk'); if (r.length < 2) return;
  const a = [['Monsoon Diaries', 62, '#7c3aed,#db2777'], ['The Last Over', 30, '#0ea5e9,#1e3a8a'], ['Spice Route', 85, '#f59e0b,#b91c1c'], ['Night Shift', 12, '#10b981,#064e3b'], ['Hill Station', 50, '#64748b,#0f172a'], ['Old City', 70, '#f97316,#7c2d12']];
  r[0].innerHTML = a.map(x => `<div class="t" style="background:linear-gradient(135deg,${x[2]})">${x[0]}<i style="width:${x[1]}%"></i></div>`).join('');
  r[1].innerHTML = a.slice().reverse().map(x => `<div class="t" style="background:linear-gradient(160deg,${x[2]})">${x[0]}</div>`).join('');
})();

// pricing monthly/yearly
(() => { const b = $$('.s-price .bill button');
  b.forEach(x => x.addEventListener('click', () => { b.forEach(y => { y.classList.toggle('on', y === x); y.setAttribute('aria-pressed', y === x); }); $$('.s-price [data-m]').forEach(s => s.textContent = s.dataset[x.dataset.b]); }));
})();

// parallax
(() => { const s = $('#plx'); if (!s) return; const ly = $$('#plx [data-f]'), calm = matchMedia('(prefers-reduced-motion:reduce)');
  s.addEventListener('scroll', () => { const t = calm.matches ? 0 : s.scrollTop; ly.forEach(l => l.style.transform = `translateY(${t * l.dataset.f}px)`); }, { passive: true });
})();

// full-screen snap sections
(() => { const s = $('#fs'), d = $('#fs-d'); if (!s) return; const n = s.children.length;
  d.innerHTML = Array.from({ length: n }, (_, i) => `<button aria-label="${$('b', s.children[i]).textContent}"></button>`).join(''); const b = [...d.children];
  const upd = () => { const i = Math.round(s.scrollTop / s.clientHeight); b.forEach((x, j) => { x.classList.toggle('on', i === j); x.setAttribute('aria-current', i === j); }); };
  s.addEventListener('scroll', upd, { passive: true }); b.forEach((x, i) => x.addEventListener('click', () => s.scrollTo({ top: i * s.clientHeight, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }))); upd();
})();

