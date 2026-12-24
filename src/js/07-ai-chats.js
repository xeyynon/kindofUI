/* ---------- AI cards about what comes before and after one answer (2026-12-24). All answers are fixed text. ---------- */
// chat history: the search reads the messages too, and says when a part of the list is missing
(() => { const s = $('.s-aihs'); if (!s) return; const f = $('input', s), ul = $('ul', s), ls = $('.ls', s), op = $('.op', s), er = $('.er', s), st = $('.st', s); let part = false, tm;
  const C = [['Packing list for Coorg', 'Today', 'What do I pack for three days of rain?', 'Take a rain jacket, a dry bag for your phone and socks for six days.'],
    ['Email to the landlord', 'Yesterday', 'Ask him to repair the geyser this week.', 'Hello Mr Rao, the geyser gives no hot water. Can you send someone this week?'],
    ['Stock report in SQL', '3 Dec', 'How do I show items with no sales?', 'Use a left join from items to sales. Keep the rows where the sale is null.'],
    ['Kitchen tap', '9 Oct', 'The tap drips all night. What can I do?', 'The washer is worn. Close the valve under the sink, then fit a new washer.'],
    ['Birthday gift', '2 Sep', 'Ideas for my mother, below ₹3,000?', 'A brass lamp, a cotton saree or a class in pottery.']];
  const show = (el, t, w) => { const i = w ? t.toLowerCase().indexOf(w) : -1, m = document.createElement('mark'); if (i < 0) { el.textContent = t; return; } m.textContent = t.slice(i, i + w.length); el.replaceChildren(t.slice(0, i), m, t.slice(i + w.length)); };
  const word = () => f.value.trim().toLowerCase();
  const draw = () => { const w = word(), L = C.filter((c, i) => (!part || i < 3) && c.some((t, k) => k !== 1 && t.toLowerCase().includes(w))); ul.textContent = ''; er.hidden = !part;
    L.forEach(c => { const li = document.createElement('li'); li.innerHTML = '<button type="button"><b></b><span class="sm"></span></button>'; const b = $('button', li), hit = w && c.slice(2).find(t => t.toLowerCase().includes(w)); show($('b', li), c[0], w); $('.sm', li).textContent = c[1];
      if (hit) { const p = document.createElement('span'); p.className = 'in'; show(p, hit, w); b.append(p); }
      b.addEventListener('click', () => open(c)); ul.append(li); });
    return !w ? '' : (part ? 'Older chats are missing. ' : '') + (!L.length ? 'No chat has "' + f.value.trim() + '".' : L.length + (L.length > 1 ? ' chats have' : ' chat has') + ' "' + f.value.trim() + '".'); };
  const open = c => { ls.hidden = true; op.hidden = false; st.textContent = ''; $('b', op).textContent = c[0]; show($('.q', op), c[2], word()); show($('.an', op), c[3], word()); op.dataset.t = c[0]; $('.bk', s).focus({ preventScroll: true }); };
  const back = () => { op.hidden = true; ls.hidden = false; const b = $$('li button', s).find(x => $('b', x).textContent === op.dataset.t); (b || f).focus({ preventScroll: true }); };
  f.addEventListener('input', () => { const t = draw(); clearTimeout(tm); tm = setTimeout(() => { st.textContent = t; }, 400); });
  $('.bk', s).addEventListener('click', back);
  $('.er button', s).addEventListener('click', () => { part = false; st.textContent = 'All chats are here now. ' + draw(); f.focus({ preventScroll: true }); });
  $('.fail', s).addEventListener('click', () => { op.hidden = true; ls.hidden = false; part = true; f.value = 'washer'; clearTimeout(tm); st.textContent = draw(); });
  draw();
})();

