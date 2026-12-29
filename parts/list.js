// List and divider, from kindofui: https://kindofui.suryapratik.dev/patterns/list
// SPDX-License-Identifier: MIT-0
// Use it as <kui-list></kui-list>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-lst">
    <div class="hd"><b>Your week</b><label><input type="checkbox">Line after each item</label></div>
    <div class="sc" tabindex="0" role="region" aria-label="Your week">
      <b class="d" id="ls-1">Today</b>
      <ul aria-labelledby="ls-1"><li><time>9:30</time><span>Van service</span></li><li><time>13:00</time><span>Lunch with Imran and the new tenants from the second floor<small>Udupi Corner</small></span></li><li><time>18:15</time><span>Swimming class</span></li></ul>
      <hr>
      <b class="d" id="ls-2">Tomorrow</b>
      <p>Nothing planned.</p>
      <hr>
      <b class="d" id="ls-3">Friday</b>
      <ul aria-labelledby="ls-3"><li><time>10:00</time><span>Dentist<small>Bring the X-ray</small></span></li></ul>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-lst :where(input, label, p, ul, li, b, small, hr) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-lst, .s-lst *, .s-lst *::before, .s-lst *::after { box-sizing: border-box; }
.s-lst { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-lst button { font: inherit; cursor: pointer; }
.s-lst { background: #fdfcfa; color: #26241f; font-size: 14px; display: grid; grid-template-rows: auto 1fr; }
.s-lst .hd { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 18px 8px; }
.s-lst .hd b { font-size: 17px; }
.s-lst .hd label { display: flex; align-items: center; gap: 6px; min-height: 24px; font-size: 12.5px; cursor: pointer; }
.s-lst .hd input { width: 15px; height: 15px; margin: 0; }
.s-lst .sc { min-height: 0; overflow-y: auto; padding: 2px 18px 12px; }
.s-lst .sc:focus-visible { outline-offset: -3px; }
.s-lst .d { display: block; font-size: 13px; color: #6d5a2a; }
.s-lst ul { list-style: none; margin: 0; padding: 0; }
.s-lst li { margin: 0; display: grid; grid-template-columns: 52px 1fr; padding: 3px 0; line-height: 1.35715em; }
.s-lst.lines li { padding: 5px 0; }
.s-lst.lines li:not(:last-child) { border-bottom: 1px solid #cfc8b8; }
.s-lst time { color: #5f5a4f; font-variant-numeric: tabular-nums; }
.s-lst small { display: block; font-size: 12px; line-height: 1.33334em; color: #5f5a4f; }
.s-lst hr { height: 0; border: 0; border-top: 1px solid #cfc8b8; margin: 8px 0; }
.s-lst .sc p { margin: 2px 0; color: #5f5a4f; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-lst:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-lst[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-labelledby]').forEach(el => {
    for (const name of ['id', 'aria-labelledby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // list and divider: the tick box adds a line after each item, to compare
  (() => { const s = demo; $('input', s).addEventListener('change', e => s.classList.toggle('lines', e.target.checked)); })();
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

class KuiList extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-list')) customElements.define('kui-list', KuiList);
}
