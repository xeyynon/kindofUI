// 12-column grid, from kindofui: https://kindofui.suryapratik.dev/patterns/grid12
// SPDX-License-Identifier: MIT-0
// Use it as <kui-grid12></kui-grid12>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage wf s-g12">
    <div class="cols" id="g12-cols"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="g"><div class="bx" style="grid-column:span 12">span 12 · header</div><div class="bx" style="grid-column:span 8;height:80px">span 8 · main</div><div class="bx" style="grid-column:span 4">span 4 · side</div><div class="bx" style="grid-column:span 4">span 4</div><div class="bx" style="grid-column:span 4">span 4</div><div class="bx" style="grid-column:span 4">span 4</div><div class="bx" style="grid-column:span 6">span 6</div><div class="bx" style="grid-column:span 6">span 6</div><div class="bx" style="grid-column:span 3">3</div><div class="bx" style="grid-column:span 3">3</div><div class="bx" style="grid-column:span 3">3</div><div class="bx" style="grid-column:span 3">3</div></div>
    <button class="tgl" id="g12-btn">Hide columns</button>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-g12 :where(button, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-g12, .s-g12 *, .s-g12 *::before, .s-g12 *::after { box-sizing: border-box; }
.s-g12 { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-g12 button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.wf { background: #f3f4f7; color: #2b3040; }
.bx { background: #fff; border: 1px solid #dfe3ea; border-radius: 6px; }
.s-g12 { padding: 14px; }
.s-g12 .cols,.s-g12 .g { display: grid; grid-template-columns: repeat(12,1fr); gap: 8px; }
.s-g12 .cols { position: absolute; inset: 14px; pointer-events: none; z-index: 1; }
.s-g12 .cols i { background: rgba(229,72,77,.13); }
.s-g12 .g .bx { padding: 6px; font: 9px/1.2 var(--mono); min-height: 30px; min-width: 0; overflow-wrap: anywhere; }
.s-g12 .tgl { position: absolute; inset-inline-end: 12px; bottom: 10px; z-index: 2; border: 1px solid #d6dae1; background: #fff; border-radius: 6px; padding: 4px 10px; font-size: 11px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-g12:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-g12[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); return el; };

  /* ---------- Layouts ---------- */
  on('#g12-btn', 'click', e => { const c = $('#g12-cols'); c.hidden = !c.hidden; e.currentTarget.textContent = c.hidden ? 'Show columns' : 'Hide columns'; });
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

class KuiGrid12 extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-grid12')) customElements.define('kui-grid12', KuiGrid12);
}
