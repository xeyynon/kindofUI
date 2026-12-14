/* ---------- Methods ---------- */
if (Srt) $$('.s-cs .cl2').forEach(el => new Srt(el, { group: 'cs', animation: 150 }));
on('#fid-b', 'click', () => { $('#fid-p .v1').hidden = true; $('#fid-p .v2').hidden = false; });
on('#fid-x', 'click', () => { $('#fid-p .v2').hidden = true; $('#fid-p .v1').hidden = false; });
(() => { const T = { a: { 'color.primary': '#3557e0', 'color.surface': '#ffffff', 'color.text': '#1f2430', 'radius.md': '8px', 'font.heading': 'Bricolage Grotesque' }, b: { 'color.primary': '#e8590c', 'color.surface': '#fff8f1', 'color.text': '#3b1d0c', 'radius.md': '20px', 'font.heading': 'DM Serif Display' } };
  const st = $('#tok'), pre = $('#tok-j'); if (!st) return;
  const ap = k => { const t = T[k]; st.style.setProperty('--t-p', t['color.primary']); st.style.setProperty('--t-s', t['color.surface']); st.style.setProperty('--t-x', t['color.text']); st.style.setProperty('--t-r', t['radius.md']); st.style.setProperty('--t-f', `"${t['font.heading']}",serif`);
    pre.textContent = JSON.stringify(t, null, 2); $$('.s-tok .bs button').forEach(b => b.classList.toggle('on', b.dataset.b === k)); };
  $$('.s-tok .bs button').forEach(b => b.addEventListener('click', () => ap(b.dataset.b))); ap('a');
})();

