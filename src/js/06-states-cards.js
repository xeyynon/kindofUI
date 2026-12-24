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

