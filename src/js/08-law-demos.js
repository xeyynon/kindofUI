/* ---------- UX laws added 2026-12-24: each demo shows the visitor's own result, also when it does not match the law ---------- */
// cognitive load: the same question on a page with extras and on a short page; the rows change order each time
(() => { const s = $('.s-cogl'); if (!s) return; const tabs = $$('.sw button', s), go = $('.go', s), ul = $('ul', s), st = $('.st', s), took = {}; let v = 'busy', t0 = 0;
  const ROWS = { calm: ['Ordered', 'Delivery', 'Return by'], busy: ['Ordered', 'Delivery', 'Return by', 'Invoice due', 'Points expire', 'Sale ends', 'Plan renews', 'Price held to'] };
  const reset = k => { v = k; tabs.forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); go.hidden = false; ul.hidden = true; st.textContent = 'Find the delivery date and press it.'; };
  tabs.forEach(b => b.addEventListener('click', () => reset(b.dataset.k)));
  go.addEventListener('click', () => { const names = ROWS[v].map(n => [Math.random(), n]).sort((a, b) => a[0] - b[0]).map(x => x[1]), day = 3 + Math.floor(Math.random() * 9); ul.className = v; ul.textContent = '';
    names.forEach((n, i) => { const li = document.createElement('li'), b = document.createElement('button'), d = document.createElement('b'); b.type = 'button'; d.textContent = (day + i * 2) + ' March'; b.append(n + ' ', d); li.append(b); ul.append(li);
      b.addEventListener('click', () => { if (n !== 'Delivery') { st.textContent = 'That row is "' + n + '". Look for Delivery.'; return; }
        took[v] = (performance.now() - t0) / 1000; $('.r-' + v, s).textContent = took[v].toFixed(1) + ' s'; const gap = took.busy - took.calm; reset(v);
        st.textContent = took.busy && took.calm ? (Math.abs(gap) < .3 ? 'You took about the same time on both.' : gap > 0 ? 'The extras cost you ' + gap.toFixed(1) + ' s.' : 'The extras did not slow you down.') + ' One try is not a test.' : 'Found. Now try the other page.'; go.focus({ preventScroll: true }); }); });
    go.hidden = true; ul.hidden = false; $('button', ul).focus({ preventScroll: true }); t0 = performance.now(); });
})();

// choice overload: pick from 6 or 24, say how sure you are, compare
(() => { const s = $('.s-chov'); if (!s) return; const tabs = $$('.sw button', s), ls = $('.ls', s), ask = $('.ask', s), qn = $('.qn', s), st = $('.st', s), got = {}; let v = '6', pick = '';
  const TEAS = ['Assam', 'Ginger', 'Earl Grey', 'Mint', 'Jasmine', 'Masala', 'Darjeeling', 'Nilgiri', 'Tulsi', 'Sencha', 'Matcha', 'Oolong', 'Chamomile', 'Rooibos', 'Hibiscus', 'Lemon', 'Cardamom', 'Saffron', 'Kahwa', 'Pu-erh', 'Genmaicha', 'White', 'Rose', 'Peach'];
  const menu = k => { v = k; tabs.forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); ask.hidden = true; ls.hidden = false; ls.textContent = '';
    TEAS.slice(0, +k).forEach(n => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.addEventListener('click', () => { pick = n; ls.hidden = true; ask.hidden = false; qn.textContent = 'You picked ' + n + '. How sure are you?'; qn.focus({ preventScroll: true }); }); ls.append(b); }); };
  tabs.forEach(b => b.addEventListener('click', () => menu(b.dataset.k)));
  $$('.sure button', s).forEach((b, i) => b.addEventListener('click', () => { got[v] = i + 1; $('.r-' + v, s).textContent = pick + ', ' + (i + 1) + ' of 5 sure'; const a = got[6], z = got[24], other = v === '6' ? '24' : '6';
    st.textContent = a && z ? (a > z ? 'You were less sure with 24.' : a < z ? 'You were more sure with 24.' : 'You were equally sure.') + ' In 50 experiments, the average effect was close to zero.' : 'Now pick from the menu with ' + other + ' teas.';
    menu(v); tabs.find(x => x.dataset.k === (a && z ? v : other)).focus({ preventScroll: true }); }));
  menu('6');
})();

