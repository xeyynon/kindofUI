/* The scenes of "See it go wrong" for AI patterns. The rules are in scenes.js. One page gets one scene, so each scene stays small.
   No scene asks a real assistant: each answer is written in advance, and the sentence below it only counts what is on the screen. */
const SCENES = {
  promptbox: { on: ['Free text', 'Form'], run(st, bad, H) {
    const F = { day: /mon|tue|wed|thu|fri|sat|sun|today|tomorrow/i, time: /\d ?(:|am|pm)|noon/i, 'number of guests': /\b\d+ (people|guests)|for \d/i, phone: /\d{5}/ }, K = Object.keys(F);
    st.innerHTML = `<h3>Book a table</h3>${bad ? '<label class="kw-l">Write what you want<textarea rows="3">Hello, a quiet table for our family on Friday evening, please.</textarea></label><button type="button" class="kw-go">Send</button>' : K.map(k => `<label class="kw-l">${k[0].toUpperCase() + k.slice(1)}<input autocomplete="off"></label>`).join('')}`;
    return () => { if (!bad) return `The form asks for all ${K.length} facts, so nobody forgets one.`; const no = K.filter(k => !F[k].test(H.q('textarea').value)); return `The cafe needs ${K.length} facts, and the text has ${K.length - no.length} of them.` + (no.length ? ` It must ask again for: ${no.join(', ')}.` : ''); };
  } },
  approve: { on: ['Ask before each step', 'Log with undo'], run(st, bad, H) {
    const T = ['Rent for May', 'Power bill', 'Photos of the wall', 'Lease 2027', 'Bus ticket']; let i = 0;
    const draw = () => { st.innerHTML = '<h3>Tidy up my mail</h3>' + (bad ? i < T.length ? `<p>May I move "${T[i]}" to the folder House?</p><div class="kw-acts"><button type="button" class="kw-b">No</button><button type="button" class="kw-go">Yes</button></div>` : '<p>Done.</p>' : `<ul class="kw-line">${T.map(t => `<li class="kw-row"><span>Moved "${t}"</span><button type="button" class="kw-b" aria-label="Undo: ${t}">Undo</button></li>`).join('')}</ul>`); };
    draw(); let back = 0; st.onclick = e => { if (e.target.tagName !== 'BUTTON') return; if (bad) { i++; draw(); (H.q('.kw-go') || st).focus({ preventScroll: true }); } else { back++; e.target.previousSibling.textContent += ', and back'; e.target.remove(); st.focus({ preventScroll: true }); } };
    return () => bad ? i < T.length ? `Question ${i + 1} of ${T.length}. A wrong move costs nothing, because one press brings the mail back.` : `${T.length} answers for ${T.length} small steps.` : `${T.length} steps are done, with 0 questions. ${back ? `You took ${back} back.` : 'Each one has its own Undo.'}`;
  } },
  compareanswers: { on: ['Two answers', 'One answer'], run(st, bad, H) {
    const A = ['The library closes at 18:00 today. On Saturday it closes at 14:00, and on Sunday it stays closed.', 'Today is a weekday, so you can go there until 18:00. Please come some minutes earlier if you want to borrow a book.'];
    st.innerHTML = `<p class="kw-me">When does the library close today?</p>${(bad ? A : A.slice(0, 1)).map((a, i) => `<div class="kw-card kw-an">${bad ? `<b>Answer ${'AB'[i]}</b>` : ''}<span class="kw-x">${a}</span></div>`).join('')}<div class="kw-acts">${bad ? '<button type="button" class="kw-b">Use A</button><button type="button" class="kw-b">Use B</button>' : ''}</div>`;
    st.onclick = e => { if (e.target.tagName === 'BUTTON') { H.all('.kw-an')[e.target.textContent === 'Use A' ? 1 : 0].remove(); H.q('.kw-acts').remove(); st.focus({ preventScroll: true }); } };
    return () => { const n = H.all('.kw-x').reduce((s, x) => s + x.textContent.split(' ').length, 0); return H.all('.kw-x').length > 1 ? `You read ${n} words and must choose, and both answers say 18:00.` : `The answer has ${n} words and says 18:00.`; };
  } },
  suggestedit: { on: ['Change by change', 'New version'], run(st, bad, H) {
    const P = [['Your bill is late.', 'We have not seen your payment yet.'], ['Pay it now.', 'Please send it by Friday.'], ['We will stop your power.', 'We want to keep your power on.'], ['Do not call.', 'Call us if you need more time.']]; let next = false;
    st.innerHTML = `<h3>Make this letter friendly</h3>${bad ? P.map(p => `<p class="kw-c"><del>${p[0]}</del> <ins>${p[1]}</ins> <button type="button" class="kw-b" aria-label="Accept: ${p[1]}">Accept</button></p>`).join('') : `<p>${P.map(p => p[1]).join(' ')}</p><div class="kw-acts"><button type="button" class="kw-b">Old version</button></div>`}`;
    st.onclick = e => { const b = e.target; if (b.tagName !== 'BUTTON') return; if (bad) { const p = b.parentNode; p.textContent = p.querySelector('ins').textContent; p.className = ''; st.focus({ preventScroll: true }); } else { next = !next; H.q('p').textContent = P.map(p => p[next ? 0 : 1]).join(' '); b.textContent = next ? 'New version' : 'Old version'; } };
    return () => { const n = H.all('.kw-c').length; return bad ? n ? `${n} of the ${P.length} sentences still wait for a press. The old and the new words stand mixed, so nobody can read the letter in one go.` : 'Now the letter can be read.' : 'The letter can be read in one go. One press shows the other version.'; };
  } },
  regenerate: { on: ['New version', 'Suggested change'], run(st, bad, H) {
    const A = ['The painter comes on Monday.', 'Please move the table.', 'Keep the dog in the garden.', 'The key is with Ravi.'], B = ['On Tuesday, the painter will be there.', 'All furniture must stand in the middle.', 'Pets should stay outside.', 'Ravi will open the door.'];
    st.innerHTML = `<h3>It is Tuesday, not Monday</h3><p class="kw-t">${bad ? B.map(b => `<span>${b}</span>`).join(' ') : `<span>The painter comes on <del>Monday</del> <ins>Tuesday</ins>.</span> ${A.slice(1).map(a => `<span>${a}</span>`).join(' ')}`}</p>${bad ? '<button type="button" class="kw-b">Old version</button>' : ''}`; let old = false;
    if (bad) H.q('button').onclick = e => { old = !old; H.all('.kw-t span').forEach((s, i) => { s.textContent = (old ? A : B)[i]; }); e.target.textContent = old ? 'New version' : 'Old version'; };
    return () => { const n = H.all('.kw-t span').filter((s, i) => i && s.textContent !== A[i]).length; return old ? 'This is the old version, with the wrong day.' : `The day is right now. ${n === A.length - 1 ? 'The other ' + n + ' sentences changed too, and people must check them all again.' : n ? n + ' of the other ' + (A.length - 1) + ' sentences changed too, and people must check them again.' : 'No other sentence changed.'}`; };
  } },
  aifeedback: { on: ['Feedback buttons', 'New version'], run(st, bad, H) {
    const A = ['Use the oven at 180 degrees for 40 minutes.', 'No oven: bake it in a closed pan on a low fire for 50 minutes.']; let n = 0;
    st.innerHTML = `<p class="kw-me">How do I bake this cake without an oven?</p><p class="kw-t">${A[0]}</p><div class="kw-acts">${bad ? '<button type="button" class="kw-b">Good answer</button><button type="button" class="kw-b">Bad answer</button>' : '<button type="button" class="kw-b">New version</button>'}</div><p class="kw-m" role="status"></p>`;
    H.all('button').forEach(b => { b.onclick = () => { n++; if (bad) H.q('.kw-m').textContent = 'Thank you. The team reads this later.'; else H.q('.kw-t').textContent = A[1]; }; }); H.all('button').at(-1).click();
    return () => H.q('.kw-t').textContent === A[0] ? `You said that the answer is bad. It still tells you to use the oven, and you still need to bake.` : 'One press, and the answer is about a pan.';
  } },
  aicontext: { on: ['File in one chat', 'Memory'], run(st, bad, H) {
    const f = 'I cannot eat nuts'; let chat = 1; const draw = () => { st.innerHTML = `<div class="kw-row"><h3>Chat ${chat}</h3><button type="button" class="kw-b">New chat</button></div>${bad ? chat === 1 ? '<p class="kw-f">File: my-food-notes.pdf</p>' : '<p>No files</p>' : `<p class="kw-f">Remembered: ${f}</p>`}<p class="kw-me">What can I cook today?</p><p>${bad && chat > 1 ? 'Rice with peanuts and lemon.' : 'Rice with lemon and peas, without nuts.'}</p>`; };
    draw(); st.onclick = e => { if (e.target.tagName === 'BUTTON') { chat++; draw(); H.q('button').focus({ preventScroll: true }); } }; H.q('button').click();
    return () => { const on = !!H.q('.kw-f'); return `This is chat ${chat}. ${on ? 'The assistant has the fact about nuts.' : 'The file stayed in chat 1, so the assistant does not know that you cannot eat nuts.'}`; };
  } },
  aimemory: { on: ['Memory', 'Note in one chat'], run(st, bad, H) {
    let chat = 1; const draw = () => { const gift = chat === 1; st.innerHTML = `<div class="kw-row"><h3>Chat ${chat}</h3><button type="button" class="kw-b">New chat</button></div>${bad ? '<p class="kw-f">Remembered: send to Ravi, 4 Hill Road</p>' : ''}<p class="kw-me">${gift ? 'Send this lamp to Ravi, 4 Hill Road. It is a gift.' : 'Order printer paper for me.'}</p><p class="kw-t">${gift ? 'The lamp goes to 4 Hill Road.' : `The paper goes to ${bad ? 'Ravi, 4 Hill Road' : 'you, 12 Lake Road'}.`}</p>`; };
    draw(); st.onclick = e => { if (e.target.tagName === 'BUTTON') { chat++; draw(); H.q('button').focus({ preventScroll: true }); } }; H.q('button').click();
    return () => chat === 1 ? 'The gift goes to Ravi.' : /Ravi/.test(H.q('.kw-t').textContent) ? `This is chat ${chat}, and the gift was in chat 1. The assistant still uses the address of Ravi, so your paper goes to him.` : `This is chat ${chat}. The address of the gift stayed in chat 1.`;
  } },
  airules: { on: ['Rule for all chats', 'Wish in the question'], run(st, bad, H) {
    const w = 'Answer in one word.', Q = [['What is the capital of Goa?', 'Panaji.'], ['How do I repair a flat tyre?', bad ? 'Patch.' : 'Take the tube out, find the hole, clean it, put a patch on it and pump it up.']];
    st.innerHTML = `${bad ? `<label class="kw-l">My rules<input autocomplete="off" value="${w}" readonly></label>` : ''}${Q.map((q, i) => `<p class="kw-me">${q[0]}${!bad && !i ? ' ' + w : ''}</p><p class="kw-t">${q[1]}</p>`).join('')}`;
    return () => { const n = H.all('.kw-t').at(-1).textContent.split(' ').length; return `You wanted one word for the first question only. The answer about the tyre has ${n} ${n === 1 ? 'word' : 'words'}` + (n < 3 ? ', and nobody can repair a tyre with it.' : '.'); };
  } },
  agentundo: { on: ['Log with undo', 'Ask first'], run(st, bad, H) {
    let n = bad ? 214 : 0, tried = false; st.innerHTML = bad ? '<h3>What the assistant did</h3><ul class="kw-line"><li class="kw-row"><span>Sent the old price list to 214 customers</span><button type="button" class="kw-b">Undo</button></li></ul><p class="kw-m kw-gap" role="status"></p>' : '<h3>Send this email?</h3><p>Old price list, to 214 customers. Nobody can take it back.</p><div class="kw-acts"><button type="button" class="kw-b">Do not send</button><button type="button" class="kw-go">Send to 214 customers</button></div>';
    st.onclick = e => { const b = e.target; if (b.tagName !== 'BUTTON') return; if (bad) { tried = true; H.q('.kw-m').textContent = 'The emails are out. We can only send a second one.'; } else { if (b.matches('.kw-go')) n = 214; H.q('.kw-acts').remove(); } }; if (bad) H.q('button').click();
    return () => bad ? `Undo was pressed, and ${n} people still have the wrong prices.` : H.q('.kw-acts') ? `${n} emails are out. The question comes before the harm.` : `${n} emails are out, because you decided so.`;
  } },
  aiaccess: { on: ['Connect the app', 'Add one file'], run(st, bad, H) {
    const F = ['Lease 2027', 'Tax papers', 'Doctor, March', 'Photos', 'Bank letters', 'Passport'];
    st.innerHTML = `<h3>Explain my lease</h3>${bad ? `<p>Your files are connected. The assistant can read:</p><ul class="kw-line">${F.map(f => `<li class="kw-x">${f}</li>`).join('')}</ul>` : `<ul class="kw-line"><li class="kw-x">${F[0]}</li></ul><button type="button" class="kw-b kw-gap">Remove</button>`}`;
    if (!bad) H.q('button').onclick = () => { H.q('ul').innerHTML = ''; H.q('button').remove(); st.focus({ preventScroll: true }); };
    return () => { const n = H.all('.kw-x').length; return `The question needs 1 file, and the assistant can read ${n}.` + (n > 1 ? ` ${n - 1} of them have nothing to do with it.` : ''); };
  } },
  editbranch: { on: ['Edit the first message', 'Write a new message'], run(st, bad, H) {
    const L = ['Plan two days in Goa.', 'Day 1: the old town. Day 2: the beach.', 'Where can we eat?', 'Fish at the harbour, dosa at the station.', 'And with rain?', 'The museum, and then the covered market.'], more = 'We travel with a baby.'; let v = 2;
    const draw = () => { const T = !bad ? [...L, more, 'Then rest from 12 to 3 on both days.'] : v === 2 ? [`Plan two days in Goa. ${more}`, 'Day 1: the old town, with a rest at noon. Day 2: the beach before 10.'] : L; st.innerHTML = `${T.map((t, i) => `<p class="${i % 2 ? 'kw-t' : 'kw-me'}">${t}</p>`).join('')}${bad ? `<button type="button" class="kw-b">Go to version ${3 - v}</button>` : ''}`; };
    draw(); if (bad) st.onclick = e => { if (e.target.tagName === 'BUTTON') { v = 3 - v; draw(); H.q('button').focus({ preventScroll: true }); } };
    return () => { const t = st.textContent, n = L.slice(2).filter(x => t.includes(x)).length; return `${n} of the 4 messages about food and rain are in view.` + (bad && v === 2 ? ' The edit started the chat again from the first message.' : bad ? ' But this version does not know about the baby.' : ' The new message stands at the end, and nothing went away.'); };
  } }
};
module.exports = SCENES;