// memory: each fact shows where it comes from; people edit it, delete it or stop the use of the list
(() => { const s = $('.s-aimm'); if (!s) return; const ul = $('ul', s), st = $('.st', s), un = $('.un', s), use = $('.use input', s); let gone = null, now = -1;
  const F = [['You teach in a primary school', 'Lesson plan, 12 Nov'], ['You want short answers', 'Email help, 20 Nov'], ['You do not eat meat', 'Dinner ideas, 1 Dec']], good = F[2];
  const say = (t, bad) => { st.textContent = t; st.classList.toggle('err', !!bad); };
  const draw = () => { ul.textContent = ''; F.forEach((x, i) => { const li = document.createElement('li'); ul.append(li);
      if (i === now) { li.innerHTML = '<form><input aria-label="Correct this fact" autocomplete="off"><button class="b p">Save</button><button type="button" class="b">Cancel</button></form>'; const n = $('input', li); n.value = x[0]; const shut = m => { now = -1; draw(); $$('.ed', s)[i].focus({ preventScroll: true }); say(m || 'Nothing changed.'); };
        $('[type="button"]', li).addEventListener('click', () => shut());
        $('form', li).addEventListener('submit', e => { e.preventDefault(); const v = n.value.trim(); if (!v || v === x[0]) return shut(); F[i] = [v, 'Edited by you']; shut('Saved. New answers use the new fact.'); });
        n.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); shut(); } }); return; }
      li.innerHTML = '<span><span class="tx"></span><span class="sm"></span></span><button type="button" class="b ed">Edit</button><button type="button" class="b de">Delete</button>'; $('.tx', li).textContent = x[0]; $('.sm', li).textContent = x[1];
      $('.ed', li).setAttribute('aria-label', 'Edit: ' + x[0]); $('.de', li).setAttribute('aria-label', 'Delete: ' + x[0]);
      $('.ed', li).addEventListener('click', () => { now = i; draw(); $('form input', s).focus({ preventScroll: true }); });
      $('.de', li).addEventListener('click', e => { if (e.detail > 1) return; gone = [i, x]; F.splice(i, 1); now = -1; draw(); un.hidden = false; say('Deleted. New answers do not use it.'); un.focus({ preventScroll: true }); }); }); };
  un.addEventListener('click', () => { F.splice(gone[0], 0, gone[1]); un.hidden = true; draw(); say('The fact is back.'); $$('.de', s)[gone[0]].focus({ preventScroll: true }); });
  use.addEventListener('change', () => say(use.checked ? 'On. New answers use this list.' : 'Off. New answers do not use this list. Nothing was deleted.'));
  $('.fail', s).addEventListener('click', () => { un.hidden = true; now = -1; use.checked = true; F.splice(0, 9, F[0] || good, ['You are allergic to eggs', 'Cake for my son, 4 Dec']); draw(); say('The last answer left out eggs because of this fact. But the allergy is your son\'s.', true); });
  draw();
})();

// compare: the names stay hidden until the choice; an answer that broke off offers Finish
(() => { const s = $('.s-aicm'); if (!s) return; const box = $$('.two > div', s), st = $('.st', s), no = $('.no', s), ag = $('.ag', s); let half = false;
  const T = ['The lift is out of order. Please use the stairs. It works again on Tuesday.', 'Sorry, the lift is broken. The stairs are on your left. Need help? Ask at the front desk.'], N = ['Fast', 'Careful'], AB = ['A', 'B'];
  const say = (t, bad) => { st.textContent = t; st.classList.toggle('err', !!bad); };
  const draw = () => box.forEach((b, i) => { const cut = half && i === 1, u = $('.b', b); b.hidden = false; b.classList.remove('on'); $('p', b).textContent = cut ? T[1].slice(0, 45) : T[i]; u.hidden = false; u.textContent = cut ? 'Finish B' : 'Use ' + AB[i]; });
  const end = t => { box.forEach(b => { $('.b', b).hidden = true; }); no.hidden = true; ag.hidden = false; say(t); ag.focus({ preventScroll: true }); };
  box.forEach((b, i) => $('.b', b).addEventListener('click', () => { if (half && i === 1) { half = false; draw(); say('Answer B is complete now.'); return; } b.classList.add('on'); end('The chat goes on with ' + AB[i] + '. ' + N[0] + ' wrote A, and ' + N[1] + ' wrote B.'); }));
  no.addEventListener('click', () => end('The chat uses neither answer. Say what was wrong, then ask again.'));
  const again = () => { draw(); no.hidden = false; ag.hidden = true; };
  ag.addEventListener('click', () => { half = false; again(); say(''); $('.b', box[0]).focus({ preventScroll: true }); });
  $('.fail', s).addEventListener('click', () => { half = true; again(); say('Answer B broke off. Finish it before you compare.', true); });
  draw();
})();

