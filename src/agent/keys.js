/* ---------- the key rules of one kind of control, in plain words ----------
   No rule is written here. The lines come from scripts/keys/contracts.js, and the "do not" list comes from the notes of our patterns.
   scripts/agent-tool.cjs puts both before this code: KINDS, KEY_NOTES (the notes) and KEY_USES (which kinds each demo has).
   This table only says how people name each kind.
     label  the name, when the contract has none or shares it with another kind
     of     patterns that are this control. The first one gives the demo and the notes; "notes" names another pattern that has this kind, or '' when the notes are not about the control
     say    words that people use, next to the label and the other names of the patterns, which count only when they are the whole question. All words of a phrase must be in the question, in any order
     quote  lines that need the exact words of the W3C guide; "swap" shows only those words, because our own sentence speaks about our demo
     plus   lines of another kind that belong to this one
     opener the key check needs the name of the button; test: false = the key check needs details that only our demo has (we ran it for each kind on 25 December 2026) */
const KEY_HELP = {
  'menu-button': { label: 'Menu button', of: ['dropdown', 'splitbtn'], say: ['menu', 'menu button', 'dropdown', 'dropdown menu', 'menu open button', 'button list actions', 'action menu', 'overflow menu', 'kebab menu', 'three dots menu', 'split button', 'popup menu'] },
  'menu-choice': { of: ['modelpicker'], notes: '', say: ['menu one chosen', 'menu radio', 'menu check mark', 'menu choose one', 'menu current choice', 'dropdown current', 'sort menu', 'model picker'] },
  dialog: { label: 'Modal dialog', of: ['modal', 'scrim', 'bottomsheet', 'actionsheet'], opener: true, say: ['dialog', 'modal', 'modal window', 'popup', 'popup window', 'alert dialog', 'slide in panel close', 'confirm box', 'confirmation', 'lightbox', 'drawer', 'side panel over page', 'bottom sheet', 'action sheet', 'overlay window'] },
  datepicker: { label: 'Date picker', of: ['datepicker'], say: ['date picker', 'datepicker', 'calendar popup', 'calendar picker', 'pick date', 'choose date', 'select date', 'pick day', 'date field', 'date input', 'date calendar', 'calendar field'] },
  combobox: { of: ['autocomplete', 'cmdk', 'timepicker'], say: ['combobox', 'combo box', 'autocomplete', 'auto complete', 'typeahead', 'suggest type', 'suggestion', 'search suggestion', 'field suggest', 'filter list type', 'searchable select', 'searchable dropdown', 'command palette', 'command menu', 'time picker', 'type option list'] },
  tabs: { of: ['tabs'], quote: ['press'], say: ['tab', 'tab list', 'tab panel', 'tablist', 'tabbed'] },
  accordion: { of: ['accordion'], say: ['accordion', 'faq', 'question answer', 'collapsible sections', 'fold sections', 'expand sections', 'heading expand', 'folding panels'] },
  disclosure: { label: 'Disclosure (show and hide)', of: ['disclosure'], say: ['disclosure', 'show more', 'read more', 'show hide', 'expand collapse', 'collapsible', 'details summary', 'button show text', 'toggle content', 'toggle visibility', 'expandable'] },
  'disclosure-menu': { label: 'Disclosure with links', of: ['hamburger', 'mega'], say: ['hamburger', 'hamburger menu', 'burger menu', 'mega menu', 'navigation menu', 'navigation dropdown', 'site menu', 'website menu', 'popover', 'nav menu', 'mobile menu', 'phone menu', 'site nav'] },
  tooltip: { of: ['tooltip', 'hovercard'], say: ['tooltip', 'tool tip', 'hint hover', 'text hover', 'show hover', 'hover card', 'info icon', 'bubble hover'] },
  spinbutton: { label: 'Number stepper (spinbutton)', of: ['numstep', 'wheelpick'], quote: ['home', 'end'], say: ['spinbutton', 'spin button', 'spinner number', 'number stepper', 'quantity', 'number input', 'number field', 'plus minus', 'wheel picker', 'increase decrease'] },
  slider: { of: ['rangeslider'], say: ['slider', 'range slider', 'range input', 'volume', 'volume bar', 'brightness', 'drag bar value', 'drag value', 'price range', 'seek bar'] },
  radio: { label: 'Radio group', of: ['radio'], say: ['radio', 'radio button', 'radio group', 'choose one option', 'choose only one', 'pick one option', 'one of several choices', 'mutually exclusive', 'round button'] },
  checkbox: { of: ['checkbox'], say: ['checkbox', 'check box', 'tick box', 'tickbox', 'tick', 'select all box', 'multiple choice box'] },
  switch: { of: ['switch'], say: ['switch', 'toggle switch', 'on off', 'on off toggle', 'turn on off'] },
  toggle: { label: 'Toggle button', of: ['aifeedback'], notes: 'aria', say: ['toggle', 'toggle button', 'button stay pressed', 'button stay on', 'pressed button', 'mute button', 'favorite button', 'favourite button', 'bold toggle', 'filter chip'] },
  choice: { label: 'Buttons, one is on', of: ['ratings'], notes: '', say: ['segmented control', 'segmented button', 'button group one on', 'star rating', 'rating', 'stars'] },
  button: { label: 'Button', of: ['button'], say: ['button', 'push button', 'submit button', 'save button', 'icon button'] },
  link: { of: ['link'], say: ['link', 'hyperlink', 'anchor link', 'skip link', 'jump link'] },
  toolbar: { of: ['toolbar', 'bubblemenu'], say: ['toolbar', 'tool bar', 'row of buttons', 'button row editor', 'formatting buttons', 'editor buttons', 'format bar'] },
  tree: { of: ['treeview'], say: ['tree', 'tree view', 'folder tree', 'file tree', 'file explorer', 'nested folders', 'nested list'] },
  select: { label: 'Select', of: ['select'], say: ['select', 'select box', 'select menu', 'select element', 'native select', 'native dropdown', 'dropdown', 'drop down list', 'dropdown list', 'dropdown choose', 'dropdown select', 'dropdown form', 'picklist'] },
  sort: { label: 'Table that sorts', of: ['datatable'], say: ['sort table', 'sortable table', 'sort column', 'table sort heading', 'table header sort', 'data table'] },
  carousel: { of: ['carousel'], say: ['carousel', 'image slider', 'slideshow', 'slide show', 'slide next previous', 'image carousel'] },
  reorder: { label: 'List that people reorder', of: ['dragdrop'], say: ['reorder', 'reorder list', 'sortable list', 'drag drop', 'drag list', 'drag order', 'move items up down', 'rearrange'] },
  board: { label: 'Board with cards', of: ['kanban'], test: false, say: ['kanban', 'board', 'card board', 'task board', 'move cards columns'] },
  tags: { label: 'Tag input', of: ['taginput'], say: ['tag input', 'tag field', 'tag', 'chip', 'chip input', 'token field', 'word chip', 'email chips'] },
  send: { label: 'Message field', of: ['chat', 'promptbox'], say: ['chat', 'chat box', 'chat input', 'message field', 'message box', 'send message', 'enter send', 'prompt box', 'composer'] },
  'form-errors': { label: 'Form with a list of mistakes', of: ['validation'], say: ['form error', 'error summary', 'form validation', 'validation', 'list of mistakes', 'form mistakes', 'invalid field'] },
  tour: { label: 'Tour', of: ['tour'], say: ['tour', 'product tour', 'guided tour', 'onboarding tips', 'walkthrough', 'coach marks'] },
  'focus-moves': { label: 'Focus after something is deleted', of: ['focusafter'], say: ['focus after delete', 'focus delete', 'delete row list', 'delete item list', 'remove item focus', 'focus management'] },
  'listbox-many': { label: 'Listbox where people choose several', of: ['listbuilder'], say: ['listbox', 'list box', 'multi select', 'multiselect', 'multi select list', 'select several', 'select multiple', 'choose several list', 'transfer list', 'dual list'] },
  splitter: { of: ['splitter'], swap: ['right', 'left', 'home'], say: ['splitter', 'window splitter', 'split pane', 'split view', 'resize panel', 'resize pane', 'drag bar panes', 'resizable', 'resize divider', 'drag divider', 'draggable divider', 'resize handle'] },
  columns: { label: 'Columns of folders', of: ['columnview'], say: ['column view', 'columns of folders', 'folders side by side', 'miller columns', 'folder columns'] },
  points: { label: 'Grid of points', of: ['anchorpick'], say: ['anchor selector', 'position picker', 'grid of points', 'nine points', 'reference point', 'alignment grid'] },
  context: { label: 'Context menu', of: ['contextmenu'], plus: { kind: 'menu-button', at: 'menubar/', swap: ['escape'] }, say: ['context menu', 'right click', 'right click menu', 'long press menu', 'shift f10'] },
  month: { label: 'Month calendar', of: ['calendar'], say: ['calendar', 'month calendar', 'month view', 'event calendar', 'calendar events', 'date grid'] },
  pictures: { label: 'Pictures in a large view', of: ['gallery'], plus: { kind: 'dialog' }, test: false, say: ['gallery', 'photo gallery', 'image gallery', 'picture gallery', 'lightbox photo', 'lightbox image', 'lightbox gallery', 'photo viewer', 'image viewer', 'picture viewer'] },
  'edit-place': { label: 'Text that people edit in place', of: ['inlineedit'], test: false, say: ['inline edit', 'edit in place', 'edit place', 'click edit', 'editable text', 'rename', 'edit spot', 'editable title'] },
  answer: { label: 'Reply field below a comment', of: ['comments'], test: false, say: ['reply', 'reply field', 'comment reply', 'comment thread', 'answer comment'] },
  groups: { label: 'Cards that people sort into groups', of: ['cardsort'], test: false, say: ['card sort', 'card sorting', 'sort cards', 'cards into groups'] },
  feed: { of: ['infinite'], say: ['feed', 'infinite scroll', 'endless list', 'endless scroll', 'news feed'] }
};
/* things that sound like a kind we have, but the contracts do not cover them: the words, and the nearest kinds */
const KEY_GAPS = [[['menu bar', 'menubar', 'desktop menu'], ['menu-button', 'toolbar']], [['spreadsheet', 'data grid', 'cell grid', 'editable cell', 'grid cell', 'treegrid', 'tree grid'], ['sort', 'month', 'tree']], [['bottom tab bar', 'browser tab'], ['tabs', 'link']], [['toast', 'snackbar'], ['dialog']]];