// peak-end rule: the average of the strongest step and the last step, next to the plain average and the visitor's own score
(() => { const s = $('.s-pke'); if (!s) return; const sets = $$('fieldset', s), st = $('.st', s), say = n => String(Math.round(n * 10) / 10);
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
  s.addEventListener('change', () => { const v = sets.map(f => { const r = $('input:checked', f); return r ? +r.value : 0; }), steps = v.slice(0, 4), all = v[4], left = v.filter(x => !x).length;
    if (left) { st.textContent = left === 1 ? '1 score to go.' : left + ' scores to go.'; return; }
    /* the peak is the step furthest from the middle score 3; a 1 and a 5 are equally strong, so the peak is then their average, however often each one appears */
    const far = Math.max(...steps.map(x => Math.abs(x - 3))), peak = mean([...new Set(steps.filter(x => Math.abs(x - 3) === far))]), pe = (peak + steps[3]) / 2, av = mean(steps), d = Math.abs(all - pe) - Math.abs(all - av);
    $('.r-pe', s).textContent = say(pe); $('.r-av', s).textContent = say(av); $('.r-all', s).textContent = all;
    st.textContent = (Math.abs(d) < .01 ? 'Both sums are equally close to your score.' : d < 0 ? 'The peak and the end come closer to your score.' : 'The plain average comes closer to your score.') + ' In studies, both predict about equally well.'; });
})();

// serial position: nine items one at a time, then tick the remembered ones; three items that were not on the list keep it honest
(() => { const s = $('.s-serp'); if (!s) return; const views = ['.v-read', '.v-pick', '.v-res'].map(x => $(x, s)), wd = $('.wd', s), go = $('.go', s), ch = $('.ch', s), st = $('.st', s), n = $('.n', s);
  const FOOD = ['Milk', 'Rice', 'Onions', 'Soap', 'Bread', 'Salt', 'Apples', 'Eggs', 'Candles', 'Tea', 'Yogurt', 'Pepper', 'Honey', 'Foil', 'Lentils', 'Butter', 'Limes', 'Oats', 'Sugar', 'Carrots', 'Matches', 'Cheese', 'Spinach', 'Coffee'];
  const mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]), show = k => views.forEach((x, i) => { x.hidden = i !== k; }); let list = [];
  const pick = () => { n.textContent = ''; ch.textContent = ''; mix(list).forEach(w => { const b = document.createElement('button'); b.type = 'button'; b.textContent = w; b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')); ch.append(b); }); const at = document.activeElement; show(1); if (at === document.body || s.contains(at)) $('.qn', s).focus({ preventScroll: true }); };
  const run = () => { list = mix(FOOD).slice(0, 12); if (document.activeElement === go) { wd.tabIndex = -1; wd.focus({ preventScroll: true }); } go.hidden = true; let i = 0; const next = () => { if (i === 9) { go.hidden = false; wd.classList.remove('big'); wd.textContent = '9 items, one at a time'; pick(); return; } wd.classList.add('big'); wd.textContent = list[i]; n.textContent = (i + 1) + ' of 9'; i++; setTimeout(next, 1300); }; next(); };
  go.addEventListener('click', run);
  $('.ck', s).addEventListener('click', () => { const on = $$('button', ch).filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.textContent), c = [0, 0, 0]; let wrong = 0; on.forEach(w => { const i = list.indexOf(w); if (i < 9) c[Math.floor(i / 3)]++; else wrong++; });
    $$('dd', s).forEach((d, i) => { d.textContent = c[i] + ' of 3'; }); const ends = Math.min(c[0], c[2]);
    st.textContent = (on.length === wrong ? 'You picked none of the nine.' : c[1] < ends ? 'You remembered the middle least.' : c[1] > Math.max(c[0], c[2]) ? 'You remembered the middle best. One list is not a test.' : 'Your list does not show a clear dip in the middle.') + (wrong ? ' ' + wrong + ' of your picks ' + (wrong === 1 ? 'was' : 'were') + ' not on the list.' : ''); show(2); st.focus({ preventScroll: true }); });
  $('.ag', s).addEventListener('click', () => { show(0); run(); });
})();

