/* ---------- Counts, jump links, search & section filter ---------- */
/* Catalogue view: a card in the grid is short, with a working demo; a click on its name opens it in full (24-catalogue.js). Compare and Tools are views of their own. */
const CAT = true;
/* the section of a card, also while the card is open in the dialog */
const SEC_OF = new Map($$('article.demo').map(a => [a, a.closest('section')])), secOf = a => SEC_OF.get(a);
const LBL = { styles: 'visual styles', layouts: 'layouts', navigation: 'navigation patterns', interaction: 'components & UX patterns', ai: 'AI patterns', honest: 'honest data', charts: 'charts', laws: 'UX laws', access: 'accessibility & motion', approaches: 'process & methods' };
const secs = $$('section.group'); let total = 0;
const collections = secs.filter(s => LBL[s.id]); collections.forEach(s => { total += $$('article.demo', s).length; });
$$('nav.index button[data-f]').forEach(b => { const s = collections.find(x => x.id === b.dataset.f); if (s) b.insertAdjacentHTML('beforeend', `<span class="kn">${$$('article.demo', s).length}</span>`); });
secs.forEach(s => { const j = $('.jump', s); if (j) j.innerHTML = $$('article.demo', s).map(a => `<a href="#${a.id}">${$('h3', a).firstChild.textContent.trim()}</a>`).join(''); });
const qi = $('#q'), res = $('#res'), nores = $('#nores'); let filt = 'all';
/* Search reads each card's own words (title, description, good for, watch out, seen in), not the text inside its demo.
   Title matches rank above description matches; words match from their start; one typo is forgiven in longer words; a few other names are known.
   SYN widens a search word to related words (search only). Other names for a pattern live in AKA below; SYN gets those names from it too. */
/* The ranking code between the "ranking: start" and "ranking: end" comments also runs in skills/kindofui/scripts/kindofui.cjs (scripts/agent-tool.cjs copies it).
   It must not touch the page: it uses only IDX, AKA_KEYS, SAY and the names list. 26-names-search.js has two more such parts. */
