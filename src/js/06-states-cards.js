/* ---------- The states of each card (06-states.js tells what the fields mean) ---------- */
CARD_STATES.datatable = {
  area: 'tbody', at: '.wrap2', times: 6, bone: '<td><i></i></td>'.repeat(4),
  Empty: ['the column names and the filter that hides the rows', 'clear the filter', 'Nobody on the Legal team.', 'Show all teams'],
  Loading: ['the column names, the height and the sort order', 'sort now. The rows come in that order'],
  Slow: ['the column names and the sort order', 'start again', 'Still loading. This is slower than usual.', 'Load again', { times: 5 }],
  Error: ['the column names and the sort order', 'try again', 'The rows did not load.', 'Try again'],
  Partial: ['the rows that are here, and a true count', 'load the other rows', '4 of 6 rows. The other 2 did not load.', 'Load the rest'],
  'Long text': ['every name in full. The numbers stay on one line', 'read each row and sort', '', '', { long: { 'Aditi Rao': 'Aditi Venkatanarasimha Rao', 'Kabir Sen': 'Kabir Sen-Choudhury', Support: 'Customer support and training', Engineering: 'Platform engineering' } }],
  Offline: ['the rows that are here, with their time', 'sort them, or try again', 'You are offline. Rows from 10:42.', 'Try again'],
  'No permission': ['the name of the person who can give access', 'ask that person', 'Only the HR team can see these rows.', 'Ask Meera for access', { after: 'Meera has your request. She answers by email.' }]
};
CARD_STATES.searchfirst = {
  area: '#sf-list', times: 3, bone: '<i></i><i></i>', type: ['#sf-in', 'paneer'],
  Empty: ['the words in the box', 'change the words, or see popular recipes', 'Nothing for \u201c{words}\u201d. Check the spelling or use fewer words.', 'See popular recipes', { type: ['#sf-in', 'sourdough'], act: st => { const f = st.querySelector('#sf-in'); f.value = ''; f.dispatchEvent(new Event('input')); } }],
  Loading: ['the words in the box', 'go on typing'],
  Slow: ['the words in the box', 'change the words, or search again', 'Still searching. This is slower than usual.', 'Search again'],
  Error: ['the words in the box', 'try again. The same words go out', 'The search for \u201c{words}\u201d did not work.', 'Try again'],
  'Long text': ['the full name of each recipe', 'read it and tap it', '', '', { long: { 'Paneer butter masala': 'Paneer butter masala with roasted cashew, slow-cooked tomato and dried fenugreek leaves' } }],
  Offline: ['the words in the box and the saved recipes', 'open a saved recipe, or try again', 'You are offline. These recipes are saved on this device.', 'Try again']
};
CARD_STATES.autocomplete = {
  area: '#ac-list', times: 3, bone: '<i></i><i></i>', type: ['#ac-in', 'Ba'],
  Empty: ['the words in the field', 'take the closest city, or fix the spelling', 'No city matches \u201c{words}\u201d. Did you mean Bathinda?', 'Use Bathinda', { type: ['#ac-in', 'Batinda'], act: st => { const f = st.querySelector('#ac-in'); f.value = 'Bathinda'; f.dispatchEvent(new Event('input')); } }],
  Loading: ['the focus and the words in the field', 'go on typing'],
  Slow: ['the focus and the words in the field', 'type the full name, or look again', 'Still looking. You can also type the full name.', 'Look again'],
  Error: ['the field. It works without the list', 'type the full name, or try again', 'The city list did not load. You can type the full name.', 'Try again'],
  'Long text': ['the full name. It tells two cities apart', 'read it and pick it', '', '', { long: { 'Uttar Pradesh': 'Uttar Pradesh, near the Civil Lines railway station', Punjab: 'Punjab, near the old bus stand on Mall Road' } }],
  Offline: ['the words in the field and the cities used before', 'pick a saved city, or try again', 'You are offline. The list has saved cities only.', 'Try again']
};
/* a new task in the list, with the words from the field; the words come back if the menu ends the state */
const stTask = (look, note) => st => { const f = st.querySelector('#opt-in'), l = st.querySelector('#opt-l'), mine = [];
  const add = t => { const li = document.createElement('li'); li.className = look; li.innerHTML = `<span></span><em>${note}</em>`; li.firstChild.textContent = t; l.prepend(li); mine.push(li); }, words = f.value.trim() || 'Book flight to Kochi'; add(words); f.value = '';
  const hold = e => { if (note !== 'Waits') return; e.preventDefault(); e.stopImmediatePropagation(); if (f.value.trim()) add(f.value.trim()); f.value = ''; }; st.addEventListener('submit', hold, true);
  return done => { st.removeEventListener('submit', hold, true); if (!done && !f.value) f.value = words; mine.forEach((li, i) => { if (done || i) { li.className = ''; li.lastChild.textContent = 'Saved \u2713'; } else li.remove(); }); }; };
