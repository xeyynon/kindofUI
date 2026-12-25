/* ---------- Finding things and phones: header Saved, current section, chip lists, Compare side switch, Tools list, quiet off-screen demos ---------- */
(() => {
  const barBottom = () => Math.max($('.topbar').getBoundingClientRect().bottom, $('.kh-search').getBoundingClientRect().bottom);   /* on wide screens only the search field sticks */
  const nav = $('nav.index'), savedBtn = $('#kh-saved'), navSaved = $('nav.index button[data-f="saved"]'), note = $('#saved-note');
  // Saved lives in the header: its count is the confirmation that saving worked
  const syncSaved = () => { const n = +$('#saved-n').textContent || 0, on = navSaved.getAttribute('aria-pressed') === 'true'; savedBtn.setAttribute('aria-pressed', on); savedBtn.setAttribute('aria-label', `Saved cards, ${n}`);
    note.hidden = !on || !n; if (on && n) note.innerHTML = `${n} saved. <button type="button" data-brief>Build a brief from these</button>`; nav.dataset.mode = on ? 'saved' : (($('nav.index button.on') || {}).dataset || {}).f === 'all' ? 'all' : 'one'; };
  savedBtn.addEventListener('click', () => { (navSaved.getAttribute('aria-pressed') === 'true' ? $('nav.index button[data-f="all"]') : navSaved).click(); syncSaved(); if (navSaved.getAttribute('aria-pressed') === 'true') $('#content').scrollIntoView({ block: 'start' }); });
  new MutationObserver(syncSaved).observe($('#saved-n'), { childList: true, characterData: true, subtree: true });
  $$('nav.index button').forEach(b => b.addEventListener('click', () => setTimeout(syncSaved)));
  note.addEventListener('click', e => { if (!e.target.closest('[data-brief]')) return; $('nav.index button[data-f="tools"]').click(); const t = $('#tools'); t.removeAttribute('data-pick'); t._show('brief'); setTimeout(() => { t.scrollIntoView({ block: 'start' }); const tb = $('#tools-tabs button[data-tool="brief"]'); if (tb) tb.focus({ preventScroll: true }); }); });
  syncSaved();
  // search: clear buttons
  const clear = () => { qi.value = ''; qi.dispatchEvent(new Event('input', { bubbles: true })); qi.focus(); };
  $('#kh-clear').addEventListener('click', clear); $('#nores-clear').addEventListener('click', clear);
  // a new search from further down the page starts at its best match
  qi.addEventListener('input', () => { const c = $('#content'), top = barBottom(); if (qi.value.trim() && c.getBoundingClientRect().top < top) c.scrollIntoView({ block: 'start' }); spy(); });
  // the section bar marks where you are in "All", and keeps that label in view
  const groups = $$('section.group'); let cur = null;
  const mark = id => { if (id === cur) return; cur = id; $$('button', nav).forEach(b => b.classList.toggle('cur', nav.dataset.mode === 'all' && b.dataset.f === id));
    const b = $(`button[data-f="${id}"]`, nav); if (b && nav.dataset.mode === 'all') { const l = b.offsetLeft - nav.offsetLeft, r = l + b.offsetWidth; if (l < nav.scrollLeft || r > nav.scrollLeft + nav.clientWidth) nav.scrollTo({ left: Math.max(0, l - 24), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } };
  let tick = 0; const spy = () => { tick = 0; if (qi.value.trim()) return mark(null); const line = Math.max(barBottom() + 40, innerHeight * 0.35); let id = null; for (const g of groups) { if (g.hidden) continue; if (g.getBoundingClientRect().top <= line) id = g.id; } mark(id); };
  addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(spy); }, { passive: true }); spy();
  // phones: each chip list folds behind one button
  $$('section.group .jump').forEach(j => { const sec = j.closest('section'), n = $$('article.demo', sec).length, name = ({ styles: 'visual styles', layouts: 'layouts', navigation: 'navigation patterns', interaction: 'components', ai: 'AI patterns', honest: 'honest data patterns', charts: 'charts', laws: 'UX laws', access: 'accessibility topics', approaches: 'methods' })[sec.id] || 'entries';
    if (!n) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'jump-more'; b.setAttribute('aria-expanded', 'false');
    b.innerHTML = `All ${n} ${name}<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>`; j.before(b);
    b.addEventListener('click', () => { const open = !j.classList.contains('open'); j.classList.toggle('open', open); b.setAttribute('aria-expanded', open); }); });
  // phones: Compare shows one stage at a time, flipped in place
  const side = $('#cmp-side'), wrap = $('.cmpwrap');
  if (side && wrap) { const panes = $$('.cmpp', wrap), sels = ['#cmp-a', '#cmp-b'].map(x => $(x));
    const label = () => $$('button', side).forEach((b, i) => { $('b', b).textContent = sels[i].selectedOptions[0] ? sels[i].selectedOptions[0].textContent : ''; });
    sels.forEach(x => x.addEventListener('change', label)); label();
    side.addEventListener('click', e => { const b = e.target.closest('button[data-side]'); if (!b) return; wrap.dataset.side = b.dataset.side; $$('button', side).forEach(x => x.setAttribute('aria-pressed', x === b)); const p = panes[b.dataset.side === 'a' ? 0 : 1]; if (p._draw) p._draw(); }); }
  // phones: Tools start as a short list of four; choosing one opens it
  const tools = $('#tools');
  if (tools && matchMedia('(max-width: 700px)').matches && !new URLSearchParams(location.search).get('tool')) tools.dataset.pick = '';
  if (tools) $('#tools-tabs').addEventListener('click', e => { if (e.target.closest('button[data-tool]')) tools.removeAttribute('data-pick'); });
  // demos that scroll out of view stop animating until they come back
  const off = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('is-off', !e.isIntersecting)), { rootMargin: '200px 0px' });
  $$('.stage').forEach(st => off.observe(st));
})();

