// List builder, from kindofui: https://kindofui.suryapratik.dev/patterns/listbuilder
// SPDX-License-Identifier: MIT-0
// Use it as <kui-listbuilder></kui-listbuilder>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-lbd">
    <div class="c"><b id="lbd-a">Available columns</b>
      <ul role="listbox" aria-multiselectable="true" aria-labelledby="lbd-a"><li role="option" aria-selected="true">Discount</li><li role="option" aria-selected="false">Margin</li><li role="option" aria-selected="false">Region</li><li role="option" aria-selected="false">Returned items</li><li role="option" aria-selected="false">Sales person</li></ul>
      <div class="b"><button type="button" class="add">Add</button></div></div>
    <div class="c"><b id="lbd-b">In your report</b>
      <ul role="listbox" aria-multiselectable="true" aria-labelledby="lbd-b"><li role="option" aria-selected="false">Date</li><li role="option" aria-selected="false">Order number</li><li role="option" aria-selected="false">Customer</li><li role="option" aria-selected="false">Total</li></ul>
      <div class="b"><button type="button" class="rem">Remove</button><button type="button" class="up">Up</button><button type="button" class="dn">Down</button></div></div>
    <p class="st" role="status">4 columns in your report</p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-lbd :where(button, p, ul, li, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-lbd, .s-lbd *, .s-lbd *::before, .s-lbd *::after { box-sizing: border-box; }
.s-lbd { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-lbd button { font: inherit; cursor: pointer; }
.s-lbd,.s-bsh,.s-ash,.s-ban,.s-pq,.s-spl,.s-spsh,.s-anc,.s-cvw,.s-onep { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
.s-lbd button,.s-bsh .op,.s-bsh .cl,.s-spl .tb button,.s-spsh button,.s-ban .f button,.s-ban .nt { border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: #1f2430; font: 600 12.5px var(--body); min-height: 32px; padding: 3px 11px; cursor: pointer; }
.s-lbd button:hover,.s-bsh .op:hover,.s-bsh .cl:hover,.s-spl .tb button:hover,.s-spsh button:hover,.s-ban .f button:hover,.s-ban .nt:hover { background: #eef1f6; }
.s-lbd { padding: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px 14px; align-content: start; }
.s-lbd .c { display: grid; grid-template-rows: auto 1fr auto; gap: 6px; min-width: 0; }
.s-lbd ul { list-style: none; margin: 0; padding: 3px; min-height: 170px; border: 1px solid #868e9c; border-radius: 8px; }
.s-lbd li { padding: 5px 8px; border-radius: 5px; cursor: pointer; }
.s-lbd li+li { margin-top: 1px; }
.s-lbd li[aria-selected="true"] { background: #1f2430; color: #fff; }
.s-lbd li:focus-visible { outline-offset: 0; box-shadow: 0 0 0 2px #fff; }
.s-lbd .b { display: flex; flex-wrap: wrap; gap: 6px; }
.s-lbd button[aria-disabled="true"] { border-color: #c3c9d5; color: #6b7383; background: #fff; cursor: default; }
.s-lbd .st { grid-column: 1/-1; margin: 0; color: #475063; }
@media (hover:hover) {
  .s-lbd li:not([aria-selected="true"]):hover { background: #eef1f6; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-lbd:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-lbd[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-labelledby]').forEach(el => {
    for (const name of ['id', 'aria-labelledby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); return el; };

  // list builder: two lists that hold many chosen items; the buttons move them, and the chosen ones stay chosen in the new place
  (() => { const s = demo; const lists = $$('ul', s), say = $('.st', s), items = l => $$('li', l), on = l => items(l).filter(x => x.ariaSelected === 'true'), many = n => n + (n === 1 ? ' column' : ' columns');
    const stop = (l, li) => items(l).forEach(x => { x.tabIndex = x === li ? 0 : -1; });
    const paint = () => { const [a, b] = lists.map(on), all = items(lists[1]), no = { add: !a.length, rem: !b.length, up: !b.length || all[0] === b[0] && all[b.length - 1] === b[b.length - 1], dn: !b.length || all[all.length - 1] === b[b.length - 1] && all[all.length - b.length] === b[0] }; for (const k in no) $('.' + k, s).setAttribute('aria-disabled', no[k]);
      lists.forEach(l => { if (!items(l).some(x => x.tabIndex === 0) && items(l)[0]) stop(l, items(l)[0]); }); };
    const flip = li => { li.setAttribute('aria-selected', li.ariaSelected !== 'true'); stop(li.parentNode, li); paint(); };
    lists.forEach(l => { l.addEventListener('click', e => { const li = e.target.closest('li'); if (li) { flip(li); li.focus(); } });
      l.addEventListener('keydown', e => { const all = items(l), i = all.indexOf(e.target.closest('li')); if (i < 0 || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === ' ') { e.preventDefault(); return flip(all[i]); }
        const n = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: all.length - 1 }[e.key], to = n !== undefined ? all[n] || all[i] : /^\S$/.test(e.key) && [...all.slice(i + 1), ...all.slice(0, i)].find(x => x.textContent.toLowerCase().startsWith(e.key.toLowerCase())); if (to) { e.preventDefault(); stop(l, to); to.focus(); } }); });
    const order = lists.flatMap(items);
      const move = (a, b, word) => { const m = on(a); items(b).forEach(x => x.setAttribute('aria-selected', 'false')); b.append(...m); if (b === lists[0]) b.append(...items(b).sort((x, y) => order.indexOf(x) - order.indexOf(y)));   /* back to the old place */
        m.forEach(x => { x.tabIndex = -1; }); if (m[0]) stop(b, m[0]); say.textContent = `${many(m.length)} ${word}. ${many(items(b === lists[1] ? b : a).length)} in your report`; };
    const step = d => { const all = items(lists[1]), m = on(lists[1]); (d < 0 ? m : m.reverse()).forEach(x => { const y = d < 0 ? x.previousElementSibling : x.nextElementSibling; if (y && y.ariaSelected !== 'true') d < 0 ? y.before(x) : y.after(x); }); const f = on(lists[1])[0]; say.textContent = `${f.textContent} is now number ${items(lists[1]).indexOf(f) + 1} of ${all.length}`; };
    const act = { add: x => move(lists[0], lists[1], 'added'), rem: x => move(lists[1], lists[0], 'removed'), up: () => step(-1), dn: () => step(1) };
    for (const k in act) $('.' + k, s).addEventListener('click', e => { if (e.detail > 1 && act[k].length) return; if (e.currentTarget.ariaDisabled === 'true') { say.textContent = k === 'add' || k === 'rem' || !on(lists[1]).length ? `Choose a column in the ${k === 'add' ? 'first' : 'second'} list.` : 'It cannot go further.'; return; } act[k](); paint(); }); paint();
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    }
  ];
}

class KuiListbuilder extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-listbuilder')) customElements.define('kui-listbuilder', KuiListbuilder);
}
