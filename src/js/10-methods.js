/* ---------- Methods ---------- */
// the same moves without a drag: Up and Down move a card in its group, Left and Right move it to the group beside it; or press a card, then press the new place (WCAG 2.5.7)
(() => { const cs = $('.s-cs'); if (!cs) return; const say = $('#cs-say'), piles = $$('.cl2', cs); let up = null;
  const pick = c => { if (up) { up.classList.remove('up'); up.setAttribute('aria-pressed', 'false'); } up = c; if (c) { c.classList.add('up'); c.setAttribute('aria-pressed', 'true'); say.textContent = c.textContent + ' picked up. Choose the group.'; } };
  /* put a card in a list, before another card or at the end, and say its new place */
  const tell = c => { const list = c.parentNode; say.textContent = `${c.textContent} moved to ${list.previousElementSibling.textContent}, position ${[...list.children].indexOf(c) + 1} of ${list.children.length}`; };
  const put = (c, list, next) => { list.insertBefore(c, next); c.focus(); tell(c); };
  dragItems(cs, { item: '.cl2 span', list: '.cl2', began: () => pick(null), ended: tell });
  cs.addEventListener('click', e => { const c = e.target.closest('.cl2 span'), box = e.target.closest('.pile, .grps > div'); if (!up) { if (c) pick(c); return; } if (!box) return; const m = up; pick(null); if (c === m) return;
    const list = $('.cl2', box), L = [...list.children]; put(m, list, !c ? null : L.includes(m) && L.indexOf(m) < L.indexOf(c) ? c.nextElementSibling : c); });
  cs.addEventListener('keydown', e => { const c = e.target.closest('.cl2 span'); if (!c) return; const list = c.parentNode, i = [...list.children].indexOf(c), k = piles.indexOf(list), side = { ArrowLeft: piles[k - 1], ArrowRight: piles[k + 1] }[e.key];
    if (e.key === 'Escape') { if (!up) return; e.stopPropagation(); pick(null); say.textContent = 'Nothing moved.'; } else if (e.key === 'Enter' || e.key === ' ') { if (!e.repeat) c.click(); } else if (!/^Arrow/.test(e.key)) return;
    else if (side) put(c, side, side.children[i] || null); else if (e.key === 'ArrowUp' && i) put(c, list, list.children[i - 1]); else if (e.key === 'ArrowDown' && c.nextElementSibling) put(c, list, list.children[i + 2] || null);
    e.preventDefault(); });
})();
on('#fid-b', 'click', () => { $('#fid-p .v1').hidden = true; $('#fid-p .v2').hidden = false; $('#fid-x').focus({ preventScroll: true }); });
on('#fid-x', 'click', () => { $('#fid-p .v2').hidden = true; $('#fid-p .v1').hidden = false; $('#fid-b').focus({ preventScroll: true }); });
(() => { const T = { a: { 'color.primary': '#3557e0', 'color.surface': '#ffffff', 'color.text': '#1f2430', 'radius.md': '8px', 'font.heading': 'Bricolage Grotesque' }, b: { 'color.primary': '#c2410c', 'color.surface': '#fff8f1', 'color.text': '#3b1d0c', 'radius.md': '20px', 'font.heading': 'DM Serif Display' } };
  const st = $('#tok'), pre = $('#tok-j'); if (!st) return;
  const ap = k => { const t = T[k]; st.style.setProperty('--t-p', t['color.primary']); st.style.setProperty('--t-s', t['color.surface']); st.style.setProperty('--t-x', t['color.text']); st.style.setProperty('--t-r', t['radius.md']); st.style.setProperty('--t-f', `"${t['font.heading']}",serif`);
    pre.textContent = JSON.stringify(t, null, 2); $$('.s-tok .bs button').forEach(b => { b.classList.toggle('on', b.dataset.b === k); b.setAttribute('aria-pressed', b.dataset.b === k); }); };
  $$('.s-tok .bs button').forEach(b => b.addEventListener('click', () => ap(b.dataset.b))); ap('a');
})();

