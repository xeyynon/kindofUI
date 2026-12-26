/* The scenes of "See it go wrong" for layouts and navigation. The rules are in scenes.js. One page gets one scene, so each scene stays small. */
const SCENES = {
  masonry: { on: ['Masonry', 'List'], run(st, bad, H) {
    const D = [[12, 'The painter is done. The wall is white, and the room smells of paint.'], [11, 'New lamp.'], [10, 'The floor is dry. We can carry the table in, and then the two chairs.'], [9, 'Rain all day.'], [8, 'The old door is gone. The new one comes on Monday with the frame.'], [7, 'First day.']];
    const li = d => `<li data-d="${d[0]}"><b>${d[0]} May</b><br>${d[1]}</li>`, put = [[0, 3, 4], [1, 2, 5]];   /* each new day goes to the column that is shorter at that moment */
    st.innerHTML = '<h3>Diary, newest first</h3>' + (bad ? `<div class="kw-mas">${put.map(c => `<ul>${c.map(n => li(D[n])).join('')}</ul>`).join('')}</div>` : `<ul class="kw-line">${D.map(li).join('')}</ul>`);
    return () => { const C = H.all('ul').map(u => [...u.querySelectorAll('li')].map(l => +l.dataset.d)), gone = D.length - C[0].length; return bad ? `The first column has ${C[0].join(', ')} May. The other ${gone} days are in the next column, so people jump from side to side to follow the order.` : `One column has all ${C[0].length} days, from ${C[0][0]} to ${C[0].at(-1)} May.`; };
  } },
  dashboard: { on: ['Dashboard', 'Table'], run(st, bad, H) {
    const T = [['Orders today', '48'], ['Sales', '₹36,200'], ['Not paid', '7'], ['Returns', '2']], R = [['4418', 'Paid'], ['4417', 'Not paid'], ['4416', 'Paid'], ['4415', 'Paid']];
    st.innerHTML = '<h3>Did order 4417 pay?</h3>' + (bad ? `<div class="kw-tiles">${T.map(t => `<div class="kw-card"><span>${t[0]}</span><b>${t[1]}</b></div>`).join('')}</div>` : `<table><thead><tr><th scope="col">Order</th><th scope="col">State</th></tr></thead><tbody>${R.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table>`);
    return () => { const n = H.all('.kw-card,tbody tr').filter(x => x.textContent.includes('4417')).length; return bad ? `The page has ${T.length} totals, and ${n} of them say something about order 4417.` : `${n} line is about order 4417: it is not paid.`; };
  } },
  split: { on: ['Split screen', 'Cards'], run(st, bad, H) {
    const P = [['Weddings', 'Two people, from morning to midnight'], ['Families', 'One hour in the park or at your home'], ['Products', 'White wall, ready for your shop'], ['Passports', 'Five prints while you wait']];
    st.innerHTML = `<h3>What do you want a photo of?</h3><div class="${bad ? 'kw-cut' : 'kw-sheet'}">${P.map(p => `<a class="kw-pt" href="#k-wrong"><b>${p[0]}</b><br><span>${p[1]}</span></a>`).join('')}</div>`;
    return () => { const a = H.q('.kw-pt'), n = Math.max(...H.all('.kw-pt span').map(s => new Set([...s.getClientRects()].map(r => Math.round(r.top))).size)); return `Each of the ${P.length} choices is ${a.offsetWidth} pixels wide, and its text needs ${n > 1 ? `up to ${n} lines` : 'one line'}.`; };
  } },
  hero: { on: ['Hero', 'Dashboard'], run(st, bad, H) {
    const T = ['Call Ravi about the roof', 'Send the bill to Meera', 'Order the white paint'], list = `<h3>Today</h3><ul class="kw-line">${T.map(t => `<li class="kw-x">${t}</li>`).join('')}</ul>`;
    st.innerHTML = `<div class="kw-box" tabindex="0" role="region" aria-label="Work app">${bad ? `<div class="kw-hero"><p class="kw-big">All your work in one place</p><p>Plan the day, call people and send bills.</p><button type="button" class="kw-go">See how it works</button></div>` : ''}${list}</div>`;
    return () => { const n = H.vis(H.all('.kw-x'), H.q('.kw-box')); return `${n} of the ${T.length} tasks for today are in view.` + (bad && !n ? ' The big welcome takes the screen each morning.' : ''); };
  } },
  scrolly: { on: ['Story that scrolls', 'Table of contents'], run(st, bad, H) {
    const P = [['The valley', 'Fog fills the valley until ten in the morning.'], ['The harvest', 'From December on, people pick the red berries by hand.'], ['The drying', 'The berries lie in the sun for twelve days.'], ['The price', 'A bag of 250 g costs ₹420.']];
    st.innerHTML = `<div class="kw-box${bad ? ' kw-tale' : ''}" tabindex="0" role="region" aria-label="Coffee">${bad ? '' : `<nav class="kw-col" aria-label="On this page">${P.map((p, i) => `<a href="#kw-p${i}">${p[0]}</a>`).join('')}</nav>`}${P.map((p, i) => `<section id="kw-p${i}">${bad ? `<i style="background:${['#b9d3e6', '#c7a5a0', '#d9c08f', '#a9c3a1'][i]}"></i>` : ''}<h3>${p[0]}</h3><p>${p[1]}</p></section>`).join('')}</div>`;
    const b = H.q('.kw-box'), at = i => H.q('#kw-p' + i).getBoundingClientRect().top - b.getBoundingClientRect().top; H.all('a').forEach((a, i) => { a.onclick = e => { e.preventDefault(); b.scrollTop += at(i) - 12; }; });
    return () => { const n = Math.round(at(3) + 60 - b.clientHeight); return n > 0 ? bad ? `You came back for the price. It is ${n} pixels further down, after ${P.length - 1} parts of the story.` : 'You came back for the price. One press on its name opens it.' : 'The price is in view.'; };
  } },
  asym: { on: ['Broken grid', 'Column grid'], run(st, bad, H) {
    const F = ['Name', 'Street', 'Town', 'Phone', 'Email'];
    st.innerHTML = `<h3>Your address</h3>${F.map((f, i) => `<label class="kw-l"${bad ? ` style="margin-left:${[0, 34, 12, 46, 22][i]}%;width:${[60, 66, 45, 54, 70][i]}%"` : ''}>${f}<input autocomplete="off"></label>`).join('')}`;
    return () => { const n = new Set(H.all('input').map(x => Math.round(x.getBoundingClientRect().left))).size; return n > 1 ? `The ${F.length} fields start at ${n} different places. The eye must search for each next one.` : `The ${F.length} fields start at one place, one below the other.`; };
  } },
  holygrail: { on: ['Three columns', 'Hero'], run(st, bad, H) {
    const m = '<div class="kw-main"><p class="kw-big">The library is closed on Friday</p><p>Bring your books back on Saturday. You pay nothing for the extra day.</p></div>';
    st.innerHTML = bad ? `<div class="kw-three"><nav class="kw-col" aria-label="Site"><a href="#k-wrong">Home</a><a href="#k-wrong">Books</a></nav>${m}<div><p>New books</p><p>Old maps</p></div></div>` : m;
    return () => { const x = H.q('.kw-main'), w = x.offsetWidth, all = st.clientWidth - 32; return `The message gets ${Math.round(w / all * 100)}% of the width.` + (bad ? ' The two side columns take the rest.' : ''); };
  } },
  grid12: { on: ['Rows and columns', 'Masonry'], run(st, bad, H) {
    const P = [['Boat', 150, '#8fb0c4'], ['Lamp', 60, '#c9b29d'], ['Chair', 70, '#a9c3a1'], ['Door', 160, '#c7a5b4'], ['Bowl', 50, '#b3aacb'], ['Tree', 140, '#93b79a']];
    st.innerHTML = `<h3>Drawings</h3><ul class="${bad ? 'kw-tiles' : 'kw-mas'}">${P.map(p => `<li class="kw-dr"><i style="height:${p[1]}px;background:${p[2]}"></i>${p[0]}</li>`).join('')}</ul>`;
    return () => { const u = H.q('ul').getBoundingClientRect(), L = H.all('li').map(l => l.getBoundingClientRect()), full = L.reduce((s, r) => s + r.width * r.height, 0), p = Math.round((1 - full / (L[0].width * 2 * u.height)) * 100); return `The drawings need ${Math.round(u.height)} pixels in height, and ${p}% of the two columns is empty.`; };
  } },
  listdetail: { on: ['List and detail', 'Table'], run(st, bad, H) {
    const P = [['Lumen 5', '₹18,900', '11 h'], ['Orbit Mini', '₹16,400', '9 h'], ['Tern Go', '₹15,800', '8 h'], ['Volta 2', '₹19,500', '12 h']]; let at = 0;
    st.innerHTML = '<h3>Which phone is the best buy?</h3>' + (bad ? `<div class="kw-cols"><div>${P.map(p => `<button type="button" class="kw-b kw-tg">${p[0]}</button>`).join('')}</div><div class="kw-d" role="status"></div></div>` : `<table><thead><tr><th scope="col">Phone</th><th scope="col">Price</th><th scope="col">Battery</th></tr></thead><tbody>${P.map(p => `<tr><td>${p[0]}</td><td class="kw-x">${p[1]}</td><td>${p[2]}</td></tr>`).join('')}</tbody></table>`);
    const B = H.all('button'), show = i => { at = i; H.q('.kw-d').innerHTML = `<b>${P[i][0]}</b><p class="kw-x">${P[i][1]}</p><p>Battery ${P[i][2]}</p>`; B.forEach((b, k) => { b.ariaPressed = k === i; }); }; B.forEach((b, i) => { b.onclick = () => show(i); }); if (bad) show(0);
    return () => { const n = H.vis(H.all('.kw-x')); return `The price of ${n} of the ${P.length} phones is in view.` + (bad ? ` To compare, people open the other ${P.length - n} and remember each price.` : ''); };
  } },
  kanban: { on: ['Board', 'List'], run(st, bad, H) {
    const C = ['To do', 'Doing', 'Done'], L = ['Milk', 'Bread', 'White paint', 'Two lamps', 'Rice'];
    st.innerHTML = `<h3>Shopping</h3>${bad ? `<div class="kw-week kw-board">${C.map((c, i) => `<div><b>${c}</b>${i ? '' : L.map(x => `<span>${x}</span>`).join('')}</div>`).join('')}</div>` : `<ul class="kw-line">${L.map(x => `<li>${x}</li>`).join('')}</ul>`}`;
    return () => { if (!bad) return `${L.length} things stand below each other and use the whole width.`; const D = H.all('.kw-week>div'), e = D.filter(d => d.children.length < 2), w = x => x.reduce((s, d) => s + d.offsetWidth, 0); return `${e.length} of the ${C.length} columns are empty and take ${Math.round(w(e) / w(D) * 100)}% of the width. A thing to buy is never "doing".`; };
  } },
  carousel: { on: ['Carousel', 'Cards'], run(st, bad, H) {
    const D = [['Tomato soup', 180], ['Palak paneer', 220], ['Lemon rice', 140], ['Masala oats', 120], ['Mushroom pasta', 260], ['Dal and rice', 150]]; let at = 0;
    const c = d => `<div class="kw-card kw-x"><b>${d[0]}</b><span>₹${d[1]}</span></div>`, draw = () => { H.q('.kw-sl').innerHTML = c(D[at]); };
    st.innerHTML = '<h3>Lunch today</h3>' + (bad ? '<div class="kw-sl" aria-live="polite"></div><div class="kw-acts"><button type="button" class="kw-b">Back</button><button type="button" class="kw-b">Next</button></div>' : `<div class="kw-tiles">${D.map(c).join('')}</div>`); if (bad) draw();
    H.all('button').forEach((b, i) => { b.onclick = () => { at = (at + (i ? 1 : 5)) % 6; draw(); }; });
    return () => { const n = H.vis(H.all('.kw-x')); return bad ? `${n} of the ${D.length} dishes is in view. People need ${D.length - 1} presses to see them all.` : `All ${n} dishes are in view.`; };
  } },
  shelf: { on: ['Row that scrolls', 'Table'], run(st, bad, H) {
    const P = [['Field notes', 420], ['Dot grid', 380], ['Sketch pad', 450], ['Travel book', 390], ['School book', 140], ['Music book', 410]];
    st.innerHTML = '<h3>Which notebook is the cheapest?</h3>' + (bad ? `<div class="kw-shelf" tabindex="0" role="region" aria-label="Notebooks"><ul>${P.map(p => `<li class="kw-card"><b>${p[0]}</b><span class="kw-x">₹${p[1]}</span></li>`).join('')}</ul></div>` : `<table><thead><tr><th scope="col">Notebook</th><th scope="col">Price</th></tr></thead><tbody>${P.map(p => `<tr><td>${p[0]}</td><td><span class="kw-x">₹${p[1]}</span></td></tr>`).join('')}</tbody></table>`);
    return () => { const X = H.all('.kw-x').filter(x => H.vis([x], bad ? H.q('.kw-shelf') : st)), v = X.map(x => +x.textContent.slice(1)), low = Math.min(...P.map(p => p[1])); return `${v.length} of the ${P.length} prices are in view, and the lowest of these is ₹${Math.min(...v)}.` + (Math.min(...v) > low ? ` The row has one for ₹${low} out of view.` : ''); };
  } },
  timeline: { on: ['Timeline', 'Steps'], run(st, bad, H) {
    const S = ['Write your name', 'Add a photo', 'Choose a day', 'Pay'];
    st.innerHTML = '<h3>Your new passport</h3>' + (bad ? `<ol class="kw-line">${S.map(s => `<li>${s}</li>`).join('')}</ol>` : `<p>Step 1 of ${S.length}</p><label class="kw-l">${S[0]}<input autocomplete="off"></label><button type="button" class="kw-go">Next</button>`);
    return () => (bad ? `The page names all ${S.length} steps, but it has ${H.all('input,button').length} fields and buttons.` : `The page shows 1 of the ${S.length} steps, with ${H.all('input,button').length} fields and buttons.`) + (bad ? ' People read what they must do, and cannot do it here.' : ' People can do the first step now.');
  } },
  pricing: { on: ['Plan cards', 'Table'], run(st, bad, H) {
    const F = ['Price', 'Space', 'People', 'Backup', 'Help'], P = [['Basic', '₹199', '50 GB', '1', 'No', 'Email'], ['Family', '₹349', '200 GB', '5', 'Yes', 'Email'], ['School', '₹900', '2 TB', '40', 'Yes', 'Phone']];
    st.innerHTML = `<div class="kw-box" tabindex="0" role="region" aria-label="Plans">${bad ? P.map(p => `<div class="kw-card"><b>${p[0]}</b>${F.map((f, i) => `<span class="${i < 4 ? '' : 'kw-x'}">${f}: ${p[i + 1]}</span>`).join('')}</div>`).join('') : `<table><thead><tr><td></td>${P.map(p => `<th scope="col">${p[0]}</th>`).join('')}</tr></thead><tbody>${F.map((f, i) => `<tr><th scope="row">${f}</th>${P.map(p => `<td class="${i < 4 ? '' : 'kw-x'}">${p[i + 1]}</td>`).join('')}</tr>`).join('')}</tbody></table>`}</div>`;
    return () => { const n = H.vis(H.all('.kw-x'), H.q('.kw-box')); return `The page says who gets help by phone. That line is in view for ${n} of the ${P.length} plans.` + (n < P.length ? ' For each fact, people scroll from plan to plan.' : ' Each fact has one line for all plans.'); };
  } },
  fullscreen: { on: ['One screen for each part', 'List'], run(st, bad, H) {
    const F = [['Open', '9 to 18, not on Sunday'], ['Bus', 'Line 12, stop Mill Road'], ['Ticket', '₹80, children free'], ['Food', 'Cafe on the first floor']];
    st.innerHTML = bad ? `<div class="kw-box kw-snap" tabindex="0" role="region" aria-label="Museum">${F.map(f => `<section class="kw-x"><h3>${f[0]}</h3><p>${f[1]}</p></section>`).join('')}</div>` : `<h3>Museum</h3><ul class="kw-line">${F.map(f => `<li class="kw-x"><b>${f[0]}</b>: ${f[1]}</li>`).join('')}</ul>`;
    return () => { const n = H.vis(H.all('.kw-x'), H.q('.kw-box') || st), s = H.q('section'); return `${n} of the ${F.length} facts ${n === 1 ? 'is' : 'are'} in view.` + (s ? ` ${Math.round((1 - (s.children[0].offsetHeight + s.children[1].offsetHeight) / s.offsetHeight) * 100)}% of each screen is empty.` : ''); };
  } },
  mega: { on: ['Mega menu', 'Navigation bar'], run(st, bad, H) {
    const P = ['Rooms', 'Food', 'Prices', 'Contact'], a = P.map(p => `<a href="#k-wrong">${p}</a>`).join('');
    st.innerHTML = `<div class="kw-pop kw-shop">${bad ? `<button type="button" class="kw-b" aria-expanded="true">Menu</button><nav class="kw-mega" aria-label="Site">${a}</nav>` : `<nav class="kw-nav" aria-label="Site">${a}</nav>`}<div class="kw-main"><h3>Prices</h3><p>A room for two people is ₹1,900 a night, with breakfast. A child sleeps for free.</p></div></div>`;
    const b = H.q('button'), n = H.q('nav'); if (b) b.onclick = () => { n.hidden = !n.hidden; b.ariaExpanded = !n.hidden; };
    return () => { const p = H.q('.kw-main').getBoundingClientRect(), m = n.getBoundingClientRect(), c = n.hidden ? 0 : Math.round(Math.max(0, Math.min(p.bottom, m.bottom) - Math.max(p.top, m.top)) / p.height * 100); return n.hidden ? `The menu is closed, and 0 of the ${P.length} pages are in view.` : `The menu has ${P.length} links and covers ${c}% of the page.`; };
  } },
  tabbar: { on: ['Bottom tab bar', 'Sidebar'], run(st, bad, H) {
    const P = ['Messages', 'Projects', 'Calendar', 'Customers', 'Invoices', 'Reports', 'Documents', 'Settings'];
    st.innerHTML = `<nav class="${bad ? 'kw-tabs' : 'kw-col'}" aria-label="App">${P.map(p => `<a href="#k-wrong">${p}</a>`).join('')}</nav>`; if (bad) st.insertAdjacentHTML('afterbegin', '<h3>Messages</h3><p class="kw-t">Ravi sent the plan for the roof.</p>');
    return () => { const L = H.all('a'), n = L.filter(a => a.scrollWidth > a.clientWidth).length; return n ? `Each of the ${P.length} tabs is ${Math.round(L[0].getBoundingClientRect().width)} pixels wide, and ${n} of the names are cut off.` : `All ${P.length} names can be read.`; };
  } },
  cmdk: { on: ['Command palette', 'Toolbar'], run(st, bad, H) {
    const A = ['Copy', 'Share', 'Print', 'Delete']; let n = 0, last = '';
    st.innerHTML = `<h3>Plan for the roof</h3>${bad ? '<div class="kw-acts"><button type="button" class="kw-b kw-op">Commands</button></div><div class="kw-fnd" hidden><label class="kw-l">What do you want to do?<input autocomplete="off"></label><ul class="kw-line"></ul></div>' : `<div class="kw-acts">${A.map(a => `<button type="button" class="kw-b kw-a">${a}</button>`).join('')}</div>`}<p>Two people need three days. The tiles come on Monday.</p>`;
    const x = H.q('input'), f = H.q('.kw-fnd'); st.onclick = e => { const b = e.target; if (b.matches('.kw-op')) { n = 1; f.hidden = false; x.value = ''; st.oninput(); x.focus({ preventScroll: true }); } if (b.matches('.kw-a')) { last = `${b.textContent} took ${bad ? n + 1 : 1} ${bad ? 'presses and keys' : 'press'}.`; if (f) { f.hidden = true; H.q('.kw-op').focus({ preventScroll: true }); } } };
    st.oninput = e => { if (e) n++; H.q('.kw-fnd ul').innerHTML = A.filter(a => x.value && a.toLowerCase().startsWith(x.value.toLowerCase())).map(a => `<li><button type="button" class="kw-b kw-a">${a}</button></li>`).join(''); };
    return () => { const v = H.vis(H.all('.kw-a')); return last || `${v} of the ${A.length} tools ${v === 1 ? 'is' : 'are'} in view.` + (bad ? ' For each use, people open the box, type and choose.' : ' Each one needs one press.'); };
  } },
  fatfooter: { on: ['Big footer', 'Sidebar'], run(st, bad, H) {
    const P = ['Orders', 'Customers', 'Bills'], n = `<nav class="kw-col" aria-label="App">${P.map(p => `<a href="#k-wrong">${p}</a>`).join('')}</nav>`, t = `<div><h3>Orders</h3><ul class="kw-line">${Array.from({ length: 14 }, (_, i) => `<li>Order ${4418 - i}</li>`).join('')}</ul></div>`;
    st.innerHTML = `<div class="kw-box" tabindex="0" role="region" aria-label="Shop">${bad ? t + n : `<div class="kw-side kw-stay">${n}${t}</div>`}</div>`;
    return () => { const b = H.q('.kw-box'), v = H.vis(H.all('a'), b), px = Math.round(H.q('nav').getBoundingClientRect().bottom - b.getBoundingClientRect().bottom); return `${v} of the ${P.length} links are in view.` + (v < P.length ? ` They are ${px} pixels further down, and each visit starts with this way.` : ''); };
  } },
  navrail: { on: ['Rail', 'Sidebar'], run(st, bad, H) {
    const G = { Work: ['Inbox', 'Projects', 'Files'], Money: ['Clients', 'Invoices', 'Reports', 'Taxes'], Team: ['People', 'Calendar', 'Holidays', 'Settings'] }, all = Object.values(G).flat(), a = p => `<a href="#k-wrong">${p}</a>`;
    st.innerHTML = `<div class="kw-box kw-tall" tabindex="0" role="region" aria-label="App"><nav class="${bad ? 'kw-rail' : ''}" aria-label="App">${bad ? all.map(a).join('') : Object.entries(G).map(([g, l], i) => `<details${i ? '' : ' open'}><summary>${g}</summary><div class="kw-col">${l.map(a).join('')}</div></details>`).join('')}</nav></div>`;
    return () => { const n = H.vis(H.all('a'), H.q('.kw-box')), g = H.vis(H.all('summary'), H.q('.kw-box')); return bad ? `The screen has room for ${n} of the ${all.length} places. ${all.length - n} are out of view.` : `${g} groups are in view, and they hold all ${all.length} places.`; };
  } },
  dock: { on: ['Dock', 'Rail with names'], run(st, bad, H) {
    const P = { Photos: 'M4 6h16v12H4zM4 16l5-5 4 4 3-3 4 4', Files: 'M4 7h6l2 2h8v9H4z', Clients: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 20c0-4 3-6 7-6s7 2 7 6', Bills: 'M6 4h12v16l-3-2-3 2-3-2-3 2zM9 9h6M9 13h6', Reports: 'M5 20V10M12 20V4M19 20v-7' }, K = Object.keys(P); let on = '';
    st.innerHTML = `<h3>Where are the bills?</h3><nav class="kw-dock${bad ? '' : ' kw-named'}" aria-label="App">${K.map(k => `<a href="#k-wrong" aria-label="${k}"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${P[k]}"/></svg>${bad ? '' : `<span>${k}</span>`}</a>`).join('')}</nav>`;
    if (bad) H.all('a').forEach(a => { a.onfocus = a.onmouseenter = () => { on = a.ariaLabel; H.say(); }; a.onblur = a.onmouseleave = () => { on = ''; H.say(); }; });
    return () => bad ? on ? `This one is ${on}. The other ${K.length - 1} have no name in view.` : `${K.length} pictures and ${H.all('span').length} names are in view. People must point at each one to learn what it is.` : `${H.vis(H.all('span'))} pictures have their name below them.`;
  } },
  fab: { on: ['Round button', 'Toolbar'], run(st, bad, H) {
    const A = ['Note', 'Photo', 'Bill', 'Call'], a = A.map(x => `<button type="button" class="kw-b kw-a">${x}</button>`).join('');
    st.innerHTML = `<h3>What do you want to add?</h3>${bad ? `<div class="kw-acts" hidden>${a}</div><button type="button" class="kw-go kw-fab" aria-expanded="false" aria-label="Add">+</button>` : `<div class="kw-acts">${a}</div>`}`;
    const f = H.q('.kw-fab'), m = H.q('.kw-acts'); if (f) f.onclick = () => { m.hidden = !m.hidden; f.ariaExpanded = !m.hidden; };
    return () => { const n = H.vis(H.all('.kw-a')); return `${n} of the ${A.length} actions are in view.` + (bad ? n ? ' That took a press, and it does so each time.' : ' All of them are used equally often, and each one needs a second press.' : ' Each one needs one press.'); };
  } },
  backtotop: { on: ['Back to top', 'Table of contents'], run(st, bad, H) {
    const P = ['Before you start', 'What to bring', 'Costs', 'The way', 'Where to sleep', 'Bad weather'], t = 'Read this part before you leave home, write down the numbers and tell a friend where you go. Carry water for the whole day.';
    st.innerHTML = `<div class="kw-pop"><div class="kw-box" tabindex="0" role="region" aria-label="Walk to the lake">${bad ? '' : `<nav class="kw-nav kw-pin" aria-label="On this page">${P.slice(0, 5).map((p, i) => `<a href="#kw-s${i}">${p}</a>`).join('')}</nav>`}${P.map((p, i) => `<h3 id="kw-s${i}">${p}</h3><p>${t}</p>`).join('')}</div>${bad ? '<button type="button" class="kw-b kw-up">Back to top</button>' : ''}</div>`;
    const b = H.q('.kw-box'), at = i => H.q('#kw-s' + i).getBoundingClientRect().top - b.getBoundingClientRect().top; if (bad) H.q('.kw-up').onclick = () => { b.scrollTop = 0; }; else H.all('a').forEach((a, i) => { a.onclick = e => { e.preventDefault(); b.scrollTop += at(i) - H.q('nav').offsetHeight - 8; }; });
    b.scrollTop = bad ? 0 : b.scrollHeight; if (!bad) H.all('a')[4].click();
    return () => { const d = Math.round(at(4) + 24 - b.clientHeight); return at(4) >= 0 && d < 0 ? 'The part is in view.' + (bad ? '' : ' One press was enough.') : bad && b.scrollTop < 5 ? `Back to top was pressed to find Where to sleep. It is still ${d} pixels further down.` : 'The part is out of view.'; };
  } },
  backbutton: { on: ['Each change is a page', 'Parts that open'], run(st, bad, H) {
    const P = ['When', 'Where', 'What to bring', 'Costs'], T = ['Saturday at 8.', 'At the old mill.', 'Water and a hat.', 'Nothing.'], past = [];
    st.innerHTML = `<div class="kw-row"><button type="button" class="kw-b kw-bk">Back</button><span>Walk to the lake</span></div>${P.map((p, i) => `<details><summary>${p}</summary><p>${T[i]}</p></details>`).join('')}`;
    const D = H.all('details'); let left = false; D.forEach((d, i) => { d.firstChild.onclick = () => { if (bad) past.push([i, d.open]); }; }); for (const i of [0, 1, 3]) D[i].firstChild.click();
    H.q('.kw-bk').onclick = () => { if (past.length) { const [i, was] = past.pop(); D[i].open = was; } else left = true; };
    return () => left ? 'Back leaves the page now.' : past.length ? `You looked at ${D.filter(d => d.open).length} parts. Now Back takes ${past.length + 1} presses until people leave the page.` : 'One press on Back leaves the page.';
  } },
  searchfirst: { on: ['Search only', 'Navigation bar'], run(st, bad, H) {
    const P = { Rooms: 'Three rooms with a view of the lake.', Food: 'Breakfast until noon.', Prices: '₹1,900 a night.', Contact: 'Call 98200 11223.' }, K = Object.keys(P), a = k => `<a class="kw-pg" href="#k-wrong">${k}</a>`;
    st.innerHTML = `<h3>Lake House</h3>${bad ? '<label class="kw-l">Search<input autocomplete="off"></label><div class="kw-col"></div>' : `<nav class="kw-nav" aria-label="Site">${K.map(a).join('')}</nav>`}<p>A small hotel with three rooms.</p>`;
    if (bad) st.oninput = () => { const v = H.q('input').value.trim().toLowerCase(); H.q('.kw-col').innerHTML = K.filter(k => v && (k + P[k]).toLowerCase().includes(v)).map(a).join(''); };
    return () => { const n = H.vis(H.all('.kw-pg')); return `${n} of the ${K.length} pages ${n === 1 ? 'is' : 'are'} in view.` + (n ? '' : ' People must guess a word before they learn what the site has.'); };
  } },
  columnview: { on: ['Columns', 'Tree view'], run(st, bad, H) {
    const F = { House: ['Lease', 'Power bill'], Car: ['Papers', 'Repairs'], School: ['Reports', 'Photos'] }, K = Object.keys(F), li = l => `<ul>${l.map(x => `<li class="kw-x">${x}</li>`).join('')}</ul>`;
    st.innerHTML = '<h3>Files</h3>' + (bad ? `<div class="kw-cols"><div>${K.map(k => `<button type="button" class="kw-b kw-tg">${k}</button>`).join('')}</div><div class="kw-d"></div></div>` : K.map(k => `<details open><summary>${k}</summary>${li(F[k])}</details>`).join(''));
    const B = H.all('button'), show = i => { H.q('.kw-d').innerHTML = li(F[K[i]]); B.forEach((b, k) => { b.ariaPressed = k === i; }); }; B.forEach((b, i) => { b.onclick = () => show(i); }); if (bad) show(0);
    return () => { const n = H.vis(H.all('.kw-x')); return `${n} of the 6 files are in view, from ${n / 2} of the ${K.length} folders.` + (bad ? ' Each press on a folder takes the files of the last one away.' : ''); };
  } },
  bento: { on: ['Bento grid', 'Cards'], run(st, bad, H) {
    const P = [['Oak chair', 5400], ['Pine chair', 5200], ['Beech chair', 5600], ['Ash chair', 5300], ['Teak chair', 5500]];
    st.innerHTML = `<h3>Chairs</h3><ul class="kw-tiles${bad ? ' kw-ben' : ''}">${P.map(p => `<li class="kw-card"><b>${p[0]}</b><span>₹${p[1].toLocaleString('en')}</span></li>`).join('')}</ul>`;
    return () => { const A = H.all('li').map(l => l.offsetWidth * l.offsetHeight), r = Math.max(...A) / Math.min(...A); return r > 1.2 ? `The first chair gets ${r.toFixed(1)} times as much room as the smallest one. It looks more important, and it is only a chair like the others.` : `All ${P.length} chairs get the same room, so people compare the chairs and not the boxes.`; };
  } }
};
module.exports = SCENES;
