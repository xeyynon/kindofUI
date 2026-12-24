/* ---------- AI cards added 2026-12-24. All answers are fixed text. ---------- */
// model picker: a menu of three, and a busy model that keeps the question
(() => { const s = $('.s-aimd'); if (!s) return; const cur = $('.cur', s), mn = $('.mn', s), it = $$('.mn button', s), tx = $('.tx', s), by = $('.by', s), er = $('.er', s), ask = $('.ask', s); let m = 0;
  const N = ['Fast', 'Careful', 'On this device'], A = ['No. The total should be ₹48,300, not ₹47,300.', 'No. Line 3 is 6 × ₹1,850. That is ₹11,100, but the quote says ₹10,100. The total should be ₹48,300.', 'No. The total is ₹1,000 too low.'];
  const open = (v, back) => { mn.hidden = !v; cur.setAttribute('aria-expanded', v); if (v) it[m].focus({ preventScroll: true }); else if (back) cur.focus({ preventScroll: true }); };
  const pick = k => { m = k; $('span', cur).textContent = N[k]; cur.setAttribute('aria-label', 'Model: ' + N[k]); it.forEach((b, i) => b.setAttribute('aria-checked', i === k)); };
  const answer = (k, t) => { er.hidden = true; tx.hidden = false; tx.textContent = A[k]; by.textContent = t || 'Answered by ' + N[k]; by.classList.remove('err'); };
  cur.addEventListener('click', () => open(mn.hidden));
  cur.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(true); } });
  it.forEach((b, i) => b.addEventListener('click', () => { pick(i); open(false, true); }));
  mn.addEventListener('keydown', e => { const i = it.indexOf(document.activeElement), n = { ArrowDown: (i + 1) % it.length, ArrowUp: (i + it.length - 1) % it.length, Home: 0, End: it.length - 1 }[e.key];
    if (n !== undefined) { e.preventDefault(); it[n].focus(); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); open(false, true); } });
  s.addEventListener('focusout', e => { if (!mn.hidden && e.relatedTarget && !$('.pk', s).contains(e.relatedTarget)) open(false); });
  s.addEventListener('click', e => { if (!e.target.closest('.pk')) open(false); });
  ask.addEventListener('click', () => answer(m));
  $('.fail', s).addEventListener('click', () => { pick(1); tx.hidden = true; er.hidden = false; by.textContent = 'Careful is busy now. Your question was not sent.'; by.classList.add('err'); });
  $('.use', s).addEventListener('click', () => { answer(0, 'Answered by Fast, this time only'); ask.focus({ preventScroll: true }); });
  $('.again', s).addEventListener('click', () => { answer(1); ask.focus({ preventScroll: true }); });
})();

// attachments and context: what the answer uses, how much space it takes, and a file that cannot be read
(() => { const s = $('.s-aiat'); if (!s) return; const ul = $('ul', s), st = $('.st', s), bar = $('progress', s), sp = $('.sp span', s), add = $('.add', s), er = $('.er', s);
  const L = [['Quote from Mehta.pdf', '4 pages', 12], ['Price list 2026.xlsx', '2 sheets', 18], ['This chat', '12 messages', 8]].map(([n, d, p]) => ({ n, d, p, on: true }));
  const draw = () => { ul.textContent = ''; L.forEach((f, i) => { const li = document.createElement('li');
      li.innerHTML = '<label><input type="checkbox"><b></b><span></span></label><button type="button" class="x"><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"/></svg></button>';
      const c = $('input', li); c.checked = f.on; c.disabled = !!f.bad; $('b', li).textContent = f.n; $('span', li).textContent = f.d; $('span', li).classList.toggle('err', !!f.bad); $('.x', li).setAttribute('aria-label', 'Remove ' + f.n);
      c.addEventListener('change', () => { f.on = c.checked; sum(); });
      $('.x', li).addEventListener('click', e => { if (e.detail > 1) return; L.splice(i, 1); draw(); sum(f.n + ' removed.'); add.focus({ preventScroll: true }); });
      ul.append(li); }); er.hidden = !L.some(f => f.bad); };
  const mend = keep => { const k = L.findIndex(f => f.bad), f = L[k]; if (keep) Object.assign(f, { bad: false, on: true, d: '1 page', p: 9 }); else L.splice(k, 1); draw(); sum(keep ? 'The AI read it as a picture. The answer uses it now.' : f.n + ' removed.'); add.focus({ preventScroll: true }); };
  $('.read', s).addEventListener('click', () => mend(true)); $('.drop', s).addEventListener('click', () => mend(false));
  const sum = t => { const u = L.filter(f => f.on), p = u.reduce((a, f) => a + f.p, 0); bar.value = p; sp.textContent = p + '% of the space'; st.classList.remove('err'); st.textContent = t || (u.length ? 'The answer uses ' + u.length + (u.length > 1 ? ' sources.' : ' source.') : 'The answer uses no sources.'); add.disabled = L.length > 4; };
  add.addEventListener('click', e => { if (e.detail > 1) return; const n = L.some(f => f.n === 'Site notes.txt') ? 'Floor plan.pdf' : 'Site notes.txt'; if (L.some(f => f.n === n)) return; L.push({ n, d: '1 page', p: 5, on: true }); draw(); sum(n + ' added.'); });
  $('.fail', s).addEventListener('click', () => { const k = L.findIndex(f => f.n === 'Signed scan.pdf'); if (k >= 0) L.splice(k, 1); if (L.length > 3) L.length = 3; L.push({ n: 'Signed scan.pdf', d: 'No text found', p: 0, on: false, bad: true }); draw(); sum('The answer does not use Signed scan.pdf.'); st.classList.add('err'); });
  draw(); sum();
})();

