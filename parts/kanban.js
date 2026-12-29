// Kanban board, from kindofui: https://kindofui.suryapratik.dev/patterns/kanban
// SPDX-License-Identifier: MIT-0
// Use it as <kui-kanban></kui-kanban>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-kb">
    <div class="col"><h5>To do <em>3</em></h5><div class="cards"><div class="kc" role="button" tabindex="0" aria-pressed="false" aria-describedby="kb-how">Write onboarding copy<span class="tg2 y">Content</span></div><div class="kc" role="button" tabindex="0" aria-pressed="false" aria-describedby="kb-how">Fix login timeout<span class="tg2 r">Bug</span></div><div class="kc" role="button" tabindex="0" aria-pressed="false" aria-describedby="kb-how">Plan Q1 survey<span class="tg2 b">Research</span></div></div></div>
    <div class="col"><h5>Doing <em>2</em></h5><div class="cards"><div class="kc" role="button" tabindex="0" aria-pressed="false" aria-describedby="kb-how">Pricing page design<span class="tg2 p">Design</span></div><div class="kc" role="button" tabindex="0" aria-pressed="false" aria-describedby="kb-how">Dark mode tokens<span class="tg2 p">Design</span></div></div></div>
    <div class="col"><h5>Done <em>1</em></h5><div class="cards"><div class="kc" role="button" tabindex="0" aria-pressed="false" aria-describedby="kb-how">Logo refresh<span class="tg2 g">Brand</span></div></div></div>
    <span class="sr" id="kb-how">Move the card with the arrow keys, or press it and then press the new place.</span><span class="sr" id="kb-say" role="status"></span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-kb :where(h5, em) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-kb, .s-kb *, .s-kb *::before, .s-kb *::after { box-sizing: border-box; }
.s-kb { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-kb button { font: inherit; cursor: pointer; }
.s-kb { background: #f3f4f7; color: #1f2430; display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 8px; padding: 12px 12px 6px; font-size: 11px; overflow-wrap: anywhere; container-type: inline-size; }
.s-kb .col { background: #e7e9ee; border-radius: 8px; padding: 6px; display: grid; grid-template-rows: auto 1fr; gap: 6px; min-width: 0; }
.s-kb h5 { margin: 2px 4px; font: 700 11px var(--body); display: flex; flex-wrap: wrap; justify-content: space-between; }
.s-kb h5 em { font-style: normal; color: #666; }
.s-kb .cards { display: grid; gap: 6px; align-content: start; min-height: 40px; }
.s-kb .kc { background: #fff; border-radius: 6px; padding: 7px; box-shadow: 0 1px 2px rgba(0,0,0,.08); display: grid; gap: 5px; cursor: grab; touch-action: none; }
.s-kb .tg2 { justify-self: start; font-size: 9px; font-weight: 600; padding: 1px 6px; border-radius: 4px; }
.s-kb .tg2.y { background: #fef3c7; color: #92400e; }
.s-kb .tg2.r { background: #fee2e2; color: #991b1b; }
.s-kb .tg2.b { background: #dbeafe; color: #1e40af; }
.s-kb .tg2.p { background: #ede9fe; color: #5b21b6; }
.s-kb .tg2.g { background: #dcfce7; color: #166534; }
@container (max-width:270px) {
  .s-kb .col { padding: 4px; }
  .s-kb .kc { padding: 7px 4px; font-size: 10px; hyphens: auto; }
  .s-kb .tg2 { padding: 1px 3px; hyphens: manual; }
}
.s-kb .drag { position: relative; z-index: 1; opacity: .85; cursor: grabbing; }
.s-kb .kc:focus-visible,.s-kb .kc.up { outline: 2px solid #3557e0; }
.s-kb .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-kb:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-kb[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-describedby]').forEach(el => {
    for (const name of ['id', 'aria-describedby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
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

  function kbCount(){ $$('.s-kb .col').forEach(c => { $('h5 em', c).textContent = $$('.kc', c).length; }); }

  // the same moves without a drag: Up and Down move a card in its column, Left and Right move it to the column beside it; or press a card, then press the new place (WCAG 2.5.7)
  (() => { const kb = demo; const say = $('#kb-say'), cols = $$('.cards', kb), name = c => c.firstChild.textContent.trim(); let up = null;
    const pick = c => { if (up) { up.classList.remove('up'); up.setAttribute('aria-pressed', 'false'); } up = c; if (c) { c.classList.add('up'); c.setAttribute('aria-pressed', 'true'); say.textContent = name(c) + ' picked up. Choose the new place.'; } };
    /* put a card in a list, before another card or at the end, and say its new place */
    const tell = c => { const list = c.parentNode; kbCount(); say.textContent = `${name(c)} moved to ${list.previousElementSibling.firstChild.textContent.trim()}, position ${[...list.children].indexOf(c) + 1} of ${list.children.length}`; };
    const put = (c, list, next) => { list.insertBefore(c, next); c.focus(); tell(c); };
    dragItems(kb, { item: '.kc', list: '.cards', began: () => pick(null), ended: tell });
    kb.addEventListener('click', e => { const c = e.target.closest('.kc'), col = e.target.closest('.col'); if (!up) { if (c) pick(c); return; } if (!col) return; const m = up; pick(null); if (c === m) return;
      const list = $('.cards', col), L = [...list.children]; put(m, list, !c ? null : L.includes(m) && L.indexOf(m) < L.indexOf(c) ? c.nextElementSibling : c); });
    kb.addEventListener('keydown', e => { const c = e.target.closest('.kc'); if (!c) return; const list = c.parentNode, i = [...list.children].indexOf(c), k = cols.indexOf(list), d = getComputedStyle(kb).direction === 'rtl' ? -1 : 1, side = { ArrowLeft: cols[k - d], ArrowRight: cols[k + d] }[e.key];
      if (e.key === 'Escape') { if (!up) return; e.stopPropagation(); pick(null); say.textContent = 'Nothing moved.'; } else if (e.key === 'Enter' || e.key === ' ') { if (!e.repeat) c.click(); } else if (!/^Arrow/.test(e.key)) return;
      else if (side) put(c, side, side.children[i] || null); else if (e.key === 'ArrowUp' && i) put(c, list, list.children[i - 1]); else if (e.key === 'ArrowDown' && c.nextElementSibling) put(c, list, list.children[i + 2] || null);
      e.preventDefault(); });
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

class KuiKanban extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-kanban')) customElements.define('kui-kanban', KuiKanban);
}
