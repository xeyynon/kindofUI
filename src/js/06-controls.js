/* ---------- Controls added 2026-12-24 ---------- */
// split button: the main part acts at once, the arrow opens a menu (arrow keys, Home, End, Escape)
(() => { const s = $('.s-sbtn'); if (!s) return; const more = $('.more', s), mn = $('.mn', s), st = $('.st', s), it = $$('.mn button', s);
  const open = (v, back) => { mn.hidden = !v; more.setAttribute('aria-expanded', v); if (v) it[0].focus(); else if (back) more.focus(); };
  const done = { 'Send tomorrow at 8 AM': 'Sends tomorrow at 8 AM.', 'Send and archive': 'Sent and archived.', 'Save as draft': 'Saved as a draft.' };
  $('.go', s).addEventListener('click', () => { open(false); st.textContent = 'Sent.'; });
  more.addEventListener('click', () => open(mn.hidden));
  more.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); open(true); } });
  it.forEach(b => b.addEventListener('click', () => { st.textContent = done[b.textContent]; open(false, true); }));
  mn.addEventListener('keydown', e => { const i = it.indexOf(document.activeElement), n = { ArrowDown: (i + 1) % it.length, ArrowUp: (i + it.length - 1) % it.length, Home: 0, End: it.length - 1 }[e.key];
    if (n !== undefined) { e.preventDefault(); it[n].focus(); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); open(false, true); } else if (e.key === 'Tab') open(false); });
  s.addEventListener('focusout', e => { if (!mn.hidden && e.relatedTarget && !$('.sb', s).contains(e.relatedTarget)) open(false); });
  s.addEventListener('click', e => { if (!e.target.closest('.sb')) open(false); });
})();

// number stepper: buttons, typing and arrow keys share one check; a number outside the limits is corrected with a reason
(() => { const s = $('.s-num'); if (!s) return; const q = $('input', s), msg = $('.msg', s), b = $$('.ns button', s), MIN = 1, MAX = 10; let v = 2;
  const show = why => { q.value = v; q.setAttribute('aria-valuenow', v); b[0].disabled = v <= MIN; b[1].disabled = v >= MAX; msg.textContent = why || (v >= MAX ? 'The limit is 10 per order.' : ''); $('.tot b', s).textContent = '₹' + (v * 320).toLocaleString('en-IN'); };
  const set = n => { const c = Math.max(MIN, Math.min(MAX, n)); v = c; show(c < n ? 'The limit is 10 per order.' : c > n ? 'The smallest order is 1.' : ''); };
  b.forEach(x => x.addEventListener('click', () => set(v + +x.dataset.d)));
  q.addEventListener('keydown', e => { const n = { ArrowUp: v + 1, ArrowDown: v - 1, Home: MIN, End: MAX }[e.key]; if (n === undefined) return; e.preventDefault(); set(n); });
  q.addEventListener('change', () => { const n = parseInt(q.value, 10); if (Number.isNaN(n)) show('Type a number from 1 to 10.'); else set(n); });
  show();
})();

// range slider: two real range inputs on one line; a handle cannot pass the other one
(() => { const s = $('.s-rng'); if (!s) return; const [a, z] = $$('input', s), bars = $('.bars', s), H = [2, 4, 7, 11, 15, 18, 16, 13, 10, 8, 7, 5, 4, 3, 3, 2, 2, 1, 1, 1], M = 10000, money = n => '₹' + n.toLocaleString('en-IN');
  bars.innerHTML = H.map(h => `<i style="height:${h * 5}%"></i>`).join('');
  const draw = () => { const lo = +a.value, hi = +z.value; $('output', s).textContent = money(lo) + ' to ' + money(hi); a.setAttribute('aria-valuetext', money(lo)); z.setAttribute('aria-valuetext', money(hi));
    const f = $('.tr>i', s); f.style.left = `calc(12px + (100% - 24px) * ${lo / M})`; f.style.right = `calc(12px + (100% - 24px) * ${1 - hi / M})`; let n = 0; [...bars.children].forEach((b, i) => { const on = i * 500 >= lo && i * 500 < hi; b.classList.toggle('on', on); if (on) n += H[i]; }); $('.n', s).textContent = n + ' stays'; a.style.zIndex = lo > M / 2 ? 2 : 1; z.style.zIndex = lo > M / 2 ? 1 : 2; };
  a.addEventListener('input', () => { a.value = Math.min(+a.value, +z.value - 500); draw(); }); z.addEventListener('input', () => { z.value = Math.max(+z.value, +a.value + 500); draw(); }); draw();
  /* a press on the line moves the handle that is nearer, so nobody has to drag (WCAG 2.5.7) */
  const tr = $('.tr', s); let onLine = false; tr.addEventListener('pointerdown', e => { onLine = e.target === tr; });
  tr.addEventListener('click', e => { if (!onLine) return; onLine = false; const b = tr.getBoundingClientRect(), v = Math.round((e.clientX - b.left - 12) / (b.width - 24) * M / 500) * 500, i = Math.abs(v - a.value) < Math.abs(v - z.value) || v < +a.value ? a : z;
    i.focus(); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); });
})();