// thinking and steps: one live line while it works, a list to open after, and a step that fails
(() => { const s = $('.s-aist'); if (!s) return; const tg = $('.tg', s), ol = $('ol', s), li = $$('li', ol), tx = $('.tx', s), st = $('.vh', s), go = $('.go', s); let tm;
  const NOW = ['Reading the travel policy', 'Opening the July receipts', 'Comparing each ride'], D = li.map(x => $('em', x).textContent), T = tx.textContent;
  const fold = v => { tg.setAttribute('aria-expanded', v); ol.hidden = !v; }, head = t => { $('span', tg).textContent = t; st.textContent = t; };
  const run = bad => { clearTimeout(tm); fold(true); go.disabled = false; tx.hidden = true; tx.classList.remove('err'); go.textContent = 'Stop'; go.dataset.on = '1'; li.forEach(x => { x.hidden = true; }); let k = 0;
    const next = () => { if (k) $('em', li[k - 1]).textContent = bad && k === 1 ? 'Could not open it' : bad && k === 3 ? 'No limit to compare with' : D[k - 1]; if (k) $('em', li[k - 1]).classList.toggle('err', !!bad && k !== 2);
      if (k === 3) { end(bad); return; } li[k].hidden = false; $('em', li[k]).textContent = ''; head(NOW[k]); k++; tm = setTimeout(next, 800); }; next(); };
  const end = bad => { delete go.dataset.on; tx.hidden = false; go.textContent = bad ? 'Try the policy again' : 'Ask again'; tx.classList.toggle('err', !!bad);
    tx.textContent = bad ? 'I cannot tell you yet. I did not get the travel policy, so I do not know the limit.' : T; $('span', tg).textContent = bad ? 'Checked 2 of 3 things' : 'Checked 3 things in 4 seconds'; st.textContent = bad ? 'A step failed. ' + tx.textContent : 'The answer is ready.'; };
  const halt = () => { clearTimeout(tm); delete go.dataset.on; go.textContent = 'Ask again'; tx.hidden = false; tx.textContent = 'You stopped before the answer was ready.'; head('Stopped'); };
  tg.addEventListener('click', () => fold(ol.hidden)); go.addEventListener('click', () => go.dataset.on ? halt() : run(false)); $('.fail', s).addEventListener('click', () => run(true));
})();

// regenerate and refine: each change is a new version, and a worse one can go back
(() => { const s = $('.s-airg'); if (!s) return; const t = $('textarea', s), n = $('.n', s), pv = $('.pv', s), nx = $('.nx', s), st = $('.st', s), er = $('.er', s), ch = $('.ch', s), c = $$('.ch button', s), bk = $('.back', s);
  const BASE = 'Hi Rohan, the sample prints are ready. Please check them and send your approval by Thursday at 5 PM, so that we can print on Friday.';
  const MORE = ['Hi Rohan, the samples are ready. Please approve them by Thursday, 5 PM.', 'Hi Rohan, thank you for your patience. The sample prints look lovely. Could you approve them by Thursday at 5 PM? Then we can print on Friday.', 'Hi Rohan, we print on Friday. Can you look at the samples and approve them by Thursday at 5 PM?'], SAID = ['Shorter.', 'Warmer.', 'New version.'];
  const V = [BASE]; let k = 0, good = 0;
  const draw = m => { t.value = V[k]; n.textContent = k + 1 + ' of ' + V.length; pv.disabled = !k; nx.disabled = k === V.length - 1; er.hidden = true; ch.hidden = false; st.classList.remove('err'); st.textContent = m || ''; };
  const push = (x, m) => { V.push(x); k = V.length - 1; draw(m); };
  c.forEach((b, i) => b.addEventListener('click', e => e.detail > 1 || push(MORE[i], SAID[i] + ' The old version is still here.')));
  t.addEventListener('input', () => { V[k] = t.value; st.textContent = 'Your edit is saved in this version.'; });
  pv.addEventListener('click', () => { if (k) { k--; draw('Version ' + (k + 1)); if (!k) nx.focus({ preventScroll: true }); } }); nx.addEventListener('click', () => { if (k < V.length - 1) { k++; draw('Version ' + (k + 1)); if (k === V.length - 1) pv.focus({ preventScroll: true }); } });
  $('.fail', s).addEventListener('click', () => { good = k; push('Hi Rohan, the prints are ready! Have a look when you get a moment.'); ch.hidden = true; er.hidden = false; bk.textContent = 'Go back to version ' + (good + 1); st.textContent = 'This version lost the Thursday deadline.'; st.classList.add('err'); });
  bk.addEventListener('click', () => { k = good; draw('Version ' + (k + 1) + ' is back.'); t.focus({ preventScroll: true }); });
  $('.keep', s).addEventListener('click', () => { push('Hi Rohan, the prints are ready! Have a look, and please approve them by Thursday at 5 PM.', 'The deadline is back.'); t.focus({ preventScroll: true }); });
  draw();
})();

