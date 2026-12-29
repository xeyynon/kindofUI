/* ---------- Catalogue: short cards with working demos in the grid, one card opens in full ---------- */
/* The card itself moves into the dialog and back, so ids, listeners and the state of the demo stay as they are. Demos also work in the grid;
   only the small search rows on phones are still, and a tap anywhere on the row opens the card. The address gets #id, so Back closes the card and a link can open it. */
const detail = document.createElement('dialog'); detail.className = 'kx-detail'; detail.setAttribute('aria-labelledby', 'kx-detail-t');
detail.innerHTML = '<div class="kx-dbar"><h2 id="kx-detail-t" class="kh-sr"></h2><button type="button" data-step="-1">Previous</button><button type="button" data-step="1">Next</button><a>Open as a page</a><button type="button" class="kx-close">Close</button></div>';
let shownCard = null, gap = null, pushed = false, wasHidden = false, walk = [];
const cardName = a => $('h3', a).firstChild.textContent.trim();
/* a browser sets scrolling parts back to the start when their card moves, so the last place is kept and put back */
const places = new WeakMap();
document.addEventListener('scroll', e => { const x = e.target; if (x.closest && x.closest('.stage') && x.offsetHeight) places.set(x, [x.scrollLeft, x.scrollTop]); }, { capture: true, passive: true });
const keepPlaces = a => $$('.stage, .stage *', a).forEach(x => { const p = places.get(x); if (p) x.scrollTo({ left: p[0], top: p[1], behavior: 'instant' }); });
function putBack() { if (!shownCard) return null; const a = shownCard; shownCard = null; breakOn(a, false); stateOn(a, false); a.hidden = wasHidden; gap.replaceWith(a); gap = null; keepPlaces(a); return a; }
function openCard(a, how) { if (!a || a === shownCard) return;
  if (!shownCard) walk = $$('article.demo').filter(x => !x.hidden && !x.closest('section').hidden).sort((x, y) => (+x.style.order || 0) - (+y.style.order || 0));
  const first = !shownCard; putBack();
  wasHidden = a.hidden; gap = document.createElement('div'); gap.className = 'kx-gap'; gap.style.height = a.offsetHeight + 'px'; gap.style.order = a.style.order; gap.hidden = a.hidden;
  a.before(gap); a.hidden = false; a.classList.remove('kx-slim'); detail.append(a); shownCard = a; $('.stage', a).inert = false; stateOn(a, true); breakOn(a, true);
  $('#kx-detail-t').textContent = cardName(a); $('a', detail).href = /^http/.test(location.protocol) ? '/patterns/' + a.id : '#' + a.id;
  const i = walk.indexOf(a); $$('[data-step]', detail).forEach(b => { b.hidden = i < 0; b.disabled = !walk[i + +b.dataset.step]; });
  if (how === 'push' && first) { history.pushState(null, '', '#' + a.id); pushed = true; } else history.replaceState(null, '', '#' + a.id);
  if (!detail.open) detail.showModal(); keepPlaces(a); detail.scrollTop = 0; dispatchEvent(new Event('resize')); }
function stepCard(d) { const n = walk[walk.indexOf(shownCard) + d]; if (n) { openCard(n); const b = $(`[data-step="${d}"]`, detail); if (b.disabled) $('.kx-close', detail).focus(); } }
function closeCard() { if (detail.open) detail.close(); }
if (CAT) {
  document.body.appendChild(detail);
  $$('article.demo').forEach(a => { const b = document.createElement('button'); b.type = 'button'; b.className = 'kx-hit'; b.setAttribute('aria-label', 'Open ' + cardName(a)); $('.meta', a).append(b); });
  /* WebKit loses presses on skipped cards: draw the ones near the screen (see 03-performance.css) */
  if (CSS.supports('hanging-punctuation', 'first')) { const near = new IntersectionObserver(l => l.forEach(x => x.target.classList.toggle('kx-near', x.isIntersecting)), { rootMargin: '700px 0px' }); $$('article.demo').forEach(a => near.observe(a)); }
  /* Code and prompt needs room: from the grid it opens the full card with the code panel open */
  $('#main').addEventListener('click', e => { const c = e.target.closest('.codebtn'); if (!c) return; e.stopPropagation(); openCard(c.closest('article.demo'), 'push'); if (c.getAttribute('aria-expanded') !== 'true') c.click(); c.focus(); }, true);
  $('#main').addEventListener('click', e => { const b = e.target.closest('.kx-hit'); if (b) openCard(b.closest('article.demo'), 'push'); });
  detail.addEventListener('click', e => { const s = e.target.closest('[data-step]'); if (s) stepCard(+s.dataset.step); else if (e.target === detail || e.target.closest('.kx-close')) closeCard(); });
  let byBack = false;
  detail.addEventListener('close', () => { const a = putBack(); if (!byBack) { if (pushed) history.back(); else history.replaceState(null, '', location.pathname + location.search); } pushed = false; byBack = false;
    if (a) { applyFilter(); const b = $('.kx-hit', a); if (!a.hidden && !a.closest('section').hidden) { b.scrollIntoView({ block: 'nearest' }); b.focus({ preventScroll: true }); } } });
  addEventListener('popstate', () => { const a = $$('article.demo').find(x => x.id === location.hash.slice(1)); if (a) { if (!detail.open) pushed = true; openCard(a); } else if (detail.open) { byBack = true; closeCard(); } });
  /* header views, and the example searches */
  const views = $$('.kx-views button'), wrap = $('.wrap'), syncView = () => { const v = filt === 'compare' || filt === 'tools' ? filt : 'all'; wrap.dataset.view = v; views.forEach(b => { if (b.dataset.view === v) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }); };
  views.forEach(b => b.addEventListener('click', () => $(`nav.index button[data-f="${b.dataset.view}"]`).click()));
  const base = applyFilter; applyFilter = function () { base(); syncView(); }; syncView();
  $('#kx-try').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; qi.value = b.textContent; qi.dispatchEvent(new Event('input', { bubbles: true })); qi.focus(); });
  if (qi.value.trim()) compactRows();
}