// goal gradient: two coffee cards that need the same ten coffees; one starts with two stamps
(() => { const s = $('.s-goalg'); if (!s) return; const cards = $$('.cs button', s), buy = $('.buy', s), st = $('.st', s), size = { 10: 10, 12: 12 }, full = { 10: 0, 12: 2 }; let v = '';
  const draw = () => cards.forEach(b => { const k = b.dataset.k; $('.dots', b).innerHTML = Array.from({ length: size[k] }, (_, i) => '<i' + (i < full[k] ? ' class="on"' : '') + '></i>').join(''); $('.lf', b).textContent = full[k] + ' of ' + size[k]; b.setAttribute('aria-pressed', k === v); });
  const left = () => size[v] - full[v], say = () => { const l = left(); buy.textContent = l ? 'Buy a coffee' : 'Start this card again'; st.textContent = l ? l + (l === 1 ? ' coffee' : ' coffees') + ' to a free one.' : 'Free coffee. Both cards need 10 coffees. In a café test, people filled the 12-stamp card faster.'; };
  cards.forEach(b => b.addEventListener('click', () => { v = b.dataset.k; buy.disabled = false; draw(); say(); }));
  buy.addEventListener('click', () => { if (left()) full[v]++; else full[v] = v === '12' ? 2 : 0; draw(); say(); }); draw();
})();