CARD_STATES.optimistic = {
  times: 2, bone: '<i></i><i></i>',
  Empty: ['the field. The first task starts there', 'add a task', 'No tasks yet. Add the first one above.', '', { run: st => { const l = st.querySelector('#opt-l'), old = [...l.children]; l.replaceChildren(); return () => l.append(...old); } }],
  Loading: ['the field', 'add a task before the list is here', '', '', { area: '#opt-l' }],
  Slow: ['the new task in the list', 'add more tasks, or take this one back', 'The save is slower than usual. You can go on.', 'Take it back', { run: stTask('pend', 'Saving\u2026'), act: st => { const li = st.querySelector('#opt-l li'); st.querySelector('#opt-in').value = li.firstChild.textContent; li.remove(); } }],
  Error: ['the task and its words', 'try again', 'The new task is not saved. Its words are still here.', 'Try again', { run: stTask('err', 'Not saved') }],
  'Long text': ['every word of the task. The save note stays beside it', 'read it all', '', '', { long: { 'Send invoice to client': 'Send the signed invoice and the new bank details to Meenakshi at the Thiruvananthapuram office before Friday' } }],
  Offline: ['the new tasks. They wait on this device', 'add more tasks, or try again', 'You are offline. New tasks wait on this device.', 'Try again', { run: stTask('pend', 'Waits') }],
  'No permission': ['the list. The person can still read it', 'ask the owner', 'Only Ravi can add tasks to this list.', 'Ask Ravi for access', { after: 'Ravi has your request.', run: st => { const c = [...st.querySelectorAll('form *')]; c.forEach(x => { x.disabled = true; }); return () => c.forEach(x => { x.disabled = false; }); } }]
};
CARD_STATES.notifications = {
  area: '.nt', at: '.pnl', times: 4, bone: '<i></i><i></i>',
  Empty: ['the bell, with no number', 'close the panel. Nothing waits', 'You are up to date. New comments and tasks show here.', '', { run: st => { const n = st.querySelector('.bdg'), was = n.hidden; n.hidden = true; return () => { n.hidden = was; }; } }],
  Loading: ['the number on the bell', 'wait, or close the panel'],
  Error: ['the number on the bell', 'try again', 'The list did not load.', 'Try again'],
  Partial: ['the new notifications', 'load the older ones', 'Older notifications did not load.', 'Load them'],
  'Long text': ['who did it, where and when', 'read it all', '', '', { long: { Ananya: 'Ananya Venkataraghavan', 'Pricing page': 'Pricing page for schools and small teams, third draft with new photos' } }],
  Offline: ['the list, with its time', 'read it, or try again', 'You are offline. List from 10:42.', 'Try again'],
  'No permission': ['the list. It works without alerts', 'turn on alerts', 'This browser blocks alerts.', 'Turn on alerts', { area: '', after: 'Alerts are on.' }]
};
CARD_STATES.promptbox = {
  note: 'Scripted demo. No AI runs here. ', send: true, type: ['#pb-t', 'Summarise this brief in 5 bullet points'], act: st => st.querySelector('form').requestSubmit(),
  Loading: ['the text and the files, until they are sent', 'stop and edit', 'Sending\u2026', 'Stop', { act: 0, end: st => st.querySelector('form').requestSubmit() }],
  Slow: ['the text and the files', 'stop and edit', 'Still sending. A large file takes longer.', 'Stop and edit', { act: 0 }],
  Error: ['the text and the files', 'try again', 'Not sent. The connection dropped. Your text and files are still here.', 'Try again'],
  Partial: ['the text and the files that are ready', 'upload the lost file again', 'notes.txt did not upload. Your text is still here.', 'Upload it again', { act: 0, run: st => { const c = document.createElement('span'); c.className = 'fchip state-lost'; c.textContent = 'notes.txt'; st.querySelector('#pb-att').append(c); return () => c.remove(); } }],
  'Long text': ['all the words. The box grows, then it scrolls', 'read and change all of it', '', '', { run: st => { const f = st.querySelector('#pb-t'), was = f.value, set = v => { f.value = v; f.dispatchEvent(new Event('input')); }, v = 'Summarise this brief in 5 bullet points for the school board. Use short words. Say what changes in March, what it costs, who decides, and what parents must do before the first day. Keep the numbers from page 4. Leave out the names of the pupils. End with one question that the board must answer this month.'; set(v); return () => { if (f.value === v) set(was); }; } }],
  Offline: ['the text and the files, on this device', 'go on writing, or try again', 'You are offline. Your text stays here.', 'Try again'],
  'No permission': ['the text', 'send it without the file', 'This workspace does not allow files.', 'Send without files', { act: st => { st.querySelector('#pb-att').replaceChildren(); st.querySelector('form').requestSubmit(); } }]
};

