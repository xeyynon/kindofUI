// Column view, from kindofui: https://kindofui.suryapratik.dev/patterns/columnview
// SPDX-License-Identifier: MIT-0
// Use it as <kui-columnview></kui-columnview>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-cvw">
    <div class="cols" role="group" aria-label="Files of the studio"></div>
    <p class="st" role="status"></p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-cvw :where(p) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-cvw, .s-cvw *, .s-cvw *::before, .s-cvw *::after { box-sizing: border-box; }
.s-cvw { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-cvw button { font: inherit; cursor: pointer; }
.s-lbd,.s-bsh,.s-ash,.s-ban,.s-pq,.s-spl,.s-spsh,.s-anc,.s-cvw,.s-onep { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
.s-cvw { display: grid; grid-template-rows: 1fr auto; }
.s-cvw .cols { display: flex; height: 258px; overflow: auto hidden; }
.s-cvw [role=listbox] { flex: 1 0 150px; max-width: 210px; margin: 0; padding: 5px; list-style: none; overflow: hidden auto; border-inline-end: 1px solid #d6dae1; }
.s-cvw li { position: relative; padding: 6px 9px; padding-inline-end: 20px; border-radius: 5px; cursor: pointer; }
.s-cvw li[aria-selected="true"] { background: #dfe4ec; font-weight: 600; }
.s-cvw li[aria-selected="true"]:focus { background: #1d4ed8; color: #fff; }
.s-cvw li:focus-visible { outline-offset: 0; box-shadow: 0 0 0 2px #fff; }
.s-cvw .dir::after { content: ""; position: absolute; inset-inline-end: 10px; top: calc(50% - 3px); width: 5px; height: 5px; border: solid currentColor; border-width: 1.6px 1.6px 0 0; transform: rotate(45deg); }
.s-cvw .dir:dir(rtl)::after { transform: rotate(-135deg); }
.s-cvw .inf { flex: 1 0 150px; padding: 12px; overflow: auto; }
.s-cvw .inf svg { width: 44px; height: 54px; }
.s-cvw .inf p { margin: 3px 0 0; color: #475063; }
.s-cvw .st { margin: 0; padding: 7px 14px; border-top: 1px solid #d6dae1; background: #f6f7f9; color: #475063; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-cvw:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // column view: each open folder adds a column; up and down move in a column, left and right between columns
  (() => { const s = demo; const box = $('.cols', s), st = $('.st', s);
    const tree = { Portraits: { 'Farida, passport photo.jpg': '1.1 MB, 3 November', 'Tariq and the twins.jpg': '4.8 MB, 9 November' }, Products: { 'Brass lamps': { 'Lamp, front.jpg': '2.9 MB, 12 October', 'Lamp, switched on.jpg': '3.1 MB, 12 October' }, 'Tea tins': { 'Six tins in a row.jpg': '3.6 MB, 20 October' } }, Weddings: { 'Meera and Arjun': { 'Ceremony.jpg': '5.2 MB, 28 November', 'Guests at the gate.jpg': '4.4 MB, 28 November', 'Lunch.jpg': '3.9 MB, 28 November' }, 'Zoya and Imran': { 'Evening lights.jpg': '4.1 MB, 6 December' } }, 'Price list.pdf': '180 KB, 1 September' };
    const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x) n.textContent = x; return n; }, col = i => $$('ul', box)[i], picked = u => $('[aria-selected="true"]', u);
    const add = (dir, name) => { const u = el('ul'); u.setAttribute('role', 'listbox'); u.setAttribute('aria-label', name); Object.keys(dir).forEach((k, i) => { const li = el('li', typeof dir[k] === 'string' ? '' : 'dir', k); li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false'); if (li.className) li.setAttribute('aria-description', 'folder'); li.tabIndex = i ? -1 : 0; li._v = dir[k]; u.append(li); }); box.append(u); return u; };
    const pick = (li, focus) => { const u = li.parentNode; while (u.nextSibling) u.nextSibling.remove(); $$('li', u).forEach(x => { x.setAttribute('aria-selected', x === li); x.tabIndex = x === li ? 0 : -1; });
      if (li.className) add(li._v, li.textContent); else { const d = el('div', 'inf'); d.innerHTML = '<svg viewBox="0 0 44 54" aria-hidden="true"><path d="M3 2h26l12 12v38H3z" fill="#fff" stroke="#868e9c" stroke-width="2"/><path d="M29 2v12h12" fill="none" stroke="#868e9c" stroke-width="2"/></svg>'; d.append(el('b', '', li.textContent), el('p', '', li._v)); box.append(d); }
      st.textContent = $$('ul', box).map(picked).filter(Boolean).map(x => x.textContent).join(' / '); if (focus) li.focus({ preventScroll: true }); box.scrollLeft = box.scrollWidth * (getComputedStyle(box).direction === 'rtl' ? -1 : 1); };
    box.addEventListener('click', e => { const li = e.target.closest('li'); if (li) pick(li, true); });
    box.addEventListener('keydown', e => { const li = e.target.closest('li'); if (!li || e.ctrlKey || e.metaKey || e.altKey) return; const u = li.parentNode, all = $$('li', u), i = all.indexOf(li), at = $$('ul', box).indexOf(u), next = col(at + 1);
      const key = getComputedStyle(box).direction === 'rtl' && { ArrowLeft: 'ArrowRight', ArrowRight: 'ArrowLeft' }[e.key] || e.key;
        let to = { ArrowDown: all[i + 1] || li, ArrowUp: all[i - 1] || li, Home: all[0], End: all[all.length - 1], ArrowRight: li.ariaSelected !== 'true' ? li : next ? picked(next) || $('li', next) : li, ArrowLeft: at ? picked(col(at - 1)) : li, Enter: li, ' ': li }[key];
      if (!to && /^\S$/.test(e.key)) to = [...all.slice(i + 1), ...all.slice(0, i)].find(x => x.textContent.toLowerCase().startsWith(e.key.toLowerCase())); if (!to) return; e.preventDefault(); if (to !== li || li.ariaSelected !== 'true') pick(to, true); });
    add(tree, 'Studio'); pick($$('li', box)[2]); pick($$('li', col(1))[0]); box.scrollLeft = 0;
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      createElement: tag => document.createElement(tag)
    }
  ];
}

class KuiColumnview extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-columnview')) customElements.define('kui-columnview', KuiColumnview);
}
