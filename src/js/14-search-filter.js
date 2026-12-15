/* ---------- Counts, jump links, search & section filter ---------- */
const LBL = { styles: 'visual styles', layouts: 'layouts', navigation: 'navigation patterns', interaction: 'components & UX patterns', ai: 'AI patterns', laws: 'UX laws', access: 'accessibility & motion', approaches: 'process & methods' };
const secs = $$('section.group'); let total = 0;
const collections = secs.filter(s => LBL[s.id]); collections.forEach(s => { total += $$('article.demo', s).length; });
$$('nav.index button[data-f]').forEach(b => { const s = collections.find(x => x.id === b.dataset.f); if (s) b.insertAdjacentHTML('beforeend', `<span class="kn">${$$('article.demo', s).length}</span>`); });
secs.forEach(s => { const j = $('.jump', s); if (j) j.innerHTML = $$('article.demo', s).map(a => `<a href="#${a.id}">${$('h3', a).firstChild.textContent.trim()}</a>`).join(''); });
const qi = $('#q'), res = $('#res'), nores = $('#nores'); let filt = 'all';
/* Search reads each card's own words (title, description, good for, watch out, seen in), not the text inside its demo.
   Title matches rank above description matches; words match from their start; one typo is forgiven in longer words; a few other names are known.
   SYN widens a search word to related words (search only). Other names for a pattern live in AKA below; SYN gets those names from it too. */
const SYN = { 'bottom sheet': ['drawer'], 'side sheet': ['drawer'], sheet: ['drawer'], spinner: ['loader', 'spinner'], loading: ['loading', 'loader', 'skeleton'], 'dark mode': ['dark'], select: ['dropdown', 'select'], toggle: ['switch', 'toggle'], wizard: ['stepper'], slider: ['carousel', 'slider'], 'command palette': ['command'], otp: ['otp'], '2fa': ['verification'], login: ['login', 'sign'], signin: ['login', 'sign'], 'sign in': ['login', 'sign in'], a11y: ['accessibility'], swr: ['last known'], 'stale while revalidate': ['last known'], cls: ['layout shift'], 'layout shift': ['reserve space', 'layout shift'] };
const norm = t => String(t).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/&amp;|&/g, ' and ');
/* "Also called": other names in common use for a card's pattern (research T4: people know the look, not the name). Card id: { pattern: [its other names] }.
   One list for the visible line and for search, so they cannot disagree: a name here is searched as strongly as the card's title, "pop-up", "popup" and "pop up"
   count as the same name, and searching a name also finds cards that mention the pattern (as SYN did before). A card that shows two patterns says which one
   each name belongs to. Names already in the card's title are not repeated. */
const AKA = {
  modal: { modal: ['dialog', 'pop-up', 'lightbox'], toast: ['snackbar'] },
  autocomplete: { autocomplete: ['typeahead', 'combobox'] },
  hamburger: { hamburger: ['burger menu'] },
  sidebar: { sidebar: ['side navigation', 'navigation drawer'] },
  tabbar: { 'tab bar': ['bottom navigation'] },
  datatable: { 'data table': ['data grid'] },
  pulltorefresh: { 'pull to refresh': ['swipe to refresh'] },
  infinite: { 'infinite scroll': ['endless scroll'] },
  abtest: { 'a/b testing': ['split testing'] }
};
const akaNames = id => Object.values(AKA[id] || {}).flat();
const akaKey = t => norm(t).replace(/[^a-z0-9]+/g, '');
Object.values(AKA).forEach(g => Object.entries(g).forEach(([p, names]) => names.forEach(n => { n = norm(n);
  new Set([n, n.replace(/-/g, ' '), n.replace(/[\s-]+/g, '')]).forEach(k => { SYN[k] = [...new Set([...(SYN[k] || []), p])]; }); })));
$$('article.demo').forEach(a => { const m = $('.meta', a), u = UA[a.id] || [], v = AKA[a.id];
  /* "Limits and misuse", the optional third note in UA, joins the card's Good for / Watch out line */
  const ua = $('.ua', m); if (u[2] && ua && !$('.ua-lim', ua)) ua.insertAdjacentHTML('beforeend', `<span class="ua-lim"><b>Limits and misuse:</b> ${u[2]}.</span>`);
  if (v && !$('.kx-aka', m)) { const p = document.createElement('p'), g = Object.entries(v); p.className = 'kx-aka';
    p.innerHTML = '<b>Also called:</b> ' + (g.length === 1 ? g[0][1].join(', ') : g.map(([k, n]) => n.join(', ') + ' (' + k + ')').join('; '));
    $('p:not(.seen):not(.ua)', m).after(p); } });   /* after the description, which stays the first plain paragraph that search, prompts and export read */
const AKA_KEYS = new Map($$('article.demo').map(a => [a, akaNames(a.id).map(akaKey)]));
const IDX = new Map($$('article.demo').map(a => { const m = $('.meta', a), u = UA[a.id] || [];
  return [a, [[$('h3', m).textContent, 10], [($('p:not(.seen):not(.ua)', m) || {}).textContent || '', 3], [u.join(' '), 2], [($('.seen', m) || {}).textContent || '', 1], [akaNames(a.id).join(', '), 10]].map(([t, w]) => { t = norm(t); return { t, w, words: t.split(/[^a-z0-9]+/).filter(Boolean) }; })]; }));