CARD_STATES.facets = {
  area: '#fac-list', at: '.rs', times: 4, bone: '<i></i><i></i>',
  Empty: ['the filters that are on, so the person sees why', 'clear them, or take one away', 'No shoe matches these three filters.', 'Clear all filters', { act: st => st.querySelector('#fac-clr').click(), run: st => { const c = [...st.querySelectorAll('input')], was = c.map(x => x.checked), set = v => { c.forEach((x, i) => { x.checked = v[i]; }); c[0].dispatchEvent(new Event('change')); }; set([false, false, true, true, true]); return done => done || set(was); } }],
  Loading: ['the filters that are on', 'change more filters. The newest choice wins'],
  Slow: ['the filters that are on', 'change them, or search again', 'Still searching. This is slower than usual.', 'Search again'],
  Error: ['the filters that are on', 'try again with the same filters', 'The shoes did not load. Your filters are still on.', 'Try again'],
  'Long text': ['the full name. The price stays on one line', 'read it and compare', '', '', { long: { 'Aero Glide': 'Aero Glide waterproof walking shoe for wide feet' } }],
  Offline: ['the filters and the shoes that are here', 'filter these shoes, or try again', 'You are offline. The filters still work on these shoes.', 'Try again']
};
/* a request that does not end well: the words go to both logs, and no result comes back */
const stAsk = (note, words) => st => { const f = st.querySelector('input'), was = f.value, logs = [...st.querySelectorAll('.log')], mine = [];
  const add = l => { const li = document.createElement('li'); l.append(li); mine.push(li); return li; }, last = add(logs[1]), log = () => { add(logs[0]).textContent = last.textContent = `GET ?q=${f.value.trim()}  ${note}`; logs.forEach(l => { l.scrollTop = 1e6; }); };
  const hold = e => { e.stopImmediatePropagation(); log(); }; f.value = words || was.trim() || 'lamp'; log(); st.addEventListener('input', hold, true);
  return done => { st.removeEventListener('input', hold, true); mine.forEach(li => li.remove()); if (!done) f.value = was; }; };
const stType = words => st => { const f = st.querySelector('input'); if (words) f.value = words; f.dispatchEvent(new Event('input', { bubbles: true })); };
CARD_STATES.debounce = {
  act: stType(),
  Empty: ['the words in the box', 'fix the words, or take the closest match', 'Nothing for \u201clampp\u201d. Did you mean lamp?', 'Search for lamp', { run: stAsk('0 results', 'lampp'), act: stType('lamp') }],
  Loading: ['the old results, until the new ones are here', 'go on typing', 'Searching\u2026', '', { run: stAsk('pending'), end: stType() }],
  Slow: ['the old results and the words in the box', 'go on typing, or search again', 'Still searching. The old results stay here.', 'Search again', { run: stAsk('pending') }],
  Error: ['the old results and the words in the box', 'try again. The same words go out', 'The search did not work. Your words are still here.', 'Try again', { run: stAsk('failed') }],
  'Long text': ['all the words, also in the address of the request', 'read and change them', '', '', { run: st => { const f = st.querySelector('input'), was = f.value; stType('warm white lamp for a small reading corner')(st); return () => { f.value = was; }; } }],
  Offline: ['the old results and the words in the box', 'go on typing, or try again', 'You are offline. The words wait here.', 'Try again', { run: stAsk('waits') }]
};
/* the end of the list on the left. The list does not load more while a state is on */
const stEnd = () => st => { const f = st.querySelector('#inf-feed'), hold = e => e.stopImmediatePropagation(); st.addEventListener('scroll', hold, true); f.scrollTop = 1e6; f.setAttribute('role', 'region');   /* a feed can hold only its items, and a state adds a button */
  return () => { st.removeEventListener('scroll', hold, true); f.setAttribute('role', 'feed'); }; };