// Zeigarnik: six small tasks, three stop halfway (picked at random); then a memory check and a way to go back
(() => { const s = $('.s-zgk'); if (!s) return; const views = ['.v-do', '.v-pick', '.v-res'].map(x => $(x, s)), tk = $('.tk', s), go = $('.go', s), lg = $('.lg', s), ch = $('.ch', s), st = $('.st', s), n = $('.n', s), fin = $('.fin', s);
  const JOBS = [['Pay the power bill', 'Check the amount', 'Pay'], ['Book the dentist', 'Pick a day', 'Confirm'], ['Reply to Meera', 'Open the message', 'Send a reply'], ['Rename the photo folder', 'Type the new name', 'Save'], ['Order printer paper', 'Add to cart', 'Place the order'], ['Update the team calendar', 'Open Friday', 'Add the meeting']], EXTRA = ['Renew the library card', 'Call the plumber'];
  const mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]), show = k => views.forEach((x, i) => { x.hidden = i !== k; }); let jobs = [], cut = [], at = -1, step = 0;
  const job = () => { n.textContent = 'Task ' + (at + 1) + ' of 6'; tk.textContent = jobs[at][0]; go.textContent = jobs[at][1]; step = 1; };
  const start = () => { jobs = mix(JOBS); cut = mix([0, 1, 2, 3, 4, 5]).slice(0, 3); at = 0; lg.textContent = ''; job(); };
  const next = msg => { if (at === 5) { n.textContent = ''; ch.textContent = ''; mix([...jobs.map(j => j[0]), ...EXTRA]).forEach(w => { const b = document.createElement('button'); b.type = 'button'; b.textContent = w; b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')); ch.append(b); }); show(1); $('.qn', s).focus({ preventScroll: true }); return; } at++; job(); lg.textContent = msg; };
  go.addEventListener('click', () => { if (at < 0) start(); else if (step === 1 && cut.includes(at)) next('A new task came in. The last one stays open.'); else if (step === 1) { go.textContent = jobs[at][2]; step = 2; lg.textContent = ''; } else next('Done.'); });
  $('.ck', s).addEventListener('click', () => { const on = $$('button', ch).filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.textContent); let a = 0, z = 0; jobs.forEach((j, i) => { if (on.includes(j[0])) { if (cut.includes(i)) z++; else a++; } }); const wrong = on.length - a - z, [x, y] = $$('dd', s); x.textContent = a + ' of 3'; y.textContent = z + ' of 3';
    st.textContent = (!a && !z ? 'You picked none of the six.' : z > a ? 'You remembered more unfinished tasks.' : z < a ? 'You remembered more finished tasks.' : 'You remembered both equally.') + (wrong ? ' ' + wrong + (wrong === 1 ? ' pick was' : ' picks were') + ' not on the list.' : '') + ' Studies taken together found no difference.'; fin.hidden = false; show(2); st.focus({ preventScroll: true }); });
  fin.addEventListener('click', () => { fin.hidden = true; st.textContent = 'All six are done. In studies, people went back to an open task about 67% of the time.'; st.focus({ preventScroll: true }); });
  $('.ag', s).addEventListener('click', () => { show(0); start(); go.focus({ preventScroll: true }); });
})();

// Postel's law: the tolerant field cleans what people type and saves one form; it asks when the number is not clear, it does not guess
(() => { const s = $('.s-post'); if (!s) return; const inp = $('input', s), a = $('.r-st', s), z = $('.r-to', s);
  const check = () => { const t = inp.value; a.textContent = /^\d{10}$/.test(t) ? 'Accepted.' : 'Error. Enter 10 digits with no spaces or signs.';
    const odd = t.replace(/[\d\s().+-]/g, ''), d = t.replace(/\D/g, '').replace(/^(0091|91(?=\d{10}$)|0(?=\d{10}$))/, '');
    z.textContent = !t.trim() ? 'Type a number.' : odd ? 'Please check: "' + odd[0] + '" is not part of a number.' : d.length !== 10 ? 'Please check: this has ' + d.length + (d.length === 1 ? ' digit' : ' digits') + ', not 10.' : 'Saved as +91 ' + d.slice(0, 5) + ' ' + d.slice(5) + '.'; };
  inp.addEventListener('input', check); $$('.ex button', s).forEach(b => b.addEventListener('click', () => { inp.value = b.textContent; check(); })); check();
})();

// Parkinson's law: the same small job with a short and a long limit; the limit never cuts the visitor off
(() => { const s = $('.s-pkn'); if (!s) return; const tabs = $$('.sw button', s), form = $('form', s), inp = $('input', s), btn = $('form button', s), qn = $('.qn', s), left = $('.tm span', s), st = $('.st', s), used = {}; let v = '20', t0 = 0, tick = 0;
  const JOB = { 20: 'Tell the team: the Friday call moves to 10:30.', 60: 'Tell the team: the new office opens on Monday.' };
  const reset = k => { clearInterval(tick); tick = 0; v = k; tabs.forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); qn.textContent = JOB[k]; inp.value = ''; inp.disabled = true; btn.textContent = 'Start'; left.textContent = k + ' s'; };
  tabs.forEach(b => b.addEventListener('click', () => { reset(b.dataset.k); st.textContent = 'Write one line with this limit.'; }));
  form.addEventListener('submit', e => { e.preventDefault(); if (!tick) { inp.disabled = false; inp.focus({ preventScroll: true }); btn.textContent = 'Send'; st.textContent = ''; t0 = performance.now(); let over = false;
      tick = setInterval(() => { const l = Math.ceil(+v - (performance.now() - t0) / 1000); left.textContent = Math.max(0, l) + ' s'; if (l <= 0 && !over) { over = true; st.textContent = 'Time is up. You can still send it.'; } }, 250); return; }
    if (!inp.value.trim()) { st.textContent = 'Write a line first.'; inp.focus({ preventScroll: true }); return; }
    used[v] = Math.round((performance.now() - t0) / 1000); $('.r-' + v, s).textContent = used[v] + ' s used'; const a = used[20], z = used[60], two = a !== undefined && z !== undefined; reset(v);
    st.textContent = two ? (z - a > 1 ? 'You used ' + (z - a) + ' s more with the long limit.' : a - z > 1 ? 'You were faster with the long limit.' : 'You used about the same time.') + ' One try is not a test.' : 'Sent. Now try the other limit.'; btn.focus({ preventScroll: true }); });
  reset('20');
})();

