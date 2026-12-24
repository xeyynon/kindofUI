/* ---------- AI cards about other apps, time, sharing, rules and pictures (2026-12-25). All answers are fixed text. ---------- */
// connect an app: each right has its own choice; the other app can allow less than the person does
(() => { const s = $('.s-aiac'); if (!s) return; const t = $('.t', s), wy = $('.wy', s), l = $$('select', s), st = $('.st', s), go = $('.go', s), no = $('.no', s); let on = false, cut = false;
  const DO = ['see your events', 'add or move events', 'delete events'], say = (x, bad) => { st.textContent = x; st.classList.toggle('err', !!bad); };
  const label = () => { t.textContent = on ? 'Your calendar is connected' : 'Connect your calendar?'; go.textContent = cut ? 'Use it to read only' : on ? 'Disconnect' : 'Connect'; go.classList.toggle('p', cut || !on); no.hidden = on && !cut; no.textContent = cut ? 'Disconnect' : 'Not now'; };
  const answer = () => l[0].value === 'Never' ? 'Connected. But the AI cannot see your events, so it cannot answer.' : l[0].value === 'Always allow' ? 'You are free on Thursday from 2 PM to 5 PM.' : 'Connected. The AI asks you before it looks at your events.';
  const block = v => l.slice(1).forEach(x => { x.disabled = v; x.options[2].textContent = v ? 'Blocked' : 'Never'; if (v) x.selectedIndex = 2; });
  const off = m => { on = cut = false; block(false); l.forEach((x, i) => { x.selectedIndex = i; }); label(); say(m); go.focus({ preventScroll: true }); };
  l.forEach((x, i) => x.addEventListener('change', () => { if (!on) return say(''); say(x.value === 'Never' ? 'Saved. The AI cannot ' + DO[i] + ' now.' : x.value === 'Always allow' ? 'Saved. The AI can ' + DO[i] + ' and does not ask first.' : 'Saved. The AI asks before it can ' + DO[i] + '.'); }));
  go.addEventListener('click', e => { if (e.detail > 1) return; if (cut) { cut = false; label(); say('The AI only reads. ' + answer()); return; } if (on) return off('Disconnected. The AI cannot open your calendar now.'); on = true; label(); say(answer()); });
  no.addEventListener('click', () => cut ? off('Disconnected. The AI cannot open your calendar now.') : say('Not connected. The AI cannot tell you when you are free. You can still ask other things.'));
  $('.fail', s).addEventListener('click', () => { l[0].selectedIndex = 0; on = cut = true; block(true); label(); say('Your company lets the AI see events, but not change them.', true); });
  label();
})();

