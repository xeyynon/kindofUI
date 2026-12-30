/* ---------- Link from the open card to "Try both versions" on the page of the pattern ---------- */
/* The pairs live in src/pairs/ and only on the pattern pages. scripts/pattern-pages.cjs stops if this list and that folder differ. */
const PAIR_IDS = 'accordion auth avatar button carousel checkbox citations datatable datepicker errors fileupload formlayout hamburger listdetail modal numstep optimistic pricing rangeslider responsive settings shelf stickynav streaming tabs toolbar tooltip tour transitions validation';
if (/^http/.test(location.protocol)) PAIR_IDS.split(' ').forEach(id => { const n = $('.ua', document.getElementById(id));
  if (n) { const l = document.createElement('a'); l.className = 'kx-pair'; l.href = '/patterns/' + id + '#k-try'; l.textContent = 'Try a good and a bad version'; n.after(l); } });
/* The switch "More readable" is only on the pages of these styles. Its CSS is in src/readable/, and the same script checks this list */
const READ_IDS = 'aurora glass liquidglass vaporwave';
if (/^http/.test(location.protocol)) READ_IDS.split(' ').forEach(id => { const n = $('.kx-con', document.getElementById(id));
  if (n) { const l = document.createElement('a'); l.className = 'kx-read'; l.href = '/patterns/' + id; l.textContent = 'See a more readable version'; n.after(l); } });
