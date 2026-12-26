/* ---------- The comparison pages, "X or Y?": links from the open card, from the list of guides and from the search.
   The words are only on the pages (src/guides/, scripts/guide-pages.cjs). The build stops when this list and that folder differ. One line: first card, second card, title. ---------- */
(() => {
  const GUIDE_PAGES = `
button link Button or link?
splitbtn dropdown Split button or dropdown menu?
select dropdown Select or dropdown menu?
textinput textarea Text input or textarea?
numstep textinput Number stepper or text input?
numstep rangeslider Number stepper or slider?
tagchip badge Tag, chip or badge?
toolbar bubblemenu Toolbar or selection toolbar?
checkbox tagchip Checkboxes or filter chips?
checkbox taginput Checkboxes or a tag input?
switch button Switch or button?
rangeslider radio Slider or radio buttons?
numstep select Number stepper or dropdown?
tooltip disclosure Tooltip or a "show more" part?
searchfirst facets Search or filters?
cmdk searchfirst Command palette or search box?
crumbs stepper Breadcrumbs or stepper?
stepper timeline Stepper or timeline?
toc sidebar Table of contents or sidebar?
tabs tabbar Tabs or bottom tab bar?
tabs stickynav Tabs or a navigation bar?
treeview accordion Tree view or accordion?
disclosure accordion Show more or accordion?
fab button Floating action button or normal button?
tabs facets Tabs or filters?
mega searchfirst Mega menu or search?
crumbs backbutton Breadcrumbs or a Back button?
toc accordion Table of contents or accordion?
carousel cards Carousel or grid of cards?
carousel shelf Carousel or horizontal scroll row?
masonry cards Masonry or card grid?
bento cards Bento grid or card grid?
listdetail datatable List and detail, or table?
kanban datatable Kanban board or table?
pricing datatable Pricing cards or comparison table?
parallax scrolly Parallax or scrollytelling?
empty errors Empty state or error?
tour tooltip Product tour or tooltip?
notifications badge Notification center or badge?
optimistic doublesubmit Show success at once or wait for the server?
lazyload image Lazy loading or a normal image?
inlinestatus notifications Toast or notification center?
lazyload skeleton Blurred preview or skeleton?
disclosure stepper Show more settings or a step-by-step wizard?
chat formlayout Chat or form?
aisteps agentplan Show the AI steps or show a plan?
approve modal AI approval or confirm dialog?
ratings aifeedback Stars or thumbs up and down?
streaming loaders Stream the answer or show a spinner?
voice promptbox Voice input or typing?
regenerate editbranch New answer or a changed question?
chat sidedoc Chat or a document beside the chat?
aimemory chathistory AI memory or chat history?
approve agentundo Should the AI ask first or offer undo?
glass liquidglass Glassmorphism or Liquid Glass?
neu clay Neumorphism or claymorphism?
flat material Flat design or Material Design?
flat minimal Flat design or minimalism?
neobrutal brutal Neo-brutalism or brutalism?
neon vaporwave Synthwave or vaporwave?
ios material iOS style or Material Design?
skeuo flat Skeuomorphism or flat design?
glass neu Glassmorphism or neumorphism?
designsystem tokens Design system or design tokens?
atomic designsystem Atomic design or a design system?
persona journey Persona or journey map?
cardsort ia Card sorting or sitemap?
hick choiceoverload Hick's law or choice overload?
datatable zerobase Table or bar chart?
missingvalue emptyreason No data or not applicable?
`;
  if (!/^http/.test(location.protocol)) return;
  const all = GUIDE_PAGES.trim().split(/\r?\n/).map(l => { const [a, b, ...t] = l.split(' '); return { a, b, t: t.join(' ') }; });
  const link = x => { const l = document.createElement('a'); l.href = '/guides/' + x.t.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''); l.textContent = x.t; return l; };
  const line = (c, words, xs) => { const p = document.createElement('p'), b = document.createElement('b'); p.className = c; b.textContent = words; p.append(b, ...xs.flatMap((x, i) => [i ? ', ' : ' ', link(x)])); return p; };
  /* the open card; the grid hides the line */
  $$('article.demo').forEach(a => { const xs = all.filter(x => x.a === a.id || x.b === a.id), after = $('.kx-deep', a) || $('.ua', a); if (xs.length && after) after.after(line('kx-vs', 'Compared side by side:', xs)); });
  /* the list of guides, and a link to one guide: /?tool=which&guide=overlay */
  const topics = $('.tl-topics'); if (topics) { const p = document.createElement('p'), l = document.createElement('a'); p.className = 'tl-vs'; l.href = '/guides/'; l.textContent = `${all.length} more guides compare two patterns side by side`; p.append(l); topics.after(p); }
  const which = ($('#tools') || {})._which, asked = which && new URLSearchParams(location.search).get('guide');
  if (asked && !which.open(asked)) { const flow = $('.tl-flow'), p = document.createElement('p'); p.className = 'tl-none'; p.textContent = 'This link names a guide that we do not have, so you see our first guide. You can pick another one from the list.'; flow.before(p);
    new MutationObserver((_, o) => { o.disconnect(); p.remove(); }).observe(flow, { childList: true }); }
  /* the search: "button or link", "link vs button", "button link". The words must name both sides */
  const key = t => toks(t).filter(w => !FILL.has(w)).map(stem), side = (id, t) => new Set(key([t, $('h3', document.getElementById(id)).firstChild.textContent, ...akaNames(id)].join(' ')));
  let sides = null; const found = v => { sides = sides || all.map(x => { const p = x.t.split(' or '), l = p.pop(); return [x, side(x.a, p.join(' ')), side(x.b, l)]; });
    const cut = v.split(/\s+(?:or|vs\.?|versus)\s+/i).map(key), w = cut.flat(), into = (q, s) => q.length && q.every(x => s.has(x));
    return sides.filter(([, a, b]) => cut.length === 2 ? into(cut[0], a) && into(cut[1], b) || into(cut[0], b) && into(cut[1], a)
      : w.length > 1 && w.every(x => a.has(x) || b.has(x)) && w.some(x => !b.has(x)) && w.some(x => !a.has(x))).map(s => s[0]).slice(0, 3); };
  let shown = null; const show = () => { if (shown) shown.remove(); shown = null; const xs = found(qi.value.trim()); if (!xs.length) return;
    fHead.after(shown = line('kx-vsq', 'Compared side by side:', xs)); res.textContent += ` ${xs.length === 1 ? 'A page compares' : 'Pages compare'} them: ${xs.map(x => x.t).join(' ')}`; };
  const before = applyFilter; applyFilter = function () { before(); show(); }; if (qi.value.trim()) show();
})();
