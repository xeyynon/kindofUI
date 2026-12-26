/* The scenes of "See it go wrong" for forms, choices and messages. The rules are in scenes.js. One page gets one scene, so each scene stays small. */
const SCENES = {
  wheelpick: { on: ['Wheel', 'Text input'], run(st, bad, H) {
    const last = new Date().getFullYear(), want = 1978, h = 36;
    st.innerHTML = '<h3>Year of birth</h3><p>Yours is 1978.</p>' + (bad ? `<div class="kw-wheel" tabindex="0" role="region" aria-label="Years"><ul>${Array.from({ length: 100 }, (_, i) => `<li>${last - i}</li>`).join('')}</ul></div>` : `<label class="kw-l">Four digits<input inputmode="numeric" autocomplete="off" value="${want}"></label>`);
    return () => { if (!bad) return `${H.q('input').value.length} digits, and the year is there.`; const w = H.q('.kw-wheel'), at = Math.round(w.scrollTop / h), n = Math.abs(last - at - want); H.all('li').forEach((l, i) => { l.className = i === at ? 'kw-on' : ''; }); return n ? `The wheel shows ${H.vis(H.all('li'), w)} of 100 years at a time. ${want} is ${n} years away.` : `This is ${want}.`; };
  } },
  timepicker: { on: ['Time picker', 'Text input'], run(st, bad, H) {
    const T = m => [m / 60 | 0, m % 60].map(n => String(n).padStart(2, '0')).join(':'), want = 227, L = Array.from({ length: 48 }, (_, i) => i * 30); let on = -1;
    st.innerHTML = `<h3>Time of birth</h3><p>The hospital wrote ${T(want)}.</p>` + (bad ? `<div class="kw-box kw-flat kw-times" tabindex="0" role="region" aria-label="Times">${L.map(m => `<button type="button" class="kw-b kw-tg" aria-pressed="false">${T(m)}</button>`).join('')}</div>` : `<label class="kw-l">Hours and minutes<input inputmode="numeric" autocomplete="off" value="${T(want)}"></label>`);
    const B = H.all('button'); if (bad) H.q('.kw-box').scrollTop = B[6].offsetTop - B[0].offsetTop; B.forEach((b, i) => { b.onclick = () => { on = L[i]; B.forEach(x => { x.ariaPressed = x === b; }); }; });
    return () => !bad ? `The field holds the exact time: ${H.q('input').value}.` : on < 0 ? `${T(want)} is ${L.includes(want) ? '' : 'not '}in this list of ${L.length} times. The nearest one is ${Math.min(...L.map(m => Math.abs(m - want)))} minutes off.` : `You chose ${T(on)}. It is ${Math.abs(on - want)} minutes wrong.`;
  } },
  taginput: { on: ['Tag input', 'Checkboxes'], run(st, bad, H) {
    const K = ['Nuts', 'Milk', 'Fish', 'Eggs'], L = ['Nuts', 'Dairy', 'Prawns'];
    st.innerHTML = '<h3>What must the kitchen leave out?</h3>' + (bad ? '<div class="kw-chips"></div><form><label class="kw-l">One more<input autocomplete="off"></label><button class="kw-b">Add</button></form>' : K.map((k, i) => `<label class="kw-pick"><input type="checkbox"${i < 3 ? ' checked' : ''}> ${k}</label>`).join(''));
    const c = H.q('.kw-chips'), draw = () => c.replaceChildren(...L.map((x, i) => { const b = document.createElement('button'); b.textContent = x; b.ariaLabel = 'Remove ' + x; b.onclick = () => { L.splice(i, 1); draw(); }; return b; }));
    if (bad) { draw(); H.q('form').onsubmit = e => { e.preventDefault(); const x = H.q('input'), v = x.value.trim(); if (v) L.push(v); x.value = ''; draw(); }; }
    return () => { if (!bad) return 'Each box is a word that the kitchen knows.'; const no = L.filter(x => !K.includes(x)); return `The kitchen knows ${L.length - no.length} of these ${L.length} words.` + (no.length ? ` It does not know ${no.join(' or ')}.` : ''); };
  } },
  splitbtn: { on: ['Split button', 'Two buttons'], run(st, bad, H) {
    let done = '', n = 0; const two = '<button type="button" class="kw-b" data-a="Approved">Approve</button>', no = '<button type="button" class="kw-b" data-a="Rejected">Reject</button>';
    st.innerHTML = `<h3>Days off</h3><p>Asha Kumar, 4 to 6 March</p>${bad ? `<div class="kw-split">${two}<button type="button" class="kw-b" aria-expanded="false" aria-label="More answers"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg></button></div><div class="kw-more" hidden>${no}</div>` : `<div class="kw-acts">${two}${no}</div>`}`;
    st.onclick = e => { const b = e.target.closest('button'); if (!b) return; n++; if (b.dataset.a) done = b.dataset.a; else { const m = H.q('.kw-more'); m.hidden = !m.hidden; b.setAttribute('aria-expanded', !m.hidden); } };
    return () => { const v = H.vis(H.all('[data-a]')); return done ? `${done} after ${n} ${n === 1 ? 'press' : 'presses'}.` : v < 2 ? 'One of the 2 answers is in view. Reject needs one more press each time.' : 'Both answers are in view.' + (n ? ' That took a press.' : ' Each one needs one press.'); };
  } },
  listbuilder: { on: ['List builder', 'Checkboxes'], run(st, bad, H) {
    const D = ['Friday', 'Saturday', 'Sunday']; let n = 0;
    st.innerHTML = '<h3>Which days can you work?</h3>' + (bad ? `<div class="kw-cols">${['All days', 'Your days'].map((t, i) => `<div role="group" aria-label="${t}"><p>${t}</p>${i ? '' : D.map(d => `<button type="button" class="kw-b kw-tg" aria-pressed="false">${d}</button>`).join('')}</div>`).join('')}</div><div class="kw-acts"><button type="button" class="kw-b">Add</button><button type="button" class="kw-b">Remove</button></div>` : D.map((d, i) => `<label class="kw-pick"><input type="checkbox"${i ? '' : ' checked'}> ${d}</label>`).join(''));
    const days = H.all('.kw-tg'), C = H.all('.kw-cols>div'); days.forEach(b => { b.onclick = () => { n++; b.ariaPressed = b.ariaPressed !== 'true'; }; });
    H.all('.kw-acts button').forEach((b, i) => { b.onclick = () => { n++; days.forEach(d => { if (d.ariaPressed === 'true' && C[i].contains(d)) { C[1 - i].append(d); d.ariaPressed = false; } }); }; });
    if (bad) { days[0].click(); H.q('.kw-acts button').click(); }
    return () => { const k = bad ? C[1].childElementCount - 1 : H.all(':checked').length, t = `${k} of the 3 days ${k === 1 ? 'is' : 'are'} chosen`; return bad ? `${n} presses, and ${t}. People press the day and then Add.` : `${t}, with one press for each.`; };
  } },
  anchorpick: { on: ['Nine points', 'Slider'], run(st, bad, H) {
    st.innerHTML = `<h3>What must stay in the picture?</h3><div class="kw-two"><div class="kw-crop"><svg width="560" height="150" aria-hidden="true"><path fill="#b9d3e6" d="M0 0h560v150H0z"/><path fill="#8c3f35" d="M118 150q0-44 52-44t52 44z"/><circle cx="170" cy="66" r="40" fill="#d9a27c"/><path fill="#321" d="M129 60a41 41 0 0 1 82 0z"/><path d="M156 72v4m28-4v4m-24 11h20" stroke="#321"/></svg></div>${bad ? `<div class="kw-nine">${[...'123456789'].map(i => `<button type="button" class="kw-b kw-tg" aria-label="Point ${i}" aria-pressed="${i < 2}"></button>`).join('')}</div>` : '<label class="kw-l">Place<input type="range" value="23"></label>'}</div>`;
    const B = H.all('button'), put = p => { H.q('svg').style.marginLeft = -4.1 * p + 'px'; }; put(bad ? 0 : 23);
    st.oninput = e => put(e.target.value); B.forEach((b, i) => { b.onclick = () => { put(i % 3 * 50); B.forEach(x => { x.ariaPressed = x === b; }); }; });
    return () => { const [c, f] = ['.kw-crop', 'circle'].map(q => H.q(q).getBoundingClientRect()), p = Math.round(Math.max(0, Math.min(c.right, f.right) - Math.max(c.left, f.left)) / f.width * 100); return `${p}% of the face is in the picture.`; };
  } },
  ratings: { on: ['Stars', 'Textarea'], run(st, bad, H) {
    st.innerHTML = bad ? `<fieldset><legend>How was your room?</legend><div class="kw-seg5">${[1, 2, 3, 4, 5].map(n => `<label class="kw-pick"><input type="radio" name="kw-r" value="${n}"${n === 2 ? ' checked' : ''}> ${n}</label>`).join('')}</div><p>1 is bad, 5 is very good</p></fieldset>` : '<label class="kw-l">What must we change in your room?<textarea rows="3">The shower was cold, and the window does not close.</textarea></label>';
    return () => { if (bad) return `The hotel gets the number ${H.q('input:checked').value} and 0 words. Nobody there knows what to repair.`; const n = H.q('textarea').value.split(/\s+/).filter(Boolean).length; return `The hotel gets ${n} words${n > 5 ? ', and knows what to repair' : ''}.`; };
  } },
  inlineedit: { on: ['Edit each value', 'One form'], run(st, bad, H) {
    let left = 8;
    st.innerHTML = `<h3>Your new address</h3>${[['Name', 'Asha Kumar'], ['Street', '12 Lake Road'], ['Town', 'Pune'], ['Phone', '98200 11223']].map(([k, v]) => `<div class="kw-row"><label class="kw-l">${k}<input autocomplete="off" value="${v}"${bad ? ' readonly' : ''}></label>${bad ? `<button type="button" class="kw-b" aria-label="Edit ${k}">Edit</button>` : ''}</div>`).join('')}${bad ? '' : '<button type="button" class="kw-go">Save</button>'}`;
    const B = H.all('.kw-b'); B.forEach(b => { b.onclick = () => { const x = b.previousSibling.firstElementChild; x.readOnly = !x.readOnly; b.textContent = x.readOnly ? 'Edit' : 'Save'; b.ariaLabel = `${b.textContent} ${b.previousSibling.textContent}`; left = Math.max(0, left - 1); if (!x.readOnly) x.focus(); }; });
    if (bad) B[0].click(); H.q('input').blur();
    return () => { const n = H.all('input').filter(x => !x.readOnly).length; return bad ? `${n} of the 4 values can be changed now. To change them all, people need ${left} more ${left === 1 ? 'press' : 'presses'}.` : `All ${n} values can be changed now, and one press saves them.`; };
  } },
  password: { on: ['Rules for a new password', 'Plain sign-in'], run(st, bad, H) {
    const R = [['12 characters or more', v => v.length > 11], ['A number', v => /\d/.test(v)], ['A capital letter', v => /[A-Z]/.test(v)]];
    st.innerHTML = `<h3>Sign in</h3><label class="kw-l">Email<input autocomplete="off" value="asha@studio.in"></label><label class="kw-l">Password<input class="kw-pw" autocomplete="off" value="bluekettle"></label>${bad ? '<ul class="kw-line"></ul>' : ''}<button type="button" class="kw-go">Sign in</button>`;
    return () => { const v = H.q('.kw-pw').value, no = R.filter(r => !r[1](v)); if (bad) { const t = R.map(r => `<li>${r[0]}: ${r[1](v) ? 'yes' : 'missing'}</li>`).join(''), u = H.q('ul'); if (u.innerHTML !== t) u.innerHTML = t; }
      return v !== 'bluekettle' ? 'This is no longer the password of this account. The right one is bluekettle.' : bad ? `This password is right, and the page says that ${no.length} of ${R.length} things are missing.` : 'This password is right, and nothing on the page says something else.'; };
  } },
  errsummary: { on: ['Error summary', 'Inline message'], run(st, bad, H) {
    const E = 'Write all 10 digits';
    st.innerHTML = `${bad ? `<div class="kw-sum"><b>One field needs a change</b><ul><li><a href="#kw-ph">Phone: ${E}</a></li></ul></div>` : ''}<h3>We call you back</h3><label class="kw-l">Phone<input id="kw-ph" inputmode="numeric" autocomplete="off" value="98200" aria-invalid="true" aria-describedby="kw-pe"></label><p class="kw-err" id="kw-pe">${E}</p><button type="button" class="kw-go">Call me</button>`;
    if (bad) H.q('a').addEventListener('click', e => { e.preventDefault(); H.q('input').focus(); });
    return () => { const n = H.all('.kw-sum a,.kw-err').filter(x => x.textContent.includes(E)).length; return `The page has 1 field and says "${E}" ${n === 1 ? 'one time' : `${n} times`}.` + (n > 1 ? ` The first one moves the form ${H.q('.kw-sum').offsetHeight} pixels down.` : ''); };
  } },
  doublesubmit: { on: ['Locked after a press', 'Number stepper'], run(st, bad, H) {
    let n = 0, press = 0, busy = false, t = 0;
    st.innerHTML = '<h3>Tickets for Sunday</h3>' + (bad ? '<p><b class="kw-num">0</b> in your basket</p><button type="button" class="kw-go">Add a ticket</button>' : '<div class="kw-acts"><button type="button" class="kw-b" aria-label="One ticket less">&minus;</button><b class="kw-num" role="status">0</b><button type="button" class="kw-b" aria-label="One ticket more">+</button></div>');
    const B = H.all('button'), put = d => { n = Math.max(0, n + d); H.q('.kw-num').textContent = n; };
    B.forEach((b, i) => b.addEventListener('click', () => { press++; if (!bad) return put(i ? 1 : -1); if (busy) return; busy = true; put(1); b.setAttribute('aria-disabled', 'true'); t = setTimeout(() => { busy = false; b.removeAttribute('aria-disabled'); }, 1500); }));
    for (let i = 0; i < 4; i++) B[B.length - 1].click(); H.stop = () => clearTimeout(t);
    return () => `${press} presses, and ${n} ${n === 1 ? 'ticket is' : 'tickets are'} in the basket.` + (bad && n < press ? ` The lock took ${press - n} of them for a mistake.` : '');
  } },
  settings: { on: ['Each change saves', 'Form with Save'], run(st, bad, H) {
    const F = { Street: ['12 Lake Road', '4 Hill Road'], Town: ['Pune', 'Nashik'] }, K = Object.keys(F), kept = K.map(k => F[k][0]);
    st.innerHTML = `<h3>Your address</h3>${K.map((k, i) => `<label class="kw-l">${k}<input autocomplete="off" value="${F[k][i ? 0 : 1]}"></label>`).join('')}${bad ? '' : '<button type="button" class="kw-go">Save</button>'}<p>Saved: <b class="kw-saved"></b></p>`;
    const I = H.all('input'), keep = () => { I.forEach((x, i) => { kept[i] = x.value; }); H.q('.kw-saved').textContent = kept.join(', '); };
    if (bad) { st.oninput = keep; keep(); } else { H.q('.kw-saved').textContent = kept.join(', '); H.q('button').addEventListener('click', keep); }
    return () => { const n = kept.filter((v, i) => v === F[K[i]][1]).length, o = kept.filter((v, i) => v === F[K[i]][0]).length; return n && o ? 'You are half way. The saved address has the new street in the old town, and a letter sent now goes to the wrong town.' : n === 2 ? 'The new address is saved as one thing.' : bad ? 'Each letter that you type is saved at once.' : o === 2 ? 'You are half way. The saved address is still the whole old one.' : 'This address is saved.'; };
  } },
  dragdrop: { on: ['Order by hand', 'Sort by a column'], run(st, bad, H) {
    const L = [['Orbit Mini', 16400], ['Volta 2', 12500], ['Tern Go', 15800], ['Pebble X', 9900], ['Lumen 5', 13900]], rs = n => '₹' + n.toLocaleString('en');
    if (!bad) L.sort((a, b) => a[1] - b[1]);
    st.innerHTML = '<h3>Phones, cheapest first</h3>' + (bad ? `<ol class="kw-line">${L.map(p => `<li class="kw-row" data-p="${p[1]}"><span>${p[0]}, ${rs(p[1])}</span><button type="button" class="kw-b" aria-label="Move ${p[0]} up">Up</button></li>`).join('')}</ol>` : `<table><thead><tr><th scope="col">Phone</th><th scope="col" aria-sort="ascending">Price</th></tr></thead><tbody>${L.map(p => `<tr><td>${p[0]}</td><td>${rs(p[1])}</td></tr>`).join('')}</tbody></table>`);
    H.all('.kw-b').forEach(b => { b.onclick = () => { const l = b.parentNode, x = l.previousElementSibling; if (x) l.after(x); }; });
    return () => { const P = H.all('li').map(l => +l.dataset.p), n = P.reduce((s, a, i) => s + P.slice(i).filter(b => b < a).length, 0); return !bad ? 'The table sorted itself by price. No phone was moved by hand.' : n ? `${n} more ${n === 1 ? 'press' : 'presses'} on Up until the order is right. The next new phone starts the work again.` : 'Now the order is right, until the next price changes.'; };
  } },
  swipe: { on: ['Swipe cards', 'List'], run(st, bad, H) {
    const R = [['Harbour room', 1450], ['Garden house', 2200], ['Attic near the station', 900], ['Beach hut', 1700], ['Old mill', 1950]]; let i = 0;
    const row = r => `<b>${r[0]}</b><span>₹${r[1].toLocaleString('en')} a night</span>`, draw = () => { st.innerHTML = '<h3>Rooms in Goa</h3>' + (bad ? i < R.length ? `<div class="kw-card kw-one"><svg viewBox="0 0 60 40" height="70" fill="none" stroke="currentColor" aria-hidden="true"><path d="M10 18v20h40V18M4 21 30 4l26 17M26 38V26h8v12"/></svg>${row(R[i])}</div><div class="kw-acts"><button type="button" class="kw-b" data-go="1">No</button><button type="button" class="kw-go" data-go="1">Yes</button></div>` : '<p>No more rooms</p>' : `<ul class="kw-rows">${R.map(r => `<li>${row(r)}</li>`).join('')}</ul>`); };
    draw(); st.onclick = e => { if (e.target.dataset.go) { i++; draw(); (H.q('button') || st).focus({ preventScroll: true }); } };
    return () => { const n = H.vis(H.all('.kw-one,li')); return bad ? i < R.length ? `${n} of the ${R.length} rooms is in view. People answer yes or no before they see the other ${R.length - i - 1}.` : 'No room is in view, and nobody can go back to compare them.' : `${n} rooms are in view. People can compare them.`; };
  } },
  cookies: { on: ['Cookie banner', 'One line'], run(st, bad, H) {
    let got = ''; const kept = 'your basket';
    st.innerHTML = `<div class="kw-pop kw-shop"><h3>Lamp shop</h3><ul class="kw-line"><li>Reading lamp, ₹1,250</li><li>Floor lamp, ₹3,400</li><li>Night light, ₹380</li><li>Desk lamp, ₹990</li></ul>${bad ? '<div class="kw-low" role="group" aria-label="Cookies"><p>We use cookies on this site. Do you agree?</p><div class="kw-acts"><button type="button" class="kw-b">Reject</button><button type="button" class="kw-b">Accept</button></div></div>' : '<p class="kw-foot">This shop keeps your basket in a cookie. It uses no other cookies.</p>'}</div>`;
    const o = H.q('.kw-low'); if (o) o.addEventListener('click', e => { if (e.target.tagName === 'BUTTON') { got = e.target.textContent; o.remove(); st.focus({ preventScroll: true }); } });
    return () => { if (got) return `You pressed ${got}. The shop keeps one cookie, for ${kept}. The other button does the same.`; const L = H.all('li'), n = o && bad ? L.filter(l => l.getBoundingClientRect().bottom > o.getBoundingClientRect().top + 2).length : 0; return bad ? `The question covers ${n} of the ${L.length} lamps, and both answers do the same.` : `${H.vis(L)} of the ${L.length} lamps are in view. Nobody has to answer anything.`; };
  } },
  banner: { on: ['Banner', 'Inline message'], run(st, bad, H) {
    const m = 'The bank refused this card. Use another one.';
    st.innerHTML = `<div class="kw-box" tabindex="0" role="region" aria-label="Checkout">${bad ? `<p class="kw-sum kw-m">${m}</p>` : ''}<h3>Pay for your order</h3>${['Name', 'Street', 'Town', 'Card number'].map((f, i) => `<label class="kw-l">${f}<input autocomplete="off" value="${['Asha Kumar', '12 Lake Road', 'Pune', '4000 0000 0000 0002'][i]}"></label>`).join('')}${bad ? '' : `<p class="kw-err kw-m">${m}</p>`}<button type="button" class="kw-go">Pay ₹1,240</button></div>`;
    const box = H.q('.kw-box'); box.scrollTop = box.scrollHeight;
    return () => { const a = H.q('.kw-m').getBoundingClientRect(), b = H.q('.kw-go').getBoundingClientRect(), on = H.vis([H.q('.kw-m')], box); return `Pay was pressed, and the bank refused the card. The message is ${Math.round(b.top - a.bottom)} pixels above the button, ${on ? 'in view' : 'out of view'}.`; };
  } },
  notifications: { on: ['Notification list', 'Inline message'], run(st, bad, H) {
    const m = 'Your note is not saved. The connection is down.';
    st.innerHTML = `<div class="kw-row"><h3>Note for the painter</h3>${bad ? '<button type="button" class="kw-b" aria-expanded="false">Messages (1)</button>' : ''}</div>${bad ? `<ul class="kw-line" hidden><li class="kw-m">${m}</li></ul>` : ''}<label class="kw-l">Your note<textarea rows="3">Use the white paint from the blue shelf.</textarea></label>${bad ? '' : `<p class="kw-err kw-m">${m}</p>`}<button type="button" class="kw-go">Save</button>`;
    if (bad) H.q('button').onclick = e => { const u = H.q('ul'); u.hidden = !u.hidden; e.currentTarget.ariaExpanded = !u.hidden; };
    return () => H.vis([H.q('.kw-m')]) ? bad ? 'It took a press on Messages to learn that the note is not saved.' : 'Save failed, and the button has the message next to it.' : 'Save was pressed, and it failed. Nothing near the button says so.';
  } }
};
module.exports = SCENES;
