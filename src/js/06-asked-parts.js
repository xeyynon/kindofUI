/* ---------- Parts that people asked for, added 2026-12-24 ---------- */
// keeps the Tab key in an open sheet, and lets Escape close it. live() says if the sheet was opened by a person; at rest the page stays free
const holdKeys = (box, live, close) => { box.addEventListener('mousedown', e => { if (!e.target.closest('button,input,label,select')) e.preventDefault(); });
  box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); return close(); } if (e.key !== 'Tab' || !live()) return;
    const f = $$('button,input,select,a[href]', box).filter(x => !x.disabled && x.tabIndex >= 0 && x.getClientRects().length), i = f.indexOf(document.activeElement); if (i === (e.shiftKey ? 0 : f.length - 1)) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }); };

// list builder: two lists that hold many chosen items; the buttons move them, and the chosen ones stay chosen in the new place
(() => { const s = $('.s-lbd'); if (!s) return; const lists = $$('ul', s), say = $('.st', s), items = l => $$('li', l), on = l => items(l).filter(x => x.ariaSelected === 'true'), many = n => n + (n === 1 ? ' column' : ' columns');
  const stop = (l, li) => items(l).forEach(x => { x.tabIndex = x === li ? 0 : -1; });
  const paint = () => { const [a, b] = lists.map(on), all = items(lists[1]), no = { add: !a.length, rem: !b.length, up: !b.length || all[0] === b[0] && all[b.length - 1] === b[b.length - 1], dn: !b.length || all[all.length - 1] === b[b.length - 1] && all[all.length - b.length] === b[0] }; for (const k in no) $('.' + k, s).setAttribute('aria-disabled', no[k]);
    lists.forEach(l => { if (!items(l).some(x => x.tabIndex === 0) && items(l)[0]) stop(l, items(l)[0]); }); };
  const flip = li => { li.setAttribute('aria-selected', li.ariaSelected !== 'true'); stop(li.parentNode, li); paint(); };
  lists.forEach(l => { l.addEventListener('click', e => { const li = e.target.closest('li'); if (li) { flip(li); li.focus(); } });
    l.addEventListener('keydown', e => { const all = items(l), i = all.indexOf(e.target.closest('li')); if (i < 0 || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === ' ') { e.preventDefault(); return flip(all[i]); }
      const n = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: all.length - 1 }[e.key], to = n !== undefined ? all[n] || all[i] : /^\S$/.test(e.key) && [...all.slice(i + 1), ...all.slice(0, i)].find(x => x.textContent.toLowerCase().startsWith(e.key.toLowerCase())); if (to) { e.preventDefault(); stop(l, to); to.focus(); } }); });
  const order = lists.flatMap(items);
    const move = (a, b, word) => { const m = on(a); items(b).forEach(x => x.setAttribute('aria-selected', 'false')); b.append(...m); if (b === lists[0]) b.append(...items(b).sort((x, y) => order.indexOf(x) - order.indexOf(y)));   /* back to the old place */
      m.forEach(x => { x.tabIndex = -1; }); if (m[0]) stop(b, m[0]); say.textContent = `${many(m.length)} ${word}. ${many(items(b === lists[1] ? b : a).length)} in your report`; };
  const step = d => { const all = items(lists[1]), m = on(lists[1]); (d < 0 ? m : m.reverse()).forEach(x => { const y = d < 0 ? x.previousElementSibling : x.nextElementSibling; if (y && y.ariaSelected !== 'true') d < 0 ? y.before(x) : y.after(x); }); const f = on(lists[1])[0]; say.textContent = `${f.textContent} is now number ${items(lists[1]).indexOf(f) + 1} of ${all.length}`; };
  const act = { add: x => move(lists[0], lists[1], 'added'), rem: x => move(lists[1], lists[0], 'removed'), up: () => step(-1), dn: () => step(1) };
  for (const k in act) $('.' + k, s).addEventListener('click', e => { if (e.detail > 1 && act[k].length) return; if (e.currentTarget.ariaDisabled === 'true') { say.textContent = k === 'add' || k === 'rem' || !on(lists[1]).length ? `Choose a column in the ${k === 'add' ? 'first' : 'second'} list.` : 'It cannot go further.'; return; } act[k](); paint(); }); paint();
})();