// chunking: read one number in one piece and one in groups, hide each, type it from memory, then compare; there is no time limit
(() => { const s = $('.s-miller'); if (!s) return; const pair = $('.vs2', s), test = $('.tst', s), num = $('.num', s), qn = $('.qn', s), field = $('label', s), inp = $('input', s), go = $('.go', s), st = $('.st', s), WAY = { one: 'in one piece', groups: 'in groups' }; let step = '', todo = [], got = {}, digits = '', t0 = 0;
  const say = (label, text) => { go.textContent = label; st.textContent = text; };
  const read = () => { step = 'read'; digits = String(1 + Math.floor(Math.random() * 9)); while (digits.length < 10) digits += Math.floor(Math.random() * 10);
    qn.textContent = 'Number ' + (3 - todo.length) + ' of 2, ' + WAY[todo[0]]; num.textContent = todo[0] === 'one' ? digits : digits.replace(/(...)(...)/, '$1 $2 '); num.hidden = false; field.hidden = true; say('Hide it', 'Read it for as long as you like. Then hide it.'); t0 = performance.now(); };
  const next = () => {
    if (!step) { got = {}; todo = Math.random() < .5 ? ['one', 'groups'] : ['groups', 'one']; pair.hidden = true; test.hidden = false; return read(); }
    if (step === 'read') { step = 'type'; t0 = (performance.now() - t0) / 1000; num.hidden = true; num.textContent = ''; field.hidden = false; inp.value = ''; say('Check', 'Type the 10 digits. Spaces do not count.'); return inp.focus({ preventScroll: true }); }
    if (step === 'done') return read();
    const typed = inp.value.replace(/\D/g, ''); if (!typed) { st.textContent = 'Type the digits that you remember.'; return inp.focus({ preventScroll: true }); }
    const right = [...digits].filter((d, i) => d === typed[i]).length, way = todo.shift(); got[way] = right + ' of 10';
    if (todo.length) { step = 'done'; field.hidden = true; qn.textContent = 'The number was ' + digits; say('Next number', right + ' of 10 digits in the right place. You read it for ' + t0.toFixed(1) + ' s.'); }
    else { step = ''; test.hidden = true; pair.hidden = false; say('Test again', 'In one piece: ' + got.one + '. In groups: ' + got.groups + '. One try is not a test.'); }
    go.focus({ preventScroll: true }); };
  go.addEventListener('click', next); inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); next(); } });
})();