// how sure: a word and a next step for each value; Save goes to the value that nobody checked
(() => { const s = $('.s-aisu'); if (!s) return; const n = $('#su-t', s), w = $('#su-t1', s), wy = $('.wy', s), yes = $('.yes', s), st = $('.st', s); let ok = false;
  const say = (t, bad) => { st.textContent = t; st.classList.toggle('err', !!bad); };
  const mark = (t, c, why) => { w.textContent = t; w.className = n.className = c; wy.textContent = why; yes.hidden = c !== 'ck'; ok = !c; };
  const seen = () => mark('Checked by you', '', '');
  const ask = () => { n.value = '₹1,640'; mark('Check this', 'ck', 'The 6 is faint. It can be an 8. Compare it with the paper.'); };
  n.addEventListener('input', () => { if (/\d/.test(n.value)) seen(); else mark('Cannot read', 'err', 'Type the total from the paper.'); });
  yes.addEventListener('click', () => { seen(); say('Thank you. You can save now.'); $('.p', s).focus({ preventScroll: true }); });
  $('form', s).addEventListener('submit', e => { e.preventDefault(); if (ok) say('Saved. The total is ' + n.value.trim() + '.'); else { say(n.value ? 'Not saved. Check the total first.' : 'Not saved. Type the total first.', true); n.focus({ preventScroll: true }); } });
  $('.fail', s).addEventListener('click', () => { n.value = ''; mark('Cannot read', 'err', 'The paper is folded over the total. Type it from the paper.'); say('One value is missing. The AI did not guess it.', true); });
  ask();
})();

// tool call: one line in the chat; it opens to what was sent and what came back; no answer means no guess
(() => { const s = $('.s-aitc'); if (!s) return; const tg = $('.tg', s), dl = $('dl', s), bk = $('.bk', s), tx = $('.tx', s), go = $('.go', s), st = $('.vh', s); let tm;
  const line = (t, bad) => { $('span', tg).textContent = t; tg.classList.toggle('err', !!bad); };
  const end = bad => { line(bad ? 'Parcel tracker: no answer in 10 seconds' : 'Looked up parcel KB-2071', bad); bk.textContent = bad ? 'nothing' : '{ "place": "Nagpur", "due": "Friday" }';
    tx.textContent = bad ? 'I cannot see your parcel now, so I do not know the day. The tracker did not answer.' : 'It is in Nagpur now. It comes on Friday.'; go.textContent = bad ? 'Try again' : 'Ask again'; };
  const run = bad => { clearTimeout(tm); line('Looking up parcel KB-2071'); bk.textContent = 'waiting'; tx.textContent = ''; st.textContent = 'Looking up the parcel'; tm = setTimeout(() => { end(bad); st.textContent = tx.textContent; }, 900); };
  tg.addEventListener('click', () => { dl.hidden = !dl.hidden; tg.setAttribute('aria-expanded', !dl.hidden); });
  go.addEventListener('click', () => run(false)); $('.fail', s).addEventListener('click', () => run(true)); end(false);
})();

