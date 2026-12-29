// Drag and drop reorder, from kindofui: https://kindofui.suryapratik.dev/patterns/dragdrop
// SPDX-License-Identifier: MIT-0
// Use it as <kui-dragdrop></kui-dragdrop>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-dnd">
    <b>Your playlist order</b>
    <ol id="dnd"><li><button type="button" class="h" aria-label="Move">⋮⋮</button><i style="background:#f472b6"></i><span class="ti">Monsoon Letters<small>3:42</small></span></li><li><button type="button" class="h" aria-label="Move">⋮⋮</button><i style="background:#60a5fa"></i><span class="ti">Old City Lights<small>4:05</small></span></li><li><button type="button" class="h" aria-label="Move">⋮⋮</button><i style="background:#fbbf24"></i><span class="ti">Slow Train to Goa<small>3:18</small></span></li><li><button type="button" class="h" aria-label="Move">⋮⋮</button><i style="background:#34d399"></i><span class="ti">Neon Chai<small>2:57</small></span></li><li><button type="button" class="h" aria-label="Move">⋮⋮</button><i style="background:#a78bfa"></i><span class="ti">Hill Station<small>4:21</small></span></li></ol>
    <small>Drag ⋮⋮, or click it, then click the new place</small><span class="sr" id="dnd-say" role="status"></span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-dnd :where(button, ol, li, b, i, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-dnd, .s-dnd *, .s-dnd *::before, .s-dnd *::after { box-sizing: border-box; }
.s-dnd { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-dnd button { font: inherit; cursor: pointer; }
.s-dnd { overflow-wrap: anywhere; background: #f3f4f7; color: #1f2430; padding: 10px 18px 6px; display: grid; gap: 6px; align-content: start; font-size: 12px; }
.s-dnd ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; counter-reset: n; }
.s-dnd li { background: #fff; border-radius: 8px; padding: 4px 10px; display: flex; gap: 10px; align-items: center; box-shadow: 0 1px 2px rgba(0,0,0,.06); }
.s-dnd li::before { counter-increment: n; content: counter(n); width: 14px; color: #6e6e6e; font: 11px var(--mono); }
.s-dnd .h { cursor: grab; color: #9aa0aa; letter-spacing: -2px; touch-action: none; padding: 4px; border: 0; background: none; font: inherit; border-radius: 4px; }
.s-dnd .h:focus-visible { outline: 2px solid #3557e0; outline-offset: 1px; }
.s-dnd .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.s-dnd li i { width: 26px; height: 26px; border-radius: 5px; flex: none; }
.s-dnd .ti { display: grid; flex: 1; }
.s-dnd small { color: #6e6e6e; }
.s-dnd li.up { outline: 2px solid #3557e0; }
.s-dnd .drag { position: relative; z-index: 1; opacity: .85; cursor: grabbing; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-dnd:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-dnd[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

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

  // drag & drop reorder
  (() => { const dl = $('#dnd'); if (!dl) return; const name = li => li.querySelector('.ti').firstChild.textContent.trim();
    dl.querySelectorAll('.h').forEach(h => h.setAttribute('aria-label', 'Move ' + name(h.closest('li')) + ', use the arrow keys'));
    dl.addEventListener('keydown', e => { const h = e.target.closest('.h'); if (!h || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return; e.preventDefault();
      const li = h.closest('li'), to = e.key === 'ArrowUp' ? li.previousElementSibling : li.nextElementSibling; if (!to) return; e.key === 'ArrowUp' ? to.before(li) : to.after(li); h.focus(); say(li); });
    // the same move without a drag: click a handle to pick the row up, then click the row where it must go (WCAG 2.5.7)
    const say = li => { $('#dnd-say').textContent = name(li) + ' moved to position ' + ([...dl.children].indexOf(li) + 1) + ' of ' + dl.children.length; };
    let up = null; const pick = li => { if (up) { up.classList.remove('up'); up.querySelector('.h').setAttribute('aria-pressed', 'false'); } up = li; if (li) { li.classList.add('up'); li.querySelector('.h').setAttribute('aria-pressed', 'true'); $('#dnd-say').textContent = name(li) + ' picked up. Choose the new place.'; } };
    dl.addEventListener('click', e => { const li = e.target.closest('li'), h = e.target.closest('.h'); if (!li) return; if (!up) { if (h) pick(li); return; } if (li === up) return pick(null);
      const m = up, L = [...dl.children]; pick(null); L.indexOf(m) < L.indexOf(li) ? li.after(m) : li.before(m); m.querySelector('.h').focus(); say(m); });
    dl.addEventListener('keydown', e => { if (e.key === 'Escape' && up) { e.preventDefault(); e.stopPropagation(); pick(null); } });
    dragItems(demo, { item: 'li', list: 'ol', handle: '.h', began: () => pick(null), ended: say });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiDragdrop extends (globalThis.HTMLElement || class {}) {
  #life = null;
  connectedCallback() {
    if (this.#life) return;   // it was only moved
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), { signal } = this.#life = new AbortController();
    root.innerHTML = '<style>' + css + '</style>' + html;
    start(...own(root, signal));
  }
  disconnectedCallback() {
    queueMicrotask(() => { if (!this.isConnected && this.#life) { this.#life.abort(); this.#life = null; } });
  }
}
if (globalThis.customElements && !customElements.get('kui-dragdrop')) customElements.define('kui-dragdrop', KuiDragdrop);
}