// familiar places: find the search in a header where the parts move at each start, and in the usual header; the time ends when the search field has the focus
(() => { const s = $('.s-jakob'); if (!s) return; const [odd, usual] = $$('.sh2', s), notes = $$('small', s), field = $('input', s), icon = $('button.srch', s), go = $('.go', s), st = $('.st', s); let todo = [], took = {}, t0 = 0;
  const other = field.cloneNode(); other.hidden = true; icon.after(other);
  const found = side => { if (!t0 || todo[0] !== side) return; took[side] = (performance.now() - t0) / 1000; t0 = 0; todo.shift(); const gap = took.left - took.right;
    if (todo.length) { st.textContent = 'Found in ' + took[side].toFixed(1) + ' s. Now the side on the ' + todo[0] + '.'; go.textContent = 'Next side'; }
    else { st.textContent = 'Left ' + took.left.toFixed(1) + ' s, right ' + took.right.toFixed(1) + ' s. ' + (Math.abs(gap) < .3 ? 'About the same.' : gap > 0 ? 'The usual place was faster.' : 'The unusual place was faster.') + ' One try is not a test.'; go.textContent = 'Try again'; } };
  go.addEventListener('click', () => { if (!todo.length) { todo = Math.random() < .5 ? ['left', 'right'] : ['right', 'left']; took = {}; }
    const side = todo[0], box = side === 'left' ? odd : usual; field.value = other.value = '';
    if (side === 'left') { other.hidden = true; icon.hidden = false; const was = odd.textContent; do [...odd.children].map(e => [Math.random(), e]).sort((a, b) => a[0] - b[0]).forEach(x => odd.append(x[1])); while (odd.textContent === was); notes[0].textContent = 'The parts move at each start, so no habit helps you'; }
    st.textContent = 'Open the search on the ' + side + '.'; go.textContent = 'Start again'; box.focus({ preventScroll: true }); t0 = performance.now(); });
  icon.addEventListener('click', () => { icon.hidden = true; other.hidden = false; other.focus({ preventScroll: true }); });
  other.addEventListener('focus', () => found('left')); field.addEventListener('focus', () => found('right'));
  [field, other].forEach(f => f.addEventListener('keydown', e => { if (e.key === 'Enter' && f.value.trim()) st.textContent = 'You searched for “' + f.value.trim() + '”.'; }));
  $$('.cart', s).forEach(b => b.addEventListener('click', () => { const n = b.textContent.split(' ')[0].toLowerCase(); st.textContent = t0 ? 'That is the ' + n + '. Look for the search on the ' + todo[0] + '.' : 'The ' + n + ' holds 2 items.'; }));
})();

// the isolation effect: look at eight plans that are all alike and at eight with one highlight, then name the plan that comes to mind first
(() => { const s = $('.s-vr'); if (!s) return; const pair = $('.vs2', s), test = $('.tst', s), qn = $('.qn', s), list = $('.tst .pl', s), ch = $('.ch', s), go = $('.go', s), st = $('.st', s); let step = '', todo = [], names = [], got = {}, now = [], lit = -1;
  const PLANS = ['Basic', 'Plus', 'Pro', 'Team', 'Studio', 'Family', 'Student', 'Travel', 'Weekend', 'Starter', 'Campus', 'Office', 'Global', 'Home', 'Night', 'Summer'], mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const look = () => { step = 'look'; now = names.splice(0, 8); lit = todo[0] === 'lit' ? 1 + Math.floor(Math.random() * 6) : -1; list.textContent = ''; ch.textContent = ''; list.hidden = false;
    now.forEach((n, i) => { const e = document.createElement('span'), b = document.createElement('b'); b.textContent = '₹' + (149 + Math.floor(Math.random() * 17) * 50); e.append(n + ' ', b); if (i === lit) e.className = 'hl'; list.append(e); });
    qn.textContent = 'List ' + (3 - todo.length) + ' of 2'; go.hidden = false; go.textContent = 'Hide them'; st.textContent = 'Look at all the plans for a few seconds. Then hide them.'; };
  const pick = n => { const way = todo.shift(), at = now.indexOf(n); got[way] = !n ? 'no plan' : n + (at === lit ? ', the highlighted one' : ''); ch.textContent = ''; go.hidden = false;
    if (todo.length) { step = 'next'; qn.textContent = n ? 'You named ' + n + '.' : 'You named no plan.'; go.textContent = 'Next list'; st.textContent = (lit < 0 ? 'No plan in this list was highlighted.' : 'The highlighted plan was ' + now[lit] + '.') + ' One more list.'; }
    else { step = ''; test.hidden = true; pair.hidden = false; go.textContent = 'Test again'; st.textContent = 'All the same: ' + got.same + '. One stands out: ' + got.lit + '. One try is not a test.'; }
    go.focus({ preventScroll: true }); };
  go.addEventListener('click', () => {
    if (!step) { names = mix(PLANS); todo = mix(['same', 'lit']); got = {}; pair.hidden = true; test.hidden = false; return look(); }
    if (step === 'next') return look();
    step = 'ask'; list.hidden = true; list.textContent = ''; go.hidden = true; qn.textContent = 'Which plan comes to mind first?'; st.textContent = 'Choose one plan.';
    [...mix(now), ''].forEach(n => { const b = document.createElement('button'); b.type = 'button'; b.textContent = n || 'None of them'; b.addEventListener('click', () => pick(n)); ch.append(b); }); qn.focus({ preventScroll: true }); });
})();