// tag input: Enter or comma adds, Backspace in an empty field removes the last one, a repeat is shown and not added
(() => { const s = $('.s-tagin'); if (!s) return; const ul = $('ul', s), inp = $('input', s), st = $('.st', s);
  const all = () => [...ul.children].map(l => l.firstChild.textContent);
  const add = t => { t = t.trim(); if (!t) return; const i = all().findIndex(x => x.toLowerCase() === t.toLowerCase());
    if (i >= 0) { const l = ul.children[i]; l.classList.add('dup'); setTimeout(() => l.classList.remove('dup'), 900); st.textContent = all()[i] + ' is already there.'; return; }
    const li = document.createElement('li'), n = document.createElement('span'), x = document.createElement('button'); n.textContent = t; x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Remove ' + t);
    x.addEventListener('click', () => { li.remove(); st.textContent = t + ' removed.'; inp.focus(); }); li.append(n, x); ul.append(li); st.textContent = t + ' added.'; };
  ['Figma', 'User research', 'CSS'].forEach(add); st.textContent = '';
  inp.addEventListener('keydown', e => { if (e.isComposing) return; if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(inp.value); inp.value = ''; } else if (e.key === 'Backspace' && !inp.value && ul.lastChild) { st.textContent = ul.lastChild.firstChild.textContent + ' removed.'; ul.lastChild.remove(); } });
  inp.addEventListener('input', () => { if (inp.value.includes(',')) { inp.value.split(',').forEach(add); inp.value = ''; } });
  $('.box', s).addEventListener('click', e => { if (!e.target.closest('li')) inp.focus(); });
})();

// wheel picker: scroll snap does the turning, the row in the middle is the value
(() => { const s = $('.s-whl'); if (!s) return; const cols = $$('.col', s), two = n => String(n).padStart(2, '0');
  const say = () => { $('.t span', s).textContent = cols.map(c => two(c._v)).join(':'); };
  cols.forEach(c => { const by = +c.dataset.s || 1, n = +c.dataset.n / by; c.innerHTML = Array.from({ length: n }, (_, i) => `<div>${two(i * by)}</div>`).join('');
    const mark = i => { i = Math.max(0, Math.min(n - 1, i)); c._v = i * by; [...c.children].forEach((d, j) => d.classList.toggle('on', j === i)); c.setAttribute('aria-valuenow', c._v); c.setAttribute('aria-valuetext', two(c._v)); return i; };
    const H = () => c.children[0].offsetHeight || 36, go = i => { c.scrollTop = mark(i) * H(); say(); };
    c.addEventListener('scroll', () => { mark(Math.round(c.scrollTop / H())); say(); }, { passive: true });
    c.addEventListener('click', e => { const i = [...c.children].indexOf(e.target); if (i >= 0) go(i); });
    c.addEventListener('keydown', e => { const i = c._v / by, k = { ArrowUp: i + 1, ArrowDown: i - 1, Home: 0, End: n - 1 }[e.key]; if (k === undefined) return; e.preventDefault(); go(k); });
    mark(+c.dataset.v / by); const start = () => { if (c.offsetHeight) c.scrollTop = c._v / by * H(); };
    start(); new ResizeObserver(start).observe(c); }); say();
})();

// product tour: a hole in a dark layer shows the part, the tip sits next to it; Skip and Escape always work
(() => { const s = $('#tr-s'); if (!s) return; const hole = $('.hole', s), tip = $('.tip', s), again = $('.again', s); let i = 0;
  const T = [['Make your first board', 'A board holds one project.'], ['Find anything', 'Search looks in every board.'], ['Work together', 'Share a board by link or email.']];
  const place = () => { if (tip.hidden || !s.offsetWidth) return; const t = $(`[data-t="${i}"]`, s), p = 4; let x = 0, y = 0; for (let e = t; e && e !== s; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
    Object.assign(hole.style, { left: x - p + 'px', top: y - p + 'px', width: t.offsetWidth + p * 2 + 'px', height: t.offsetHeight + p * 2 + 'px' });
    tip.style.left = Math.max(10, Math.min(s.clientWidth - tip.offsetWidth - 10, x)) + 'px'; tip.style.top = Math.min(s.clientHeight - tip.offsetHeight - 8, y + t.offsetHeight + 14) + 'px'; };
  const show=(n,say)=>{i=n;tip.hidden=hole.hidden=false;if(say)$('[role=status]',s).textContent=`${n+1} of ${T.length}. ${T[n][0]}. ${T[n][1]}`; again.hidden = true; $('small', tip).textContent = `${i + 1} of ${T.length}`; $('b', tip).textContent = T[i][0]; $('p', tip).textContent = T[i][1]; $('.bk', tip).hidden = !i; $('.nx', tip).textContent = i === T.length - 1 ? 'Done' : 'Next'; place(); };
  const end = () => { tip.hidden = hole.hidden = true; again.hidden = false; again.focus(); };
  $('.nx', tip).addEventListener('click', () => i === T.length - 1 ? end():show(i+1,true)); $('.bk', tip).addEventListener('click', () => { show(i-1,true);if(!i) $('.nx', tip).focus(); }); $('.skp', tip).addEventListener('click', end);
  tip.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); end(); } }); again.addEventListener('click', () => {show(0,true);$('.nx',tip).focus(); });
  new ResizeObserver(place).observe(s); show(0);
})();

