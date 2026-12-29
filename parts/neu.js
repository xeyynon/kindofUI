// Neumorphism, from kindofui: https://kindofui.suryapratik.dev/patterns/neu
// SPDX-License-Identifier: MIT-0
// Use it as <kui-neu></kui-neu>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-neu">
    <div class="knob"><div>72%</div></div>
    <div class="col">
      <button class="nb" aria-pressed="true" data-toggle>Bass boost</button>
      <button class="nb" aria-pressed="false" data-toggle>Night mode</button>
      <button class="nb" aria-pressed="false" data-toggle>Shuffle</button>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-neu :where(button) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-neu, .s-neu *, .s-neu *::before, .s-neu *::after { box-sizing: border-box; }
.s-neu { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-neu button { font: inherit; cursor: pointer; }
.s-neu { background: #e2e7ee; display: flex; align-items: center; justify-content: center; gap: 28px; flex-wrap: wrap; color: #5e6878; padding: 12px; }
.s-neu .knob { width: 110px; height: 110px; border-radius: 50%; box-shadow: 9px 9px 18px #bec4ce,-9px -9px 18px #fff; display: grid; place-items: center; }
.s-neu .knob div { width: 76px; height: 76px; border-radius: 50%; box-shadow: inset 6px 6px 12px #c3c9d3,inset -6px -6px 12px #fff; display: grid; place-items: center; font: 700 18px var(--body); }
.s-neu .col { display: grid; gap: 14px; }
.s-neu .nb { border: 0; background: #e2e7ee; color: #5e6878; min-width: 110px; min-height: 40px; border-radius: 12px; box-shadow: 6px 6px 12px #c3c9d3,-6px -6px 12px #fff; font-weight: 600; }
.s-neu .nb[aria-pressed="true"] { box-shadow: inset 5px 5px 10px #c3c9d3,inset -5px -5px 10px #fff; color: #1a62d3; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-neu:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // generic toggles
  $$('[data-toggle]').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')));
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s)
    }
  ];
}

class KuiNeu extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-neu')) customElements.define('kui-neu', KuiNeu);
}
