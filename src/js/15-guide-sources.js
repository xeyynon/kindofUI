/* ---------- The pages behind the answers of "Which should I use?" ----------
   PAGE: code, address, words that become the link (none: made from the address; more: other forms). The first letter of the code is the site in SITE: [start, end, publisher].
   USED: guide, then the path of each answer as in 15-guides.js, then its codes. List a page only after you read it and it backs the text, or when the text says that it disagrees. */
(() => {
  const root = $('#tools'); if (!root) return;
  const SITE = { n: ['www.nngroup.com/articles/', '/', 'NN/g on '], g: ['design-system.service.gov.uk/', '/', 'GOV.UK Design System, '], a: ['developer.apple.com/design/human-interface-guidelines/', '', 'Apple HIG, '], p: ['www.w3.org/WAI/ARIA/apg/', '/', 'W3C APG, '], t: ['www.w3.org/WAI/tutorials/', '/', 'W3C WAI, '], c: ['www.w3.org/WAI/WCAG22/', '', 'WCAG '], u: ['designsystem.digital.gov/components/', '/', 'USWDS, '], m: ['developer.mozilla.org/en-US/docs/Web/', '', 'MDN, '], x: ['', '', ''] };
  const PAGE = `
nhi hamburger-menus|hidden navigation (2016)
npr progress-indicators|progress indicators (2014)
nsk skeleton-screens|skeleton screens (2023)
nco confirmation-dialog|confirmation dialogs (2018)
nsw toggle-switch-guidelines|toggle switches (2018)
nra checkboxes-vs-radio-buttons|checkboxes and radio buttons (2004)
nfi applying-filters|applying filters (2016)
nno indicators-validations-notifications|notifications (2024)
nst state-switch-buttons|state-switch buttons (2020)
nmo modal-nonmodal-dialog|modal and nonmodal dialogs (2017)
nov overuse-of-overlays|overlays (2015)
nic icon-usability|icon usability (2014)
nca cards-component|cards (2016)
nho timing-exposing-content|hover timing (2015)
ncn cancel-vs-close|Cancel and Close (2019)
nwi wizards|wizards (2017)
npl form-design-placeholders|placeholders in form fields (2014)
nta new-browser-windows-and-tabs|new windows and tabs (2020)
gsu components/error-summary
gra components/radios
gse components/select|Select|GOV.UK tests
gda patterns/dates|Dates pattern
gin components/date-input
gbu components/button
gli components/summary-list
gta components/table
gte components/text-input
gba components/back-link
gqu patterns/question-pages|Question pages|Question pages
gac patterns/create-accounts
gln styles/links
aal alerts
amo modality
ame menus
ata tab-bars
abu buttons
ash sheets
ali lists-and-tables
afi file-management
aba toolbars
psw patterns/switch|Switch pattern
pbu patterns/button|Button pattern
pke practices/keyboard-interface|keyboard interface
tfl menus/flyout|fly-out menus
tst forms/multi-page|multi-page forms
tla forms/labels|form labels
tin forms/instructions|form instructions|form instructions
cst Understanding/status-messages.html|2.2 Status Messages
cho Understanding/content-on-hover-or-focus.html|2.2, Content on Hover or Focus (1.4.13)
cer Understanding/error-prevention-legal-financial-data.html|2.2, Error Prevention (3.3.4)
cne Techniques/general/G200|Technique G200
uca card
uta table
ust step-indicator
mre HTML/Reference/Attributes/readonly|readonly attribute
mdi HTML/Reference/Attributes/disabled|disabled attribute
mho CSS/Reference/Selectors/:hover|the :hover pseudo-class
xdi learn.microsoft.com/en-us/windows/win32/uxguide/win-dialog-box|Microsoft, Windows dialog boxes
xfa github.com/material-components/material-components-android/blob/master/docs/components/FloatingActionButtonMenu.md|Material Design, FAB menus
xba baymard.com/research-articles/inline-form-validation|Baymard on inline validation (2024)
xto adrianroselli.com/2020/01/defining-toast-messages.html|Adrian Roselli on toast messages (2020)
xsi web.dev/articles/sign-up-form-best-practices|web.dev on sign-up forms
xwr alistapart.com/article/inline-validation-in-web-forms/|Wroblewski (2009)|Wroblewski
xbr doi.org/10.1016/j.intcom.2007.01.003|Bargas-Avila et al. (2007)|Bargas-Avila et al.
xta github.com/alphagov/govuk-design-system/discussions/2375|GOV.UK Discussion #2375|Discussion #2375
xnu technology.blog.gov.uk/2020/02/24/why-the-gov-uk-design-system-team-changed-the-input-type-for-numbers/|GDS blog on input type number (2020)
xfo www.gov.uk/service-manual/design/form-structure|GOV.UK Service Manual, form structure
xpr primer.style/product/components/confirmation-dialog/guidelines|Primer, ConfirmationDialog
xmc learn.microsoft.com/en-us/windows/win32/uxguide/mess-confirm|Microsoft, Confirmations
xcd carbondesignsystem.com/patterns/disabled-states/|Carbon, Disabled states
xcl cloudscape.design/patterns/general/disabled-and-read-only-states/|Cloudscape, Disabled and read-only states
xsb spark.staffbase.com/patterns/disabling-elements|Staffbase, Avoid disabling elements
xsd spark.staffbase.com/patterns/disabling-elements|Staffbase disagrees`;
  const USED = `
nav 010 xfa 011 nhi
loading 0 npr 10 npr 110 npr 1110 nsk 1111 npr
confirm 0 aal nco 10 nco 11 xpr xmc
errtime 0 xba 10 gsu 11 xwr xbr
choice 0 nsw 10 nra nsw 110 nra 111 gra nra
pick 0 gse 110 nra 111 gse
filters 0 nfi 100 nfi 101 nfi 11 nfi
message 0 nno cst 111 xto
date 0 gda xta 100 gda 101 gin xnu 110 gda 111 gda xta
togglelabel 0 nsw psw 10 nst pbu 110 nst 111 pbu nst
btnwords 00 aal xdi gbu 010 xdi 011 xdi aal 1 xdi aal
modalpage 0 nmo 10 nmo 110 nov 111 amo nmo
hide 0 gbu 10 mre mdi 110 xcd xcl ame pke xsd 111 xcd xsb
icontext 0 nic ata 101 nic 11 nic abu
editwhere 00 ash 11 gli
tablecards 00 uta 01 gta uca 10 uca nca 11 ali nca
hoverclick 00 tfl nho 01 mho 10 gte 11 cho
exitwords 00 ash ncn 01 ash 10 gba gqu 11 xdi aba
autosave 0 cer 10 nsw 110 afi
onepage 0 xfo nwi 10 ust gqu 110 xfo ust 111 tst
loginone 0 gac xsi 11 xsi
labelplace 0 tla tin 10 gte tin 110 npl 111 gte
newtab 0 gln cne 10 nta 11 gln nta`;
  const page = {}, used = {};
  PAGE.trim().split('\n').forEach(l => { const [at, w, ...more] = l.slice(4).split('|'), [a, z, by] = SITE[l[0]], name = w || at.replace(/^.*\//, '').replace(/-/g, ' ').replace(/^./, c => c.toUpperCase()); page[l.slice(0, 3)] = { name: by + name, url: 'https://' + a + at + z, words: [by + name, ...more] }; });
  USED.trim().split('\n').forEach(l => { const [id, ...x] = l.split(' '); let to; x.forEach(v => { if (/\d/.test(v)) used[id + ':' + v] = to = []; else to.push(page[v]); }); });
  /* src: the pages of each answer */
  root._guideSources = topics => topics.forEach(([id, , start]) => (function walk(n, way) { if (n.q) n.a.forEach((x, i) => walk(x[1], way + i)); else n.src = used[id + ':' + way] || []; })(start, ''));
  /* the three texts of an answer as HTML with links, and a last line: the pages that no text names, or "Our opinion." */
  root._guideCite = (n, esc) => {
    const at = {}, seen = [], link = (s, t) => `<a class="tl-cite" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(t)}</a>`;
    n.src.forEach(s => s.words.forEach(w => { at[w] = s; }));
    const names = Object.keys(at).sort((a, b) => b.length - a.length);
    const cut = t => { const w = names.map(x => [t.indexOf(x), x]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0])[0]; if (!w) return esc(t); const [i, x] = w; seen.push(at[x]); return esc(t.slice(0, i)) + link(at[x], x) + cut(t.slice(i + x.length)); };
    const texts = [n.why, n.loss, n.when].map(t => cut(t || '')), rest = n.src.filter(s => !seen.includes(s));
    return [...texts, !n.src.length ? 'Our opinion.' : rest.length ? `Source${rest.length > 1 ? 's' : ''}: ${rest.map(s => link(s, s.name)).join('; ')}.` : ''];
  };
})();
