/* ---------- Core controls added 2026-12-24 ---------- */
// checkbox: the top box ticks the whole group and shows a line when only some boxes are ticked
(() => { const s = $('.s-chk'); if (!s) return; const f = $('form', s), all = $('.all input', s), kids = $$('label:not(.all) input:not(:disabled)', s), er = $('.er', s), st = $('.st', s), go = $('button', s);
  const say = t => { er.textContent = t; $('fieldset', s).classList.toggle('bad', !!t); };
  const draw = () => { const n = kids.filter(k => k.checked).length; all.checked = n === kids.length; all.indeterminate = n > 0 && n < kids.length; if (n) say(''); st.textContent = ''; };
  all.addEventListener('change', () => { kids.forEach(k => { k.checked = all.checked; }); draw(); });
  kids.forEach(k => k.addEventListener('change', draw));
  f.addEventListener('submit', e => { e.preventDefault(); const on = kids.filter(k => k.checked), mb = on.reduce((a, k) => a + +k.value, 0);
    if (!on.length) { say('Select at least one item to download.'); return kids[0].focus(); }
    if (go.ariaBusy === 'true') return; go.ariaBusy = 'true'; st.textContent = 'Preparing the file…';
    setTimeout(() => { go.ariaBusy = null; st.textContent = `We will email a link to your file (${mb > 999 ? (mb / 1024).toFixed(1) + ' GB' : mb + ' MB'}).`; }, 1100); });
  draw();
})();

// tree view: one Tab stop; arrow keys, Home, End, first letters and * as in the W3C pattern; Enter opens a file or a folder
(() => { const s = $('.s-tree'); if (!s) return; const tree = $('.tv', s), st = $('.st', s); let typed = '', timer;
  const items = () => $$('li', tree), isOpen = n => n.getAttribute('aria-expanded'), up = n => n.parentElement.closest('li'), name = n => n.firstElementChild.textContent;
  const seen = () => items().filter(n => { for (let p = up(n); p; p = up(p)) if (isOpen(p) === 'false') return false; return true; });
  const stop = n => items().forEach(x => { x.tabIndex = x === n ? 0 : -1; });
  const go = n => { if (!n) return; stop(n); n.focus({ preventScroll: true }); const r = n.firstElementChild, a = r.getBoundingClientRect(), b = tree.getBoundingClientRect(); if (a.top < b.top) tree.scrollTop -= b.top - a.top + 2; else if (a.bottom > b.bottom) tree.scrollTop += a.bottom - b.bottom + 2; };
  const add = (n, names, off) => { $('ul', n).innerHTML = ''; names.forEach(t => { const li = document.createElement('li'), r = document.createElement('span'); li.setAttribute('role', 'treeitem'); li.setAttribute(off ? 'aria-disabled' : 'aria-selected', off ? 'true' : 'false'); r.className = 'r'; r.textContent = t; li.append(r); li.tabIndex = -1; $('ul', n).append(li); }); count(); };
  // items can arrive later, so each one says its level, its place and the size of its group
  const count = () => items().forEach(n => { const g = [...n.parentElement.children]; let l = 1; for (let p = up(n); p; p = up(p)) l++; n.setAttribute('aria-level', l); n.setAttribute('aria-setsize', g.length); n.setAttribute('aria-posinset', g.indexOf(n) + 1); });
  const open = (n, v) => { n.setAttribute('aria-expanded', v); if (!v) return; if (n.classList.contains('none')) add(n, ['This folder is empty'], true);
    if (n.classList.contains('lazy')) { n.classList.remove('lazy'); n.setAttribute('aria-busy', 'true'); add(n, ['Loading…'], true); st.textContent = 'Loading ' + name(n) + '…';
      setTimeout(() => { const at = n.contains(document.activeElement) && document.activeElement !== n; n.removeAttribute('aria-busy'); add(n, ['Paint and brushes.pdf', 'Plumber, March.pdf', 'Tiles.pdf']); st.textContent = '3 files in ' + name(n) + '.'; if (at) go($('li', n)); }, 900); } };
  const act = n => { if (n.getAttribute('aria-disabled')) return; if (isOpen(n)) return open(n, isOpen(n) === 'false'); $$('[aria-selected]', tree).forEach(x => x.setAttribute('aria-selected', x === n)); st.textContent = 'Open file: ' + name(n); };
  tree.addEventListener('click', e => { const r = e.target.closest('.r'); if (r) { go(r.parentElement); act(r.parentElement); } });
  tree.addEventListener('keydown', e => { const n = e.target.closest('li'); if (!n || e.ctrlKey || e.metaKey || e.altKey) return; const v = seen(), i = v.indexOf(n), k = getComputedStyle(tree).direction === 'rtl' && { ArrowLeft: 'ArrowRight', ArrowRight: 'ArrowLeft' }[e.key] || e.key; let to;
    if (k === 'ArrowDown') to = v[i + 1]; else if (k === 'ArrowUp') to = v[i - 1]; else if (k === 'Home') to = v[0]; else if (k === 'End') to = v[v.length - 1];
    else if (k === 'ArrowRight') { if (isOpen(n) === 'false') open(n, true); else if (isOpen(n)) to = $('li', n); }
    else if (k === 'ArrowLeft') { if (isOpen(n) === 'true') open(n, false); else to = up(n); }
    else if (k === 'Enter' || k === ' ') act(n);
    else if (k === '*') [...n.parentElement.children].filter(x => isOpen(x) === 'false').forEach(x => open(x, true));
    else if (k.length === 1) { clearTimeout(timer); timer = setTimeout(() => { typed = ''; }, 600); typed += k.toLowerCase(); const from = typed.length > 1 ? i : i + 1; to = [...v.slice(from), ...v.slice(0, from)].find(x => name(x).toLowerCase().startsWith(typed)); }
    else return; e.preventDefault(); e.stopPropagation(); go(to); });
  // the next Tab into the tree lands on the open file, or on the closed folder that holds it
  const rest = () => { let n = $('[aria-selected="true"]', tree) || $('li', tree); for (let p = up(n); p; p = up(p)) if (isOpen(p) === 'false') n = p; stop(n); };
  tree.addEventListener('focusout', e => { if (!tree.contains(e.relatedTarget)) rest(); }); count(); rest();
})();