// bottom sheet: half height, full height, closed. A drag on its top does the same as the short line, Close and Escape
(() => { const s = $('.s-bsh'); if (!s) return; const sh = $('.sh', s), bk = $('.bk', s), pg = $('.pg', s), op = $('.op', s), gr = $('.gr', s), hd = $('.hd', s), list = $$('li button', s); let live = false, from = null, held = false, grew = 0;
  const full = v => { sh.classList.toggle('full', v); gr.setAttribute('aria-expanded', v); };
  const open = (v, user) => { sh.hidden = bk.hidden = !v; pg.inert = v; live = v && user; if (live) sh.setAttribute('aria-modal', 'true'); else sh.removeAttribute('aria-modal'); full(false); if (user) (v ? list.find(b => b.ariaPressed === 'true') : op).focus({ preventScroll: true }); };
  op.addEventListener('click', () => open(true, true)); [bk, $('.cl', s)].forEach(b => b.addEventListener('click', () => open(false, true))); gr.addEventListener('click', () => { if (!held) { grew = Date.now(); full(!sh.classList.contains('full')); } });
  list.forEach(b => b.addEventListener('click', () => { if (Date.now() - grew < 400) return; list.forEach(x => x.setAttribute('aria-pressed', x === b)); $('.at', s).textContent = $('b', b).textContent; open(false, true); }));
  hd.addEventListener('pointerdown', e => { held = false; if (!e.target.closest('.cl') && !e.button) from = { y: e.clientY, h: sh.offsetHeight }; });
  document.addEventListener('pointermove', e => { if (!from) return; const d = e.clientY - from.y; if (!held && Math.abs(d) < 5) return; if (!held) { held = true; hd.setPointerCapture(e.pointerId); sh.classList.add('pull'); } sh.style.height = d < 0 ? Math.min(from.h - d, sh.parentNode.clientHeight * .94) + 'px' : ''; sh.style.transform = d > 0 ? `translateY(${d}px)` : ''; });
  const end = e => { if (!from) return; const d = e.clientY - from.y; from = null; sh.classList.remove('pull'); sh.style.height = sh.style.transform = ''; setTimeout(() => { held = false; }); if (!held || e.type === 'pointercancel') return; if (d > 50) sh.classList.contains('full') && d < 130 ? full(false) : open(false, true); else if (d < -30) full(true); };
  document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end); holdKeys(sh, () => live, () => open(false, true)); open(true);
})();

// action sheet: the safe choice gets the focus first; each choice says what it did
(() => { const s = $('.s-ash'); if (!s) return; const sh = $('.sh', s), bk = $('.bk', s), pg = $('.pg', s), op = $('.op', s), no = $('.no', s), tx = $('.tx', s), st = $('.st', s), words = tx.textContent; let live = false;
  const open = (v, user) => { sh.hidden = bk.hidden = !v; pg.inert = v; live = v && user; if (live) { sh.setAttribute('aria-modal', 'true'); st.textContent = ''; } else sh.removeAttribute('aria-modal'); if (user) (v ? no : op).focus({ preventScroll: true }); };
  const done = (t, left) => { open(false, true); st.textContent = t; tx.textContent = left; op.textContent = 'Write again'; };
  op.addEventListener('click', () => { if (op.textContent === 'Cancel') return open(true, true); tx.textContent = words; op.textContent = 'Cancel'; st.textContent = ''; });
  $('.del', s).addEventListener('click', () => done('Draft deleted.', '')); $('.sv', s).addEventListener('click', () => done('Draft saved.', '')); [bk, no].forEach(b => b.addEventListener('click', () => open(false, true)));
  holdKeys(sh, () => live, () => open(false, true)); open(true);
})();

// banner: closing it leaves a small button in the header, and the focus goes there
(() => { const s = $('.s-ban'); if (!s) return; const bn = $('.bn', s), nt = $('.nt', s), x = $('.x', s), show = v => { bn.hidden = !v; nt.hidden = v; (v ? x : nt).focus(); };
  x.addEventListener('click', () => show(false)); nt.addEventListener('click', () => show(true)); $('.more', s).addEventListener('click', e => { e.preventDefault(); $('.hr', s).focus(); });
})();