// feedback: a vote, an optional reason, and an honest word on what the report does
(() => { const s = $('.s-aifb'); if (!s) return; const tx = $('.tx', s), up = $('.up', s), dn = $('.dn', s), why = $('.why', s), st = $('.st', s), er = $('.er', s), T = tx.textContent; let wrong = false;
  const vote = v => { up.setAttribute('aria-pressed', v === 1); dn.setAttribute('aria-pressed', v === -1); why.hidden = v !== -1; er.hidden = true; }, on1 = b => b.getAttribute('aria-pressed') === 'true';
  up.addEventListener('click', () => { const v = on1(up); vote(v ? 0 : 1); st.textContent = v ? 'Your vote is gone.' : 'Thank you. Your vote is saved.'; });
  dn.addEventListener('click', () => { const v = on1(dn); vote(v ? 0 : -1); st.textContent = v ? 'Your vote is gone.' : ''; });
  $$('.why button', s).forEach(b => b.addEventListener('click', () => { why.hidden = true; er.hidden = false; st.textContent = (b.classList.contains('skip') ? 'Vote sent with no reason.' : 'Report sent: ' + b.textContent.toLowerCase() + '.') + ' It does not change this answer.'; $('.fix', s).focus({ preventScroll: true }); }));
  $('.fix', s).addEventListener('click', () => { vote(0); tx.textContent = T; st.textContent = wrong ? 'Corrected. It matches the hours page now.' : 'Checked again. The answer matches the hours page.'; wrong = false; dn.focus({ preventScroll: true }); });
  $('.fail', s).addEventListener('click', () => { vote(0); wrong = true; tx.textContent = 'The library is open from 10 AM to 10 PM on Sunday.'; st.textContent = 'The answer and its source do not agree. Report it with the thumb down.'; });
})();

// agent plan: the steps are visible first, then run; the last one can fail
(() => { const s = $('.s-aipl'); if (!s) return; const li = $$('li', s), n = $('.n', s), bar = $('progress', s), st = $('.st', s), go = $('.go', s), tr = $('.try', s), sk = $('.skip', s), un = $('.undo', s); let k = 0, tm, bad = false, on2 = false;
  const mark = (i, t, c) => { const e = $('em', li[i]); e.textContent = t; e.className = c || ''; }, count = () => { const d = li.filter(x => $('em', x).textContent === 'Done').length; bar.value = d; n.textContent = d + ' of 4 done'; };
  const btn = (g, f, u) => { const a = document.activeElement, had = [go, tr, sk, un].includes(a); go.textContent = g || 'Start'; go.hidden = !g; tr.hidden = sk.hidden = !f; un.hidden = !u; if (had && a.hidden) [go, tr, un].find(b => !b.hidden).focus({ preventScroll: true }); };
  const step = () => { if (k > 3) { on2 = false; btn('', false, true); st.textContent = 'The lunch is on Friday.'; return; } mark(k, 'Working', 'now'); st.textContent = $('span', li[k]).textContent;
    tm = setTimeout(() => { if (bad && k === 3) { bad = on2 = false; mark(3, 'Failed', 'err'); st.textContent = 'The caterer did not answer. The food is still ordered for Thursday.'; btn('', true, true); return; } mark(k, 'Done', 'ok'); k++; count(); step(); }, 700); };
  const start = () => { on2 = true; btn('Pause'); step(); }, clear = () => { clearTimeout(tm); on2 = false; k = 0; li.forEach((x, i) => mark(i, 'Waiting')); count(); };
  go.addEventListener('click', e => { if (e.detail > 1) return; if (on2) { clearTimeout(tm); on2 = false; mark(k, 'Paused'); st.textContent = 'Paused. Nothing more happens until you continue.'; btn('Continue', false, k > 0); } else { if (go.textContent === 'Start') { bad = false; clear(); } start(); } });
  tr.addEventListener('click', start);
  sk.addEventListener('click', () => { mark(3, 'Skipped'); st.textContent = 'Skipped. Change the food order yourself.'; btn('', false, true); });
  un.addEventListener('click', () => { const told = $('em', li[2]).textContent === 'Done'; clear(); st.textContent = 'Undone. The lunch is on Thursday again.' + (told ? ' The 8 messages cannot come back.' : ''); btn('Start'); });
  $('.fail', s).addEventListener('click', () => { clear(); bad = true; start(); });
})();