// scheduled task: the next run, the past runs, and a run that did not happen
(() => { const s = $('.s-aisc'); if (!s) return; const ul = $('ul', s), nx = $('.nx', s), dy = $('.dy', s), hr = $('.hr', s), pa = $('.pa', s), go = $('.go', s), sk = $('.sk', s), st = $('.st', s); let off = false, miss = false, tm;
  const DAY = { Monday: '5 January', Tuesday: '6 January', Wednesday: '31 December', Thursday: '1 January', Friday: '2 January' }, OLD = [['22 December, 8 AM', '5 invoices'], ['29 December, 8 AM', '3 invoices']]; let R = OLD.map(x => [...x]);
  const say = (x, bad) => { st.textContent = x; st.classList.toggle('err', !!bad); };
  const draw = () => { nx.textContent = off ? 'Paused. No next run.' : 'Next run: ' + dy.value + ', ' + DAY[dy.value] + ', ' + hr.value; pa.textContent = off ? 'Resume' : 'Pause'; go.textContent = miss ? 'Run it now' : 'Run now'; go.classList.toggle('p', miss); sk.hidden = !miss;
    ul.replaceChildren(...R.slice(-2).reverse().map(([d, x]) => { const li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span'); a.textContent = d; b.textContent = x; b.className = x === 'Did not run' ? 'err' : ''; li.append(a, b); return li; })); };
  const moved = () => { draw(); say(off ? 'Saved. The task is still paused.' : 'Saved. The next run is on ' + dy.value + ' at ' + hr.value + '.'); };
  dy.addEventListener('change', moved); hr.addEventListener('change', moved);
  pa.addEventListener('click', e => { if (e.detail > 1) return; off = !off; draw(); say(off ? 'The task waits until you resume it. Nothing was deleted.' : 'The task runs again.'); });
  go.addEventListener('click', () => { if (tm) return; say('Looking for unpaid invoices'); tm = setTimeout(() => { tm = 0; if (R[R.length - 1][0].startsWith('Today')) R.pop(); R.push(['Today, 9:20 AM', '3 invoices']); miss = false; draw(); say('Done. 3 invoices are not paid. The list is in your email.'); }, 900); });
  sk.addEventListener('click', () => { miss = false; draw(); say(off ? 'This run stays out. The task is paused.' : 'This run stays out. The next one is on ' + dy.value + '.'); go.focus({ preventScroll: true }); });
  $('.fail', s).addEventListener('click', () => { clearTimeout(tm); tm = 0; off = false; miss = true; R = OLD.map(x => [...x]); R[1][1] = 'Did not run'; draw(); say('You did not get the list on 29 December. Your daily limit was used up at 8 AM.', true); });
  draw();
})();

// background task: one line with the state, while the chat goes on; the question comes to the person
(() => { const s = $('.s-aibg'); if (!s) return; const jl = $('.jl', s), go = $('.go', s), ask = $('.ask', s), fi = $('.fi', s), lg = $('.lg', s), rp = $('.rp', s), nx = $('.nx', s), st = $('.vh', s); let k = 0, now = 'new', all = true, bad = false, tm, c = 0;
  const C = [['And for dessert?', 'Baked apples. They need 40 minutes in the oven.'], ['Can I make it today?', 'Yes. The soup tastes better on the next day.'], ['What goes with lentil soup?', 'Flatbread, a lemon and a small salad.']];
  const line = (x, err) => { jl.textContent = x; jl.classList.toggle('err', !!err); }, chat = v => { lg.hidden = !v; nx.hidden = !v; rp.hidden = v; };
  const label = () => { go.hidden = now === 'ask'; go.textContent = { new: 'Start', run: 'Stop', done: rp.hidden ? 'Open' : 'Back to the chat' }[now] || 'Start'; go.classList.toggle('p', now === 'new' || (now === 'done' && rp.hidden)); ask.hidden = now !== 'ask'; };
  const end = () => { now = 'done'; line(all ? 'Report ready: 6 machines' : 'Report ready: 4 of 6 machines'); label(); st.textContent = 'The report on washing machines is ready.'; };
  const step = () => { if (bad && k === 4) { now = 'ask'; bad = false; line('Stopped at 4 of 6. Two shops did not open. What now?', true); label(); st.textContent = jl.textContent; return; } if (k === 6) return end(); k++; line('Reading shop ' + k + ' of 6'); tm = setTimeout(step, 700); };
  const run = from => { clearTimeout(tm); k = from; now = 'run'; chat(true); label(); step(); };
  go.addEventListener('click', e => { if (e.detail > 1) return;
    if (now === 'new') { all = true; st.textContent = 'The task has started. You can go on with the chat.'; run(0); }
    else if (now === 'run') { clearTimeout(tm); now = 'new'; line('Stopped. Nothing was saved.'); label(); st.textContent = jl.textContent; }
    else if (rp.hidden) { chat(false); $('.an', rp).textContent = all ? 'Machine B costs the least in 5 years: ₹31,400 with power and water. Machine E is cheaper to buy, but it uses more water.' : 'Machine B costs the least of the 4 that I could read: ₹31,400 in 5 years. Machines C and F are not in this report.'; $('.rp .t', s).textContent = all ? '6 washing machines' : '4 of 6 washing machines'; label(); $('.rp .t', s).focus({ preventScroll: true }); }
    else { chat(true); label(); } });
  fi.addEventListener('click', () => { all = false; end(); go.focus({ preventScroll: true }); });
  $('.re', s).addEventListener('click', () => { all = true; st.textContent = 'The task goes on.'; run(4); go.focus({ preventScroll: true }); });
  nx.addEventListener('click', () => { $('.q', lg).textContent = C[c][0]; $('.an', lg).textContent = st.textContent = C[c][1]; c = (c + 1) % C.length; nx.textContent = C[c][0]; });
  $('.fail', s).addEventListener('click', () => { bad = true; run(2); });
})();

// share a chat: what the link shows, before it exists; a private detail is named and can stay out
(() => { const s = $('.s-aish'); if (!s) return; const li = $$('li', s), wh = $('.wh', s), lk = $('.lk', s), f = $('.lk input', s), st = $('.st', s), go = $('.go', s), cut = $('.cut', s); let on = false, less = false;
  const say = (x, bad) => { st.textContent = x; st.classList.toggle('err', !!bad); };
  const draw = warn => { lk.hidden = !on; go.textContent = on ? 'Turn it off' : 'Create a link'; go.classList.toggle('p', !on); cut.hidden = !warn; cut.classList.toggle('p', !!warn); li[2].className = warn ? 'hit' : less ? 'out' : ''; wh.textContent = 'It shows ' + (less ? 'messages 1 and 2' : 'these 3 messages') + ', but not your name, file or new messages.'; };
  go.addEventListener('click', e => { if (e.detail > 1) return; on = !on; if (!on) less = false; draw(); say(on ? 'Anyone with the link can read these messages.' : 'The link is off. A person who copied the text still has it.'); });
  $('.cp', s).addEventListener('click', () => { const hand = () => { f.focus({ preventScroll: true }); f.select(); say('The browser did not copy it. The link is selected, so you can copy it.'); }; if (!navigator.clipboard) return hand(); navigator.clipboard.writeText(f.value).then(() => say('Link copied.'), hand); });
  cut.addEventListener('click', () => { less = true; draw(); say('The link shows 2 messages now. A person who opened it before can still have the number.'); go.focus({ preventScroll: true }); });
  $('.fail', s).addEventListener('click', () => { on = true; less = false; draw(true); say('Message 3 has your phone number. Anyone with the link can read it.', true); });
})();

// custom instructions: the answer follows the saved text; two rules that do not agree are named
(() => { const s = $('.s-airu'); if (!s) return; const f = $('textarea', s), use = $('.use input', s), an = $('.an', s), by = $('.by', s), row = $('.row', s), sv = $('.sv', s); let text = f.value, clash = false, mine = false;
  const say = (x, bad) => { by.textContent = x; by.classList.toggle('err', !!bad); };
  const answer = (short, gram) => { const heat = gram ? '200 °C' : '400 °F', size = gram ? '250 gram' : '9 ounce'; an.textContent = short ? 'Bake it at ' + heat + ' for 50 minutes.' : 'Heat the oven to ' + heat + '. Wash and prick a ' + size + ' potato. Bake it for 50 minutes.'; };
  const draw = m => { const u = use.checked, a = u && /\bshort/i.test(text), g = u && /gram|celsius/i.test(text); row.hidden = !clash; answer(clash ? false : a, clash || g);
    say(clash ? 'The project rule won. It says "explain each step", but you say "short answers".' : m || (!u ? 'Written without your instructions.' : text.trim() ? 'Written with your instructions.' : 'You have no instructions.'), clash); };
  sv.addEventListener('click', () => { text = f.value; clash = false; draw(use.checked ? 'Saved. This answer uses the new text.' : 'Saved. The switch is off, so this answer does not use the text.'); });
  use.addEventListener('change', () => { clash = false; draw(use.checked ? '' : 'Off. This answer does not use your instructions. The text is still here.'); });
  $('.mi', s).addEventListener('click', () => { clash = false; draw('Your rule is used in this chat. The project rule stays for other chats.'); sv.focus({ preventScroll: true }); });
  $('.ke', s).addEventListener('click', () => { clash = false; draw(); answer(false, true); say('The project rule stays. Your rules are used outside this project.'); sv.focus({ preventScroll: true }); });
  $('.fail', s).addEventListener('click', () => { f.value = text = 'Give short answers. Use grams and Celsius.'; use.checked = true; clash = true; draw(); });
  draw();
})();

// change one part of a picture: only the marked part changes; a change next to it is named and repaired
(() => { const s = $('.s-aiim'); if (!s) return; const p = $$('.pt button', s), f = $('#im-i', s), go = $('.go', s), un = $('.un', s), er = $('.er', s), st = $('.st', s), svg = $('.ps', s), mk = $('.mk', s); let k = 0, now = { sail: 0, sky: 0, date: 0 }, old = null;
  const ASK = ['Make the sail red', 'Make it evening', 'Write 15 June'], KEY = ['sail', 'sky', 'date'], BOX = [[74, 40, 41, 78], [2, 2, 146, 124], [20, 173, 110, 19]], DATE = ['14 June, 10 AM', '15 June, 10 AM', '11 June, 10 AM'], DID = ['The sail is red now. The rest is the same.', 'It is evening now. The rest is the same.', 'The date is 15 June now. The rest is the same.'];
  const say = (x, bad) => { st.textContent = x; st.classList.toggle('err', !!bad); };
  const draw = () => { $('.sail', svg).setAttribute('fill', now.sail ? '#c8402f' : '#fbf7ee'); $('.sky', svg).setAttribute('fill', now.sky ? '#e8a87c' : '#cfe3ea'); $('.sun', svg).setAttribute('fill', now.sky ? '#fbe3b0' : '#f4d58a'); $('.sun', svg).setAttribute('cy', now.sky ? 108 : 34); $('.dt', svg).textContent = DATE[now.date];
    svg.setAttribute('aria-label', 'Poster "Boat day", ' + DATE[now.date] + '. A boat with a ' + (now.sail ? 'red' : 'white') + ' sail, ' + (now.sky ? 'an evening' : 'a blue') + ' sky.'); ['x', 'y', 'width', 'height'].forEach((a, i) => mk.setAttribute(a, BOX[k][i])); p.forEach((b, i) => b.setAttribute('aria-pressed', i === k)); f.value = ASK[k]; };
  const mode = bad => { er.hidden = !bad; go.hidden = bad; un.hidden = bad || !old; };
  p.forEach((b, i) => b.addEventListener('click', () => { k = i; draw(); if (er.hidden) say(''); }));
  go.addEventListener('click', e => { if (e.detail > 1) return; if (now[KEY[k]]) return say('This part is changed already. Click Undo, or choose another part.'); old = { ...now }; now[KEY[k]] = 1; draw(); mode(false); say(DID[k]); });
  un.addEventListener('click', () => { now = old; old = null; draw(); mode(false); say('The old picture is back.'); go.focus({ preventScroll: true }); });
  $('.fx', s).addEventListener('click', () => { now.date = old.date; draw(); mode(false); say('The date is right again. The sail is still red.'); go.focus({ preventScroll: true }); });
  $('.bk', s).addEventListener('click', () => { now = old; old = null; draw(); mode(false); say('The old picture is back.'); go.focus({ preventScroll: true }); });
  $('.fail', s).addEventListener('click', () => { k = 0; now = { sail: 0, sky: 0, date: 0 }; old = { ...now }; now.sail = 1; now.date = 2; draw(); mode(true); say('The date changed too. It was 14 June, and now it says 11 June.', true); });
  draw();
})();