// button: a button that is not ready stays reachable and says why; a busy one ignores a second press
(() => { const s = $('.s-btns'); if (!s) return; const name = $('input', s), pub = $('.b1', s), save = $('.b2', s), del = $('.b3', s), why = $('.why', s); let kept = '';
  const ready = () => { const ok = !!name.value.trim(); pub.setAttribute('aria-disabled', !ok); why.textContent = ok ? '' : 'Add a name to publish.'; };
  const run = (b, now, then, done) => { if (b.ariaBusy === 'true') return; const was = b.textContent; b.ariaBusy = 'true'; b.textContent = now; why.textContent = ''; setTimeout(() => { b.ariaBusy = null; b.textContent = then || was; why.textContent = done; }, 1300); };
  name.addEventListener('input', () => { if (pub.ariaBusy !== 'true') pub.textContent = 'Publish'; del.textContent = 'Delete'; ready(); });
  pub.addEventListener('click', () => { if (pub.getAttribute('aria-disabled') === 'true') return name.focus(); run(pub, 'Publishing', 'Publish again', 'The event is public.'); });
  save.addEventListener('click', () => run(save, 'Saving', '', 'Draft saved. Only you can see it.'));
  del.addEventListener('click', () => { if (del.textContent === 'Delete') { kept = name.value; name.value = ''; ready(); del.textContent = 'Undo delete'; why.textContent = 'Draft deleted.'; } else { name.value = kept; del.textContent = 'Delete'; ready(); why.textContent = 'The draft is back.'; } });
})();

// link: a jump inside the page moves the focus too, so the next Tab starts from there
(() => { const s = $('.s-lnk'); if (!s) return; const pg = $('.pg', s), end = $('.end', s);
  $('.in', s).addEventListener('click', e => { e.preventDefault(); pg.scrollTop = pg.scrollHeight; end.focus({ preventScroll: true }); });
  const b = $('button', s), st = $('.act span', s); b.addEventListener('click', () => { const off = b.textContent === 'Cancel my ticket'; b.textContent = off ? 'Undo' : 'Cancel my ticket'; st.textContent = off ? 'Ticket cancelled.' : ''; });
})();