// activity log: Undo for each line; it stops when a person changed the same thing later
(() => { const s = $('.s-aiun'); if (!s) return; const ul = $('ul', s), er = $('.er', s), st = $('.st', s);
  const L = [['Moved 14 newsletters to Archive', '9:12', 1], ['Moved the review from 2 PM to 3 PM', '9:20', 1], ['Sent the agenda to 5 people', '9:40', 0]];
  L.forEach(([t, at, can]) => { const li = document.createElement('li'); li.innerHTML = '<span><span class="tx"></span><span class="sm"></span></span>' + (can ? '<button type="button" class="b"></button>' : '<em>Cannot undo</em>'); $('.tx', li).textContent = t; $('.sm', li).textContent = at; ul.append(li); });
  const li = $$('li', ul), b = $$('li .b', s), pick = $$('.er .b', s); let both = false;
  const set = (i, un) => { li[i].classList.toggle('un', un); b[i].textContent = un ? 'Redo' : 'Undo'; b[i].setAttribute('aria-label', (un ? 'Redo: ' : 'Undo: ') + L[i][0]); };
  const ask = () => { er.hidden = false; st.textContent = ''; pick[0].focus({ preventScroll: true }); };
  b.forEach((x, i) => { set(i, false); x.addEventListener('click', e => { if (e.detail > 1) return; if (i && both) return ask(); const un = !li[i].classList.contains('un'); set(i, un); st.textContent = un ? ['Undone. The 14 newsletters are in the inbox again.', 'Undone. The review is at 2 PM again.'][i] : ['Done again. The 14 newsletters are in Archive.', 'Done again. The review is at 3 PM.'][i]; }); });
  const end = (un, t) => { both = false; er.hidden = true; set(1, un); $('.sm', li[1]).textContent = un ? '9:20' : '9:20, then Asha: 4 PM'; st.textContent = t; b[1].focus({ preventScroll: true }); };
  pick[0].addEventListener('click', () => { end(false, 'Kept. The review stays at 4 PM.'); both = true; }); pick[1].addEventListener('click', () => end(true, 'Undone. The review is at 2 PM. Asha gets a message.'));
  $('.fail', s).addEventListener('click', () => { both = true; set(1, false); $('.sm', li[1]).textContent = '9:20, then Asha: 4 PM'; ask(); });
})();

// document beside the chat: both can write; a change that touches a person's words is shown and can go back
(() => { const s = $('.s-aidc'); if (!s) return; const t = $('textarea', s), me = $('.me', s), un = $('.un', s), er = $('.er', s), pick = $$('.er .b', s), sh = $('.sh', s), wh = $('.wh', s), V = [];
  const T = 'There is no water on Saturday from 10 AM to 2 PM. We clean the tank. Please store water on Friday.', CUT = ' We clean the tank.', ASK = '\n\nQuestions? Ask at the office in block A.';
  const ask = v => { er.hidden = !v; sh.hidden = wh.hidden = v; s.classList.toggle('ask', v); }, put = (v, m) => { V.push(t.value); t.value = v; un.disabled = false; me.textContent = m; ask(false); };
  sh.addEventListener('click', () => { if (t.value.includes(CUT)) put(t.value.replace(CUT, ''), 'I removed one sentence. Your words did not change.'); else me.textContent = 'I found nothing to cut. The document did not change.'; });
  wh.addEventListener('click', () => { if (t.value.includes(ASK)) me.textContent = 'The last line says it already.'; else put(t.value + ASK, 'I added one line at the end.'); });
  un.addEventListener('click', () => { t.value = V.pop(); ask(false); me.textContent = 'My last change is gone.'; un.disabled = !V.length; if (un.disabled) t.focus({ preventScroll: true }); });
  $('.fail', s).addEventListener('click', () => { t.value = T.replace('10 AM', '11 AM'); V.length = 0; put(T.replace(CUT, ''), 'I made it shorter, and I changed 11 AM to 10 AM.'); ask(true); });
  pick[0].addEventListener('click', () => { put(t.value.replace('10 AM', '11 AM'), 'Your 11 AM is back. The rest stays shorter.'); t.focus({ preventScroll: true }); });
  pick[1].addEventListener('click', () => { ask(false); me.textContent = 'The notice says 10 AM.'; t.focus({ preventScroll: true }); });
  t.value = T;
})();

