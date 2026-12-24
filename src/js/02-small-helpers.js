/* ---------- small helpers ---------- */
/* Drag with a mouse, a pen or a finger: hold a "handle" and move its "item" to another place in a "list" of the box.
   "began" runs when a drag starts, "ended" when the item is in its new place. Esc puts the item back. */
function dragItems(box, { item, list, handle = item, began, ended }) {
  let it = null, hold, x, y, from = null;   // the item, its handle, where the pointer holds it, and its first place while a drag runs
  const place = (to, next) => { if (it.parentNode === to && it.nextElementSibling === next) return; to.insertBefore(it, next); hold.focus({ preventScroll: true }); };
  const stop = back => { if (it && from) { if (back) place(...from); it.style.translate = ''; it.classList.remove('drag'); if (!back) ended(it); } it = null; setTimeout(() => { from = null; }); };
  box.addEventListener('pointerdown', e => { const h = e.button === 0 && e.isPrimary && e.target.closest(handle); if (h) { it = h.closest(item); hold = h; x = e.clientX; y = e.clientY; } });
  box.addEventListener('pointermove', e => {
    if (!it) return; if (!e.buttons) return stop(true);
    if (!from) {   // a press that moves less than 5 px stays a click
      if (Math.hypot(e.clientX - x, e.clientY - y) < 5) return;
      const r = it.getBoundingClientRect(); x -= r.left; y -= r.top; from = [it.parentNode, it.nextElementSibling]; box.setPointerCapture(e.pointerId); it.classList.add('drag'); began();
    }
    const inside = el => { const r = el.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
    const to = [...box.querySelectorAll(list)].find(inside);
    if (to) {
      const all = [...to.querySelectorAll(item)], over = all.find(o => o !== it && inside(o)), here = all.indexOf(it), last = all[all.length - 1];
      if (over) {   // the item goes past another one when the pointer passes the middle of it
        const r = over.getBoundingClientRect(), past = getComputedStyle(to).display === 'flex' ? e.clientX > r.left + r.width / 2 : e.clientY > r.top + r.height / 2;
        if (here < 0 || past === here < all.indexOf(over)) place(to, past ? over.nextElementSibling : over);
      } else if (here < 0 || (last !== it && e.clientY > last.getBoundingClientRect().bottom)) place(to, null);
    }
    it.style.translate = ''; const r = it.getBoundingClientRect(); it.style.translate = `${e.clientX - x - r.left}px ${e.clientY - y - r.top}px`;
  });
  box.addEventListener('selectstart', e => { if (it) e.preventDefault(); });   // the text on an item is not selected
  box.addEventListener('pointerup', () => stop());
  box.addEventListener('pointercancel', () => stop(true));
  box.addEventListener('keydown', e => { if (from && it && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); stop(true); } });
  box.addEventListener('click', e => { if (from) e.stopImmediatePropagation(); }, true);   // the end of a drag is not a click
}
/* one polite status for copy and download results (screen readers hear the outcome, not only sighted users) */
const announce = t => { let r = document.getElementById('kui-say'); if (!r) { r = document.createElement('p'); r.id = 'kui-say'; r.className = 'kh-sr'; r.setAttribute('role', 'status'); document.body.appendChild(r); } r.textContent = ''; setTimeout(() => { r.textContent = t; }, 40); };
const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); return el; };
function kbCount(){ $$('.s-kb .col').forEach(c => { $('h5 em', c).textContent = $$('.kc', c).length; }); }