// text input: the address is checked after a pause, and an error shows only after people leave the field; a slow answer for older text is dropped
(() => { const s = $('.s-txt'); if (!s) return; const shop = $('#ti-n', s), addr = $('#ti-a', s), used = ['meera', 'pottery', 'shop', 'meera-pottery']; let timer, wrong = '';
  const tell = (i, t, kind) => { const f = i.closest('.f'); f.classList.toggle('bad', kind === 'bad'); f.classList.toggle('good', kind === 'good'); $('.m', f).textContent = t; if (kind === 'bad') i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid'); };
  const rule = v => !v ? 'Enter an address for your page.' : !/^[a-z0-9-]+$/.test(v) ? 'Use only small letters, numbers and hyphens.' : '';
  /* in the field, a problem is a quiet note; outside it, an error */
  const report = note => { if (!wrong) return; if (document.activeElement === addr) tell(addr, note); else tell(addr, wrong, 'bad'); };
  const answer = () => { const v = addr.value; if (used.includes(v)) { wrong = `${v} is taken. ${v}-studio is free.`; report('This address is not free yet.'); } else tell(addr, 'This address is free.', 'good'); };
  addr.addEventListener('input', () => { clearTimeout(timer); wrong = ''; tell(addr, ''); timer = setTimeout(() => { wrong = rule(addr.value); if (wrong) return report(wrong); tell(addr, 'Checking…'); timer = setTimeout(answer, 700); }, 500); });
  addr.addEventListener('blur', () => { wrong = wrong || rule(addr.value); if (!wrong) return; clearTimeout(timer); report(''); });
  shop.addEventListener('change', () => tell(shop, shop.value.trim() ? '' : 'Enter a shop name.', shop.value.trim() ? '' : 'bad'));
  shop.addEventListener('input', () => { if (shop.value.trim()) tell(shop, ''); }); answer();
})();

// textarea: grows with the text up to a limit; text over the count stays, with a clear message
(() => { const s = $('.s-txa'); if (!s) return; const f = $('form', s), t = $('textarea', s), er = $('.er', s), ct = $('.ct', s), say = $('.sr', s), go = $('button', f), done = $('.done', s), MAX = 140; let timer;
  const left = () => { const n = MAX - t.value.length, w = Math.abs(n) === 1 ? 'character' : 'characters'; return n < 0 ? `${-n} ${w} too many` : `${n} ${w} left`; };
  const grow = () => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; };
  const draw = () => { grow(); ct.textContent = left(); f.classList.toggle('bad', t.value.length > MAX); er.textContent = ''; t.removeAttribute('aria-invalid'); };
  t.addEventListener('input', () => { draw(); clearTimeout(timer); timer = setTimeout(() => { say.textContent = left(); }, 1000); });   // a screen reader hears the count after a pause, not on each key
  f.addEventListener('submit', e => { e.preventDefault(); if (go.ariaBusy === 'true') return; const n = t.value.length, bad = !t.value.trim() ? 'Enter what is wrong.' : n > MAX ? 'Make the text shorter.' : '';
    er.textContent = bad; if (bad) { f.classList.add('bad'); t.setAttribute('aria-invalid', 'true'); return t.focus(); }
    go.ariaBusy = 'true'; go.textContent = 'Sending…'; setTimeout(() => { go.ariaBusy = null; go.textContent = 'Send report'; $('blockquote', s).textContent = t.value.trim(); f.hidden = true; done.hidden = false; $('b', done).focus(); }, 1000); });
  $('button', done).addEventListener('click', () => { done.hidden = true; f.hidden = false; grow(); t.focus(); });
  draw(); new ResizeObserver(() => { if (t.offsetWidth) grow(); }).observe(s);
})();