/* ranking: start */
const SYN = { __proto__: null,   /* a visitor may type "constructor" */ 'bottom sheet': ['drawer'], 'side sheet': ['drawer'], sheet: ['drawer'], spinner: ['loader', 'spinner'], loading: ['loading', 'loader', 'skeleton'], 'dark mode': ['dark'], select: ['dropdown', 'select'], toggle: ['switch', 'toggle'], wizard: ['stepper'], slider: ['carousel', 'slider'], 'command palette': ['command'], otp: ['otp'], '2fa': ['verification'], login: ['login', 'sign'], signin: ['login', 'sign'], 'sign in': ['login', 'sign in'], a11y: ['accessibility'], swr: ['last known'], 'stale while revalidate': ['last known'], cls: ['layout shift'], 'layout shift': ['reserve space', 'layout shift'] };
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
  abtest: { 'a/b testing': ['split testing'] },
  button: { button: ['push button', 'call to action'] },
  link: { link: ['hyperlink', 'anchor'] },
  textinput: { 'text input': ['text field', 'text box'] },
  textarea: { textarea: ['multi-line text field', 'comment box'] },
  checkbox: { checkbox: ['tick box'] },
  radio: { 'radio buttons': ['option buttons', 'radio group'] },
  switch: { switch: ['toggle switch'] },
  select: { select: ['drop-down list', 'picklist'] },
  datepicker: { 'date picker': ['calendar picker', 'date field'] },
  fileupload: { 'file upload': ['file picker', 'drop zone'] },
  formlayout: { 'form layout': ['form design', 'field group'] },
  tagchip: { tag: ['keyword label'], chip: ['filter chip', 'pill'] },
  badge: { badge: ['status label', 'notification count', 'lozenge'] },
  avatar: { avatar: ['profile picture', 'user icon'] },
  list: { list: ['list group'], divider: ['separator', 'horizontal rule'] },
  image: { image: ['picture'] },
  treeview: { 'tree view': ['file tree', 'folder tree'] },
  toolbar: { toolbar: ['action bar', 'tool strip'] },
  splitbtn: { 'split button': ['combo button'] },
  numstep: { 'number stepper': ['number input', 'spinbutton', 'quantity selector'] },
  taginput: { 'tag input': ['token field', 'chips input'] },
  tour: { 'product tour': ['walkthrough', 'guided tour'] },
  scrim: { backdrop: ['overlay'] },
  bubblemenu: { 'selection toolbar': ['bubble menu', 'floating toolbar', 'mini toolbar'] },
  modelpicker: { 'model picker': ['model selector', 'model switcher'] },
  aicontext: { context: ['context window'] },
  aisteps: { 'thinking and steps shown': ['chain of thought', 'reasoning trace'] },
  regenerate: { 'regenerate and refine': ['retry with variations', 'response versions'] },
  aifeedback: { 'feedback on an answer': ['response rating', 'thumbs up and thumbs down'] },
  agentplan: { 'agent plan and progress': ['agent to-do list', 'task list'] },
  approve: { 'approve before the ai acts': ['human in the loop', 'permission prompt'] },
  ailimits: { 'limits and ai errors': ['rate limit', 'usage limit', 'quota'] },
  handover: { 'hand over to a person': ['human handoff', 'live agent transfer', 'escalation'] },
  aiaccess: { 'connect an app to the ai': ['connector', 'app integration', 'account linking', 'app permissions'] },
  aischedule: { 'scheduled task for the ai': ['recurring task', 'scheduled prompt', 'automation'] },
  aibackground: { 'background task that reports back': ['asynchronous agent', 'long-running task', 'background agent'] },
  aishare: { 'share a chat with a link': ['shared link', 'public link', 'chat snapshot'] },
  airules: { 'custom instructions': ['personal instructions', 'system prompt', 'response preferences'] },
  aiimage: { 'change one part of a picture': ['inpainting', 'region edit', 'generative fill'] },
  aisure: { 'how sure the ai is': ['confidence indicator', 'confidence score', 'uncertainty'] },
  aimemory: { 'what the assistant remembers': ['ai memory', 'saved memories', 'personalization'] },
  editbranch: { 'edit an earlier message': ['conversation branching', 'fork a chat', 'edit and resend'] },
  toolcall: { 'tool call with input and result': ['function call', 'tool use', 'API call in chat'] },
  agentundo: { 'activity log with undo': ['action history', 'audit log', 'audit trail'] },
  chathistory: { 'chat history and search': ['past conversations', 'conversation list', 'thread list'] },
  sidedoc: { 'document beside the chat': ['chat canvas', 'artifact panel'] },
  suggestedit: { 'suggested changes in the text': ['tracked changes', 'suggestion mode', 'redline'] },
  compareanswers: { 'compare two answers': ['side-by-side answers', 'a or b answer', 'response comparison'] },
  listbuilder: { 'list builder': ['dual list', 'dual listbox', 'transfer list', 'shuttle'] },
  bottomsheet: { 'bottom sheet': ['modal bottom sheet', 'partial bottom sheet'] },
  banner: { 'banner': ['site alert', 'global alert', 'announcement banner'] },
  pullquote: { 'pull quote': ['lift-out pull quote'] },
  splitter: { 'window splitter': ['paned window', 'resize handle'] },
  anchorpick: { 'anchor selector': ['position picker', 'reference point locator'] },
  columnview: { 'column view': ['miller columns'] },
  onepage: { 'one-page site': ['one-page website', 'single-page website'] },
  hovercard: { 'hover card': ['hoverbox', 'preview card'] },
  timepicker: { 'time picker': ['time field'] },
  calendar: { 'calendar view': ['month view', 'event calendar'] },
  gallery: { 'image gallery': ['gallery', 'photo gallery'] },
  comments: { 'comments thread': ['comments section', 'conversation threading', 'threaded comments'] },
  inlineedit: { 'inline edit': ['edit in place', 'click to edit'] },
  cookies: { 'cookie banner': ['cookie consent', 'cookie notice'] },
  mediaplayer: { 'media player': ['audio player', 'video player'] },
  timelimit: { 'time limit warning': ['timeout warning', 'timeout modal', 'session timeout'] },
  caret: { 'text cursor': ['insertion point'] },
  missingvalue: { 'missing value': ['missing data', 'null value', 'data gap'] },
  cutlist: { 'results count': ['record count', 'showing x of y', 'truncated list'] },
  tabletotal: { 'table total': ['total row', 'summary row', 'grand total', 'subtotal'] },
  emptyreason: { 'none, unknown or not applicable': ['N/A', 'empty cell', 'missing data code'] },
  smallbase: { 'percentage with its base': ['base size', 'sample size', 'small sample'] },
  estimate: { 'estimated value': ['approximate value', 'estimated reading'] },
  staledata: { 'stale data mark': ['out-of-date data', 'data freshness', 'last updated time'] },
  zerobase: { 'bar chart from zero': ['zero baseline', 'truncated axis', 'broken axis'] },
  /* Charts A */
  aero: { 'windows aero': ['aero glass'] },
  frutiger: { 'frutiger aero': ['web 2.0 gloss'] },
  vernacular: { 'vernacular web': ['amateur web'] },
  barchart: { 'bar chart': ['bar graph', 'column chart', 'clustered bar chart', 'grouped bar chart'] },
  linechart: { 'line chart': ['line graph'] },
  stackedbar: { 'stacked bar chart': ['stacked column chart'] },
  scatter: { 'scatter plot': ['scatter chart', 'bubble chart'] },
  histogram: { histogram: ['histogram chart'] },
  bulletchart: { 'bullet chart': ['bullet graph'] },
  heatmap: { 'heat map': ['heatmap'] },
  smallmultiples: { 'small multiples': ['trellis chart', 'panel chart'] },
  /* Charts B */
  boxplot: { 'box plot': ['box and whisker chart'] },
  funnel: { 'funnel chart': ['conversion funnel'] },
  waterfall: { 'waterfall chart': ['bridge chart'] },
  treemap: { treemap: ['treemap chart'] },
  candlestick: { 'candlestick chart': ['stock chart', 'OHLC chart'] },
  slopechart: { 'slope chart': ['slope graph'] },
  forecast: { 'forecast with a range': ['fan chart', 'prediction interval'] },
  twoaxes: { 'two measures, one time line': ['dual-axis chart', 'secondary axis', 'indexed chart'] },
  charttable: { 'chart with a table view': ['accessible chart'] },
  cogload: { 'cognitive load': ['cognitive load theory'] },
  choiceoverload: { 'choice overload': ['overchoice'] },
  peakend: { 'peak-end rule': ['peak-end effect'] },
  serialpos: { 'serial position effect': ['primacy and recency effects'] },
  goalgradient: { 'goal-gradient effect': ['goal-gradient hypothesis'] },
  postel: { "postel's law": ['robustness principle'] },
  parkinson: { "parkinson's law": ["Parkinson's first law"] }
};
const akaNames = id => Object.values(AKA[id] || {}).flat();
const akaKey = t => norm(t).replace(/[^a-z0-9]+/g, '');
Object.values(AKA).forEach(g => Object.entries(g).forEach(([p, names]) => names.forEach(n => { n = norm(n);
  new Set([n, n.replace(/-/g, ' '), n.replace(/[\s-]+/g, '')]).forEach(k => { SYN[k] = [...new Set([...(SYN[k] || []), p])]; }); })));
