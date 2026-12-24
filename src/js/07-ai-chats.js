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
    return !w ? '' : !L.length ? 'No chat has "' + f.value.trim() + '".' : L.length + (L.length > 1 ? ' chats have' : ' chat has') + ' "' + f.value.trim() + '".'; };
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
      if (i === now) { li.innerHTML = '<form><input aria-label="Correct this fact" autocomplete="off"><button class="b p">Save</button></form>'; const n = $('input', li); n.value = x[0]; const shut = () => { now = -1; draw(); $$('.ed', s)[i].focus({ preventScroll: true }); };
        $('form', li).addEventListener('submit', e => { e.preventDefault(); if (!n.value.trim()) return; F[i] = [n.value.trim(), 'Edited by you']; shut(); say('Saved. New answers use the new fact.'); });
        n.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); shut(); } }); return; }
      li.innerHTML = '<span><span class="tx"></span><span class="sm"></span></span><button type="button" class="b ed">Edit</button><button type="button" class="b de">Delete</button>'; $('.tx', li).textContent = x[0]; $('.sm', li).textContent = x[1];
      $('.ed', li).setAttribute('aria-label', 'Edit: ' + x[0]); $('.de', li).setAttribute('aria-label', 'Delete: ' + x[0]);
      $('.ed', li).addEventListener('click', () => { now = i; draw(); $('form input', s).focus({ preventScroll: true }); });
      $('.de', li).addEventListener('click', () => { gone = [i, x]; F.splice(i, 1); now = -1; draw(); un.hidden = false; say('Deleted. New answers do not use it.'); un.focus({ preventScroll: true }); }); }); };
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