CARD_STATES.infinite = {
  at: '#inf-feed', run: stEnd(), act: st => st.querySelector('#inf-feed').dispatchEvent(new Event('scroll')),
  Empty: ['the items. The end of the list is clear', 'go back to the top', 'You have seen all the items.', 'Back to the top', { act: st => { st.querySelector('#inf-feed').scrollTop = 0; } }],
  Loading: ['the place in the list', 'read the items that are here', 'Loading more\u2026', '', { end: st => st.querySelector('#inf-feed').dispatchEvent(new Event('scroll')) }],
  Slow: ['the place in the list', 'read on, or load again', 'Still loading. The next items are late.', 'Load again'],
  Error: ['the items and the place in the list', 'try again from the same place', 'The next items did not load.', 'Try again'],
  'Long text': ['the full title of each item', 'read it all', '', '', { run: st => { st.querySelector('#inf-feed').scrollTop = 80; }, long: Object.fromEntries([[6, 'Sprint retro'], [8, 'Launch checklist']].map(([n, t]) => [`#${n} ${t}`, `#${n} ${t}, with the notes from the last two meetings`])) }],
  Offline: ['the items that are here', 'read them, or try again', 'You are offline. These items stay here.', 'Try again']
};
CARD_STATES.lazyload = {
  at: '#lz',
  Empty: ['the place where the photos go', 'add the first photos', 'No photos yet. Your photos show here.', 'Add photos', { area: '#lz' }],
  Loading: ['a box of the right size with a soft preview', 'scroll on. Nothing jumps'],
  Slow: ['the previews and their size', 'scroll on, or ask for small photos', 'The network is slow. Small photos come faster.', 'Use small photos'],
  Error: ['the box and the name of each photo', 'try again', 'The photos did not load.', 'Try again'],
  Partial: ['the photos that are here', 'load the lost photo again', '1 photo did not load.', 'Load it again'],
  'Long text': ['the full name of each photo, inside its box', 'read it', '', '', { long: { 'photo_01.jpg': 'the-old-harbour-seen-from-the-last-ferry-of-the-day.jpg' } }],
  Offline: ['the saved photos and the box of each other photo', 'look at the saved ones, or try again', 'You are offline. 2 photos are saved on this device.', 'Try again']
};
CARD_STATES.collab = {
  Empty: ['the text. It works for one person too', 'write alone, or invite people', 'Only you are here.', 'Invite the team'],
  Loading: ['the text. It comes before the names', 'read and write', 'Looking for other people\u2026'],
  Error: ['the text and your new words', 'write on, or connect again', 'Live changes stopped. Your words are safe.', 'Connect again'],
  'Long text': ['the full name of each person, near the cursor', 'see who writes where', '', '', { long: { Ananya: 'Ananya Venkataraghavan', 'Q4 launch plan': 'Q4 launch plan for the three new city stores' } }],
  Offline: ['the text and your new words', 'write on. The changes join later', 'You are offline. Your words wait on this device.', 'Connect again'],
  'No permission': ['the text. The person can still read it', 'ask the owner', 'You can read this plan, but not change it.', 'Ask Ananya', { after: 'Ananya has your request. She gets an email.' }]
};
CARD_STATES.chat = {
  at: '#chat-log', send: true, type: ['#chat-in', 'Can it come on Sunday?'], times: 4, bone: '<i></i><i></i>', act: st => st.querySelector('form').requestSubmit(),
  Empty: ['the field, and what the assistant can do', 'write first', 'Ask about an order, a return or a payment.', '', { area: '.m,.qr', type: 0 }],
  Loading: ['the field', 'write before the old messages are here', '', '', { area: '.m,.qr', type: 0 }],
  Slow: ['the question and the field', 'wait, or talk to a person', 'The answer is late today.', 'Talk to a person', { type: 0, after: 'Meera from support answers in about 2 minutes.' }],
  Error: ['the words in the field', 'send them again', 'Not sent. Your words are still in the field.', 'Send again'],
  'Long text': ['every word of the message', 'read it all', '', '', { type: 0, long: { 'Where is my order?': 'Where is my order? I need the large blue suitcase before Thursday, because my flight to Thiruvananthapuram leaves at 6 in the morning.' } }],
  Offline: ['the chat and the words in the field', 'read the chat, or send again', 'You are offline. Your words stay in the field.', 'Send again'],
  'No permission': ['the words in the field', 'sign in. The words go out after that', 'Sign in to ask about your orders.', 'Sign in']
};
/* the last song goes to the top, and comes back if the menu ends the state */
const stMove = () => st => { const l = st.querySelector('#dnd'), li = l.lastElementChild, next = li.previousElementSibling; l.prepend(li); return done => done || next.after(li); };
CARD_STATES.dragdrop = {
  area: '#dnd', times: 5, bone: '<i></i><i></i>',
  Empty: ['the title of the list', 'add the first songs', 'No songs yet. Your songs show here.', 'Add songs'],
  Loading: ['the title and the height of the list', 'read on. Nothing jumps'],
  Slow: ['the new order on the screen', 'move more songs', 'Still saving the new order.', 'Save again', { area: '', run: stMove() }],
  Error: ['the new order on the screen', 'save it again', 'The new order is not saved.', 'Save again', { area: '', run: stMove() }],
  'Long text': ['the full name of each song, beside its handle', 'read it and move it', '', '', { long: { 'Slow Train to Goa': 'Slow Train to Goa, recorded live at the old railway station' } }],
  Offline: ['the new order. It waits on this device', 'move more songs, or try again', 'You are offline. The order waits here.', 'Try again', { run: stMove() }],
  'No permission': ['the list. The person can still read it', 'ask the owner', 'Only Asha can change this order.', 'Ask Asha', { area: '', after: 'Asha has your request.' }]
};
CARD_STATES.settings = {
  Loading: ['the name of each setting', 'read them. No switch shows a wrong value', 'Loading your choices\u2026'],
  Slow: ['the new choice on the screen', 'change other settings', 'Still saving. This is slower than usual.', 'Save again'],
  Error: ['the value that is really saved', 'try again', 'Push notifications is still off. The change is not saved.', 'Try again', { run: st => { const b = st.querySelectorAll('.sw3')[1]; b.ariaPressed = 'false'; }, act: st => { st.querySelectorAll('.sw3')[1].ariaPressed = 'true'; } }],
  'Long text': ['the full help text. The switch stays beside it', 'read it all', '', '', { long: { 'A summary every Monday': 'A summary of all comments, tasks and files of the last week, every Monday at 9 in the morning', Language: 'Language of the menus and the emails' } }],
  Offline: ['each choice, on this device', 'change more. They go out later', 'You are offline. Your choices wait on this device.', 'Try again'],
  'No permission': ['the value, also when it is locked', 'ask the person who can change it', 'Your company sets the email digest.', 'Ask the admin', { after: 'The admin has your request.', run: st => { const b = st.querySelector('.sw3'); b.disabled = true; return () => { b.disabled = false; }; } }]
};
const stRate = () => st => { const b = st.querySelectorAll('#stars button')[3], t = st.querySelector('#star-t'), was = t.textContent; b.click(); t.textContent = '4 of 5'; return done => { if (done) b.click(); else t.textContent = was; }; };
CARD_STATES.ratings = {
  area: '.sum,.hist', times: 3, bone: '<i></i><i></i>',
  Empty: ['the stars to tap. A score of 0 would be wrong', 'give the first rating', 'No ratings yet. Yours can be the first.'],
  Loading: ['the stars to tap', 'rate before the numbers are here'],
  Error: ['the stars that the person gave', 'try again', 'Your rating is not saved. Your stars are still here.', 'Try again', { area: '', run: stRate() }],
  Partial: ['the average and the number of ratings', 'load the rest', 'The bars did not load.', 'Load them', { area: '.hist' }],
  'Long text': ['the full name of the product', 'read it, then rate', '', '', { long: { 'Rate this product': 'Rate the Aero Glide waterproof walking shoe for wide feet' } }],
  Offline: ['the stars that the person gave', 'read on, or try again', 'You are offline. Your rating waits on this device.', 'Try again', { run: stRate() }],
  'No permission': ['the ratings. The person can still read them', 'find the order, then rate', 'Only people who bought this can rate it.', 'Find my order', { area: '', run: st => { const c = [...st.querySelectorAll('#stars button')]; c.forEach(x => { x.disabled = true; }); return () => c.forEach(x => { x.disabled = false; }); } }]
};
/* the six boxes with a code; lock: nobody can type in them */
const stCode = (code, lock) => st => { const c = [...st.querySelectorAll('#otp input')], was = c.map(x => x.value), set = v => c.forEach((x, i) => { x.value = v[i] || ''; }); set(code); c.forEach(x => { x.disabled = !!lock; }); st.querySelector('#otp').classList.remove('ok'); return done => { c.forEach(x => { x.disabled = false; }); if (!done) { set(was); c[5].dispatchEvent(new Event('input')); } }; };
const stCheck = code => st => { const c = [...st.querySelectorAll('#otp input')]; c.forEach((x, i) => { x.value = code[i] || ''; }); c[5].dispatchEvent(new Event('input')); };
CARD_STATES.auth = {
  act: stCheck('481206'),
  Loading: ['all six digits', 'fix a digit. That starts a new check', 'Checking the code\u2026', '', { run: stCode('481206'), end: stCheck('481206') }],
  Slow: ['the boxes and the phone number', 'wait, or ask for a new code', 'The SMS is late. It can take 2 minutes.', 'Send a new code', { run: stCode(''), act: 0 }],
  Error: ['the digits, so the person can compare them', 'fix one digit, or start again', 'This code is wrong. Compare it with the SMS.', 'Clear the code', { run: stCode('481260'), act: st => { stCheck('')(st); st.querySelector('#otp input').focus(); } }],
  'Long text': ['the full address. It shows a wrong letter', 'read it and check it', '', '', { long: { 'We sent a 6-digit code to +91 98\u2022\u2022\u2022\u2022 4210': 'We sent a 6-digit code to meenakshi.venkataraghavan@example.com' } }],
  Offline: ['the digits', 'try again with the same code', 'You are offline. The code stays here.', 'Try again', { run: stCode('481206') }],
  'No permission': ['the reason and the time to wait', 'sign in in another way', 'Too many tries. Wait 15 minutes, or use a passkey.', 'Use a passkey', { run: stCode('481260', 1), after: 'Now use the lock of your device.' }]
};
/* a tag that is not saved yet. After the action, the demo adds it as a real tag */
const stWord = st => ['Prototyping', 'Copywriting', 'Sketching', 'Data tables'].find(w => ![...st.querySelectorAll('li span')].some(x => x.textContent === w)) || 'Typography';
const stTag = () => st => { const li = document.createElement('li'); li.className = 'state-wait'; li.innerHTML = `<span>${stWord(st)}</span>`; st.querySelector('ul').append(li); return () => li.remove(); };
CARD_STATES.taginput = {
  area: 'ul', times: 2, bone: '<i></i><i></i>', act: st => { const f = st.querySelector('input'); f.value = stWord(st) + ','; f.dispatchEvent(new Event('input')); },
  Empty: ['the field and its label', 'type the first skill', 'No skills yet. Type one, then press Enter.'],
  Loading: ['the field', 'type a skill before the others are here'],
  Error: ['the new skill in the list', 'try again', 'The new skill is not saved.', 'Try again', { area: '', run: stTag() }],
  'Long text': ['every word of the skill, and its remove button', 'read it, or remove it', '', '', { long: { 'User research': 'User research with people who use a screen reader on a phone' } }],
  Offline: ['the new skill. It waits on this device', 'add more, or try again', 'You are offline. The new skill waits here.', 'Try again', { run: stTag() }],
  'No permission': ['the new skill, with a mark that it waits', 'ask the admin', 'Only an admin can add new skills.', 'Ask Meera', { area: '', run: stTag(), after: 'Meera has your request.' }]
};
CARD_STATES.dashboard = {
  area: '.kpis,.chart', at: '.main', times: 5, bone: '<i></i><i></i>',
  Empty: ['the title and the time filter', 'pick a longer time', 'No orders in the last 30 days.', 'Show the last 90 days'],
  Loading: ['the title and the time filter', 'change the time before the numbers are here'],
  Slow: ['the title and the time filter', 'pick a shorter time, or load again', 'Still counting. A shorter time is faster.', 'Load again'],
  Error: ['the title and the time filter', 'try again', 'The numbers did not load.', 'Try again'],
  Partial: ['the numbers that are here', 'load only the chart again', 'The chart did not load. The numbers above are complete.', 'Load the chart', { area: '.chart' }],
  'Long text': ['every digit of a number', 'read it and compare', '', '', { long: { '\u20b94.2L': '\u20b94,21,36,508', Revenue: 'Revenue before tax' } }],
  Offline: ['the last numbers, with their time', 'read them, or try again', 'You are offline. Numbers from 10:42.', 'Try again'],
  'No permission': ['the numbers that this person may see', 'ask for access', 'Only the finance team sees the revenue.', 'Ask Meera', { area: '', after: 'Meera has your request.' }]
};
/* cards on the board: 'none' takes all away, 'done' those of the last column, 'move' puts one card in the shortest column. The numbers in the titles follow */
const stBoard = what => st => { const c = [...st.querySelectorAll('.cards')], was = c.map(x => [...x.children]), count = () => c.forEach(x => { x.parentNode.querySelector('em').textContent = x.children.length; });
  if (what === 'move') { const by = [...c].sort((a, b) => b.children.length - a.children.length); by[2].prepend(by[0].firstElementChild); } else (what === 'none' ? c : c.slice(2)).forEach(x => x.replaceChildren());
  count(); return done => { if (done && what === 'move') return; c.forEach((x, i) => x.append(...was[i])); count(); }; };