const keyRules = (() => {
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined, list = Object.keys(KINDS), help = k => own(KEY_HELP, k) || { of: [], say: [] }, byPattern = new Map(DATA.map(p => [p.id, p]));
  const label = k => help(k).label || own(KIND_NAMES, k) || KINDS[k].name || k, testable = k => help(k).test !== false && !NOT_BY_NAME.includes(k);
  /* words: small letters, no "s" at the end, no small words */
  const SMALL = new Set('a an the of to for with that which and or in at my i you your it is are can from by where when while as like one component widget control element custom accessible ui'.split(' ')), PLAIN = new Set(['button', 'menu', 'list', 'text', 'link', 'box', 'field', 'page', 'item', 'open', 'show', 'choose', 'select', 'tag', 'board', 'tick', 'reply', 'rating', 'popup', 'dropdown', 'toggle', 'expandable', 'row', 'group', 'option']);
  const cutWord = w => w === 'menus' ? 'menu' : w.length > 4 && /(x|ch|sh|ss)es$/.test(w) ? w.slice(0, -2) : w.length > 3 && /[^su]s$/.test(w) ? w.slice(0, -1) : w, words = t => { const all = String(t).toLowerCase().replace(/\b(pop|drop|tool|combo|check)[ -]+(up|down|tip|box)(?=e?s?\b)/g, '$1$2').split(/[^a-z0-9]+/).filter(Boolean).map(cutWord), few = all.filter(w => !SMALL.has(w)); return few.length ? few : all; };
  const weight = l => l.reduce((n, w) => n + (PLAIN.has(w) ? .5 : 1), 0), phrase = s => { const l = words(s); return { s, l, w: weight(l) }; };
  const otherNames = id => ((byPattern.get(id) || {}).alsoCalled || '').replace(/\([^)]*\)/g, '').split(/[,;]/).map(s => s.trim());
  const SAY = list.map(k => [k, [...new Set([own(KEY_HELP, k) ? '' : k.replace(/-/g, ' '), label(k), ...help(k).say].filter(Boolean))].map(phrase).concat(help(k).of.flatMap(otherNames).filter(Boolean).map(s => ({ ...phrase(s), alone: true })))]), GAPS = KEY_GAPS.map(([s, near]) => [near.filter(k => list.includes(k)), s.map(phrase)]);
  /* the control itself is named before words such as "with" or "that": "tree with folders that open". Words in that part, and words that stand together, count more */
  const headOf = t => words(String(t).toLowerCase().replace(/^\W*(a|an|the)\b/, '').split(/[,:;(]|\b(?:with|that|which|where|when|while|for|to|from|in|on|of|under|between|beside|inside|into|like|showing|opened|listing)\b/).find(s => /[a-z0-9]/.test(s)) || t);
  const best = (l, q, exact, head) => l.reduce((b, p) => { if (p.alone ? p.l.join(' ') !== exact : !p.l.every(w => q.includes(w))) return b; const n = p.w + (p.l.join(' ') === exact ? 10 : 0) + (p.l.every(w => head.includes(w)) ? .5 : 0) + (p.l.length > 1 && ` ${exact} `.includes(` ${p.l.join(' ')} `) ? .25 : 0); return n > b.n ? { n, s: p.s, w: p.w, head: p.l.every(w => head.includes(w)) } : b; }, { n: 0 });

  const GAP = .75;
  /* which kind do the words mean: { k, why } or { near, unsure, demo } */
  function kindOf(text) {
    const q = words(text), exact = q.join(' '), head = headOf(text), id = String(text).trim().toLowerCase(); if (list.includes(id)) return { k: id, why: `the kind "${id}"` };
    const hits = SAY.map(([k, l]) => ({ k, ...best(l, q, exact, head) })).filter(x => x.n > 0).sort((a, b) => b.n - a.n), gap = GAPS.map(([near, l]) => ({ near, n: best(l, q, exact, head).n })).sort((a, b) => b.n - a.n)[0], top = hits[0];
    if (gap && gap.n > 0 && gap.n >= (top ? top.n : 0)) return { near: gap.near };
    /* sure: the words are a name that we know, or they are clearly closer to one control than to all others. Not sure: one shared common word, or two controls close together */
    const next = hits[1] ? hits[1].n : 0, last = top && head[head.length - 1] === words(top.s)[0], also = top ? hits.slice(1).filter(x => x.n === top.n).map(x => x.k) : [];
    if (top && !also.length && (top.n > 10 || (top.n - next >= GAP && (top.w >= 2 || (top.w >= 1 && top.head) || (last && q.length < 3))))) return { k: top.k, why: `the words "${top.s}"` };
    /* the search of the site gives only the nearest kinds. It is not sure enough to choose one */
    let f = { ids: [] }; try { f = finder(text); } catch (_) { /* the search stops at a few words such as "constructor"; then there is no nearest kind */ }
    const is = i => list.filter(k => help(k).of.includes(i)), p = f.sure && byPattern.get(f.ids[0]);
    return { unsure: hits.length > 0, near: [...new Set([...(top && last ? [top.k] : []), ...hits.map(x => x.k), ...f.ids.slice(0, 5).flatMap(is)])], demo: p && own(KEY_USES, p.id) && !is(p.id).length ? { title: p.title, uses: KEY_USES[p.id].filter(k => list.includes(k)) } : null };
  }

  const said = l => `W3C: "${[].concat(l.says).join(' ')}"`, keyName = k => k.split('+').map(w => own(KEY_WORDS, w) || w).join('+');
  function row(k, l, swap = help(k).swap || []) { const or = KINDS[k].lines.find(x => x.instead === l.id); return `- ${l.keys.map(keyName).join(` ${l.join || 'or'} `)}${l.when && !swap.includes(l.id) ? ' ' + l.when : ''}: ${swap.includes(l.id) ? said(l) : l.result + (or ? ` Or: ${or.result}` : '') + ((help(k).quote || []).includes(l.id) ? ' ' + said(l) : '')}`; }
  /* the lines of a kind, with the lines of the kind that belongs to it */
  function rows(k) { const p = help(k).plus, more = p && KINDS[p.kind] ? KINDS[p.kind].lines.filter(l => !p.at || l.at === p.at).map(l => [p.kind, l, p.swap]) : []; return [...KINDS[k].lines.map(l => [k, l]), ...more].filter(([, l]) => !l.instead).map(([kind, l, swap]) => ({ rule: l.rule, text: row(kind, l, swap), at: l.rule === 'own' ? null : APG + (l.at || KINDS[kind].at) })); }
  const HEAD = [['guide', 'Needed (the W3C guide lists them and does not call them optional):'], ['optional', 'Optional (in the W3C guide, or needed only in some cases):'], ['own', 'Our own addition (the W3C guide does not ask for them):']];
  function notes(k) { const id = help(k).notes ?? help(k).of[0], p = byPattern.get(id), n = own(KEY_NOTES, id); if (!p || !n) return []; return [p.watchOut && `- Avoid: ${p.watchOut}.`, ...n.not.map(t => '- ' + t), ...n.use.map(([when, to]) => `- Do not use it when: ${when}. Use ${byPattern.get(to).title} (${to}).`)].filter(Boolean); }

  /* "to" says how the reader calls the other commands: { ask, get, check, before } */
  return (text, to) => {
    const m = kindOf(text), names = l => l.map(k => `${label(k)} (${to.ask(k)})`).join(', ');
    if (m.unsure) return { ok: false, text: `Not sure which control you mean. We do not guess. Ask again with the name of one of these, if one fits:\n${m.near.slice(0, 3).map(k => `- ${label(k)} (${to.ask(k)}). ${row(k, KINDS[k].lines[0]).slice(2)}`).join('\n')}\nFor other controls, read the W3C guide: ${APG}` };
    if (!m.k) return { ok: false, text: 'We have no key rules for this. We do not guess.' + (m.demo ? `\nOur demo "${m.demo.title}" only uses: ${names(m.demo.uses)}.` : '') + (m.near.length ? `\nThe nearest ones that we have: ${names(m.near.slice(0, 4))}.` : m.demo ? '' : `\nWe have rules for: ${list.map(label).join('; ')}.`) + '\nFor other controls, read the W3C guide: ' + APG };
    const k = m.k, l = rows(k), links = [...new Set(l.map(x => x.at).filter(Boolean))], no = notes(k), demo = help(k).of.find(i => byPattern.has(i));
    return { ok: true, kind: k, text: [`# Keys: ${label(k)}`, '', `Chosen for ${m.why}.`,
      ...HEAD.flatMap(([r, h]) => { const x = l.filter(y => y.rule === r); return x.length ? ['', h, ...x.map(y => y.text)] : []; }), '', links.length ? 'W3C guide: ' + links.join(' , ') : 'No W3C link: these rules are our own.',
      ...(no.length ? ['', 'Do not:', ...no] : ['', 'We have no "do not" notes for this control.']), '', ...(demo ? [`Demo and code: ${to.get(demo)}`] : []),
      ...(testable(k) ? [to.before, to.check(k) + (help(k).opener ? ' --opener "name of the button"' : '')] : ['The local key check cannot test this kind on your page. Press these keys yourself.'])].filter(x => x !== null).join('\n') };
  };
})();