// select: the second list waits for the first one; it can load, fail or have nothing in it
(() => { const s = $('.s-slct'); if (!s) return; const a = $('#sl-s', s), c = $('#sl-c', s), er = $('#sl-e', s), m = $('#sl-m', s), re = $('.re', s); let run = 0, fails = 1;
  const CITY = { Goa: [], Karnataka: ['Bengaluru', 'Hubballi', 'Mysuru'], Maharashtra: ['Mumbai', 'Nagpur', 'Nashik', 'Pune'], 'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'], 'Dadra and Nagar Haveli and Daman and Diu': ['Silvassa'], Delhi: ['New Delhi'] };
  const fill = (names, off, text) => { c.innerHTML = '<option value="">Select a city</option>'; names.forEach(n => c.add(new Option(n))); c.disabled = off; c.classList.remove('bad'); m.textContent = text; };
  const load = () => { const st = a.value, me = ++run; re.hidden = true; if (!st) return fill([], true, 'Select a state first.'); fill([], true, 'Loading cities…');
    setTimeout(() => { if (me !== run) return; if (st === 'Karnataka' && fails) { fails--; fill([], true, 'The cities did not load.'); c.classList.add('bad'); re.hidden = false; return; }
      const n = CITY[st]; fill(n, !n.length, n.length ? '' : `We have no centre in ${st} yet.`); }, 800); };
  const wrong = (el, p, t) => { el.classList.toggle('bad', !!t); if (t) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); p.textContent = t; };
  a.addEventListener('change', () => { wrong(a, er, ''); load(); }); c.addEventListener('change', () => wrong(c, m, ''));
  re.addEventListener('click', () => { load(); a.focus(); });
  $('form', s).addEventListener('submit', e => { e.preventDefault(); if (!a.value) { wrong(a, er, 'Select a state.'); return a.focus(); } if (c.disabled) return; if (!c.value) { wrong(c, m, 'Select a city.'); return c.focus(); } m.textContent = `Centres in ${c.value} are on the map.`; });
})();

// radio buttons: nothing is chosen in advance; Continue with no choice says what to do
(() => { const s = $('.s-rad'); if (!s) return; const r = $$('input:not(:disabled)', s), fs = $('fieldset', s), er = $('.er', s), st = $('.st', s);
  r.forEach(x => x.addEventListener('change', () => { er.textContent = st.textContent = ''; fs.classList.remove('bad'); }));
  $('form', s).addEventListener('submit', e => { e.preventDefault(); const on = r.find(x => x.checked); if (!on) { er.textContent = 'Select a day.'; fs.classList.add('bad'); return r[0].focus(); } st.textContent = on.value === 'later' ? 'We will ask you again by email.' : `We will come ${on.value}.`; });
})();

// switch: acts at once; a slow device shows that it works on it, a failed one goes back
(() => { const s = $('.s-swt'); if (!s) return; const sw = $$('input', s);
  const draw = () => { sw.forEach(i => { $('b', i.parentElement).textContent = i.checked ? 'On' : 'Off'; }); $('.n', s).textContent = sw.filter(i => i.checked).length + ' on'; };
  sw.forEach((i, k) => { const li = i.closest('li'), msg = $('small', li), rest = msg.textContent; let busy = false;
    i.addEventListener('change', () => { if (busy) { i.checked = !i.checked; return; } li.classList.remove('fail'); draw(); if (!k) return;
      const want = i.checked; busy = true; li.classList.add('busy'); msg.textContent = want ? 'Turning on…' : 'Turning off…';
      setTimeout(() => { busy = false; li.classList.remove('busy'); if (k === 2) { i.checked = !want; li.classList.add('fail'); msg.textContent = `No answer. The fan is still ${want ? 'off' : 'on'}.`; } else msg.textContent = want ? 'On. Hot in 15 minutes.' : rest; draw(); }, 1200); }); }); draw();
})();