const near = (w, q) => { if (Math.abs(w.length - q.length) > 1) return false; let i = 0, j = 0, e = 0; while (i < w.length && j < q.length) { if (w[i] === q[j]) { i++; j++; continue; } if (w.length === q.length && w[i] === q[j + 1] && w[i + 1] === q[j]) { if (++e > 1) return false; i += 2; j += 2; continue; } if (++e > 1) return false; if (w.length > q.length) i++; else if (q.length > w.length) j++; else { i++; j++; } } return e + (w.length - i) + (q.length - j) <= 1; };
/* A query word in the -ing, -ed or -es form also tries its stem ("browsing" finds "browse", "browses" or "browsed", whole words only, so "theming" does not match "them");
   a stem that ends in -at also finds the -ation noun ("validating" and "validates" find "validation"). Hyphens and slashes split words like spaces ("12-column").
   A one-letter word is dropped when the query has a longer word ("a/b test" searches "test"); a query of only one-letter words is searched as a phrase ("a/b").
   Round 10: the STE rewrite turned many -ing notes into plain verbs. */
const ING_STOP = ['them', 'thing', 'bring', 'king', 'ring', 'sing', 'wing', 'spr', 'str'];
const ingStems = t => { if (t.length < 6 || !/(ing|ed|es)$/.test(t)) return []; const s = t.replace(/(ing|ed|es)$/, ''); return (/([b-df-hj-np-tv-z])\1$/.test(s) ? [s, s.slice(0, -1)] : [s]); };
const scoreOne = (F, q) => { let total = 0; const all = q.split(/[\s\-\/]+/).filter(Boolean), tks = all.filter(t => t.length > 1 || /\d/.test(t));
  if (!tks.length) { for (const f of F) if (f.t.includes(q)) total = Math.max(total, f.w); return total && (F[0].t.includes(q) ? total + 20 : total); }
  for (const tk of tks) { let best = 0; for (const st of ingStems(tk)) { const ok = w => [...(ING_STOP.includes(st) ? [] : [st]), st + 'e', st + 's', st + 'es', st + 'ed', st + 'er', st + 'ers', ...(/at$/.test(st) ? [st + 'ion', st + 'ions'] : [])].includes(w); for (const f of F) if (f.words.some(ok)) best = Math.max(best, f.w); }
    /* the other way round: a query word that ends in -e also finds its -ing form ("debounce" finds "debouncing") and, for -ate, its -ation form */
    if (tk.length >= 5 && /e$/.test(tk)) { const b = tk.slice(0, -1), pre = [b + 'ing', ...(/ate$/.test(tk) ? [b + 'ion'] : [])]; for (const f of F) if (f.words.some(w => pre.some(x => w.startsWith(x)))) best = Math.max(best, f.w); }
    for (const o of [tk, ...(SYN[tk] || [])]) for (const f of F) {
    if (o.includes(' ') ? f.t.includes(o) : f.words.some(w => w.startsWith(o))) best = Math.max(best, f.w);
    else if (o.length >= 6 && f.words.some(w => near(w, o) || (w.length > o.length && near(w.slice(0, o.length), o)))) best = Math.max(best, f.w / 2); }
  if (!best) return 0; total += best; } if (F[0].t.includes(q)) total += 20; return total; };
/* the title bonus also counts when the title holds a query that has spaces or punctuation, from the start of a title word, with other spaces or punctuation ("ab test" in "A/B testing", "12 column" in "12-column grid") */
const TITLE_KEYS = new Map([...IDX].map(([a, F]) => [a, F[0].words.map((_, i) => F[0].words.slice(i).join(''))]));   /* from the start of each title word */
function score(a, q) { q = norm(q).trim(); if (!q) return 1; const F = IDX.get(a), k = akaKey(q); return Math.max(scoreOne(F, q), ...(SYN[q] || []).map(x => scoreOne(F, x))) + (k && AKA_KEYS.get(a).includes(k) ? 20 : 0) + (k.length >= 4 && /[^a-z0-9]/.test(q) && !F[0].t.includes(q) && TITLE_KEYS.get(a).some(t => t.startsWith(k)) ? 20 : 0); }
const kField = qi.closest('.kh-field'), kCount = $('#kh-count'), kClear = $('#kh-clear');
function syncSearchUi(v, shown) {
  rankSections(v); kField.classList.toggle('has-q', !!v); kClear.hidden = !v; kCount.hidden = !v; kCount.textContent = shown === 1 ? '1 card' : shown + ' cards';
  $$('.jump a').forEach(l => { const t = document.getElementById(l.getAttribute('href').slice(1)); l.hidden = !!(t && t.hidden); });
}
function applyFilter() { const v = qi.value.trim(); let shown = 0;
  secs.forEach(s => { const inF = filt === 'all' || filt === s.id;
    if (s.id === 'compare' || s.id === 'tools') { s.hidden = !inF || !!v; return; }
    let n = 0; $$('article.demo', s).forEach(a => { const sc = v ? score(a, v) : 1, ok = inF && sc > 0; a.hidden = !ok; a.style.order = v && ok ? String(-Math.round(sc * 10)) : ''; if (ok) n++; }); s.hidden = n === 0; shown += n; });
  res.textContent = !v && (filt === 'compare' || filt === 'tools') ? '' : (v || filt !== 'all') ? `${shown} of ${total}` : `${total} cards`; nores.hidden = shown > 0 || !$('#compare').hidden || !$('#tools').hidden; syncSearchUi(v, shown); }
function rankSections(v) { const w = $('.wrap'); w.classList.toggle('searching', !!v);
  secs.forEach(s => { const best = v ? Math.max(0, ...$$('article.demo', s).filter(a => !a.hidden).map(a => -(+a.style.order || 0))) : 0; s.style.order = v && best ? String(100000 - best) : v ? '100000' : ''; }); }
qi.addEventListener('input', applyFilter);
$$('nav.index button').forEach(b => b.addEventListener('click', () => { filt = b.dataset.f; $$('nav.index button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); applyFilter();
  const t = filt === 'all' ? $('header.top') : document.getElementById(filt); if (t) t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }));
applyFilter();