// approve: the panel names the action and who gets it; the button follows the list
(() => { const s = $('.s-aiok'); if (!s) return; const pn = $('.pn', s), t = $('.t', s), l = $('select', s), yes = $('.yes', s), st = $('.st', s), rs = $('.rs', s);
  const sync = () => { yes.textContent = 'Send to ' + l.value + (l.value === '214' ? ' customers' : ' people'); }, show = () => { pn.hidden = false; rs.hidden = true; st.classList.remove('err'); sync(); t.focus({ preventScroll: true }); };
  const done = m => { pn.hidden = true; rs.hidden = false; st.classList.remove('err'); st.textContent = m; rs.focus({ preventScroll: true }); };
  l.addEventListener('change', () => { sync(); st.classList.remove('err'); st.textContent = l.value === '214' ? 'The list is right now: late orders only.' : 'This list has every customer, not only late orders.'; if (l.value !== '214') st.classList.add('err'); });
  yes.addEventListener('click', () => done('Sent to ' + l.value + (l.value === '214' ? ' customers with late orders.' : ' people. You cannot call it back.')));
  $('.no', s).addEventListener('click', () => done('Nothing was sent.'));
  rs.addEventListener('click', () => { l.value = '214'; st.textContent = ''; show(); });
  $('.fail', s).addEventListener('click', () => { l.value = '3,920'; show(); st.textContent = 'Check the list. The AI chose every customer.'; st.classList.add('err'); });
})();

// limits and errors: messages run out, or the answer fails; the typed text always stays
(() => { const s = $('.s-ailm'); if (!s) return; const lg = $('.lg', s), er = $('.er', s), p = $('.er p', s), one = $('.one', s), two = $('.two', s), i = $('input', s), lf = $('.lf', s), st = $('.vh', s), fail = $('.fail', s); let left = 3, kind = '';
  const count = () => { lf.textContent = left + ' of 20 messages left today'; }, post = (u, r) => { lg.innerHTML = '<p class="u"></p><p class="r"></p>'; $('.u', lg).textContent = u; $('.r', lg).textContent = r; };
  const err = (k, m, a, b) => { kind = k; lg.hidden = true; er.hidden = false; p.textContent = st.textContent = m; one.textContent = a; two.textContent = b; two.hidden = !b; };
  const ok = m => { kind = ''; er.hidden = true; lg.hidden = false; st.textContent = m; i.focus({ preventScroll: true }); };
  const limit = () => err('limit', 'You have no messages left. You get 20 more at 6 PM. Your text is still in the box.', 'Send it at 6 PM', 'Get a short answer now');
  $('form', s).addEventListener('submit', e => { e.preventDefault(); const v = i.value.trim(); if (!v) return; if (!left) return limit(); left--; count(); post(v, 'Rain gardens, explained'); i.value = ''; ok('Answer: Rain gardens, explained'); });
  one.addEventListener('click', () => { const v = i.value.trim() || 'Make it shorter';
    if (kind === 'limit') { post(v, 'Saved. It goes out at 6 PM.'); i.value = ''; ok('Saved. It goes out at 6 PM.'); } else { left--; count(); post(v, 'Rain gardens, explained'); i.value = ''; ok('Answer: Rain gardens, explained'); } });
  two.addEventListener('click', () => { const v = i.value.trim() || 'Make it shorter'; post(v, 'Rain gardens. This short answer is free.'); i.value = ''; ok('Rain gardens. This short answer is free.'); });
  fail.addEventListener('click', () => { if (!i.value.trim()) i.value = 'Make it shorter';
    if (fail.dataset.n !== '1') { left = 0; count(); limit(); fail.dataset.n = '1'; fail.textContent = 'Make it fail: break the answer'; }
    else { left = 3; count(); err('down', 'The answer failed on our side. This message does not count. Your text is still in the box.', 'Try again', ''); fail.dataset.n = '0'; fail.textContent = 'Make it fail: reach the limit'; } });
  count();
})();