// date picker: a typed date and a calendar set the same value; the keys follow the W3C date picker dialog
(() => { const s = $('.s-date'); if (!s) return; const box = $('.f', s), inp = $('#dte-i', s), nat = $('#dte-n', s), op = $('.op', s), msg = $('#dte-m', s), dlg = $('.dlg', s), title = $('#dte-t', s), body = $('tbody', s);
  const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], two = n => String(n).padStart(2, '0');
  const at = (y, m, d) => new Date(y, m, d), plus = (d, n) => at(d.getFullYear(), d.getMonth(), d.getDate() + n), same = (a, b) => !!a && !!b && +a === +b, slash = d => `${two(d.getDate())}/${two(d.getMonth() + 1)}/${d.getFullYear()}`, iso = d => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
  const long = d => `${DAY[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`, now = new Date(), today = at(now.getFullYear(), now.getMonth(), now.getDate()), first = plus(today, 1), last = at(today.getFullYear() + 1, today.getMonth(), today.getDate()); let val = null, cur = today;
  const eg = first.getDay() ? first : plus(first, 1), hint = `For example, ${slash(eg)}. We do not work on Sundays.`;
  const no = d => d < first ? 'Choose a day after today.' : d > last ? 'Choose a day in the next 12 months.' : !d.getDay() ? 'We do not work on Sundays. Choose another day.' : '';
  // months of a different length: 31 January and one month becomes the last day of February
  const month = (d, n) => { const t = at(d.getFullYear(), d.getMonth() + n, 1); return at(t.getFullYear(), t.getMonth(), Math.min(d.getDate(), at(t.getFullYear(), t.getMonth() + 1, 0).getDate())); };
  const read = t => { const m = t.trim().toLowerCase().match(/^(\d{1,2})[\s\/.-]+(\d{1,2}|[a-z]{3,9})[\s\/.-]+(\d{4})$/); if (!m) return null; const k = /\d/.test(m[2]) ? m[2] - 1 : MON.findIndex(x => x.toLowerCase().startsWith(m[2])), d = at(+m[3], k, +m[1]); return k >= 0 && d.getMonth() === k && d.getDate() === +m[1] ? d : null; };
  const tell = (t, bad) => { msg.textContent = t; box.classList.toggle('bad', !!bad); if (bad) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid'); };
  const set = d => { val = d; inp.value = slash(d); nat.value = iso(d); op.setAttribute('aria-label', 'Change date, ' + long(d)); tell('We will come on ' + long(d) + '.'); };
  const draw = focus => { const y = cur.getFullYear(), m = cur.getMonth(), n = at(y, m + 1, 0).getDate(), gap = (at(y, m, 1).getDay() + 6) % 7; title.textContent = MON[m] + ' ' + y; body.innerHTML = '';
    for (let i = 0; i < gap + n; i += 7) { const tr = body.insertRow(); for (let j = i; j < i + 7; j++) { const td = tr.insertCell(), d = at(y, m, j - gap + 1); if (j < gap || j >= gap + n) continue; td.textContent = d.getDate(); td.tabIndex = same(d, cur) ? 0 : -1; td._d = d; td.setAttribute('aria-label',long(d));
      if (same(d, val)) td.setAttribute('aria-selected', 'true'); if (same(d, today)) td.setAttribute('aria-current', 'date'); if (no(d)) td.setAttribute('aria-disabled', 'true'); if (focus && same(d, cur)) td.focus({ preventScroll: true }); } } };
  const show = () => { cur = val || read(inp.value) || today; dlg.hidden = false; op.setAttribute('aria-expanded', 'true'); draw(true); };
  const hide = back => { if (dlg.hidden) return; dlg.hidden = true; op.setAttribute('aria-expanded', 'false'); if (back) op.focus(); };
  const pick = d => { if (no(d)) { cur = d; return draw(true); } set(d); hide(true); };
  op.addEventListener('click', () => dlg.hidden ? show() : hide(true)); $('.cl', s).addEventListener('click', () => hide(true));
  $('.pv', s).addEventListener('click', () => { cur = month(cur, -1); draw(); }); $('.nx', s).addEventListener('click', () => { cur = month(cur, 1); draw(); });
  body.addEventListener('click', e => { const td = e.target.closest('td'); if (td && td._d) pick(td._d); });
  dlg.addEventListener('mousedown', e => { if (!e.target.closest('button,td[tabindex]')) e.preventDefault(); });   // a click on the words keeps the focus, so Escape still works
  dlg.addEventListener('keydown', e => { const k = e.key, stop = () => { e.preventDefault(); e.stopPropagation(); };
    if (k === 'Escape') { stop(); return hide(true); }
    if (k === 'Tab') { const t = [...$$('button', dlg), $('td[tabindex="0"]', dlg)], i = t.indexOf(document.activeElement); stop(); return t[(i + (e.shiftKey ? t.length - 1 : 1)) % t.length].focus(); }
    const td = e.target.closest('td'); if (!td || e.ctrlKey || e.metaKey || e.altKey) return; if (k === 'Enter' || k === ' ') { stop(); return pick(cur); } const wd = (cur.getDay() + 6) % 7;
    const to = { ArrowLeft: () => plus(cur, -1), ArrowRight: () => plus(cur, 1), ArrowUp: () => plus(cur, -7), ArrowDown: () => plus(cur, 7), Home: () => plus(cur, -wd), End: () => plus(cur, 6 - wd), PageUp: () => month(cur, e.shiftKey ? -12 : -1), PageDown: () => month(cur, e.shiftKey ? 12 : 1) }[k];
    if (to) { stop(); cur = to(); draw(true); } });
  s.addEventListener('pointerdown', e => { if (!dlg.contains(e.target) && !op.contains(e.target)) hide(); });
  inp.addEventListener('change', () => { const t = inp.value.trim(), d = read(t); if (d && !no(d)) return set(d); val = null; nat.value = ''; op.setAttribute('aria-label', 'Choose a date'); if (!t) return tell(hint); tell(d ? no(d) : `Enter a real date, for example ${slash(eg)}.`, true); });
  nat.min = iso(first); nat.max = iso(last); nat.addEventListener('change', () => { const p = nat.value.split('-'); if (p.length < 3) return; const d = at(+p[0], p[1] - 1, +p[2]); if (no(d)) { inp.value = slash(d); val = null; tell(no(d), true); } else set(d); });
  tell(hint);
})();

