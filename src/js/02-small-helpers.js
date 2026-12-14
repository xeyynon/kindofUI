/* ---------- small helpers ---------- */
const Srt = window.Sortable;
/* one polite status for copy and download results (screen readers hear the outcome, not only sighted users) */
const announce = t => { let r = document.getElementById('kui-say'); if (!r) { r = document.createElement('p'); r.id = 'kui-say'; r.className = 'kh-sr'; r.setAttribute('role', 'status'); document.body.appendChild(r); } r.textContent = ''; setTimeout(() => { r.textContent = t; }, 40); };
const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); return el; };
function kbCount(){ $$('.s-kb .col').forEach(c => { $('h5 em', c).textContent = $$('.kc', c).length; }); }