// backdrop: the same sheet with no backdrop, a dark one or a blurred one; a click on it closes the sheet
(() => { const s = $('.s-scrim'); if (!s) return; const v = $('.vw', s), bk = $('.bk', s), sh = $('.sh', s), op = $('.op', s), pg = $('.pg', s);
  const open = (o, focus) => { bk.hidden = sh.hidden = !o; pg.inert = o; if (o && focus) sh.setAttribute('aria-modal', 'true'); else sh.removeAttribute('aria-modal'); if (focus) (o ? $('button', sh) : op).focus(); };
  $$('.seg button', s).forEach(b => b.addEventListener('click', () => { v.dataset.m = b.dataset.m; $$('.seg button', s).forEach(x => x.setAttribute('aria-pressed', x === b)); open(true); }));
  bk.addEventListener('click', () => open(false, true)); op.addEventListener('click', () => open(true, true)); $$('button', sh).forEach(b => b.addEventListener('click', () => open(false, true)));
  sh.addEventListener('mousedown', e => { if (!e.target.closest('button')) e.preventDefault(); });   // a click on the words keeps the focus, so Escape still works
  sh.addEventListener('keydown', e => { const b = $$('button', sh), z = b.length - 1;   // Tab stays in the sheet; Escape is the way out
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); open(false, true); }
      else if (e.key === 'Tab' && document.activeElement === b[e.shiftKey ? 0 : z]) { e.preventDefault(); b[e.shiftKey ? z : 0].focus(); } }); open(true);
})();

// selection toolbar: follows the selected words; the selection is kept as a span, so the buttons know what to change
(() => { const s = $('.s-bub'); if (!s) return; const doc = $('.doc', s), bar = $('.bar', s), F = ['b', 'i', 'u', 'h']; let sel = $('.sel', s);
  const place = () => { bar.hidden = !sel; if (!sel || !s.offsetWidth) return; const k = s.getBoundingClientRect().width / s.offsetWidth || 1, r = sel.getClientRects()[0], o = s.getBoundingClientRect(); if (!r) return;
    bar.style.left = Math.max(10, Math.min(s.clientWidth - bar.offsetWidth - 10, (r.left - o.left) / k)) + 'px'; bar.style.top = Math.max(6, (r.top - o.top) / k - bar.offsetHeight - 6) + 'px'; $$('button', bar).forEach(b => b.setAttribute('aria-pressed', sel.classList.contains(b.dataset.c))); };
  const drop = () => { if (!sel) return; sel.classList.remove('sel'); if (!F.some(c => sel.classList.contains(c))) sel.replaceWith(...sel.childNodes); sel = null; doc.normalize(); };
  const take = () => { const g = getSelection(); if (!g.rangeCount || !doc.contains(g.anchorNode) || !doc.contains(g.focusNode)) return; const r = g.getRangeAt(0); if (r.collapsed || !r.toString().trim()) { drop(); return place(); }
    const n = document.createElement('span'), t = r.toString(); n.className = 'sel'; if (sel && sel.textContent === t) return; n.append(r.extractContents()); $$('span', n).forEach(x => { if (x.textContent === t) F.forEach(c => { if (x.classList.contains(c)) n.classList.add(c); }); x.classList.remove('sel'); }); r.insertNode(n); drop(); sel = n; g.removeAllRanges(); place(); };
  doc.addEventListener('pointerup', () => setTimeout(take)); doc.addEventListener('keyup', e => { if (e.key === 'Shift') take(); }); doc.addEventListener('input', () => { if (sel && !doc.contains(sel)) sel = null; place(); });
  bar.addEventListener('pointerdown', e => e.preventDefault()); const B = $$('button', bar), stop = b => B.forEach(x => { x.tabIndex = x === b ? 0 : -1; }); stop(B[0]);
    // the toolbar is one Tab stop: the arrow keys, Home and End move in it, and it remembers the last button
    bar.addEventListener('keydown', e => { const i = B.indexOf(e.target), n = B.length, to = B[{ ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key]]; if (i < 0 || !to || e.ctrlKey || e.metaKey || e.altKey) return; e.preventDefault(); e.stopPropagation(); stop(to); to.focus(); });
    B.forEach(b => b.addEventListener('click', () => { stop(b); if (sel) { sel.classList.toggle(b.dataset.c); place(); } }));
  new ResizeObserver(place).observe(s); place();
})();
