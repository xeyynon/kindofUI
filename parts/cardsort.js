// Card sorting, from kindofui: https://kindofui.suryapratik.dev/patterns/cardsort
// SPDX-License-Identifier: MIT-0
// Use it as <kui-cardsort></kui-cardsort>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-cs">
    <div class="pile"><b>Cards to sort</b><div class="cl2"><span role="button" tabindex="0" aria-pressed="false" aria-describedby="cs-how">Invoices</span><span role="button" tabindex="0" aria-pressed="false" aria-describedby="cs-how">Change password</span><span role="button" tabindex="0" aria-pressed="false" aria-describedby="cs-how">Team members</span><span role="button" tabindex="0" aria-pressed="false" aria-describedby="cs-how">Export data</span><span role="button" tabindex="0" aria-pressed="false" aria-describedby="cs-how">Dark mode</span><span role="button" tabindex="0" aria-pressed="false" aria-describedby="cs-how">Refunds</span></div></div>
    <div class="grps"><div><b>Billing</b><div class="cl2"><span role="button" tabindex="0" aria-pressed="false" aria-describedby="cs-how">Payment methods</span></div></div><div><b>Account</b><div class="cl2"><span role="button" tabindex="0" aria-pressed="false" aria-describedby="cs-how">Profile photo</span></div></div><div><b>Data</b><div class="cl2"></div></div></div>
    <span class="sr" id="cs-how">Move the card with the arrow keys, or press it and then press the new group.</span><span class="sr" id="cs-say" role="status"></span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-cs :where(b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-cs, .s-cs *, .s-cs *::before, .s-cs *::after { box-sizing: border-box; }
.s-cs { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-cs button { font: inherit; cursor: pointer; }
.s-cs { background: #f3f4f7; color: #1f2430; padding: 12px; display: grid; grid-template-rows: auto 1fr; gap: 10px; font-size: 11px; overflow-wrap: anywhere; }
.s-cs b { font-size: 10px; text-transform: uppercase; letter-spacing: .08em; color: #666; }
.s-cs .pile .cl2 { display: flex; flex-wrap: wrap; gap: 5px; min-height: 28px; margin-top: 5px; }
.s-cs .grps { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 6px; }
.s-cs .grps > div { background: #fff; border: 1.5px dashed #cfd5dd; border-radius: 8px; padding: 6px; display: grid; grid-template-rows: auto 1fr; gap: 5px; min-width: 0; }
.s-cs .grps .cl2 { display: grid; gap: 4px; align-content: start; min-height: 60px; }
.s-cs .cl2 span { background: #fff; border: 1px solid #d6dae1; border-radius: 5px; padding: 4px 7px; cursor: grab; touch-action: none; box-shadow: 0 1px 2px rgba(0,0,0,.06); }
.s-cs .pile .cl2 span { background: #fffbeb; border-color: #fde68a; }
.s-cs .drag { position: relative; z-index: 1; opacity: .85; cursor: grabbing; }
.s-cs .cl2 span:focus-visible,.s-cs .cl2 span.up { outline: 2px solid #3557e0; }
.s-cs .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-cs:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-cs[data-started="${copy}"]`)) copy++;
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

  // the same moves without a drag: Up and Down move a card in its group, Left and Right move it to the group beside it; or press a card, then press the new place (WCAG 2.5.7)
  (() => { const cs = demo; const say = $('#cs-say'), piles = $$('.cl2', cs); let up = null;
    const pick = c => { if (up) { up.classList.remove('up'); up.setAttribute('aria-pressed', 'false'); } up = c; if (c) { c.classList.add('up'); c.setAttribute('aria-pressed', 'true'); say.textContent = c.textContent + ' picked up. Choose the group.'; } };
    /* put a card in a list, before another card or at the end, and say its new place */
    const tell = c => { const list = c.parentNode; say.textContent = `${c.textContent} moved to ${list.previousElementSibling.textContent}, position ${[...list.children].indexOf(c) + 1} of ${list.children.length}`; };
    const put = (c, list, next) => { list.insertBefore(c, next); c.focus(); tell(c); };
    dragItems(cs, { item: '.cl2 span', list: '.cl2', began: () => pick(null), ended: tell });
    cs.addEventListener('click', e => { const c = e.target.closest('.cl2 span'), box = e.target.closest('.pile, .grps > div'); if (!up) { if (c) pick(c); return; } if (!box) return; const m = up; pick(null); if (c === m) return;
      const list = $('.cl2', box), L = [...list.children]; put(m, list, !c ? null : L.includes(m) && L.indexOf(m) < L.indexOf(c) ? c.nextElementSibling : c); });
    cs.addEventListener('keydown', e => { const c = e.target.closest('.cl2 span'); if (!c) return; const list = c.parentNode, i = [...list.children].indexOf(c), k = piles.indexOf(list), side = { ArrowLeft: piles[k - 1], ArrowRight: piles[k + 1] }[e.key];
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

class KuiCardsort extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-cardsort')) customElements.define('kui-cardsort', KuiCardsort);
}
