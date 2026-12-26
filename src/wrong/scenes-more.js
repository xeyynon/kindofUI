/* The scenes of "See it go wrong" for panels, messages and content. The rules are in scenes.js. One page gets one scene, so each scene stays small. */
const SCENES = {
  bottomsheet: { on: ['Bottom sheet', 'Form on the page'], run(st, bad, H) {
    const F = ['Name', 'Street', 'Town', 'PIN code', 'Phone', 'Day', 'Time', 'Note'], f = `<h3>New delivery</h3>${F.map(x => `<label class="kw-l">${x}<input autocomplete="off"></label>`).join('')}<button type="button" class="kw-go">Send</button>`;
    st.innerHTML = `<div class="kw-pop"><div class="kw-box" tabindex="0" role="region" aria-label="Deliveries">${bad ? '<h3>Deliveries</h3><p>Lamp, Pune, today</p><p>Two chairs, Nashik, Friday</p>' : f}</div>${bad ? `<div class="kw-low kw-scr" tabindex="0" role="region" aria-label="New delivery">${f}</div>` : ''}</div>`; if (bad) H.q('.kw-box').inert = true;
    return () => { const b = H.q(bad ? '.kw-low' : '.kw-box'); return `Questions in view: ${H.vis(H.all('.kw-l'), b)} of ${F.length}.` + (bad ? ` The sheet leaves ${b.clientHeight} pixels for the form.` : ` The form has the whole height of ${b.clientHeight} pixels.`); };
  } },
  actionsheet: { on: ['Action sheet', 'Bottom sheet'], run(st, bad, H) {
    const P = [['Basic', '₹199 a month, for 1 person'], ['Family', '₹349 a month, for 5 people'], ['School', '₹900 a month, for a class']];
    st.innerHTML = `<h3>Your plan ended</h3><p>Choose how you want to go on.</p><div class="kw-sheet">${P.map(p => `<button type="button" class="kw-b">${p[0]}${bad ? '' : `<span class="kw-x">${p[1]}</span>`}</button>`).join('')}</div>`;
    return () => { const n = H.vis(H.all('.kw-x')); return n ? `${n} prices are in view. People know what each choice costs.` : `The sheet has ${P.length} names and 0 prices. A button has no room to say what is behind the name.`; };
  } },
  contextmenu: { on: ['Context menu', 'Button with a menu'], run(st, bad, H) {
    const F = ['Lease 2027', 'Passport', 'Power bill'], A = ['Copy', 'Move', 'Delete'];
    st.innerHTML = `<h3>Files</h3><ul class="kw-line">${F.map(f => `<li><div class="kw-row"><span>${f}</span>${bad ? '' : `<button type="button" class="kw-b" aria-expanded="false" aria-label="Actions for ${f}">Actions</button>`}</div><div class="kw-acts" hidden>${A.map(a => `<button type="button" class="kw-b">${a}</button>`).join('')}</div></li>`).join('')}</ul>`;
    const open = l => H.all('li').forEach(x => { const m = x.lastChild; m.hidden = x !== l || !m.hidden; if (!bad) x.querySelector('[aria-expanded]').ariaExpanded = !m.hidden; });
    if (bad) H.q('ul').oncontextmenu = e => { e.preventDefault(); open(e.target.closest('li')); }; else H.all('[aria-expanded]').forEach(b => { b.onclick = () => open(b.closest('li')); });
    return () => H.vis(H.all('.kw-acts .kw-b')) ? bad ? 'A right-click opened the menu. People must know this before they try it.' : 'The button opened the menu.' : bad ? `0 of the ${A.length} actions are in view, and the page has no button or word that leads to them.` : `${F.length} buttons say that there are actions.`;
  } },
  hovercard: { on: ['Hover cards', 'List'], run(st, bad, H) {
    const P = [['Asha Kumar', 'Doctor, free on Monday'], ['Ravi Menon', 'Nurse, free on Friday'], ['Meera Das', 'Doctor, free on Friday'], ['Imran Ali', 'Doctor, free on Sunday']];
    st.innerHTML = `<h3>Who can come on Friday?</h3><ul class="kw-line">${P.map(p => `<li class="kw-row">${bad ? `<button type="button" class="kw-b">${p[0]}</button>` : `<b>${p[0]}</b>`}<span class="kw-x">${p[1]}</span></li>`).join('')}</ul>`;
    const show = b => H.all('.kw-x').forEach(x => { x.hidden = x.previousSibling !== b; }); H.all('button').forEach((b, i) => { b.onmouseenter = b.onfocus = b.onclick = () => show(b); b.onmouseleave = () => show(); if (!i) show(b); });
    return () => { const n = H.vis(H.all('.kw-x')); return `The facts of ${n} of the ${P.length} people are in view.` + (bad ? ' They go away when the pointer goes to the next name.' : ' One look is enough to see who is free.'); };
  } },
  comments: { on: ['Comment', 'Suggested change'], run(st, bad, H) {
    let done = false; const p = (a, b = '') => `<p class="kw-t">Bring the keys to the office before ${a}${b} on Friday.</p>`;
    st.innerHTML = `<h3>Moving out</h3>${bad ? p('5 PM') + '<div class="kw-card kw-note"><b>Asha</b><span>It must be 6 PM and not 5 PM.</span></div>' : p('<del>5 PM</del> ', '<ins>6 PM</ins>')}<button type="button" class="kw-b">${bad ? 'Mark as done' : 'Accept'}</button>`;
    H.q('button').onclick = e => { done = true; if (bad) H.q('.kw-note').remove(); else H.q('.kw-t').outerHTML = p('6 PM'); e.target.remove(); st.focus({ preventScroll: true }); };
    return () => { const old = H.q('.kw-t').textContent.includes('5 PM'); return bad ? done ? `The comment is done and gone, and the text still says ${old ? '5' : '6'} PM.` : 'The comment says 6 PM, and the text says 5 PM. Somebody must read it, find the place and type the change.' : done ? 'The text says 6 PM now.' : 'The change stands in the text. One press makes it.'; };
  } },
  chat: { on: ['Chat', 'Form'], run(st, bad, H) {
    const Q = ['What is your name?', 'Which day?', 'How many guests?', 'What is your phone number?'], A = ['Asha Kumar', 'Friday'];
    const draw = () => { const k = Math.min(A.length, Q.length - 1); st.innerHTML = '<h3>Book a table</h3>' + (bad ? `${A.length > k ? '' : A.slice(-1).map(a => `<p class="kw-bot">${Q[k - 1]}</p><p class="kw-me"></p>`).join('')}${A.length > k ? '<p>Thank you. Your table is booked.</p>' : `<form><label class="kw-l kw-q">${Q[k]}<input autocomplete="off"></label><button class="kw-go">Send</button></form>`}` : Q.map((q, i) => `<label class="kw-l kw-q">${q}<input autocomplete="off" value="${i < 2 ? A[i] : ''}"></label>`).join('') + '<button type="button" class="kw-go">Book</button>'); const m = H.q('.kw-me'); if (m) m.textContent = A.at(-1); };
    draw(); if (bad) st.onsubmit = e => { e.preventDefault(); const v = H.q('input').value.trim(); if (!v) return; A.push(v); draw(); (H.q('input') || st).focus({ preventScroll: true }); };
    return () => { const n = H.vis(H.all('.kw-q')); return bad ? `${n} of the ${Q.length} questions ${n === 1 ? 'is' : 'are'} in view.` + (n ? ' People cannot see how many come, and they cannot change an earlier answer.' : '') : `All ${n} questions are in view, and people can still change each answer.`; };
  } },
  empty: { on: ['Empty state', 'Error with a way on'], run(st, bad, H) {
    const O = ['Reading lamp, 12 May', 'Two chairs, 3 April', 'Night light, 9 March'];
    st.innerHTML = `<h3>Your orders</h3>${bad ? '<p class="kw-m">You have no orders yet.</p><a href="#k-wrong">Go to the shop</a>' : '<p class="kw-m">We could not load your orders. Your orders are safe.</p><button type="button" class="kw-go">Try again</button>'}`;
    if (!bad) H.q('button').onclick = () => { st.innerHTML = `<h3>Your orders</h3><ul class="kw-line">${O.map(o => `<li>${o}</li>`).join('')}</ul>`; st.focus({ preventScroll: true }); };
    return () => { const n = H.all('li').length; return n ? `Here are the ${n} orders.` : bad ? `This person has ${O.length} orders, and the connection failed. The page says that there are none.` : 'The page says that the load failed, and one press tries it again.'; };
  } },
  errors: { on: ['Error', 'Empty state'], run(st, bad, H) {
    let n = 0; st.innerHTML = `<h3>Projects</h3>${bad ? '<p>We could not find any projects.</p><button type="button" class="kw-go">Try again</button>' : '<p>Here you keep the plans, photos and bills of each project.</p><button type="button" class="kw-go">Make your first project</button>'}`;
    H.q('button').onclick = () => { if (bad) n++; else { st.innerHTML = '<h3>New project</h3><label class="kw-l">Name<input autocomplete="off"></label>'; H.q('input').focus({ preventScroll: true }); } }; if (bad) H.q('button').click();
    return () => bad ? `You tried again ${n} ${n === 1 ? 'time' : 'times'}, and nothing changed. This person is new and has no projects, so nothing failed.` : H.q('input') ? 'One press, and the first project starts.' : 'The page says what comes here and how to start.';
  } },
  facets: { on: ['Filters in groups', 'Chips'], run(st, bad, H) {
    const R = [['Mill', 1450, 'P'], ['Garden house', 2200, 'GP'], ['Attic', 900, ''], ['Beach hut', 1700, 'G']], G = { Price: ['Under ₹1,000', 'Over ₹2,000'], Extras: ['Garden', 'Parking', 'Pool', 'Lift'], Area: ['Hills'] }, T = [r => r[1] < 1000, r => r[1] > 2000, r => /G/.test(r[2]), r => /P/.test(r[2])];
    st.innerHTML = `<div class="kw-box" tabindex="0" role="region" aria-label="Rooms"><h3>Rooms</h3>${bad ? Object.entries(G).map(([g, l]) => `<fieldset><legend>${g}</legend>${l.map(x => `<label class="kw-pick"><input type="checkbox"> ${x}</label>`).join('')}</fieldset>`).join('') : `<div class="kw-chips">${G.Extras.slice(0, 2).map(x => `<button type="button" aria-pressed="false">${x}</button>`).join('')}</div>`}<ul class="kw-line"></ul></div>`;
    const I = H.all('input,button'), draw = () => { H.q('ul').innerHTML = R.filter(r => I.every((x, i) => !(x.checked || x.ariaPressed === 'true') || (T[bad ? i : i + 2] || (() => 0))(r))).map(r => `<li>${r[0]}, ₹${r[1].toLocaleString('en')}</li>`).join('') || '<li>No room fits</li>'; }; draw(); I.forEach(x => { x.onclick = () => { if (!bad) x.ariaPressed = x.ariaPressed !== 'true'; draw(); }; });
    return () => `${I.length} filters stand above ${R.length} rooms. ${H.vis(H.all('li'), H.q('.kw-box'))} ${bad ? 'rooms are in view, below the filters.' : 'lines of the list are in view.'}`;
  } },
  pulltorefresh: { on: ['Pull to refresh', 'Button'], run(st, bad, H) {
    let n = 0, y = 0; st.innerHTML = `<div class="kw-row"><h3>Mail</h3>${bad ? '' : '<button type="button" class="kw-b">Refresh</button>'}</div><ul class="kw-line"><li>Rent for May, from Ravi</li><li>Photos of the wall, from Meera</li></ul>`;
    const get = () => { n++; const l = document.createElement('li'); l.textContent = `New mail ${n}, from Asha`; H.q('ul').prepend(l); }, u = H.q('ul');
    if (bad) { u.ontouchstart = e => { y = e.touches[0].clientY; }; u.ontouchend = e => { if (e.changedTouches[0].clientY - y > 50) get(); }; } else H.q('button').onclick = get;
    return () => bad ? `This page has ${H.all('button').length} buttons and ${n || 'no'} new mail. People with a mouse or a keyboard have nothing to pull, and the page does not say what to do.` : n ? `${n} new mail came, with a mouse, a finger or a key.` : 'The button works with a mouse, a finger and a key.';
  } },
  collab: { on: ['Who is here now', 'Timeline'], run(st, bad, H) {
    const C = [['Imran', 'Monday 18:20', 'put the painter first'], ['Meera', 'Monday 21:05', 'took out the new door'], ['Imran', 'Tuesday 7:40', 'changed the price to ₹84,000']];
    st.innerHTML = `<h3>Plan for the kitchen</h3>${bad ? '<p>Here now: only you</p>' : ''}<p>First the painter, then the floor. The work costs ₹84,000 and takes three weeks.</p>${bad ? '' : `<ol class="kw-line">${C.map(c => `<li class="kw-x">${c[1]}: ${c[0]} ${c[2]}</li>`).join('')}</ol>`}`;
    return () => { const n = H.vis(H.all('.kw-x')); return `Two people changed this page ${C.length} times since Sunday. You can see ${n} of these changes` + (n ? '.' : ', because nobody else is here now.'); };
  } },
  scrim: { on: ['Backdrop', 'Small tip'], run(st, bad, H) {
    const N = ['Shopping for Sunday', 'Questions for the dentist', 'Names for the cat'], tip = '<div class="kw-tip"><p>New: you can share a note with your family.</p><button type="button" class="kw-b kw-ok">OK</button></div>'; let got = '';
    st.innerHTML = `<div class="kw-pop"><div class="kw-app"><h3>Notes</h3><div class="kw-sheet">${N.map(n => `<button type="button" class="kw-b kw-nt">${n}</button>`).join('')}</div>${bad ? '' : tip}</div>${bad ? `<div class="kw-dim">${tip}</div>` : ''}</div>`; H.q('.kw-app').inert = bad;
    st.onclick = e => { if (e.target.matches('.kw-ok')) { H.q('.kw-tip').remove(); if (bad) H.q('.kw-dim').remove(); H.q('.kw-app').inert = false; H.q('.kw-nt').focus({ preventScroll: true }); } else if (e.target.matches('.kw-nt')) got = e.target.textContent; };
    return () => { const n = H.all('.kw-nt').filter(b => !b.closest('[inert]')).length; return got ? `The note "${got}" opened.` : `${n} of the ${N.length} notes can be opened now.` + (n ? '' : ' The backdrop stops the work for a tip that is not urgent.'); };
  } },
  bubblemenu: { on: ['Selection toolbar', 'Toolbar'], run(st, bad, H) {
    const T = { Bold: 'fontWeight', Italic: 'fontStyle', Underline: 'textDecoration' }, K = Object.keys(T);
    st.innerHTML = `<h3>Letter to the landlord</h3><div class="kw-tools"><div class="kw-acts">${K.map(k => `<button type="button" class="kw-b kw-tg" aria-pressed="false">${k}</button>`).join('')}</div></div><p class="kw-t">The tap in the kitchen drips all night. Please send somebody before Friday.</p>`;
    const p = H.q('.kw-t'), box = H.q('.kw-acts'), sel = () => { box.hidden = !p.contains(getSelection().anchorNode) || !String(getSelection()); H.say(); };
    H.all('button').forEach(b => { b.onclick = () => { b.ariaPressed = b.ariaPressed !== 'true'; p.style[T[b.textContent]] = b.ariaPressed === 'true' ? b.textContent.toLowerCase() : ''; }; });
    if (bad) { getSelection().removeAllRanges(); sel(); document.addEventListener('selectionchange', sel); H.stop = () => document.removeEventListener('selectionchange', sel); }
    return () => { const n = H.vis(H.all('button')); return `${n} of the ${K.length} tools are in view.` + (bad ? n ? ' They go away when the words are no longer selected.' : ' People must select words before each use, and nothing says so.' : ' They stay in the same place.'); };
  } },
  pullquote: { on: ['Pull quote', 'Text only'], run(st, bad, H) {
    const q = 'The bus still stops at the old mill, but nobody gets off.';
    st.innerHTML = `<h3>The last stop</h3><p>The mill closed in spring. ${q} Only the driver waits there for ten minutes.</p>${bad ? `<blockquote class="kw-quote">${q}</blockquote>` : ''}`;
    return () => { const w = t => t.split(' ').length, two = H.all('blockquote').reduce((s, x) => s + w(x.textContent), 0), all = w(H.q('p').textContent) + two; return two ? `${two * 2} of the ${all} words on this page belong to the same sentence. People read it two times in a row.` : `The page has ${all} words, and each sentence stands there once.`; };
  } },
  splitter: { on: ['Two parts side by side', 'One part at a time'], run(st, bad, H) {
    const L = ['Rent for May', 'Photos of the wall', 'New door'], t = 'The painter comes on Tuesday at nine. Please take the pictures off the wall and move the table to the middle of the room.';
    st.innerHTML = bad ? `<div class="kw-sp" style="--w:50%"><ul class="kw-line">${L.map(l => `<li>${l}</li>`).join('')}</ul><div role="separator" tabindex="0" aria-label="Width of the list" aria-valuemin="30" aria-valuemax="70" aria-valuenow="50"></div><p class="kw-t">${t}</p></div>` : `<button type="button" class="kw-b">Back to the list</button><h3>${L[1]}</h3><p class="kw-t">${t}</p>`;
    const s = H.q('[role=separator]'), put = v => { v = Math.max(30, Math.min(70, Math.round(v))); s.ariaValueNow = v; s.parentNode.style.setProperty('--w', v + '%'); H.say(); };
    if (s) { s.onkeydown = e => { const d = { ArrowLeft: -5, ArrowRight: 5 }[e.key]; if (d) put(+s.ariaValueNow + d); }; s.onpointerdown = e => s.setPointerCapture(e.pointerId); s.onpointermove = e => { if (s.hasPointerCapture(e.pointerId)) { const b = s.parentNode.getBoundingClientRect(); put((e.clientX - b.left) / b.width * 100); } }; }
    return () => { const p = H.q('.kw-t'), r = document.createRange(); r.selectNodeContents(p); const n = new Set([...r.getClientRects()].map(x => Math.round(x.top))).size; return `The text is ${p.clientWidth} pixels wide and needs ${n} lines, ${(t.split(' ').length / n).toFixed(1)} words in each.`; };
  } },
  splash: { on: ['Splash screen', 'Skeleton'], run(st, bad, H) {
    const L = ['Shopping for Sunday', 'Questions for the dentist', 'Names for the cat'], wait = bad ? 2500 : 300; let open = false;
    st.innerHTML = bad ? '<div class="kw-logo"><svg viewBox="0 0 48 48" width="64" height="64" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M24 44V14M24 24c-9 0-14-5-14-13 9 0 14 5 14 13Zm0 8c9 0 14-5 14-13-9 0-14 5-14 13Z"/></svg><b>Fern Notes</b></div>' : '<h3>Notes</h3><div class="kw-bones" aria-hidden="true"><i></i><i></i><i></i></div>';
    const t = setTimeout(() => { open = true; st.innerHTML = `<h3>Notes</h3><ul class="kw-line">${L.map(l => `<li>${l}</li>`).join('')}</ul>`; H.say(); }, wait); H.stop = () => clearTimeout(t);
    return () => { const x = (wait / 1000).toFixed(1); return !bad ? open ? 'The notes were on the screen after 0.3 seconds.' : 'The grey shapes stand where the notes will be.' : open ? `The notes were ready from the start, and the logo covered them for ${x} seconds.` : 'The notes are ready, and the logo still covers them.'; };
  } },
  gallery: { on: ['Gallery', 'Picture on the page'], run(st, bad, H) {
    const pic = w => `<svg viewBox="0 0 320 200" width="${w}" role="img" aria-label="The boat at the old pier"><path fill="#c9dbe6" d="M0 0h320v200H0z"/><path fill="#6f94a6" d="M0 120h320v80H0z"/><path fill="#7a4a35" d="M90 124h140l-22 32h-96z"/><path fill="#f4efe4" d="M158 40v76H98z"/><path fill="#d8674c" d="M166 56v60h48z"/></svg>`;
    st.innerHTML = `<h3>The boat is ready</h3><p>We painted it in April. The first trip is on Sunday.</p>${bad ? `<button type="button" class="kw-th" aria-label="Open the picture">${pic(72)}</button>` : pic('100%')}`; const all = st.clientWidth - 32;
    if (bad) H.q('button').onclick = () => { const s = H.q('svg'); s.setAttribute('width', s.getBoundingClientRect().width < 100 ? all : 72); };
    return () => { const w = Math.round(H.q('svg').getBoundingClientRect().width); return `The picture is ${w} pixels wide, and the page has room for ${all}.` + (w < 100 ? ' People must press it to see the boat.' : bad ? ' That took a press.' : ''); };
  } },
  optimistic: { on: ['Shown before the answer', 'Wait for the answer'], run(st, bad, H) {
    let step = 0; st.innerHTML = '<h3>Film at 19:00</h3><p>1 seat is left. Two people want it.</p><button type="button" class="kw-go">Take the seat</button><p class="kw-m" role="status"></p>';
    const b = H.q('button'), m = H.q('.kw-m'); let t = 0; b.onclick = () => { if (step === 1) return; step = 1; b.setAttribute('aria-disabled', 'true'); m.textContent = bad ? 'Booked. See you at 19:00.' : 'Asking for the seat'; t = setTimeout(() => { step = 2; b.removeAttribute('aria-disabled'); m.textContent = 'This seat is taken. Choose another film.'; H.say(); }, 2500); }; H.stop = () => clearTimeout(t); b.click();
    return () => step < 2 ? bad ? 'The page says Booked, and the cinema has not answered yet.' : 'The page says that it waits. It promises nothing.' : bad ? 'The page said Booked for 2.5 seconds, and it was not true. People who left then have no seat.' : 'The page never said that the seat was booked.';
  } },
  calendar: { on: ['Calendar', 'Timeline'], run(st, bad, H) {
    const V = ['09:00 Asha', '09:40 Ravi', '10:30 Meera', '11:10 Imran', '14:00 Lata', '15:30 Arun'], D = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    st.innerHTML = `<h3>Visits${bad ? ' this week' : ' on Tuesday'}</h3>${bad ? `<div class="kw-week">${D.map((d, i) => `<div><b>${d}</b>${i === 1 ? `<span class="kw-x">${V[0]}</span><span>${V.length - 1} more</span>` : i === 3 ? '<span>10:00 Dev</span>' : ''}</div>`).join('')}</div>` : `<ol class="kw-line">${V.map(v => `<li class="kw-x">${v}</li>`).join('')}</ol>`}`;
    return () => { const n = H.vis(H.all('.kw-x')); return `Tuesday has ${V.length} visits, and ${n} of them can be read.` + (n < V.length ? ` ${D.length - 2} of the ${D.length} days take the same room and are empty.` : ''); };
  } },
  lastknown: { on: ['Last known value', 'Loader'], run(st, bad, H) {
    const old = 1240, now = 1520, rs = n => '₹' + n.toLocaleString('en');
    st.innerHTML = `<h3>Train to Goa, Friday</h3>${bad ? `<p class="kw-big">${rs(old)}</p><p>From 10 minutes ago</p>` : '<p>Getting the price of this moment</p><div class="kw-bones" aria-hidden="true"><i></i></div>'}<button type="button" class="kw-go"${bad ? '' : ' disabled'}>Pay</button><p class="kw-m" role="status"></p>`;
    H.q('button').onclick = () => { H.q('.kw-m').textContent = `You paid ${rs(now)}.`; };
    return () => bad ? H.q('.kw-m').textContent ? `The page showed ${rs(old)} and took ${rs(now)}. That is ${rs(now - old)} more.` : `The train costs ${rs(now)} now, ${rs(now - old)} more than the page says. People press Pay with ${rs(old)} in mind.` : 'Held before the price comes. Nobody can pay a price that is no longer true.';
  } },
  tour: { on: ['Tour', 'One tip'], run(st, bad, H) {
    const T = ['Find a note with Search.', 'Put notes in folders.', 'Share a note with your team.']; let i = 0;
    st.innerHTML = `<div class="kw-pop"><div class="kw-app"><h3>Fern Notes</h3>${bad ? '' : '<p>New: press N to start a note.</p>'}<ul class="kw-line"><li>Shopping for Sunday</li><li>Questions for the dentist</li><li>Names for the cat</li></ul><button type="button" class="kw-go">New note</button></div>${bad ? '<div class="kw-dim"><div class="kw-tip"><p></p><div class="kw-acts"><button type="button" class="kw-b">Skip</button><button type="button" class="kw-b">Next</button></div></div></div>' : ''}</div>`;
    const app = H.q('.kw-app'), go = H.q('.kw-go'), end = () => { H.q('.kw-dim').remove(); app.inert = false; go.focus({ preventScroll: true }); }, next = () => { if (i === T.length) return end(); H.q('.kw-tip p').textContent = `${i + 1} of ${T.length}: ${T[i++]}`; };
    if (bad) { const [skip, on] = H.all('.kw-b'); app.inert = true; next(); skip.onclick = end; on.onclick = next; } go.onclick = () => H.q('ul').insertAdjacentHTML('afterbegin', '<li>New note</li>');
    return () => app.inert ? `The tour has ${T.length} tips that this person knows. New note does not work until the tour is gone.` : `New note works. The list has ${H.all('li').length} notes.`;
  } }
};
module.exports = SCENES;