// moved work: the same address by hand and with a list; each letter and each choice of the visitor is one step
(() => { const s = $('.s-tesler'); if (!s) return; const me = $('.me', s), parts = $$('.f', me), mine = $('small', me), sys = $('.sys', s), field = $('.f', sys), list = $('.sgl', sys), dl = $('dl', sys), say = $('small', sys), again = $('.ag', sys), pin = $('svg', list), NAMES = ['House', 'Street', 'Area', 'City', 'State', 'PIN']; let hand = 0, auto = 0, begun = field.value.length, done = {};
  const KNOWN = [['14', 'MG Road', 'Camp', 'Pune', 'Maharashtra', '411001'], ['14', 'MG Road', '', 'Bengaluru', 'Karnataka', '560001'], ['9', 'Residency Road', '', 'Bengaluru', 'Karnataka', '560025'], ['14', 'Park Street', '', 'Kolkata', 'West Bengal', '700016']];
  const steps = n => n + (n === 1 ? ' step' : ' steps'), both = () => done.hand && done.auto ? ' By hand ' + done.hand + ', with the list ' + done.auto + '.' : '';
  parts.forEach(f => { f.addEventListener('input', () => { hand++; }); f.addEventListener('change', () => { const left = parts.filter(x => !x.value.trim()).length; done.hand = left ? 0 : hand; mine.textContent = left ? left + (left === 1 ? ' part' : ' parts') + ' to go. ' + steps(hand) + ' so far.' : 'All 6 parts are done. You took ' + steps(hand) + '.' + both(); }); });
  const line = a => [a[0] + ' ' + a[1], (a[2] ? a[2] + ', ' : '') + a[3] + ' ' + a[5]];
  const draw = () => { const q = field.value.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean), last = q.pop() || '', has = (a, w) => a.join(' ').toLowerCase().split(' ').some(x => x.startsWith(w));
    const hit = KNOWN.filter(a => q.every(w => has(a, w)) && (q.length || has(a, last))).sort((a, b) => has(b, last) - has(a, last)); list.textContent = ''; list.hidden = !last || !hit.length;
    if (!list.hidden) hit.slice(0, 2).forEach(a => { const b = document.createElement('button'), t = document.createElement('span'), bold = document.createElement('b'), [x, y] = line(a); b.type = 'button'; b.className = 'sg'; bold.textContent = x; t.append(bold, ', ' + y); b.append(pin.cloneNode(true), t); b.addEventListener('click', () => take(a)); list.append(b); });
    say.textContent = !last ? 'Type the start of an address, for example 14.' : hit.length ? 'Pick one and city, state and PIN fill in for you.' : 'No address found. This demo knows four, for example 14 MG Road.'; };
  const take = a => { auto++; field.value = line(a).join(', '); list.hidden = true; dl.textContent = ''; const full = NAMES.map((n, i) => [n, a[i]]).filter(x => x[1]);
    full.forEach(([n, v]) => { const d = document.createElement('div'), t = document.createElement('dt'), b = document.createElement('dd'); t.textContent = n; b.textContent = v; d.append(t, b); dl.append(d); });
    dl.hidden = again.hidden = false; done.auto = auto; say.textContent = 'You took ' + steps(auto) + '. The system filled in ' + full.length + ' parts.' + (begun ? ' ' + begun + ' letters were there before you.' : '') + both(); again.focus({ preventScroll: true }); s.scrollTop = s.scrollHeight; };
  field.addEventListener('input', () => { auto++; dl.hidden = again.hidden = true; draw(); });
  again.addEventListener('click', () => { auto = begun = 0; done.auto = 0; field.value = ''; dl.hidden = again.hidden = true; draw(); field.focus({ preventScroll: true }); });
  $$('.sg', list).forEach((b, i) => b.addEventListener('click', () => take(KNOWN[i])));
})();