// file upload: the progress is a timer, nothing is sent; the first file stops half way so that Retry can be tried
(() => { const s = $('.s-file'); if (!s) return; const inp = $('input', s), dz = $('.dz', s), ul = $('ul', s), er = $('.er', s), no = $('.no', s), st = $('.st', s), MB = 1048576; let broke = false;
  const size = n => n >= MB ? (n / MB).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
  const room = () => { no.hidden = !!ul.children.length; };
  const add = f => { const li = document.createElement('li'); li.innerHTML = '<b></b><small></small><div><button type="button" class="again" hidden>Retry</button><button type="button" class="out">Cancel</button></div><progress max="100" value="0"></progress>';
    const name = $('b', li), info = $('small', li), bar = $('progress', li), again = $('.again', li), out = $('.out', li); let p = 0, timer; name.textContent = name.title = f.name; bar.setAttribute('aria-label', 'Upload of ' + f.name); again.setAttribute('aria-label', 'Retry ' + f.name);
    const word = (b, t) => { b.textContent = t; b.setAttribute('aria-label', t + ' ' + f.name); };
    const run = () => { li.classList.remove('fail'); again.hidden = true; bar.hidden = false; word(out, 'Cancel'); timer = setInterval(() => { p = Math.min(100, p + 5); bar.value = p; info.textContent = `${size(f.size * p / 100)} of ${size(f.size)}`;
      if (p === 55 && !broke) { broke = true; clearInterval(timer); li.classList.add('fail'); info.textContent = 'The connection stopped.'; st.textContent = f.name + ' did not upload.'; again.hidden = false; word(out, 'Remove'); }
      if (p === 100) { clearInterval(timer); bar.hidden = true; info.textContent = size(f.size) + ', uploaded'; st.textContent = f.name + ' uploaded.'; word(out, 'Remove'); } }, 90); };
    again.addEventListener('click', () => { p = 0; run(); out.focus(); });
    out.addEventListener('click', () => { clearInterval(timer); li.remove(); er.textContent = ''; st.textContent = f.name + ' removed.'; room(); inp.focus(); });
    ul.append(li); info.textContent = size(f.size); run(); };
  const take = files => { er.textContent = ''; for (const f of files) { const bad = ul.children.length >= 3 ? 'You can add 3 files at most.' : !/\.(pdf|jpe?g|png)$/i.test(f.name) ? `${f.name} must be a PDF, JPG or PNG.` : f.size > 5 * MB ? `${f.name} must be smaller than 5 MB.` : !f.size ? `${f.name} is empty.` : ''; if (bad) { er.textContent = bad; continue; } add(f); } room(); };
  inp.addEventListener('change', () => { take(inp.files); inp.value = ''; });
  ['dragenter', 'dragover'].forEach(k => dz.addEventListener(k, e => { e.preventDefault(); dz.classList.add('over'); })); dz.addEventListener('dragleave', () => dz.classList.remove('over'));
  dz.addEventListener('drop', e => { e.preventDefault(); dz.classList.remove('over'); take(e.dataTransfer.files); });
})();

