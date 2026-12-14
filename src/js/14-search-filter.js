/* ---------- Counts, jump links, search & section filter ---------- */
const LBL = { styles: 'visual styles', layouts: 'layouts', navigation: 'navigation patterns', interaction: 'components & UX patterns', ai: 'AI patterns', laws: 'UX laws', access: 'accessibility & motion', approaches: 'process & methods' };
const secs = $$('section.group'); let total = 0;
const collections = secs.filter(s => LBL[s.id]); collections.forEach(s => { total += $$('article.demo', s).length; });
$$('nav.index button[data-f]').forEach(b => { const s = collections.find(x => x.id === b.dataset.f); if (s) b.insertAdjacentHTML('beforeend', `<span class="kn">${$$('article.demo', s).length}</span>`); });
secs.forEach(s => { const j = $('.jump', s); if (j) j.innerHTML = $$('article.demo', s).map(a => `<a href="#${a.id}">${$('h3', a).firstChild.textContent.trim()}</a>`).join(''); });
const qi = $('#q'), res = $('#res'), nores = $('#nores'); let filt = 'all';
/* Search reads each card's own words (title, description, good for, watch out, seen in), not the text inside its demo.
   Title matches rank above description matches; words match from their start; one typo is forgiven in longer words; a few other names are known. */
const SYN = { snackbar: ['toast'], popup: ['modal'], 'pop up': ['modal'], dialog: ['modal'], lightbox: ['modal'], 'bottom sheet': ['drawer'], 'side sheet': ['drawer'], sheet: ['drawer'], burger: ['hamburger'], spinner: ['loader', 'spinner'], loading: ['loading', 'loader', 'skeleton'], 'dark mode': ['dark'], typeahead: ['autocomplete'], combobox: ['autocomplete'], select: ['dropdown', 'select'], toggle: ['switch', 'toggle'], wizard: ['stepper'], slider: ['carousel', 'slider'], 'command palette': ['command'], otp: ['otp'], '2fa': ['verification'], login: ['login', 'sign'], signin: ['login', 'sign'], 'sign in': ['login', 'sign in'], a11y: ['accessibility'], swr: ['last known'], 'stale while revalidate': ['last known'], cls: ['layout shift'], 'layout shift': ['reserve space', 'layout shift'] };
const norm = t => String(t).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/&amp;|&/g, ' and ');
const IDX = new Map($$('article.demo').map(a => { const m = $('.meta', a), u = UA[a.id] || [];
  return [a, [[$('h3', m).textContent, 10], [($('p:not(.seen):not(.ua)', m) || {}).textContent || '', 3], [u.join(' '), 2], [($('.seen', m) || {}).textContent || '', 1]].map(([t, w]) => { t = norm(t); return { t, w, words: t.split(/[^a-z0-9]+/).filter(Boolean) }; })]; }));
const near = (w, q) => { if (Math.abs(w.length - q.length) > 1) return false; let i = 0, j = 0, e = 0; while (i < w.length && j < q.length) { if (w[i] === q[j]) { i++; j++; continue; } if (w.length === q.length && w[i] === q[j + 1] && w[i + 1] === q[j]) { if (++e > 1) return false; i += 2; j += 2; continue; } if (++e > 1) return false; if (w.length > q.length) i++; else if (q.length > w.length) j++; else { i++; j++; } } return e + (w.length - i) + (q.length - j) <= 1; };
const scoreOne = (F, q) => { let total = 0; for (const tk of q.split(/\s+/).filter(Boolean)) { let best = 0; for (const o of [tk, ...(SYN[tk] || [])]) for (const f of F) {
    if (o.includes(' ') ? f.t.includes(o) : f.words.some(w => w.startsWith(o))) best = Math.max(best, f.w);
    else if (o.length >= 6 && f.words.some(w => near(w, o) || (w.length > o.length && near(w.slice(0, o.length), o)))) best = Math.max(best, f.w / 2); }
  if (!best) return 0; total += best; } if (F[0].t.includes(q)) total += 20; return total; };
function score(a, q) { q = norm(q).trim(); if (!q) return 1; const F = IDX.get(a); return Math.max(scoreOne(F, q), ...(SYN[q] || []).map(x => scoreOne(F, x))); }
const kField = qi.closest('.kh-field'), kCount = $('#kh-count'), kClear = $('#kh-clear');
function syncSearchUi(v, shown) {
  rankSections(v); kField.classList.toggle('has-q', !!v); kClear.hidden = !v; kCount.hidden = !v; kCount.textContent = shown === 1 ? '1 result' : shown + ' results';
  $$('.jump a').forEach(l => { const t = document.getElementById(l.getAttribute('href').slice(1)); l.hidden = !!(t && t.hidden); });
}
function applyFilter() { const v = qi.value.trim(); let shown = 0;
  secs.forEach(s => { const inF = filt === 'all' || filt === s.id;
    if (s.id === 'compare' || s.id === 'tools') { s.hidden = !inF || !!v; return; }
    let n = 0; $$('article.demo', s).forEach(a => { const sc = v ? score(a, v) : 1, ok = inF && sc > 0; a.hidden = !ok; a.style.order = v && ok ? String(-Math.round(sc * 10)) : ''; if (ok) n++; }); s.hidden = n === 0; shown += n; });
  res.textContent = !v && (filt === 'compare' || filt === 'tools') ? '' : (v || filt !== 'all') ? `${shown} of ${total}` : `${total} entries`; nores.hidden = shown > 0 || !$('#compare').hidden || !$('#tools').hidden; syncSearchUi(v, shown); }
function rankSections(v) { const w = $('.wrap'); w.classList.toggle('searching', !!v);
  secs.forEach(s => { const best = v ? Math.max(0, ...$$('article.demo', s).filter(a => !a.hidden).map(a => -(+a.style.order || 0))) : 0; s.style.order = v && best ? String(100000 - best) : v ? '100000' : ''; }); }
qi.addEventListener('input', applyFilter);
$$('nav.index button').forEach(b => b.addEventListener('click', () => { filt = b.dataset.f; $$('nav.index button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); applyFilter();
  const t = filt === 'all' ? $('header.top') : document.getElementById(filt); if (t) t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }));
applyFilter();