// two of the ten rules: delete a row with and without a message, and with and without a way back
(() => { const s = $('.s-nh'); if (!s) return; const tx = $('.tx', s), del = $('.del', s), un = $('.un', s), nt = $('.nt span', s), ag = $('.ag', s), on = n => $(`[data-r="${n}"]`, s).checked;
  const back = text => { tx.textContent = 'Invoice 1042'; del.hidden = false; un.hidden = ag.hidden = true; nt.textContent = text; };
  del.addEventListener('click', () => { const says = on(1), undo = on(3); tx.textContent = says ? 'Invoice 1042 is deleted.' : ''; del.hidden = true; un.hidden = !undo; ag.hidden = undo;
    nt.textContent = says && undo ? 'You see what happened, and you can go back.' : says ? 'Without rule 3 there is no way back.' : undo ? 'Without rule 1 nothing says what happened.' : 'Without rules 1 and 3 you get no message and no way back.'; (undo ? un : ag).focus({ preventScroll: true }); s.scrollTop = s.scrollHeight; });
  un.addEventListener('click', () => { back('The invoice is back.'); del.focus({ preventScroll: true }); });
  ag.addEventListener('click', () => { back(''); del.focus({ preventScroll: true }); });
  $$('.sw input', s).forEach(c => c.addEventListener('change', () => back('Now delete the invoice.')));
})();

// grouping: change the space, the look, the line and the box, and see when the groups go away
(() => { const s = $('.s-gest'); if (!s) return; const say = (e, t) => { $('[role=status]', e.closest('figure')).textContent = t; };
  const gap = $('.gap', s), ln = $('.ln', s);
  gap.addEventListener('input', () => { const v = +gap.value; $('.px', s).style.setProperty('--gap', v + 'px'); gap.setAttribute('aria-valuetext', v + ' pixels'); say(gap, v === 4 ? 'Equal space: one block of 8' : v + ' px between, 4 px inside'); });
  ln.addEventListener('input', () => { const v = +ln.value; $('.cl', s).style.setProperty('--ln', (v * .36).toFixed(1) + 'deg'); ln.setAttribute('aria-valuetext', v + '%'); say(ln, v === 100 ? 'The full line' : v + '% drawn. Still a circle?'); });
  $('.one', s).addEventListener('change', e => { $('.sim', s).classList.toggle('same', e.target.checked); say(e.target, e.target.checked ? 'One look = one kind' : 'Same look = same kind'); });
  $('.bx1', s).addEventListener('change', e => { $('.cr', s).classList.toggle('no', !e.target.checked); say(e.target, e.target.checked ? 'A shared box groups items' : 'No box: four dots in a row'); });
})();

// two forms that do the same job: both check the same things and give the same answers; then the visitor says which one was easier
(() => { const s = $('.s-aes'); if (!s) return; const ask = $('.ask', s), sent = new Set();
  $$('form', s).forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const [name, mail] = $$('input', f), say = $('.say', f), noName = !name.value.trim(), noMail = !/^[^@\s]+@[^@\s]+$/.test(mail.value.trim());
    name.setAttribute('aria-invalid', noName); mail.setAttribute('aria-invalid', noMail);
    if (noName || noMail) { say.textContent = noName ? 'Enter your name.' : 'Enter an email address, for example you@example.com.'; return (noName ? name : mail).focus({ preventScroll: true }); }
    say.textContent = name.value.trim() + ', you are on the list.'; sent.add(f); if (sent.size === 2) { ask.hidden = false; s.scrollTop = s.scrollHeight; } }));
  $$('button', ask).forEach(b => b.addEventListener('click', () => { $$('button', ask).forEach(x => x.setAttribute('aria-pressed', x === b)); $('.ans', ask).textContent = (b.textContent === 'No difference' ? 'You felt no difference.' : 'You chose ' + b.textContent.toLowerCase() + '.') + ' Both forms do the same job.'; s.scrollTop = s.scrollHeight; }));
})();