// window splitter: the bar holds the width of the first part in percent; arrows, Home, End and Enter as in the W3C pattern
(() => { const s = $('.s-spl'); if (!s) return; const bar = $('.bar', s), ps = $('.ps', s), a = $('.a', s), pre = $$('.tb button', s), rtl = () => getComputedStyle(ps).direction === 'rtl'; let now = 40, last = 40;
  const set = n => { now = n < 5 ? 0 : Math.max(10, Math.min(70, Math.round(n))); if (now) last = now; ps.style.setProperty('--w', now + '%'); a.hidden = !now; bar.setAttribute('aria-valuenow', now); bar.setAttribute('aria-valuetext', now ? now + ' percent' : 'Closed'); pre.forEach(b => b.setAttribute('aria-pressed', +b.dataset.w === now)); };
  pre.forEach(b => b.addEventListener('click', () => set(+b.dataset.w)));
  bar.addEventListener('keydown', e => { const n = { ArrowLeft: now <= 10 ? 0 : now - 5, ArrowRight: now ? now + 5 : 10, Home: 0, End: 70, Enter: now ? 0 : last }[rtl() && { ArrowLeft: 'ArrowRight', ArrowRight: 'ArrowLeft' }[e.key] || e.key]; if (n === undefined) return; e.preventDefault(); set(n); });
  bar.addEventListener('pointerdown', e => { if (e.button) return; bar.setPointerCapture(e.pointerId); bar.focus(); e.preventDefault(); });
  bar.addEventListener('pointermove', e => { if (!bar.hasPointerCapture(e.pointerId)) return; const r = ps.getBoundingClientRect(); set(((rtl() ? r.right - e.clientX : e.clientX - r.left) - 5) / r.width * 100); }); set(40);
})();

// splash screen: a cold start shows it until the data is there; an app that is still in memory does not
(() => { const s = $('.s-spsh'); if (!s) return; const sp = $('.sp', s), ap = $('.ap', s), st = $('.st', s); let timer; const show = (v, t) => { sp.hidden = !v; ap.hidden = v; st.textContent = t; };
  $('.go', s).addEventListener('click', () => { clearTimeout(timer); show(true, 'The app starts and loads the tides.'); timer = setTimeout(() => show(false, 'Ready after 1.2 seconds. The splash screen goes at once.'), 1200); });
  $('.re', s).addEventListener('click', () => { clearTimeout(timer); show(false, 'Ready at once. The app was still in memory, so there is no splash screen.'); });
})();

// anchor selector: nine radio buttons in rows; the up and down arrow keys move by a row, not by one
(() => { const s = $('.s-anc'); if (!s) return; const all = $$('input', s), pv = $('.pv', s), tag = $('span', pv), out = $('output', s), side = ['start', 'center', 'end'];
  const set = i => { all[i].checked = true; pv.dataset.at = i; tag.style.placeSelf = side[Math.floor(i / 3)] + ' ' + side[i % 3]; out.textContent = all[i].ariaLabel; };
  all.forEach((r, i) => { r.addEventListener('change', () => set(i)); r.addEventListener('keydown', e => { const x = i % 3, n = { ArrowLeft: x ? i - 1 : i, ArrowRight: x < 2 ? i + 1 : i, ArrowUp: i > 2 ? i - 3 : i, ArrowDown: i < 6 ? i + 3 : i }[e.key]; if (n === undefined) return; e.preventDefault(); set(n); all[n].focus(); }); }); set(8);
})();