/* ranking: end */
$$('article.demo').forEach(a => { const m = $('.meta', a), u = UA[a.id] || [], v = AKA[a.id];
  /* "Limits and misuse", the optional third note in UA, joins the card's Good for / Watch out line */
  const ua = $('.ua', m); if (u[2] && ua && !$('.ua-lim', ua)) ua.insertAdjacentHTML('beforeend', `<span class="ua-lim"><b>Limits and misuse:</b> ${u[2]}.</span>`);
  if (v && !$('.kx-aka', m)) { const p = document.createElement('p'), g = Object.entries(v); p.className = 'kx-aka';
    p.innerHTML = '<b>Also called:</b> ' + (g.length === 1 ? g[0][1].join(', ') : g.map(([k, n]) => n.join(', ') + ' (' + k + ')').join('; '));
    $('p:not(.seen):not(.ua)', m).after(p); } });   /* after the description, which stays the first plain paragraph that search, prompts and export read */
const AKA_KEYS = new Map($$('article.demo').map(a => [a, akaNames(a.id).map(akaKey)]));
const IDX = new Map($$('article.demo').map(a => { const m = $('.meta', a), u = UA[a.id] || [];
  return [a, [[$('h3', m).textContent, 10], [($('p:not(.seen):not(.ua)', m) || {}).textContent || '', 3], [u.join(' '), 2], [($('.seen', m) || {}).textContent || '', 1], [akaNames(a.id).join(', '), 10]].map(([t, w]) => { t = norm(t); return { t, w, words: t.split(/[^a-z0-9]+/).filter(Boolean) }; })]; }));
