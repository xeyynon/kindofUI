/* ---------- Which controls does the page declare? This runs inside the page, next to scripts/keys/page.js. ----------
   It reads roles and ARIA states only, and it changes nothing. Each part it returns: { kind, o, count, notes, ... }, where "o" holds the options for the key contract. */
function findParts(rootSelector, wanted, opener) {
  const root = (rootSelector && document.querySelector(rootSelector)) || document.body, out = [], hints = [];
  const visible = el => !el.closest('[inert]') && (!el.checkVisibility || el.checkVisibility({ visibilityProperty: true, opacityProperty: el.tagName !== 'INPUT' })) && el.getClientRects().length > 0;
  const all = (sel, base = root) => [...base.querySelectorAll(sel)], els = sel => all(sel).filter(el => visible(el) && !el.matches(':disabled') && el.getAttribute('aria-disabled') !== 'true');
  const path = el => { const p = []; for (let e = el; e && e.nodeType === 1; e = e.parentElement) { if (e.id && document.querySelectorAll('#' + CSS.escape(e.id)).length === 1) { p.unshift('#' + CSS.escape(e.id)); break; } if (e === document.body || e === document.documentElement) { p.unshift(e.tagName.toLowerCase()); break; } p.unshift(`${e.tagName.toLowerCase().replace(/[^a-z0-9-]/g, '*')}:nth-child(${[...e.parentElement.children].indexOf(e) + 1})`); } return p.join('>'); };
  const paths = l => l.map(path).join(','), attr = (el, n) => el.getAttribute(n), roleOf = el => (attr(el, 'role') || '').split(' ')[0], down = el => attr(el, 'aria-orientation') === 'vertical';
  const target = el => { const i = attr(el, 'aria-controls') || attr(el, 'aria-owns'); return i ? document.getElementById(i.split(' ')[0]) : null; };
  const isButton = el => ['', 'button'].includes(roleOf(el)) && (el.matches('button,summary,[role=button]') || (el.tagName === 'INPUT' && /^(button|submit|reset)$/.test(el.type)));
  const buttons = els('button,summary,[role=button],input').filter(isButton), popup = v => buttons.filter(b => v.includes(attr(b, 'aria-haspopup')));
  const named = opener ? { role: 'button', name: opener } : null;
  const put = (kind, list, o, more = {}) => { if (list.length) out.push({ kind, o, count: list.length, notes: [], ...more }); };
  const LIMIT = { slider: 4, spinbutton: 4 };
  const some = (kind, list, spec) => { const max = LIMIT[kind] || 8, few = list.slice(0, max); put(kind, list, list.length > max || spec.only ? { part: { ...spec.part, sel: paths(few) } } : {}, { each: Math.min(max, list.length) }); };

  const menus = popup(['menu', 'true']).filter(b => !b.closest('[role=menu],[role=menubar]'));
  if (menus.length) { const m = target(menus[0]), inIt = m && m.matches('[role=menu]') ? m : document, choice = all('[role=menuitemradio]', inIt).length > 1; put(choice ? 'menu-choice' : 'menu-button', menus, { button: { role: 'button', sel: path(menus[0]) } }); }
  const dialogs = popup(['dialog']); put('dialog', dialogs, { opener: { role: 'button', sel: path(dialogs[0] || root) } });
  if (!dialogs.length && !opener && all('dialog,[role=dialog],[role=alertdialog]').length) hints.push('The page has a dialog, but no button says that it opens one (aria-haspopup="dialog"). Name the button with --opener to press the keys of the dialog.');
  const boxes = els('[role=combobox]'), typed = boxes.filter(b => b.matches('input,textarea') && !b.readOnly);
  put('combobox', typed, { field: { role: 'combobox', sel: path(typed[0] || root) } }, { first: typed[0] ? [...new Set(all('[role=option]', target(typed[0]) || document).map(x => x.textContent.trim().toLowerCase()[0]).filter(c => c && /[a-z0-9]/.test(c)))].slice(0, 5) : [], free: typed[0] ? !/^(list|both)$/.test(attr(typed[0], 'aria-autocomplete') || '') : false });
  if (boxes.length > typed.length) hints.push('The page has a combobox without a text field. This check has no key test for it.');
  const lists = els('[role=tablist]'); put('tabs', lists, { list: { role: 'tablist', sel: path(lists[0] || root) } }, { vertical: !!lists[0] && down(lists[0]) });

  /* buttons that show and hide something. A button that belongs to a list, a menu, a tree or a dialog is part of that control */
  const shows = buttons.filter(b => (b.tagName === 'SUMMARY' ? b.parentElement.tagName === 'DETAILS' : /^(true|false)$/.test(attr(b, 'aria-expanded') || '')) && [null, 'false'].includes(attr(b, 'aria-haspopup')) && b.tabIndex >= 0 && !b.closest('[role=tree],[role=menu],[role=menubar],[role=grid],[role=treegrid]') && !(target(b) && target(b).matches('[role=listbox],[role=menu],[role=grid],[role=tree],[role=dialog]')));
  const headed = shows.filter(b => b.tagName !== 'SUMMARY' && b.closest('h1,h2,h3,h4,h5,h6,[role=heading]')), folds = shows.filter(b => b.tagName === 'SUMMARY'), box = b => b.parentElement.parentElement, sets = [headed, ...[...new Set(folds.map(box))].map(p => folds.filter(b => box(b) === p))].filter(l => l.length > 1);
  if (sets.length) put('accordion', sets[0], { headers: { role: 'button', sel: paths(sets[0].slice(0, 8)) } }, { each: Math.min(8, sets[0].length) });
  const plain = shows.filter(b => !sets.some(l => l.includes(b)));
  if (plain.length) { const links = target(plain[0]), nav = plain[0].closest('nav,[role=navigation]') || (links && links.querySelector('a[href]')); put(nav ? 'disclosure-menu' : 'disclosure', plain, { part: { role: 'button', sel: path(plain[0]) } }); }

  const tips = els('[aria-describedby]').filter(el => { const t = document.getElementById(attr(el, 'aria-describedby').split(' ')[0]); return t && t.matches('[role=tooltip]') && el.tabIndex >= 0; }); put('tooltip', tips, tips.length > 4 ? { part: { sel: paths(tips.slice(0, 4)) } } : {}, { each: Math.min(4, tips.length) });
  const spins = els('input[type=number],[role=spinbutton]').filter(el => ['', 'spinbutton'].includes(roleOf(el)) && !el.readOnly); some('spinbutton', spins, { part: { role: 'spinbutton' } });
  if (spins.length && spins.every(el => el.matches('input[type=number]:not([role])'))) out[out.length - 1].plainNumber = true;
  some('slider', els('input[type=range],[role=slider]'), { part: { role: 'slider' } });
  some('switch', els('[role=switch]'), { part: { role: 'switch', where: { checked: [true, false, 'mixed'] } } });
  some('checkbox', els('input[type=checkbox]:not([role]),[role=checkbox]'), { part: { role: 'checkbox', where: { checked: [true, false, 'mixed'] } } });

  /* radio buttons: one group */
  const radios = els('input[type=radio]:not([role]),[role=radio]').filter(r => !r.closest('[role=toolbar]'));   /* in a toolbar the arrow keys only move, they do not choose */
  if (radios.length) { const f = radios[0], own = f.closest('[role=radiogroup]'), set = f.tagName === 'INPUT' && f.name ? radios.filter(r => r.name === f.name && r.form === f.form) : own ? radios.filter(r => own.contains(r)) : radios;
    let g = f.parentElement; while (g && !set.every(r => g.contains(r))) g = g.parentElement; const mixed = radios.some(r => g.contains(r) && !set.includes(r)), groups = new Set(radios.map(r => r.name || r.closest('[role=radiogroup]'))).size;
    if (set.length > 1 && !mixed) put('radio', set, root !== g && root.contains(g) ? { group: { sel: path(g) } } : {}, { count: groups }); else hints.push('The page has radio buttons, but this check could not see which ones belong together.'); }

  /* buttons with aria-pressed: each one on its own, or a set where only one is on. When it is not clear, both are tried */
  const press = buttons.filter(b => /^(true|false|mixed)$/.test(attr(b, 'aria-pressed') || '')), groupOf = b => b.closest('[role=group],[role=radiogroup],[role=toolbar],fieldset') || b.parentElement, oneOn = b => { const l = press.filter(x => groupOf(x) === groupOf(b)); return l.length > 1 && l.filter(x => attr(x, 'aria-pressed') === 'true').length === 1; };
  const alone = press.filter(b => !oneOn(b)), set = press.filter(oneOn), P = { role: 'button', where: { pressed: [true, false, 'mixed'] } };
  some('toggle', alone, { part: P, only: set.length > 0 });
  if (set.length) { const g = groupOf(set[0]), l = set.filter(b => groupOf(b) === g), more = buttons.some(b => g.contains(b) && !l.includes(b)); put(more ? 'toggle' : 'choice', l, more ? { part: { ...P, sel: paths(l.slice(0, 8)) } } : { group: { sel: path(g) } }, more ? { unsure: true, each: Math.min(8, l.length) } : { each: l.length, other: { kind: 'toggle', o: { part: { ...P, sel: paths(l.slice(0, 8)) } } } }); }

  const bars = els('[role=toolbar]').filter(b => all('button,input,select,a[href],[tabindex]', b).filter(visible).length > 1); put('toolbar', bars, { bar: { role: 'toolbar', sel: path(bars[0] || root) } }, { vertical: !!bars[0] && down(bars[0]) });
  const trees = els('[role=tree]'); put('tree', trees, {}, trees.length > 1 && all('[role=tree]', trees[0].parentElement).length === 1 ? { root: path(trees[0].parentElement) } : trees.length > 1 ? { skip: 'The page has more than one tree in the same place. Use --in to choose one.' } : {});
  const heads = els('th,[role=columnheader]').filter(h => h.querySelector('button,[role=button]')); if (heads.some(h => h.hasAttribute('aria-sort')) || wanted === 'sort') put('sort', heads, {});

  const turn = els('[aria-roledescription=carousel]')[0] || (wanted === 'carousel' ? root : null);
  if (turn) { const b = re => buttons.find(x => turn.contains(x) && re.test((attr(x, 'aria-label') || x.textContent || x.title || '').trim())), n = b(/\bnext\b/i), p = b(/\b(previous|prev|back)\b/i), base = turn === document.body ? 'body' : path(turn), dots = all('[aria-current=true]', turn).length === 1 ? ' [aria-current=true]' : all('[role=tab][aria-selected=true]', turn).length === 1 ? ' [role=tab][aria-selected=true]' : '';
    const how = dots && all(dots.trim(), turn)[0], many = how ? (how.closest('li') || how).parentElement.children.length : 0; put('carousel', [turn], { next: { role: 'button', sel: n && path(n) }, previous: { role: 'button', sel: p ? path(p) : 'kindofui-none' }, now: { sel: base + dots } }, !n || !p ? { skip: 'The carousel has no buttons with the names Next and Previous.' } : !dots || many < 3 ? { skip: 'The carousel does not say which slide is shown (aria-current), or it has fewer than three slides.' } : {}); }

  if (named) for (const [k, o] of [['menu-button', { button: named }], ['menu-choice', { button: named }], ['dialog', { opener: named }], ['datepicker', { opener: named }], ['disclosure', { part: named }], ['disclosure-menu', { part: named }], ['button', { part: named }]]) { const old = out.findIndex(x => x.kind === k); if (old >= 0) out.splice(old, 1); if (k === wanted) out.push({ kind: k, o, count: 1, notes: [] }); }
  if (named && !wanted) { const b = buttons.find(x => (attr(x, 'aria-label') || x.textContent).replace(/\s+/g, ' ').trim() === opener); return { parts: [{ kind: b && ['menu', 'true'].includes(attr(b, 'aria-haspopup')) ? 'menu-button' : 'dialog', o: b && ['menu', 'true'].includes(attr(b, 'aria-haspopup')) ? { button: named } : { opener: named }, count: 1, notes: [], named: true }], hints: [] }; }
  if (wanted) { const near = { 'menu-choice': 'menu-button', 'menu-button': 'menu-choice', datepicker: 'dialog', 'disclosure-menu': 'disclosure', disclosure: 'disclosure-menu', choice: 'toggle' }[wanted]; let x = out.filter(p => p.kind === wanted);
    if (!x.length && wanted === 'toggle') x = out.filter(p => p.other).map(p => ({ ...p, ...p.other, other: null })); if (!x.length && near && wanted !== 'choice') x = out.filter(p => p.kind === near).map(p => ({ ...p, kind: wanted }));
    if (!x.length && ['disclosure', 'disclosure-menu'].includes(wanted) && shows.length) x = [{ kind: wanted, o: { part: { role: 'button', sel: path(shows[0]) } }, count: shows.length, notes: [] }];
    if (wanted === 'select') { const s = els('select')[0], c = s && [...s.options].find(p => !p.disabled && !p.selected && p.value && p.value[0].toLowerCase() === p.text.trim()[0].toLowerCase() && /[a-z]/i.test(p.value[0]) && (s.selectedOptions[0] || { text: '' }).text.trim()[0] !== p.text.trim()[0]); if (s) x = [{ kind: 'select', o: { part: { sel: path(s) }, letter: c ? c.value[0].toLowerCase() : null }, count: els('select').length, notes: [] }]; }
    if (!x.length) x = [{ kind: wanted, o: {}, count: 1, notes: [] }]; return { parts: x.map(p => ({ ...p, asked: true })), hints: [] }; }
  return { parts: out, hints };
}