CARD_STATES.kanban = {
  Empty: ['the names of the columns', 'add the first task', 'No tasks yet. The columns are ready.', 'Add tasks', { run: stBoard('none') }],
  Loading: ['the column names and the place of each card', 'read the names. Nothing jumps'],
  Error: ['the card in its new column', 'save the move again', 'The move is not saved.', 'Save again', { run: stBoard('move') }],
  Partial: ['the columns that are here', 'load only the lost column', 'The Done column did not load.', 'Load it', { run: stBoard('done') }],
  'Long text': ['every word of the task', 'read it and move it', '', '', { long: { 'Fix login timeout': 'Fix the login timeout in the middle of a payment' } }],
  Offline: ['the moves. They wait on this device', 'move more cards, or try again', 'You are offline. The moves wait here.', 'Try again', { run: stBoard('move') }],
  'No permission': ['the whole board. The person can still read it', 'ask to join', 'Only members can move cards.', 'Ask to join', { after: 'Ravi has your request.', run: st => { const hold = e => { if (e.target.closest('.cards')) e.stopPropagation(); }, all = ['pointerdown', 'mousedown', 'touchstart']; all.forEach(t => st.addEventListener(t, hold, true)); return () => all.forEach(t => st.removeEventListener(t, hold, true)); } }]
};
CARD_STATES.listdetail = {
  area: '#ld-dt', at: '#ld-dt', times: 4, bone: '<i></i><i></i>',
  Empty: ['the place of the list', 'write the first message', 'No messages yet. New ones show here.', '', { area: '#ld-list,#ld-dt' }],
  Loading: ['the list, with the picked message marked', 'pick another message'],
  Slow: ['the list, with the picked message marked', 'pick another one, or load again', 'This message is slow to load.', 'Load again'],
  Error: ['the list. It still works', 'try again, or pick another message', 'This message did not load.', 'Try again'],
  'Long text': ['the full subject, also in the list', 'read it all', '', '', { long: { 'Design review moved': 'Design review moved to Room 3, with new mockups for the pricing page' } }],
  Offline: ['the list and the message that is open', 'read it, or try again', 'You are offline. This message is saved.', 'Try again'],
  'No permission': ['the list, and who can give access', 'ask that person', 'Only the design team can read this.', 'Ask Ananya', { after: 'Ananya has your request.' }]
};
CARD_STATES.timeline = {
  area: 'ol', times: 5, bone: '<i></i><i></i>',
  Empty: ['the place of the steps', 'come back later', 'The order is new. The first step shows here today.'],
  Loading: ['the height of the list', 'wait. Nothing jumps'],
  Error: ['the last steps, with the time of the check', 'check again', 'The tracking did not update. Last check: 8:12 AM.', 'Check again', { area: '' }],
  Partial: ['the steps that are sure', 'ask for a message', 'The arrival time is not known yet.', 'Send me a message', { after: 'You get a message when the time is known.' }],
  'Long text': ['every word of the step. The line stays straight', 'read it all', '', '', { long: { 'Out for delivery': 'Out for delivery, with a driver who calls ten minutes before' } }],
  Offline: ['the last steps, with their time', 'read them, or try again', 'You are offline. Steps from 8:12 AM.', 'Try again'],
  'No permission': ['the reason', 'sign in as the buyer', 'Only the buyer can see these steps.', 'Sign in']
};
CARD_STATES.cmdk = {
  at: '.pal',
  Empty: ['the words in the box', 'change the words, or see all commands', 'No command matches \u201c{words}\u201d.', 'Show all commands', { area: '#cmd-list', type: ['#cmd-input', 'invoice'], act: st => { const f = st.querySelector('#cmd-input'); f.value = ''; f.dispatchEvent(new Event('input')); } }],
  Loading: ['the commands. They do not need the network', 'run a command now', 'Projects are still loading\u2026'],
  Error: ['the commands. They still work', 'run a command, or load the projects again', 'The projects did not load.', 'Try again'],
  'Long text': ['the full name of the command, and its keys', 'read it and run it', '', '', { long: { 'Search projects': 'Search projects, files and old messages in all your workspaces' } }],
  Offline: ['the commands that work on this device', 'run one, or try again', 'You are offline. Changes wait on this device.', 'Try again'],
  'No permission': ['the command, so the person knows that it exists', 'ask an admin', 'Only admins can invite people.', 'Ask Ravi', { type: ['#cmd-input', 'invite'], after: 'Ravi has your request.', run: st => { const hold = e => { if (e.type === 'click' ? e.target.closest('li') : e.key === 'Enter' && e.target.id === 'cmd-input') { e.preventDefault(); e.stopPropagation(); } }; ['click', 'keydown'].forEach(t => st.addEventListener(t, hold, true)); return () => ['click', 'keydown'].forEach(t => st.removeEventListener(t, hold, true)); } }]
};
const stPress = id => st => { const b = st.querySelector(id); if (!b.hidden) b.click(); };
/* an answer that is still on its way stops, and goes on after the state */
const stHold = () => st => { const on = !st.querySelector('#st-stop').hidden; stPress('#st-stop')(st); return () => on && stPress('#st-co')(st); };
CARD_STATES.streaming = {
  note: 'Scripted demo. No AI runs here. ', area: '.a', times: 5, bone: '<i></i><i></i>',
  Loading: ['the question', 'read the question again. The answer starts soon', '', '', { end: stPress('#st-go') }],
  Slow: ['the question', 'stop, and ask in another way', 'The answer starts late. Many people ask now.', 'Stop'],
  Error: ['the question', 'try again. The same question goes out', 'No answer came. Your question is still here.', 'Try again', { act: stPress('#st-go') }],
  Partial: ['the first part of the answer', 'press Continue to get the rest', '', '', { area: '', run: st => { st.querySelector('.fail').click(); return () => { stPress('#st-stop')(st); stPress('#st-co')(st); }; } }],
  'Long text': ['the full question. The answer scrolls in its own box', 'read it all', '', '', { long: { 'What should I pack for Ladakh in June?': 'What should I pack for ten days in Ladakh in June, with two small children, a tent and a very small car?' } }],
  Offline: ['the question and the answer that is here', 'read and copy it, or try again', 'You are offline. This answer is saved.', 'Try again', { run: stHold() }],
  'No permission': ['the old answers', 'ask the owner of the plan', 'Your team has no answers left today.', 'Ask for more', { area: '', run: stHold(), after: 'Ravi has your request. New answers come at 6 AM.' }]
};
CARD_STATES.citations = {
  note: 'Scripted demo. No AI runs here. ', area: '#ct-s', times: 2, bone: '<i></i><i></i>',
  Empty: ['the answer, with no false numbers', 'search for sources', 'This answer has no source. Check it before you use it.', 'Search for sources'],
  Loading: ['the answer and its numbers', 'read the answer before the sources are here'],
  Error: ['the sentence, with a mark on the wrong word', 'correct the answer', 'Source 2 says \u201ca third\u201d, not \u201cmostly\u201d.', 'Correct the answer', { area: '', act: stPress('#ct-f'), run: st => { st.querySelector('.fail').click(); return done => { if (!done) stPress('#ct-f')(st); }; } }],
  Partial: ['the sources that are here', 'load the lost source again', 'Source 3 did not load. Check that sentence.', 'Load it again'],
  'Long text': ['the full name and address of the source', 'read it all', '', '', { run: stPress('.cn'), long: { 'Q3 2026 results deck': 'Q3 2026 results deck for investors, with the notes of the finance team and all the tables' } }],
  Offline: ['the answer and the saved quotes', 'read the quotes, or try again', 'You are offline. The quotes are saved, the links are not.', 'Try again'],
  'No permission': ['the quote. It is free to read', 'ask for the full source', 'The full source needs a subscription.', 'Ask the library', { area: '', after: 'The library has your request.' }]
};