// edit an earlier message: each version keeps its own replies
(() => { const s = $('.s-aieb'); if (!s) return; const q = $('.q', s), f = $('form', s), t = $('textarea', s), tl = $('.tl', s), ed = $('.ed', s), vs = $('.vs', s), pv = $('.pv', s), nx = $('.nx', s), lg = $('.lg', s), er = $('.er', s), pick = $$('.er .b', s), st = $('.st', s);
  const V = [['Plan a day in Mysuru', 'The palace at 10 AM, then the market. See the sunset from Chamundi Hill.', 'And lunch?', 'Eat a dosa near the market at 1 PM.']]; let k = 0, lost = false;
  const answer = x => /child|kid|son|daughter/i.test(x) ? 'The zoo at 9 AM, when it is cool. Then lunch, and the palace garden at 4 PM.' : 'The market at 9 AM, then the palace. Keep the afternoon free.';
  const draw = m => { const v = V[k]; q.textContent = v[0]; lg.textContent = ''; v.slice(1).forEach((x, i) => { const p = document.createElement('p'); if (i % 2) p.className = 'q'; p.textContent = x; lg.append(p); });
    vs.hidden = V.length < 2; $('.n', s).textContent = k + 1 + ' of ' + V.length; pv.disabled = !k; nx.disabled = k === V.length - 1; er.hidden = !!v[1]; f.hidden = true; q.hidden = tl.hidden = false; st.classList.toggle('err', !v[1]); st.textContent = m || (v[1] ? 'Version ' + (k + 1) + ' of ' + V.length : 'The new question got no answer. Version 1 and its replies are still here.'); };
  const send = x => { V.push([x].concat(lost ? [] : answer(x))); k = V.length - 1; lost = false; draw(V[k][1] ? 'This is version ' + (k + 1) + '. The version before keeps its replies.' : ''); };
  ed.addEventListener('click', () => { t.value = V[k][0]; f.hidden = false; q.hidden = tl.hidden = true; st.textContent = ''; t.focus({ preventScroll: true }); });
  const shut = () => { draw('Nothing changed.'); ed.focus({ preventScroll: true }); };
  $('.no', s).addEventListener('click', shut); t.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); shut(); } else if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } });
  f.addEventListener('submit', e => { e.preventDefault(); const x = t.value.trim(); if (!x || x === V[k][0]) return shut(); send(x); ed.focus({ preventScroll: true }); });
  const go = d => { k += d; draw(); const b = d < 0 ? pv : nx; if (b.disabled) (d < 0 ? nx : pv).focus({ preventScroll: true }); };
  pv.addEventListener('click', () => go(-1)); nx.addEventListener('click', () => go(1));
  pick[0].addEventListener('click', () => { V[k][1] = answer(V[k][0]); draw('The answer is here now.'); ed.focus({ preventScroll: true }); }); pick[1].addEventListener('click', () => { k = 0; draw(); ed.focus({ preventScroll: true }); });
  $('.fail', s).addEventListener('click', () => { V.length = 1; lost = true; send('Plan a day in Mysuru with two children'); });
  draw(' ');
})();