// column view: each open folder adds a column; up and down move in a column, left and right between columns
(() => { const s = $('.s-cvw'); if (!s) return; const box = $('.cols', s), st = $('.st', s);
  const tree = { Portraits: { 'Farida, passport photo.jpg': '1.1 MB, 3 November', 'Tariq and the twins.jpg': '4.8 MB, 9 November' }, Products: { 'Brass lamps': { 'Lamp, front.jpg': '2.9 MB, 12 October', 'Lamp, switched on.jpg': '3.1 MB, 12 October' }, 'Tea tins': { 'Six tins in a row.jpg': '3.6 MB, 20 October' } }, Weddings: { 'Meera and Arjun': { 'Ceremony.jpg': '5.2 MB, 28 November', 'Guests at the gate.jpg': '4.4 MB, 28 November', 'Lunch.jpg': '3.9 MB, 28 November' }, 'Zoya and Imran': { 'Evening lights.jpg': '4.1 MB, 6 December' } }, 'Price list.pdf': '180 KB, 1 September' };
  const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x) n.textContent = x; return n; }, col = i => $$('ul', box)[i], picked = u => $('[aria-selected="true"]', u);
  const add = (dir, name) => { const u = el('ul'); u.setAttribute('role', 'listbox'); u.setAttribute('aria-label', name); Object.keys(dir).forEach((k, i) => { const li = el('li', typeof dir[k] === 'string' ? '' : 'dir', k); li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false'); if (li.className) li.setAttribute('aria-description', 'folder'); li.tabIndex = i ? -1 : 0; li._v = dir[k]; u.append(li); }); box.append(u); return u; };
  const pick = (li, focus) => { const u = li.parentNode; while (u.nextSibling) u.nextSibling.remove(); $$('li', u).forEach(x => { x.setAttribute('aria-selected', x === li); x.tabIndex = x === li ? 0 : -1; });
    if (li.className) add(li._v, li.textContent); else { const d = el('div', 'inf'); d.innerHTML = '<svg viewBox="0 0 44 54" aria-hidden="true"><path d="M3 2h26l12 12v38H3z" fill="#fff" stroke="#868e9c" stroke-width="2"/><path d="M29 2v12h12" fill="none" stroke="#868e9c" stroke-width="2"/></svg>'; d.append(el('b', '', li.textContent), el('p', '', li._v)); box.append(d); }
    st.textContent = $$('ul', box).map(picked).filter(Boolean).map(x => x.textContent).join(' / '); if (focus) li.focus({ preventScroll: true }); box.scrollLeft = box.scrollWidth * (getComputedStyle(box).direction === 'rtl' ? -1 : 1); };
  box.addEventListener('click', e => { const li = e.target.closest('li'); if (li) pick(li, true); });
  box.addEventListener('keydown', e => { const li = e.target.closest('li'); if (!li || e.ctrlKey || e.metaKey || e.altKey) return; const u = li.parentNode, all = $$('li', u), i = all.indexOf(li), at = $$('ul', box).indexOf(u), next = col(at + 1);
    const key = getComputedStyle(box).direction === 'rtl' && { ArrowLeft: 'ArrowRight', ArrowRight: 'ArrowLeft' }[e.key] || e.key;
      let to = { ArrowDown: all[i + 1] || li, ArrowUp: all[i - 1] || li, Home: all[0], End: all[all.length - 1], ArrowRight: li.ariaSelected !== 'true' ? li : next ? picked(next) || $('li', next) : li, ArrowLeft: at ? picked(col(at - 1)) : li, Enter: li, ' ': li }[key];
    if (!to && /^\S$/.test(e.key)) to = [...all.slice(i + 1), ...all.slice(0, i)].find(x => x.textContent.toLowerCase().startsWith(e.key.toLowerCase())); if (!to) return; e.preventDefault(); if (to !== li || li.ariaSelected !== 'true') pick(to, true); });
  add(tree, 'Studio'); pick($$('li', box)[2]); pick($$('li', col(1))[0]); box.scrollLeft = 0;
})();

// one-page site: a link jumps inside the page and takes the focus along; the bar marks the part that people read now
(() => { const s = $('.s-onep'); if (!s) return; const sc = $('.sc', s), links = $$('nav a', s), parts = $$('section', s), calm = matchMedia('(prefers-reduced-motion:reduce)');
  const mark = () => { const end = sc.scrollTop + sc.clientHeight > sc.scrollHeight - 2; let on = -1; parts.forEach((p, i) => { if (p.offsetTop <= sc.scrollTop + 60) on = i; }); if (end && sc.scrollTop) on = parts.length - 1; links.forEach((a, i) => i === on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
  links.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); parts[i].focus({ preventScroll: true }); sc.scrollTo({ top: parts[i].offsetTop, behavior: calm.matches ? 'auto' : 'smooth' }); })); sc.addEventListener('scroll', mark, { passive: true });
})();