/* ranking: start */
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
/* ---------- Finder: plain-words search. Cards that match every word keep the order that score() gives them. Next to that, each card is ranked on its everyday phrases
   (SAY, search only, never shown), its names and its text: rare words count more, filler words do not count, and no word is required.
   findCards(v, pool) gives { rank: Map(card -> place), sure, why(card) }. A weak best match is "not sure", which the page says. ---------- */
const FILL = new Set(('a an the this that these those it its is are was were be been being am i im ive me my we our you your he she they them their there here what whats which who whom whose how when where why do does did doing done can could would should will shall may might must have has had having ' +
  'of in on at to for from by with into onto as and or but if so than then not no nor just like kind sort type some any all each every one ones thing things stuff something someone somewhere name names named call called calls term word ui ux element elements component components control widget pattern patterns interface website websites site web app apps page pages design ' +
  'want need looking look looks find know mean means get gets got give use used using uses user users make makes made see seen show shows called sometimes usually often very really also about etc eg ie vs please help trying try s t re ve ll d').split(' '));
/* each word is worked out once: the search indexes meet the same words thousands of times */
const once = f => { const m = new Map(); return w => { let r = m.get(w); if (r === undefined) m.set(w, r = f(w)); return r; }; };
const stem = once(w => { if (w.length < 4) return w; let s = w.replace(/(ies)$/, 'y').replace(/(sses|shes|ches|xes)$/, m => m.slice(0, -2)); if (s === w) s = w.replace(/([^s])s$/, '$1');
  const b = s.replace(/(ing|ed)$/, ''); if (b !== s && b.length >= 3 && /[aeiouy]/.test(b)) s = b.replace(/([b-df-hj-km-np-rtv-z])\1$/, '$1'); return s.length > 4 ? s.replace(/e$/, '') : s; });