// hand over: what the person gets, the place in the line, and a way on when nobody is free
(() => { const s = $('.s-aiho'); if (!s) return; const pn = $('.pn', s), an = $('.an', s), st = $('.st', s), go = $('.go', s), ml = $('.ml', s), no = $('.no', s), T = an.textContent; let tm;
  const say = (t, bad) => { st.textContent = t; st.classList.toggle('err', !!bad); };
  const show = (a, b, c) => { const f = document.activeElement; go.hidden = !a; go.textContent = a || ''; ml.hidden = !b; no.hidden = !c; if ([go, ml, no].includes(f) && f.hidden) [go, ml, no].find(x => !x.hidden).focus({ preventScroll: true }); };
  const reset = m => { clearTimeout(tm); an.textContent = T; pn.hidden = false; show('Talk to a person'); say(m || ''); };
  const wait = () => { show('', false, true); say('You are number 2 in the line. About 3 minutes.'); tm = setTimeout(() => { say('You are next.'); tm = setTimeout(() => { pn.hidden = true; show('Start again'); an.textContent = 'Meera, support team: Hello, I have your chat and the order. I send the second ₹899 back today.'; say('Meera joined. The assistant does not write now.'); }, 1100); }, 1100); };
  go.addEventListener('click', () => go.textContent === 'Talk to a person' ? wait() : reset());
  no.addEventListener('click', e => e.detail > 1 || reset('You left the line. The chat is still here.'));
  ml.addEventListener('click', () => { pn.hidden = true; show('Start again'); an.textContent = 'The support team answers by email before 10 AM tomorrow. It has your chat and the order.'; say('Your request is saved.'); });
  $('.fail', s).addEventListener('click', () => { reset(); show('', true, false); say('Nobody is free now. The team is back tomorrow at 9 AM.', true); });
})();

// suggested changes: one choice at a time; a changed fact gets a warning and stays out of Accept all
(() => { const s = $('.s-aise'); if (!s) return; const tx = $('.tx', s), now = $('.now', s), ye = $('.ye', s), no = $('.no', s), al = $('.al', s), un = $('.un', s); let P, H;
  const W = [['Children are required to bring', 'Please bring', 'Simpler words'], ['a lunch and also some water', 'lunch and water', 'Shorter'], ['in the event that', 'if', 'Simpler words']], FACT = ['8:30', '9:30', 'This changes a fact'];
  const T = f => ['The bus leaves at ', f ? FACT : '8:30', ' on Friday. ', W[0], ' ', W[1], '. Call the office ', W[2], ' your child is ill.'];
  const open = () => P.filter(x => Array.isArray(x) && x[3] === undefined);
  const draw = () => { const o = open(), all = P.filter(Array.isArray), c = o[0], i = all.indexOf(c); tx.textContent = '';
    P.forEach(x => { if (!Array.isArray(x)) return tx.append(x); if (x[3] !== undefined) return tx.append(x[x[3]]); const d = document.createElement('del'), n = document.createElement('ins'); d.textContent = x[0]; n.textContent = x[1]; d.className = n.className = x === c ? 'cur' : ''; tx.append(d, ' ', n); });
    now.classList.toggle('err', !!c && c[2] === FACT[2]); const kept = all.filter(x => x[3] === 1).length;
    now.textContent = c ? 'Change ' + (i + 1) + ' of ' + all.length + ': ' + c[2] + '. Replace "' + c[0] + '" with "' + c[1] + '".' : 'All changes are done: ' + kept + ' accepted, ' + (all.length - kept) + ' rejected.';
    const a = document.activeElement; ye.hidden = no.hidden = !c; al.hidden = o.filter(x => x[2] !== FACT[2]).length < 2; un.hidden = !H.length; if ([ye, no, al, un].includes(a) && a.hidden) (c ? ye : un).focus({ preventScroll: true }); };
  const set = (L, v) => { H.push(L); L.forEach(x => { x[3] = v; }); draw(); }, start = f => { P = T(f).map(x => Array.isArray(x) ? x.slice() : x); H = []; draw(); };
  /* e.detail is 2 on the second press of a double click: it must not answer the next change too */
  ye.addEventListener('click', e => e.detail > 1 || set(open().slice(0, 1), 1)); no.addEventListener('click', e => e.detail > 1 || set(open().slice(0, 1), 0)); al.addEventListener('click', () => set(open().filter(x => x[2] !== FACT[2]), 1));
  un.addEventListener('click', () => { H.pop().forEach(x => { x.length = 3; }); draw(); });
  $('.fail', s).addEventListener('click', () => start(true)); start(false);
})();