// form layout: on Save each wrong field says how to fix it, and the first one gets the focus
(() => { const s = $('.s-fml'); if (!s) return; const st = $('.st', s), go = $('button', s), CHECK = [['a', v => v ? '' : 'Enter the street and house number.'], ['p', v => /^\d{6}$/.test(v.replace(/\s/g, '')) ? '' : 'Enter 6 digits.'], ['t', v => v ? '' : 'Enter the town or city.'], ['n', v => v ? '' : 'Enter the full name.']];
  const look = ([k, test]) => { const i = $('#fl-' + k, s), t = test(i.value.trim()), p = $(`#fl-${k}e`, s); p.textContent = t; if (t) { i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', p.id); } else { i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); } return t ? i : null; };
  CHECK.forEach(c => { const i = $('#fl-' + c[0], s); i.addEventListener('input', () => { st.textContent = ''; if (i.hasAttribute('aria-invalid')) look(c); }); });
  $('form', s).addEventListener('submit', e => { e.preventDefault(); if (go.ariaBusy === 'true') return; const bad = CHECK.map(look).filter(Boolean);
    if (bad.length) { st.textContent = bad.length === 1 ? '1 answer to fix' : bad.length + ' answers to fix'; const sc = $('.sc', s); bad[0].focus({ preventScroll: true }); sc.scrollTop += bad[0].closest('.f').getBoundingClientRect().top - sc.getBoundingClientRect().top - 12; return; }
    go.ariaBusy = 'true'; st.textContent = 'Saving…'; setTimeout(() => { go.ariaBusy = null; st.textContent = 'Address saved.'; }, 900); });
})();

// tag and chip: the chips are buttons that filter; the tags in the list only describe
(() => { const s = $('.s-tch'); if (!s) return; const chips = $$('.ch button', s), li = $$('li', s), st = $('.st', s), no = $('.no', s);
  const draw = () => { const on = chips.filter(c => c.getAttribute('aria-pressed') === 'true').map(c => c.textContent); let n = 0; li.forEach(x => { const has = $$('i', x).map(i => i.textContent), ok = on.every(t => has.includes(t)); x.hidden = !ok; if (ok) n++; }); no.hidden = n > 0; st.textContent = n === 1 ? '1 recipe' : n + ' recipes'; };
  chips.forEach(c => c.addEventListener('click', () => { if (c.getAttribute('aria-disabled')) { st.textContent = 'There is no gluten free recipe this week.'; return; } c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'); draw(); }));
  $('button', no).addEventListener('click', () => { chips.forEach(c => c.setAttribute('aria-pressed', 'false')); draw(); chips[0].focus(); }); draw();
})();

// badge: the count stops at 99+ and goes away at zero; the button's name says the real number
(() => { const s = $('.s-bdg'); if (!s) return; const inb = $('.in', s), c = $('.c', s); let n = 98;
  const draw = say => { c.hidden = !n; c.textContent = n > 99 ? '99+' : n; const t = n ? `${n} unread` : 'no unread messages'; inb.setAttribute('aria-label', 'Inbox, ' + t); if (say) $('.sr', s).textContent = 'Inbox, ' + t; };
  $('.ad', s).addEventListener('click', () => { n++; draw(true); }); [inb, $('.rd', s)].forEach(b => b.addEventListener('click', () => { n = 0; draw(true); })); draw();
})();

// avatar: the picture, then the initials, then an icon; a long row folds behind a button
(() => { const s = $('.s-ava'); if (!s) return; const stk = $('.stk', s), first = n => { const w = n.split(' '); return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase(); };
  $$('li img', s).forEach(i => { const fall = () => { const a = i.parentElement; a.classList.add('k2'); a.textContent = first(a.nextElementSibling.firstChild.textContent); }; if (i.complete && !i.naturalWidth) fall(); else i.addEventListener('error', fall); });
  const all = ['Kavya Rao', 'Dev Menon', 'Maria Silva', 'Imran Khan', 'Asha Pillai', 'Tom Baker', 'Leela Das'], more = document.createElement('button'); more.type = 'button';
  all.forEach((n, i) => { const a = document.createElement('span'); a.className = 'a k' + i % 3; a.setAttribute('role', 'img'); a.setAttribute('aria-label', n); a.title = n; a.textContent = first(n); stk.append(a); }); stk.append(more);
  const fold = v => { [...stk.children].forEach((a, i) => { if (a !== more) a.hidden = v && i > 3; }); more.textContent = v ? '+' + (all.length - 4) : 'Fewer'; more.setAttribute('aria-expanded', !v); if (v) more.setAttribute('aria-label', `Show ${all.length - 4} more people`); else more.removeAttribute('aria-label'); };
  more.addEventListener('click', () => fold(more.getAttribute('aria-expanded') === 'true')); fold(true);
})();

// list and divider: the tick box adds a line after each item, to compare
(() => { const s = $('.s-lst'); if (!s) return; $('input', s).addEventListener('change', e => s.classList.toggle('lines', e.target.checked)); })();

// image: when the picture does not load, its place stays and the alt text is shown there
(() => { const s = $('.s-imge'); if (!s) return; const img = $('img', s), bx = $('.pic', s), no = $('.no', s), b = $('button', s), st = $('.st', s), good = img.src; $('.al span', s).textContent = $('.no span', s).textContent = img.alt;
  img.addEventListener('error', () => { bx.className = 'pic gone'; no.hidden = false; b.textContent = 'Load it again'; st.textContent = ''; });
  b.addEventListener('click', () => { if (no.hidden) { img.src = 'data:image/png;base64,AAAA'; return; } if (bx.classList.contains('wait')) return; bx.className = 'pic wait'; st.textContent = 'Loading…'; setTimeout(() => { img.src = good; no.hidden = true; bx.className = 'pic'; b.textContent = 'Break the picture'; st.textContent = ''; }, 900); });
})();

// toolbar: one Tab stop; left and right arrow keys move, up and down stay in the radio group, Space or Enter acts
(() => { const s = $('.s-tbr'); if (!s) return; const bar = $('.bar', s), B = $$('button', bar), R = $$('[role="radio"]', bar), ph = $('.ph', s), nm = $('.nm', s), un = $('.un', s), re = $('.re', s), SIZE = [[190, 142], [142, 142], [190, 107]];
  let now = { turn: 0, flip: false, shape: 0 }, past = [], next = []; const label = b => b.getAttribute('aria-label');
  const draw = () => { ph.style.transform = `rotate(${now.turn * 90}deg) scaleX(${now.flip ? -1 : 1})`; ph.style.width = SIZE[now.shape][0] + 'px'; ph.style.height = SIZE[now.shape][1] + 'px'; $('.fl', s).setAttribute('aria-pressed', now.flip); R.forEach((r, i) => r.setAttribute('aria-checked', i === now.shape)); un.setAttribute('aria-disabled', !past.length); re.setAttribute('aria-disabled', !next.length); };
  const change = o => { past.push(now); next = []; now = { ...now, ...o }; draw(); };
  const act = { ro: () => { change({ turn: now.turn + 1 }); return 'Rotated to the right'; }, fl: () => { change({ flip: !now.flip }); return now.flip ? 'Flipped' : 'Not flipped'; },
    un: () => { if (!past.length) return 'Nothing to undo yet'; next.push(now); now = past.pop(); draw(); return 'Undone'; }, re: () => { if (!next.length) return 'Nothing to redo'; past.push(now); now = next.pop(); draw(); return 'Done again'; } };
  const stop = b => B.forEach(x => { x.tabIndex = x === b ? 0 : -1; });
  B.forEach(b => { b.addEventListener('click', () => { stop(b); const i = R.indexOf(b); if (i < 0) nm.textContent = act[b.className](); else { if (i !== now.shape) change({ shape: i }); nm.textContent = label(b); } });
    b.addEventListener('focus', () => { stop(b); nm.textContent = label(b); }); b.addEventListener('pointerenter', () => { nm.textContent = label(b); }); });
  bar.addEventListener('keydown', e => { const n = B.length, i = B.indexOf(e.target), r = R.indexOf(e.target), k = getComputedStyle(bar).direction === 'rtl' && { ArrowLeft: 'ArrowRight', ArrowRight: 'ArrowLeft' }[e.key] || e.key; if (i < 0 || e.ctrlKey || e.metaKey || e.altKey) return; let to = { ArrowRight: B[(i + 1) % n], ArrowLeft: B[(i + n - 1) % n], Home: B[0], End: B[n - 1] }[k];
    if (r >= 0 && k === 'ArrowDown') to = R[(r + 1) % R.length]; if (r >= 0 && k === 'ArrowUp') to = R[(r + R.length - 1) % R.length]; if (!to) return; e.preventDefault(); e.stopPropagation(); to.focus(); });
  stop(B[0]); nm.textContent = 'Point at a tool to see its name'; draw();
})();