/* British and American spelling count as one word */
const spell = once(w => w.replace(/^grey/, 'gray').replace(/^colour/, 'color').replace(/^behaviour/, 'behavior').replace(/^centre/, 'center').replace(/(.{4})is(e|es|ed|ing|ation)$/, (m, a, b) => /^(prom|prec|surpr|exerc|adv|rev|comprom|superv|no|ra)/.test(w) ? m : a + 'iz' + b));
const toks = t => norm(t).replace(/['\u2019]/g, '').split(/[^a-z0-9]+/).filter(Boolean).map(spell);
let FX = null;
function finderIndex() { if (FX) return FX; const post = new Map(), cards = [...IDX.keys()];
  const add = (a, w, wt, p) => { if (!w) return; let m = post.get(w); if (!m) post.set(w, m = new Map()); let e = m.get(a); if (!e) m.set(a, e = { wt: 0, ph: new Set() }); e.wt = Math.max(e.wt, wt); if (p !== undefined) e.ph.add(p); };
  const len = new Map();
  cards.forEach(a => { const [title, desc, note, seen, aka] = IDX.get(a), say = [title.t, ...akaNames(a.id), ...(SAY[a.id] || '').split('|')].filter(x => x && x[0] !== '+');
    len.set(a, say.map((s, p) => { const ws = new Set(toks(s).filter(w => !FILL.has(w)).map(stem)); ws.forEach(w => add(a, w, p ? 1 : 1.3, p)); return ws.size; }));
    toks(aka.t).forEach(w => add(a, FILL.has(w) ? '' : stem(w), 1.3)); toks(desc.t).forEach(w => add(a, FILL.has(w) ? '' : stem(w), .6)); toks(note.t).forEach(w => add(a, FILL.has(w) ? '' : stem(w), .35)); toks(seen.t).forEach(w => add(a, FILL.has(w) ? '' : stem(w), .2)); });
  return FX = { post, len, n: cards.length, vocab: [...post.keys()] }; }
let lastFind = null;
function findCards(v, pool) { const key = norm(v).trim(); if (lastFind && lastFind.key === key && lastFind.pool === pool) return lastFind.out;
  const all = [...IDX.keys()].filter(a => !pool || pool(a)), full = new Map(); all.forEach(a => { const s = score(a, v); if (s > 0) full.set(a, s); });
  const { post, len, n, vocab } = finderIndex(), raw = [...new Set(toks(v))], words = raw.filter(w => !FILL.has(w) && (w.length > 1 || /\d/.test(w)));
  /* each query word becomes the index words it can stand for: the same stem, a longer word it starts, or one typo away */
  const q = words.map(w => { const s = stem(w); let hit = post.has(s) ? [[s, 1]] : []; if (w.length >= 4) vocab.forEach(x => { if (x !== s && x.length > s.length && x.startsWith(s) && x.length - s.length <= 4) hit.push([x, .7]); });
    if (!hit.length && w.length >= 5) hit = vocab.filter(x => x.length >= 4 && near(x, s)).map(x => [x, .6]);
    const df = new Set(hit.filter(h => h[1] === 1 || !post.has(s)).flatMap(([x]) => [...post.get(x).keys()])).size; return { w, hit, idf: Math.log(1 + n / (df || .5)) }; });
  const mass = q.reduce((s, x) => s + x.idf, 0), res = new Map();
  all.forEach(a => { let sum = 0, cov = 0; const why = [], ph = new Map();
    q.forEach(x => { let best = 0; const seen = new Map(); x.hit.forEach(([h, k]) => { const e = post.get(h).get(a); if (!e) return; best = Math.max(best, e.wt * k); e.ph.forEach(p => seen.set(p, Math.max(seen.get(p) || 0, k))); });
      if (best) { sum += best * x.idf; cov += x.idf; why.push(x.w); } seen.forEach((k, p) => ph.set(p, (ph.get(p) || [0, 0]).map((y, i) => y + (i ? 1 : k * x.idf)))); });
    if (!sum) return; let one = 0; ph.forEach(([m, c], p) => { one = Math.max(one, m * (c > 1 || len.get(a)[p] === 1 ? 1 : .4) * (.6 + .4 * Math.min(1, c / len.get(a)[p]))); });   /* one phrase that holds many of the words beats words spread over the card */
    res.set(a, { s: (sum * 2 + one) / mass, cov: cov / mass, why }); });
  const plain = [...res].sort((x, y) => y[1].s - x[1].s), top = plain.length ? plain[0][1] : null;
  /* Cards that match every word come first when the query is short. A longer description is ranked by its everyday phrases, and cards that match every word get a push. */
  const key2 = a => { const r = res.get(a), f = full.get(a) || 0; return (r ? r.s : 0) + (f ? Math.min(f, 30 + 10 * words.length) / (words.length > 2 ? 40 * words.length : 8) : 0); };
  const keep = new Set(full.keys()); plain.forEach(([a, r], i) => { if (i < 9 && r.s >= top.s * .45 && (r.cov >= .75 || !full.size)) keep.add(a); });
  const order = [...keep].sort((x, y) => key2(y) - key2(x));
  const b = order.length ? res.get(order[0]) : null, sure = full.size > 0 || !!(b && b.cov >= .6 && b.s >= 1.4);
  const out = { rank: new Map(order.map((a, i) => [a, i + 1])), sure, why: a => (res.get(a) || { why: [] }).why };
  lastFind = { key, pool, out }; return out; }
/* ranking: end */
/* The line above the results, and the matched words on each card */
const fHead = document.createElement('h2'); fHead.className = 'kx-found'; fHead.hidden = true; $('#main').insertBefore(fHead, nores);
function paintFound(v, f) { const list = f ? [...f.rank.keys()].filter(a => !a.hidden) : []; fHead.hidden = !list.length; $$('.kx-why').forEach(x => x.remove());
  list.sort((x, y) => f.rank.get(x) - f.rank.get(y));
  const typed = new Map(norm(v).split(/[^a-z0-9']+/).filter(Boolean).map(x => [toks(x)[0], x]));   /* show the words as the person typed them */
  if (list.length) fHead.textContent = f.sure ? (list.length === 1 ? 'Best match' : 'Best matches first') : 'Not sure. These are the closest.';
  list.forEach(a => { const w = f.why(a), m = $('.meta', a);
    if (w.length) { const p = document.createElement('div'); p.className = 'kx-why'; p.textContent = 'Matches: ' + w.map(x => typed.get(x) || x).join(', '); m.insertBefore(p, m.children[1] || null); }
  });
  compactRows(); return list; }
/* Phones: a result is a short row (small live demo, name, matched words) */
const slim = matchMedia('(max-width: 700px)');
function compactRows() { const on = CAT && slim.matches && !!qi.value.trim(); $$('article.demo').forEach(a => { const row = on && !a.hidden && !a.closest('dialog'); a.classList.toggle('kx-slim', row); if (CAT) $('.stage', a).inert = row; }); }
slim.addEventListener('change', compactRows);
const kField = qi.closest('.kh-field'), kCount = $('#kh-count'), kClear = $('#kh-clear');
function syncSearchUi(v, shown) {
  rankSections(v); kField.classList.toggle('has-q', !!v); kClear.hidden = !v; kCount.hidden = !v; kCount.textContent = shown === 1 ? '1 card' : shown + ' cards';
  $$('.jump a').forEach(l => { const t = document.getElementById(l.getAttribute('href').slice(1)); l.hidden = !!(t && t.hidden); });
}
function applyFilter() { const v = qi.value.trim(), f = v ? findCards(v) : null; let shown = 0;
  secs.forEach(s => { const inF = filt === s.id || (filt === 'all' && !(CAT && (s.id === 'compare' || s.id === 'tools')));
    if (s.id === 'compare' || s.id === 'tools') { s.hidden = !inF || !!v; return; }
    let n = 0; $$('article.demo', s).forEach(a => { const ok = inF && (!f || f.rank.has(a)); a.hidden = !ok; a.style.order = f && ok ? String(f.rank.get(a)) : ''; if (ok) n++; }); s.hidden = n === 0; shown += n; });
  res.textContent = !v && (filt === 'compare' || filt === 'tools') ? '' : (v || filt !== 'all') ? `${shown} of ${total}` : `${total} cards`; nores.hidden = shown > 0 || !$('#compare').hidden || !$('#tools').hidden; syncSearchUi(v, shown); sayFound(f, paintFound(v, f)); }
/* Screen readers hear the best three names: the cards are in page order in the code, the ranking is only visual */
function sayFound(f, list) { if (list.length) res.textContent += `. ${f.sure ? 'Best' : 'Not sure. Closest'}: ${list.slice(0, 3).map(a => $('h3', a).firstChild.textContent.trim()).join(', ')}`; }
/* While searching, main is one flat grid (CSS .wrap.searching), so a card's place is its rank and not its section */
function rankSections(v) { $('.wrap').classList.toggle('searching', !!v); }
qi.addEventListener('input', () => applyFilter());   /* later files put more work around applyFilter: this one listener runs all of it, once for each key */
$$('nav.index button').forEach(b => b.addEventListener('click', () => { filt = b.dataset.f; $$('nav.index button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); applyFilter();
  const t = qi.value.trim() ? $('#content') : filt === 'all' || (CAT && (filt === 'compare' || filt === 'tools')) ? $('header.top') : document.getElementById(filt); if (t) t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }));
applyFilter();

