/* Reads the state of a page for the key contracts. It runs inside the page and needs nothing but the DOM,
   so each driver can use it: scripts/keys/run.cjs today, a tool on a visitor's own page later.
   makeReader(root) returns { find, active, state, focus, contains, describedBy, text, url, clicks }. A part of the page is known by its number, "ref". */
function makeReader(rootSelector) {
  const top = () => (rootSelector && document.querySelector(rootSelector)) || document.body;
  const refs = [], byEl = new WeakMap();
  const refOf = el => { if (!byEl.has(el)) { byEl.set(el, refs.length); refs.push(el); } return byEl.get(el); };
  const clean = s => (s || '').replace(/\s+/g, ' ').trim();
  const ROLE = { BUTTON: 'button', SUMMARY: 'button', TEXTAREA: 'textbox', NAV: 'navigation', DIALOG: 'dialog', TD: 'cell', TR: 'row', UL: 'list', OL: 'list', LI: 'listitem', OPTION: 'option', TABLE: 'table' };
  const INPUT = { checkbox: 'checkbox', radio: 'radio', range: 'slider', number: 'spinbutton', button: 'button', submit: 'button', reset: 'button', search: 'searchbox', text: 'textbox', email: 'textbox', tel: 'textbox', url: 'textbox', password: 'textbox' };
  const role = el => { const r = (el.getAttribute('role') || '').split(' ')[0]; if (r && r !== 'none' && r !== 'presentation') return r; const t = el.tagName;
    if (t === 'INPUT') return INPUT[el.type] || ''; if (t === 'A') return el.hasAttribute('href') ? 'link' : ''; if (t === 'SELECT') return el.multiple || el.size > 1 ? 'listbox' : 'combobox'; if (t === 'TH') return 'columnheader';
    if (t === 'TD' && el.closest('[role=grid]')) return 'gridcell'; return ROLE[t] || ''; };
  /* a designed check box is often a clear input on top of a picture, so for an input the opacity does not count */
  const visible = el => el.isConnected && !el.closest('[inert]') && (!el.checkVisibility || el.checkVisibility({ visibilityProperty: true, opacityProperty: el.tagName !== 'INPUT' })) && el.getClientRects().length > 0;
  /* text without hidden parts; the group inside a tree item is not part of its name */
  const words = (el, me) => { let s = ''; for (const n of el.childNodes) { if (n.nodeType === 3) s += n.data; else if (n.nodeType === 1 && !['SCRIPT', 'STYLE'].includes(n.tagName) && n.getAttribute('aria-hidden') !== 'true' && !n.hidden && !(me && n.getAttribute('role') === 'group')) s += n.tagName === 'IMG' ? ' ' + n.alt : n.getAttribute('aria-label') && me ? ' ' + n.getAttribute('aria-label') : words(n, me) + (getComputedStyle(n).display.startsWith('inline') ? '' : ' '); } return s; };
  const name = el => { const by = el.getAttribute('aria-labelledby'); if (by) return clean(by.split(/\s+/).map(i => document.getElementById(i)).filter(Boolean).map(e => e.textContent).join(' '));
    if (clean(el.getAttribute('aria-label'))) return clean(el.getAttribute('aria-label')); if (el.labels && el.labels.length) return clean([...el.labels].map(l => l.textContent).join(' '));
    return clean(/^(INPUT|SELECT|TEXTAREA|DIALOG|UL|OL|TABLE|NAV)$/.test(el.tagName) ? el.title || el.placeholder : words(el, true) || el.title); };
  const flag = v => v === null ? null : v === 'true' ? true : v === 'false' ? false : v;
  const num = v => v === null || v === '' || isNaN(v) ? null : +v;
  const FOCUS = 'a[href],button,input:not([type=hidden]),select,textarea,summary,[tabindex],[contenteditable=true]';
  function state(ref) {
    const el = refs[ref]; if (!el || !el.isConnected) return { ref, gone: true, visible: false };
    const a = n => el.getAttribute(n), r = role(el), see = visible(el), off = el.matches(':disabled') || a('aria-disabled') === 'true', range = el.type === 'range', kids = el.parentElement ? [...el.parentElement.children] : [];
    return { ref, role: r, name: name(el), visible: see, disabled: off, focused: document.activeElement === el, busy: a('aria-busy') === 'true',
      expanded: el.tagName === 'SUMMARY' ? el.parentElement.open : flag(a('aria-expanded')), selected: flag(a('aria-selected')), pressed: flag(a('aria-pressed')),
      checked: el.type === 'checkbox' || el.type === 'radio' ? (el.indeterminate ? 'mixed' : el.checked) : flag(a('aria-checked')), popup: a('aria-haspopup'), modal: a('aria-modal') === 'true' || (el.tagName === 'DIALOG' && el.matches(':modal')), sort: a('aria-sort'), current: a('aria-current'),
      controls: a('aria-controls') || a('aria-owns'), goesTo: el.tagName === 'A' && el.hash && el.href.split('#')[0] === location.href.split('#')[0] && document.getElementById(decodeURIComponent(el.hash.slice(1))) ? refOf(document.getElementById(decodeURIComponent(el.hash.slice(1)))) : null, value: 'value' in el && el.tagName !== 'BUTTON' && el.tagName !== 'LI' ? String(el.value) : null, tag: el.tagName, column: kids.indexOf(el),
      now: range ? +el.value : num(a('aria-valuenow')) === null && r === 'spinbutton' && 'value' in el ? num(el.value) : num(a('aria-valuenow')), min: range ? num(el.min || '0') : num(a('aria-valuemin') || a('min')), max: range ? num(el.max || '100') : num(a('aria-valuemax') || a('max')),
      focusable: see && !el.matches(':disabled') && el.matches(FOCUS), tabStop: see && !el.matches(':disabled') && el.tabIndex >= 0 && el.matches(FOCUS) };
  }
  /* what: { role, name, sel, within, where, hidden }. role and name can be lists, and a name that ends with * fits all names that start with it; "within" is a ref; "where" compares state fields */
  function find(what) {
    const base = what.within === undefined ? top() : refs[what.within]; if (!base) return [];
    const any = (v, list) => (Array.isArray(list) ? list : [list]).includes(v);
    return [...base.querySelectorAll(what.sel || '*')].filter(el => !what.role || any(role(el), what.role)).map(el => state(refOf(el)))
      .filter(s => (what.hidden || s.visible) && (!what.name || [].concat(what.name).some(n => n.endsWith('*') ? s.name.startsWith(n.slice(0, -1)) : s.name === n)) && Object.entries(what.where || {}).every(([k, v]) => any(s[k], v)));
  }
  /* the part that has the focus; when the focused part points to an active descendant, that descendant */
  function active() {
    const el = document.activeElement; if (!el || el === document.body || el === document.documentElement) return null;
    const id = el.getAttribute('aria-activedescendant'), d = id && document.getElementById(id);
    return d && visible(d) ? { ...state(refOf(d)), host: refOf(el) } : { ...state(refOf(el)), host: refOf(el) };
  }
  return { find, active, state, contains: (a, b) => !!refs[a] && !!refs[b] && refs[a].contains(refs[b]), focus: ref => { const el = refs[ref]; el.focus(); if (document.activeElement !== el) { const up = el.closest('[aria-activedescendant]'); if (up) up.focus(); } return document.activeElement === el; },
    text: ref => { const el = ref === undefined ? top() : refs[ref]; return el ? clean(el.innerText + ' ' + [...el.querySelectorAll('input,textarea,select')].map(f => f.value).join(' ')) : ''; }, url: () => location.href,
    /* how many click events the part got since the first question; a browser also sends one when Enter or Space presses a real button */
    clicks: ref => { const el = refs[ref]; if (el.__keysClicks === undefined) { el.__keysClicks = 0; el.addEventListener('click', () => { el.__keysClicks++; }, true); } return el.__keysClicks; },
    describedBy: ref => { const i = refs[ref].getAttribute('aria-describedby'), e = i && document.getElementById(i.split(' ')[0]); return e ? refOf(e) : null; } };
}
if (typeof module !== 'undefined') module.exports = makeReader;
