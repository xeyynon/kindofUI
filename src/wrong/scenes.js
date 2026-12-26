/* The scenes of "See it go wrong" on the pattern pages: one card in a situation where it is the wrong choice, and the better card with the same content.
   Key: the card, as in the addresses of src/js/12-wrong-use.js. on: the names of the two versions, the wrong one first.
   run(st, bad, H) draws one version in st and puts the wrong one in the moment where it fails. It returns say(): a sentence that counts what is on the screen now.
   So no sentence can claim a fault that is not there. H.vis(list, box) counts the parts that people can see in full. H.q and H.all find parts in the scene.
   scripts/pattern-pages.cjs puts one scene, and nothing else, in the page of its card. It never enters the code that people copy. */
const SCENES = {
  button: { on: ['Button', 'Link'], run(st, bad, H) {
    st.innerHTML = `<h3>Your refund is on its way</h3><p>We sent ₹1,240 to your bank today.</p>${bad ? '<button type="button" class="kw-b">How long a refund takes</button>' : '<a href="#kw-days">How long a refund takes</a>'}<p id="kw-days" tabindex="-1"${bad ? ' hidden' : ''}>A refund takes five working days.</p>`;
    const x = H.q('button,a'); let more = '';
    if (bad) x.addEventListener('click', e => { H.q('#kw-days').hidden = false; more = e.ctrlKey || e.metaKey ? ' You asked for a new tab, and it opened here.' : ''; });
    return () => x.href ? `This link has an address: ${new URL(x.href).hash}. People can open it in a new tab or copy it.` : 'This button has no address. The browser cannot open it in a new tab or copy it.' + more;
  } },
  datatable: { on: ['Table', 'List'], run(st, bad, H) {
    const F = ['Train', 'From', 'To', 'Leaves', 'Arrives', 'Platform', 'Price'], T = [['Night Mail', 'Pune', 'Goa', '22:10', '06:45', '4', '₹640'], ['Coast Line', 'Pune', 'Goa', '05:30', '14:20', '1', '₹480'], ['Hill Express', 'Pune', 'Goa', '09:15', '17:05', '7', '₹720']];
    st.innerHTML = '<h3>Trains on Friday</h3>' + (bad ? `<div class="kw-box kw-flat" tabindex="0" role="region" aria-label="Trains on Friday"><table class="kw-wide"><thead><tr>${F.map(f => `<th scope="col">${f}</th>`).join('')}</tr></thead><tbody>${T.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
      : `<ul class="kw-rows kw-trains">${T.map(r => `<li><b>${r[0]}</b><b>${r[6]}</b><span>${r[1]} to ${r[2]}, platform ${r[5]}</span><span>${r[3]} to ${r[4]}</span></li>`).join('')}</ul>`);
    return () => { if (!bad) return `All ${F.length} facts of each train are in view. ${H.vis(H.all('li'))} of ${T.length} trains fit on the screen.`;
      const box = H.q('.kw-box'), out = H.all('th').filter(x => !H.vis([x], box)).map(x => x.textContent); return out.length ? `${out.length} of ${F.length} columns are out of view: ${out.join(', ')}.` : `All ${F.length} columns fit here.`; };
  } },
  tabs: { on: ['Tabs', 'Accordion'], run(st, bad, H) {
    const P = [['Basic', '₹199 a month', '50 GB of space', '1 person'], ['Family', '₹349 a month', '200 GB of space', '5 people']], list = p => `<ul>${p.slice(1).map(x => `<li>${x}</li>`).join('')}</ul>`;
    st.innerHTML = '<h3>Which plan is better?</h3>' + (bad ? `<div class="kw-seg" role="group" aria-label="Plan">${P.map((p, i) => `<button type="button" aria-pressed="${!i}">${p[0]}</button>`).join('')}</div>${P.map((p, i) => `<div class="kw-plan"${i ? ' hidden' : ''}>${list(p)}</div>`).join('')}`
      : P.map(p => `<details class="kw-plan" open><summary>${p[0]}</summary>${list(p)}</details>`).join(''));
    if (bad) H.all('button').forEach((b, i, all) => b.addEventListener('click', () => { all.forEach(x => x.setAttribute('aria-pressed', x === b)); H.all('.kw-plan').forEach((p, k) => { p.hidden = k !== i; }); }));
    return () => { const n = H.vis(H.all('.kw-plan ul')); return `The prices of ${n} of the 2 plans are in view.` + (n < 2 ? ' To compare them, people must remember the other one.' : ' People can compare them line by line.'); };
  } },
  checkbox: { on: ['Checkboxes', 'Radio buttons'], run(st, bad, H) {
    const A = ['Morning, 9 to 12', 'Afternoon, 12 to 5', 'Evening, 5 to 9'];
    st.innerHTML = `<fieldset><legend>When do you want your parcel?</legend>${A.map(a => `<label class="kw-pick"><input type="${bad ? 'checkbox' : 'radio'}" name="kw-when"> ${a}</label>`).join('')}</fieldset>`;
    const I = H.all('input'); I[0].checked = true; I[2].checked = true;
    return () => { const n = I.filter(x => x.checked).length; return bad ? n > 1 ? `${n} times are ticked for one parcel. The form cannot know which one is right.` : `${n} ${n === 1 ? 'time is' : 'times are'} ticked. Nothing stops people from ticking two.` : `${n} time is on. A new choice takes the place of the old one.`; };
  } },
  radio: { on: ['Radio buttons', 'Checkboxes'], run(st, bad, H) {
    const A = ['Nuts', 'Milk', 'Fish']; st.innerHTML = `<fieldset><legend>Which foods must we leave out?</legend>${A.map(a => `<label class="kw-pick"><input type="${bad ? 'radio' : 'checkbox'}" name="kw-food" value="${a}"> ${a}</label>`).join('')}</fieldset>`;
    const I = H.all('input'), said = ['Nuts', 'Milk']; said.forEach(v => { I.find(x => x.value === v).checked = true; });
    st.firstChild.addEventListener('change', e => { const v = e.target.value, i = said.indexOf(v); if (e.target.checked && i < 0) said.push(v); if (!e.target.checked && i >= 0) said.splice(i, 1); });
    return () => { const on = I.filter(x => x.checked).map(x => x.value), lost = said.filter(v => !on.includes(v)); return `Chosen: ${said.join(', then ') || 'nothing'}. The form keeps ${on.join(' and ') || 'nothing'}.` + (lost.length ? ` The answer ${lost.join(' and ')} is lost.` : ''); };
  } },
  select: { on: ['Select', 'Radio buttons'], run(st, bad, H) {
    const A = ['Small, for 4 people, ₹450', 'Medium, for 8 people, ₹800', 'Large, for 14 people, ₹1,300'];
    st.innerHTML = bad ? `<label class="kw-l">Size of the cake<select>${A.map(a => `<option>${a}</option>`).join('')}</select></label>` : `<fieldset><legend>Size of the cake</legend>${A.map((a, i) => `<label class="kw-pick"><input type="radio" name="kw-size"${i ? '' : ' checked'}> ${a}</label>`).join('')}</fieldset>`;
    return () => { const n = bad ? H.q('select').selectedOptions.length : H.vis(H.all('.kw-pick')); return `${n} of the ${A.length} sizes and prices ${n === 1 ? 'is' : 'are'} in view.` + (n < A.length ? ' People must open the field to see the others.' : ''); };
  } },
  tagchip: { on: ['Chips', 'Filters in groups'], run(st, bad, H) {
    const G = { Price: ['Under ₹1,000', '₹1,000 to ₹2,000', 'Over ₹2,000'], Area: ['Old town', 'Beach', 'Station', 'Harbour', 'Hills'], Extras: ['Breakfast', 'Parking', 'Kitchen', 'Garden', 'Balcony', 'Pets welcome', 'Desk', 'Bath', 'Lift', 'Ground floor'] }, all = Object.values(G).flat(), R = ['Room at the harbour, ₹1,450', 'Garden house, ₹2,200', 'Attic near the station, ₹900'];
    st.innerHTML = `<div class="kw-box" tabindex="0" role="region" aria-label="Rooms"><h3>Rooms</h3>${bad ? `<div class="kw-chips">${all.map(c => `<button type="button" aria-pressed="false">${c}</button>`).join('')}</div>` : Object.entries(G).map(([g, l]) => `<details><summary>${g}</summary>${l.map(x => `<label class="kw-pick"><input type="checkbox"> ${x}</label>`).join('')}</details>`).join('')}<ul class="kw-line kw-res">${R.map(r => `<li>${r}</li>`).join('')}</ul></div>`;
    H.all('.kw-chips button').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')));
    return () => { const n = H.vis(H.all('.kw-res li'), H.q('.kw-box')); return `${bad ? `${all.length} chips stand above the results.` : `${all.length} filters stand in ${Object.keys(G).length} groups.`} ${n} of ${R.length} rooms ${n === 1 ? 'is' : 'are'} in view.`; };
  } },
  crumbs: { on: ['Breadcrumbs', 'Navigation bar'], run(st, bad, H) {
    const P = ['Home', 'Rooms', 'Food', 'Prices', 'Contact'];
    st.innerHTML = `<nav class="kw-nav" aria-label="${bad ? 'Breadcrumb' : 'Site'}">${bad ? '<a href="#k-wrong">Home</a><span aria-hidden="true">/</span><span aria-current="page">Prices</span>' : P.map(p => p === 'Prices' ? `<a href="#k-wrong" aria-current="page">${p}</a>` : `<a href="#k-wrong">${p}</a>`).join('')}</nav><h3>Prices</h3><p>A room for two people is ₹1,900 a night, with breakfast.</p>`;
    return () => { const n = H.vis(H.all('a:not([aria-current])')); return `From this page, people can go to ${n} of the ${P.length - 1} other pages.` + (n < 4 ? ` They do not see ${P.filter(p => p !== 'Prices' && !H.all('a').some(a => a.textContent === p)).join(', ')}.` : ''); };
  } },
  inlinestatus: { on: ['Inline messages only', 'Error summary'], run(st, bad, H) {
    const F = ['Name', 'Email', 'Phone', 'Street', 'Town', 'PIN code', 'Note for the driver'], V = ['Asha Kumar', 'asha@studio', '98', '12 Lake Road', 'Pune', '411001', ''], E = { 1: 'Write the whole address, such as asha@studio.in', 2: 'Write all 10 digits' };
    st.innerHTML = `<div class="kw-box" tabindex="0" role="region" aria-label="Delivery"><form novalidate>${bad ? '' : `<div class="kw-sum" tabindex="-1"><b>Two fields need a change</b><ul><li><a href="#kw-f1">Email: ${E[1]}</a></li><li><a href="#kw-f2">Phone: ${E[2]}</a></li></ul></div>`}${F.map((f, i) => `<label class="kw-l">${f}<input id="kw-f${i}" autocomplete="off" value="${V[i]}"${E[i] ? ` aria-invalid="true" aria-describedby="kw-e${i}"` : ''}></label>${E[i] ? `<p class="kw-err" id="kw-e${i}">${E[i]}</p>` : ''}`).join('')}<button class="kw-go">Send</button></form></div>`;
    const f = H.q('.kw-box'), fail = () => { f.scrollTop = bad ? f.scrollHeight : 0; }; H.q('form').addEventListener('submit', e => { e.preventDefault(); fail(); if (!bad) H.q('.kw-sum').focus({ preventScroll: true }); });
    H.all('.kw-sum a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); H.q(a.getAttribute('href')).focus(); })); fail();
    return () => { const n = H.vis(H.all(bad ? '.kw-err' : '.kw-sum li'), f); return `Send was pressed, and 2 fields are wrong. ${n} of the 2 messages ${n === 1 ? 'is' : 'are'} in view.`; };
  } },
  textinput: { on: ['Text input', 'Textarea'], run(st, bad, H) {
    const T = 'The tap in the kitchen drips all night, and since Monday the water in the shower is cold in the morning.'; st.innerHTML = `<label class="kw-l">What is broken?${bad ? '<input autocomplete="off">' : '<textarea></textarea>'}</label>`;
    const x = H.q('input,textarea'); x.value = T; if (bad) x.scrollLeft = x.scrollWidth; else x.style.height = x.scrollHeight + 4 + 'px';
    return () => { const p = Math.min(100, Math.round(bad ? x.clientWidth / x.scrollWidth * 100 : x.clientHeight / x.scrollHeight * 100)); return p < 100 ? `The field shows about ${p}% of the text.${x.scrollLeft > 4 ? ' The start is out of view.' : ' The end is out of view.'}` : 'The field shows all of the text.'; };
  } },
  badge: { on: ['Badge', 'Notification list'], run(st, bad, H) {
    const N = ['The roof repair costs ₹4,000 more. Say yes or no today.', 'Imran sent a photo of the wall.', 'The painter comes on Tuesday.'];
    st.innerHTML = bad ? `<h3>Your house</h3><ul class="kw-line"><li>Plans</li><li>Messages <span class="kw-n">${N.length}</span></li><li>Bills</li></ul>` : `<h3>Messages</h3><ul class="kw-line">${N.map(n => `<li class="kw-msg">${n}</li>`).join('')}</ul>`;
    return () => { const n = H.vis(H.all('.kw-msg')); return `${N.length} messages came in, and people can read ${n} of them here.` + (n ? '' : ' One of them needs an answer today, and the number does not say so.'); };
  } },
  tooltip: { on: ['Popover', 'Filters on the page'], run(st, bad, H) {
    const R = [['Harbour room', 1450, 'p'], ['Garden house', 2200, 'gp'], ['Attic', 900, ''], ['Beach hut', 1700, 'g']], O = [['g', 'Garden'], ['p', 'Parking']];
    st.innerHTML = `<div class="kw-pop"><h3>Rooms</h3>${bad ? '<button type="button" class="kw-b" aria-expanded="true">Filters</button>' : ''}<fieldset class="${bad ? 'kw-over' : 'kw-flow'}"><legend>Show only rooms with</legend>${O.map(([v, t]) => `<label class="kw-pick"><input type="checkbox" value="${v}"> ${t}</label>`).join('')}${bad ? '<p>Change as many as you like. The list changes at once.</p>' : ''}</fieldset><ul class="kw-line kw-res"></ul></div>`;
    const ul = H.q('.kw-res'), box = H.q('fieldset'), b = H.q('button'), draw = () => { const on = H.all('input:checked').map(x => x.value); ul.innerHTML = R.filter(r => on.every(o => r[2].includes(o))).map(r => `<li>${r[0]}, ₹${r[1].toLocaleString('en')}</li>`).join(''); };
    box.addEventListener('change', draw); draw(); if (b) b.addEventListener('click', () => { box.hidden = !box.hidden; b.setAttribute('aria-expanded', !box.hidden); });
    return () => { const p = box.getBoundingClientRect(), L = H.all('.kw-res li'), n = bad && !box.hidden ? L.filter(l => { const r = l.getBoundingClientRect(); return r.bottom > p.top + 2 && r.top < p.bottom - 2; }).length : 0; return bad && box.hidden ? `The panel is closed. ${L.length} rooms are in view, and the filters are not.` : `The filters cover ${n} of ${L.length} rooms.` + (n ? ' People cannot see what a tick changes.' : ' People see the list change with each tick.'); };
  } },
  switch: { on: ['Switch', 'Checkbox'], run(st, bad, H) {
    let saved = false; st.innerHTML = `<h3>Alerts</h3>${bad ? '<div class="kw-row"><span id="kw-sw">Email me about new jobs</span><button type="button" role="switch" class="kw-sw" aria-checked="true" aria-labelledby="kw-sw"><i></i><span>On</span></button></div>' : '<label class="kw-pick"><input type="checkbox" checked> Email me about new jobs</label>'}<button type="button" class="kw-go">Save</button><p>Saved setting: <b class="kw-saved">Off</b></p>`;
    const s = H.q('[role=switch]'), on = () => s ? s.getAttribute('aria-checked') === 'true' : H.q('input').checked;
    if (s) s.addEventListener('click', () => { s.setAttribute('aria-checked', !on()); s.lastChild.textContent = on() ? 'On' : 'Off'; });
    H.q('.kw-go').addEventListener('click', () => { saved = on(); H.q('.kw-saved').textContent = saved ? 'On' : 'Off'; });
    return () => { const a = on() ? 'On' : 'Off', b = saved ? 'On' : 'Off'; return bad ? a === b ? `The switch and the saved setting both say ${a}.` : `The switch says ${a}, but the saved setting is still ${b}. People who leave now lose the change.` : `The box is ${on() ? 'ticked' : 'empty'}, and the saved setting is ${b}. A box in a form is an answer, and Save sends it.`; };
  } },
  formlayout: { on: ['One long form', 'Steps'], run(st, bad, H) {
    const G = { You: ['Name', 'Date of birth', 'Phone'], Home: ['Street', 'Town', 'PIN code', 'Since when'], Work: ['Employer', 'Job', 'Income'], Loan: ['Amount', 'Reason', 'Months', 'First payment'] }, K = Object.keys(G), n = Object.values(G).flat().length, field = f => `<label class="kw-l">${f}<input autocomplete="off"></label>`; let at = 0;
    const draw = () => { st.innerHTML = `<div class="kw-box" tabindex="0" role="region" aria-label="Ask for a loan">${bad ? K.map(k => `<h3>${k}</h3>${G[k].map(field).join('')}`).join('') + '<button type="button" class="kw-go">Send</button>' : `<p>Step ${at + 1} of ${K.length}</p><h3>${K[at]}</h3>${G[K[at]].map(field).join('')}<div class="kw-acts">${at ? '<button type="button" class="kw-b" data-go="-1">Back</button>' : ''}${at < K.length - 1 ? '<button type="button" class="kw-go" data-go="1">Next</button>' : '<button type="button" class="kw-go">Send</button>'}</div>`}</div>`; };
    draw(); st.onclick = e => { const b = e.target.closest('[data-go]'); if (b) { at += +b.dataset.go; draw(); H.q('.kw-box').focus({ preventScroll: true }); } };
    return () => { const box = H.q('.kw-box'), L = H.all('.kw-l'), v = H.vis(L, box), far = Math.round(H.q('.kw-go').getBoundingClientRect().bottom - box.getBoundingClientRect().bottom); return bad ? `${v} of ${n} questions are in view.${far > 0 ? ` The Send button is ${far.toLocaleString('en')} pixels further down.` : ''}` : `Step ${at + 1} of ${K.length} asks ${L.length} questions, and ${v} of them are in view.`; };
  } },
  dropdown: { on: ['Dropdown menu', 'Navigation bar'], run(st, bad, H) {
    const P = ['Food', 'Prices', 'Book a table', 'Find us'], links = P.map(p => `<a href="#k-wrong">${p}</a>`).join('');
    st.innerHTML = `<div class="kw-row"><b>Cafe Marigold</b>${bad ? '<button type="button" class="kw-b" aria-expanded="false" aria-controls="kw-menu">Pages</button>' : ''}</div><nav id="kw-menu" class="${bad ? 'kw-col' : 'kw-nav'}" aria-label="Site"${bad ? ' hidden' : ''}>${links}</nav><h3>Breakfast until noon</h3><p>Fresh dosa, eggs and filter coffee, each day from 7.</p>`;
    const b = H.q('button'), m = H.q('nav'); if (b) b.addEventListener('click', () => { m.hidden = !m.hidden; b.setAttribute('aria-expanded', !m.hidden); });
    return () => { const n = H.vis(H.all('nav a')); return `${n} of the ${P.length} pages ${n === 1 ? 'is' : 'are'} in view.` + (n ? '' : ' People must press the button before they learn what the site has.'); };
  } },
  cards: { on: ['Cards', 'Table'], run(st, bad, H) {
    const P = [['Lumen 5', '₹18,900', '11 h', '#9db7c9'], ['Orbit Mini', '₹16,400', '9 h', '#c9b29d'], ['Pebble X', '₹21,000', '14 h', '#a9c3a1'], ['Tern Go', '₹15,800', '8 h', '#c7a5b4'], ['Volta 2', '₹19,500', '12 h', '#b3aacb']];
    st.innerHTML = `<div class="kw-box" tabindex="0" role="region" aria-label="Phones">${bad ? P.map(p => `<div class="kw-card"><i style="background:${p[3]}"></i><b>${p[0]}</b><span class="kw-pr">${p[1]}</span><span>Battery ${p[2]}</span></div>`).join('') : `<table><thead><tr><th scope="col">Phone</th><th scope="col">Price</th><th scope="col">Battery</th></tr></thead><tbody>${P.map(p => `<tr><th scope="row">${p[0]}</th><td class="kw-pr">${p[1]}</td><td>${p[2]}</td></tr>`).join('')}</tbody></table>`}</div>`;
    return () => { const n = H.vis(H.all('.kw-pr'), H.q('.kw-box')); return `${n} of the ${P.length} prices ${n === 1 ? 'is' : 'are'} in view.` + (n < P.length ? ' People scroll and must remember the others.' : ' People can compare them in one look.'); };
  } },
  stickynav: { on: ['Navigation bar', 'Sidebar'], run(st, bad, H) {
    const P = ['Inbox', 'Projects', 'Calendar', 'Clients', 'Invoices', 'Reports', 'Files', 'Team', 'Settings'];
    st.innerHTML = `<nav class="${bad ? 'kw-bar1' : 'kw-col'}" aria-label="App">${P.map(p => `<a href="#k-wrong">${p}</a>`).join('')}</nav>`;
    return () => { const out = H.all('a').filter(a => !H.vis([a], H.q('nav'))).map(a => a.textContent); return out.length ? `This frame is as wide as a phone. ${out.length} of the ${P.length} places are out of view: ${out.join(', ')}.` : `All ${P.length} places are in view.`; };
  } },
  loaders: { on: ['Progress bar', 'Skeleton'], run(st, bad, H) {
    const L = ['Harbour room, ₹1,450', 'Garden house, ₹2,200', 'Attic near the station, ₹900'], t0 = Date.now(); let done = false;
    st.innerHTML = bad ? '<h3>Rooms</h3><div class="kw-bar90" role="progressbar" aria-label="Rooms" aria-valuemin="0" aria-valuemax="100" aria-valuenow="90"><i></i></div><p>90% done</p><p>At 90% for <b class="kw-sec">0</b> seconds</p>' : '<h3>Rooms</h3><div class="kw-bones" aria-hidden="true"><i></i><i></i><i></i></div><ul class="kw-line" hidden></ul>';
    const tick = setInterval(() => { if (bad) H.q('.kw-sec').textContent = Math.round((Date.now() - t0) / 1000); }, 1000);
    const end = bad ? 0 : setTimeout(() => { done = true; H.q('.kw-bones').remove(); const u = H.q('ul'); u.hidden = false; u.innerHTML = L.map(x => `<li>${x}</li>`).join(''); H.say(); }, 3000); H.stop = () => { clearInterval(tick); clearTimeout(end); };
    return () => bad ? 'The page does not know how much is left, so this bar guessed. Now it stands still and looks stuck.' : done ? `The ${H.vis(H.all('li'))} rooms took the place of the grey shapes.` : 'The grey shapes say that a list comes. They do not promise a time.';
  } },
  sidebar: { on: ['Side navigation', 'Navigation bar'], run(st, bad, H) {
    st.innerHTML = `<div class="${bad ? 'kw-side' : 'kw-top'}"><nav class="${bad ? 'kw-col' : 'kw-nav'}" aria-label="Site">${['Recipes', 'About us', 'Contact'].map(p => `<a href="#k-wrong">${p}</a>`).join('')}</nav><div class="kw-read"><h3>Lemon rice</h3><p>Cook the rice first and let it cool. Heat the oil and add mustard seeds, peanuts and curry leaves. When the seeds pop, add turmeric and the rice. Take it off the heat, and add the juice of two lemons.</p></div></div>`;
    return () => { const all = H.q('.kw-side,.kw-top').clientWidth, t = H.q('.kw-read p'), w = t.getBoundingClientRect().width, p = Math.round((1 - w / all) * 100), l = Math.round(t.getBoundingClientRect().height / parseFloat(getComputedStyle(t).lineHeight)); return `The text gets ${100 - p}% of the width and takes ${l} lines.` + (p > 5 ? ' The menu keeps the rest for only 3 links.' : ' The menu is one row above it.'); };
  } },
  autocomplete: { on: ['Autocomplete', 'Select'], run(st, bad, H) {
    const R = ['Battery', 'Camera', 'Charging port', 'Display', 'Loudspeaker'];
    st.innerHTML = bad ? `<label class="kw-l">What must we repair on your phone?<input role="combobox" aria-expanded="false" aria-controls="kw-found" aria-autocomplete="list" autocomplete="off" value="broken screen"></label><ul id="kw-found" role="listbox" aria-label="Repairs" class="kw-line"></ul><p class="kw-none"></p>` : `<label class="kw-l">What must we repair on your phone?<select><option>Choose a repair</option>${R.map(r => `<option>${r}</option>`).join('')}</select></label>`;
    const x = H.q('input'), hits = () => { const v = x.value.trim().toLowerCase(); return v ? R.filter(r => r.toLowerCase().includes(v)) : []; }, draw = () => { const h = hits(); H.q('ul').innerHTML = h.map(r => `<li role="option" aria-selected="false">${r}</li>`).join(''); x.setAttribute('aria-expanded', !!h.length); H.q('.kw-none').textContent = x.value.trim() && !h.length ? 'No repair found' : ''; };
    if (bad) { x.addEventListener('input', draw); H.q('ul').addEventListener('click', e => { if (e.target.matches('li')) { x.value = e.target.textContent; draw(); } }); draw(); }
    return () => { if (!bad) return `The field has all ${H.all('option').length - 1} repairs by name. People open it and read them.`; const v = x.value.trim(), n = hits().length; return v ? `"${v}" finds ${n} of the ${R.length} repairs.` + (n ? '' : ' The list calls it "Display", and people cannot know that.') : `The field is empty, and it does not say which ${R.length} repairs there are.`; };
  } },
  datepicker: { on: ['Calendar', 'Text input'], run(st, bad, H) {
    const now = new Date(), M = d => d.toLocaleDateString('en', { month: 'long', year: 'numeric' }), goal = 1984 * 12 + 4; let y = now.getFullYear(), m = now.getMonth();
    st.innerHTML = bad ? '<h3>Date of birth</h3><p>Yours is 14 May 1984.</p><div class="kw-row"><button type="button" class="kw-b" data-go="-1">Earlier</button><b class="kw-mon" aria-live="polite"></b><button type="button" class="kw-b" data-go="1">Later</button></div><div class="kw-days"></div>' : '<h3>Date of birth</h3><p>Yours is 14 May 1984.</p><label class="kw-l">Day, month and year in numbers<input inputmode="numeric" autocomplete="off" value="14 05 1984"></label>';
    const draw = () => { const d = new Date(y, m, 1); H.q('.kw-mon').textContent = M(d); H.q('.kw-days').innerHTML = '<span></span>'.repeat((d.getDay() + 6) % 7) + Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => `<span>${i + 1}</span>`).join(''); };
    if (bad) { draw(); H.all('[data-go]').forEach(b => b.addEventListener('click', () => { const d = new Date(y, m + +b.dataset.go, 1); y = d.getFullYear(); m = d.getMonth(); draw(); })); }
    return () => { if (!bad) return `${H.q('input').value.replace(/\D/g, '').length} digits, and the date is there.`; const n = y * 12 + m - goal; return n ? `May 1984 is ${Math.abs(n).toLocaleString('en')} presses on ${n > 0 ? 'Earlier' : 'Later'} away.` : 'This is May 1984.'; };
  } },
  list: { on: ['List', 'Table'], run(st, bad, H) {
    const P = [['Sea View', '₹2,400', '1 km to the beach'], ['Old Mill House', '₹1,950', '4 km'], ['Inn', '₹2,150', '2 km'], ['Banyan Tree Lodge', '₹1,800', '6 km']];
    st.innerHTML = '<h3>Hotels in Goa</h3>' + (bad ? `<ul class="kw-line">${P.map(p => `<li>${p[0]}, <span class="kw-pr">${p[1]}</span>, ${p[2]}</li>`).join('')}</ul>` : `<table><thead><tr><th scope="col">Hotel</th><th scope="col">Price</th><th scope="col">Beach</th></tr></thead><tbody>${P.map(p => `<tr><th scope="row">${p[0]}</th><td><span class="kw-pr">${p[1]}</span></td><td>${p[2].replace(' to the beach', '')}</td></tr>`).join('')}</tbody></table>`);
    return () => { const n = new Set(H.all('.kw-pr').map(x => Math.round(x.getBoundingClientRect().left))).size; return n > 1 ? `The ${P.length} prices start at ${n} different places. The eye must search each line.` : `The ${P.length} prices stand in one column, one below the other.`; };
  } },
  infinite: { on: ['Pagination', 'Search'], run(st, bad, H) {
    const top = 4640, want = 4417, per = 5, last = 60, home = Math.floor((top - want) / per) + 1; let at = 1;
    st.innerHTML = `<h3>Find order ${want}</h3>${bad ? '' : `<label class="kw-l">Order number<input inputmode="numeric" autocomplete="off" value="${want}"></label>`}<ul class="kw-line kw-res"></ul>${bad ? '<div class="kw-row"><button type="button" class="kw-b" data-go="-1">Back</button><span class="kw-at"></span><button type="button" class="kw-b" data-go="1">Next</button></div>' : ''}`;
    const x = H.q('input'), draw = () => { const l = bad ? Array.from({ length: per }, (_, i) => top - (at - 1) * per - i) : Array.from({ length: per * last }, (_, i) => top - i).filter(n => x.value && String(n).includes(x.value.trim())).slice(0, per); H.q('ul').innerHTML = l.map(n => `<li>Order ${n}</li>`).join(''); if (bad) H.q('.kw-at').textContent = `Page ${at} of ${last}`; };
    draw(); if (x) x.addEventListener('input', draw); H.all('[data-go]').forEach(b => b.addEventListener('click', () => { at = Math.min(last, Math.max(1, at + +b.dataset.go)); draw(); }));
    return () => { const here = H.all('li').some(l => l.textContent === 'Order ' + want), n = Math.abs(home - at); return here ? `Order ${want} is in view.` : bad ? `Order ${want} is not on this page. It is on page ${home}: ${n} more ${n === 1 ? 'press' : 'presses'} on ${home > at ? 'Next' : 'Back'}.` : 'No order in view has the number that you need.'; };
  } },
  link: { on: ['Link', 'Button'], run(st, bad, H) {
    const P = ['Beach at noon', 'Asha and Imran', 'The old boat']; let n = P.length, tabs = 0;
    st.innerHTML = `<h3>Photos</h3><ul class="kw-line">${P.map(p => `<li class="kw-row"><span>${p}</span>${bad ? `<a href="#k-wrong" aria-label="Delete ${p}">Delete</a>` : `<button type="button" class="kw-b" aria-label="Delete ${p}">Delete</button>`}</li>`).join('')}</ul>`;
    st.firstChild.nextSibling.addEventListener('click', e => { const x = e.target.closest('a,button'); if (!x) return; if (x.href && (e.ctrlKey || e.metaKey || e.shiftKey)) { tabs++; return; } const l = x.closest('li'), next = l.nextElementSibling || l.previousElementSibling; l.remove(); n--; if (next) next.querySelector('a,button').focus({ preventScroll: true }); });
    return () => bad ? tabs ? `You opened a new tab, and nothing is deleted. There are still ${n} photos.` : `These ${n} Delete links have an address, so the browser offers a new tab for them. The new tab shows this page again and deletes nothing.` : `A button has no address, so it has only one job. ${n} photos are left.`;
  } },
  accordion: { on: ['Accordion', 'Open text'], run(st, bad, H) {
    const T = [['When', 'Come after 14:00. Leave before 11:00.'], ['The key', 'The key is in the grey box. The code is 5520.'], ['The gate', 'Close the gate, because of the dog.'], ['Hot water', 'Turn on the red switch 20 minutes before a shower.']];
    st.innerHTML = '<h3>Your first evening in the house</h3>' + T.map(([h, p]) => bad ? `<details><summary>${h}</summary><p class="kw-p">${p}</p></details>` : `<h4>${h}</h4><p class="kw-p">${p}</p>`).join('');
    return () => { const n = H.vis(H.all('.kw-p')), k = T.length - n; return `${n} of the ${T.length} parts can be read.` + (k ? ` ${k} more ${k === 1 ? 'press' : 'presses'} to read all of it.` : bad ? '' : ' No press was needed.'); };
  } },
  disclosure: { on: ['Progressive disclosure', 'All fields'], run(st, bad, H) {
    const A = ['Day', 'Number of adults'], B = ['Number of children', 'Food without meat'], f = t => `<label class="kw-l">${t}<input autocomplete="off"></label>`;
    st.innerHTML = `<h3>Book the family table</h3>${A.map(f).join('')}${bad ? `<details><summary>More options</summary>${B.map(f).join('')}</details>` : B.map(f).join('')}<button type="button" class="kw-go">Book</button>`;
    return () => { const L = H.all('.kw-l'), out = L.filter(l => !H.vis([l])).map(l => l.textContent); return out.length ? `${out.length} of the ${L.length} questions are hidden: ${out.join(', ')}. For a family table, most people need them.` : `All ${L.length} questions are in view.`; };
  } },
  fileupload: { on: ['File upload', 'Textarea'], run(st, bad, H) {
    const T = 'The tap in the kitchen drips all night.', words = T.split(' ').length; st.innerHTML = bad ? '<label class="kw-l">What is broken?<input type="file"></label>' : '<label class="kw-l">What is broken?<textarea></textarea></label>';
    const x = H.q('input,textarea'); if (bad) { const d = new DataTransfer(); d.items.add(new File([T], 'tap.txt', { type: 'text/plain' })); x.files = d.files; } else x.value = T;
    return () => { if (!bad) return `The ${x.value.trim() ? x.value.trim().split(/\s+/).length : 0} words of the answer are on the page. People can read and correct them.`; const f = x.files[0]; return f ? `The page shows a file name: ${f.name}. It shows none of the ${f.name === 'tap.txt' ? words + ' ' : ''}words in it, and people cannot correct them here.` : 'No file. People must make one before they can answer.'; };
  } },
  stepper: { on: ['Steps', 'One form'], run(st, bad, H) {
    const F = ['Name', 'Email', 'Day', 'Number of guests'], V = ['', '', '', '']; let at = 0;
    const draw = () => { st.innerHTML = `<h3>Book a table</h3>${bad ? `<p>Step ${at + 1} of ${F.length}</p>` : ''}${F.map((f, i) => bad && i !== at ? '' : `<label class="kw-l">${f}<input data-i="${i}" autocomplete="off"></label>`).join('')}<div class="kw-acts">${bad && at ? '<button type="button" class="kw-b" data-go="-1">Back</button>' : ''}${bad && at < F.length - 1 ? '<button type="button" class="kw-go" data-go="1">Next</button>' : '<button type="button" class="kw-go">Book</button>'}</div>`; H.all('input').forEach(x => { x.value = V[x.dataset.i]; x.addEventListener('input', () => { V[x.dataset.i] = x.value; }); }); };
    draw(); st.onclick = e => { const b = e.target.closest('[data-go]'); if (b) { at += +b.dataset.go; draw(); H.q('input').focus({ preventScroll: true }); } };
    return () => { const n = H.vis(H.all('.kw-l')), k = F.length - 1 - at; return `${n} of the ${F.length} questions ${n === 1 ? 'is' : 'are'} in view.` + (bad ? k ? ` ${k} more ${k === 1 ? 'press' : 'presses'} on Next to see the last one.` : ' The other answers are out of view.' : ' People see their answers together.'); };
  } },
  skeleton: { on: ['Skeleton', 'Last known value'], run(st, bad, H) {
    const S = [['Orders today', '48'], ['Sales', '₹36,200'], ['Returns', '2']];
    st.innerHTML = `<h3>Your shop</h3><p>${bad ? 'Getting new numbers' : 'From 2 minutes ago. Getting new numbers'}</p><dl class="kw-dl">${S.map(([k, v]) => `<div><dt>${k}</dt><dd>${bad ? '<i class="kw-bone" aria-hidden="true"></i>' : `<b class="kw-v">${v}</b>`}</dd></div>`).join('')}</dl>`;
    return () => { const n = H.vis(H.all('.kw-v')); return `Held at the moment of a refresh: people can read ${n} of the ${S.length} numbers.` + (n ? '' : ' A second ago all of them were here.'); };
  } },
  image: { on: ['Picture of the text', 'Real text'], run(st, bad, H) {
    const D = [['Monday to Friday', '8:00 to 20:00'], ['Saturday', '9:00 to 18:00'], ['Sunday', '10:00 to 14:00'], ['Public holidays', 'Closed']], W = 1200, F = 24;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 560" width="${W}" height="560" font-family="Georgia,serif"><path fill="#f3ead9" d="M0 0h1200v560H0z"/><path fill="#7a3b2a" d="M0 0h1200v170H0z"/><path fill="#f3ead9" d="M80 170a60 60 0 0 1-60 0zM250 105h130v20H250zM820 105h130v20H820z"/><text x="600" y="125" font-size="64" fill="#f3ead9" text-anchor="middle">Lake Library</text>${D.map((d, i) => `<text x="330" y="${260 + i * 70}" font-size="${F}" fill="#3a2a22">${d[0]}</text><text x="700" y="${260 + i * 70}" font-size="${F}" fill="#3a2a22">${d[1]}</text>`).join('')}</svg>`;
    st.innerHTML = '<h3>Opening hours</h3>' + (bad ? `<img class="kw-img" width="${W}" height="560" src="data:image/svg+xml,${encodeURIComponent(svg)}" alt="${D.map(d => d.join(', ')).join('. ')}.">` : `<ul class="kw-rows">${D.map(d => `<li><span>${d[0]}</span><b>${d[1]}</b></li>`).join('')}</ul>`);
    return () => { const px = bad ? F * H.q('img').clientWidth / W : parseFloat(getComputedStyle(H.q('li')).fontSize), page = parseFloat(getComputedStyle(H.q('h3')).fontSize); return bad ? `The picture is ${H.q('img').clientWidth} pixels wide here, so its hours are ${px.toFixed(1)} pixels in size. The heading above it is ${page}.` : `The hours are ${px} pixels in size on each screen, and people can copy them.`; };
  } },
  textarea: { on: ['Textarea', 'Text input'], run(st, bad, H) {
    let sent = ''; st.innerHTML = `<form><label class="kw-l">Your booking code${bad ? '<textarea rows="4"></textarea>' : '<input autocomplete="off">'}</label><button class="kw-go">Find my booking</button></form><p class="kw-out" role="status"></p>`;
    const x = H.q('input,textarea'); x.value = bad ? 'KT4417\n' : 'KT4417'; H.q('form').addEventListener('submit', e => { e.preventDefault(); sent = x.value.trim(); H.q('.kw-out').textContent = sent ? `Booking ${sent} found: two nights in Kochi.` : 'Write your code first.'; });
    return () => { const n = x.value.split('\n').length; return sent ? 'The form is sent.' : bad ? n > 1 ? `Enter was pressed after the code. It made line ${n}, and the form is not sent.` : 'Press Enter in the field. It makes a new line and does not send the form.' : 'Press Enter in the field, and the form is sent.'; };
  } },
  treeview: { on: ['Tree view', 'Links and an accordion'], run(st, bad, H) {
    const a = (t, more = '') => `<a href="#k-wrong"${more}>${t}</a>`, r = ' role="treeitem" tabindex="-1"', R = ['Single room', 'Family room'];
    st.innerHTML = bad ? `<ul class="kw-tree" role="tree" aria-label="Site"><li role="none">${a('Home', r)}</li><li role="none">${a('Rooms', r + ' aria-expanded="true" aria-owns="kw-g"')}<ul role="group" id="kw-g">${R.map(t => `<li role="none">${a(t, r)}</li>`).join('')}</ul></li><li role="none">${a('Food', r)}</li><li role="none">${a('Contact', r)}</li></ul>`
      : `<nav class="kw-tree" aria-label="Site"><ul><li>${a('Home')}</li><li><details open><summary>Rooms</summary><ul>${R.map(t => `<li>${a(t)}</li>`).join('')}</ul></details></li><li>${a('Food')}</li><li>${a('Contact')}</li></ul></nav>`;
    if (bad) { const L = H.all('a'); L[0].tabIndex = 0; H.q('.kw-tree').addEventListener('keydown', e => { const i = L.indexOf(document.activeElement), to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: L.length - 1 }[e.key]; if (to === undefined || !L[to]) return; e.preventDefault(); L.forEach((x, k) => { x.tabIndex = k === to ? 0 : -1; }); L[to].focus(); }); }
    return () => { const L = H.all('a,summary').filter(x => H.vis([x])), n = L.filter(x => x.tabIndex >= 0).length; return `The Tab key reaches ${n} of the ${L.length} lines in this menu.` + (n < L.length ? ' The others need the arrow keys, and nothing says so.' : ''); };
  } }
};
module.exports = SCENES;
