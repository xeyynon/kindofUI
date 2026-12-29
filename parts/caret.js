// Text cursor (caret), from kindofui: https://kindofui.suryapratik.dev/patterns/caret
// SPDX-License-Identifier: MIT-0
// Use it as <kui-caret></kui-caret>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-caret">
    <div class="k"><span class="w">Hello<i class="bar"></i></span><small>Line: between letters</small></div>
    <div class="k"><span class="w m">Hell<i class="blk">o</i></span><small>Block: on a letter</small></div>
    <label class="fld">Real field with a blue caret<input value="Type here" autocomplete="off"></label>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Figtree, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-caret :where(input, label, i, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-caret, .s-caret *, .s-caret *::before, .s-caret *::after { box-sizing: border-box; }
.s-caret { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-caret button { font: inherit; cursor: pointer; }
.s-caret { background: #fff; color: #1f2430; padding: 18px; display: grid; grid-template-columns: repeat(auto-fit,minmax(max(7.5em,(100% - 12px)/2),1fr)); gap: 12px; align-content: safe center; font-size: 12px; }
.s-caret .k { display: grid; gap: 8px; justify-items: center; padding: 20px 6px; border: 1px solid #d6dae1; border-radius: 8px; }
.s-caret .w { font: 500 30px/1.2 var(--body); white-space: nowrap; }
.s-caret .w.m { font: 500 27px/1.33334em var(--mono); }
.s-caret i { font-style: normal; animation: ct-blink 1.1s steps(1) infinite; }
.s-caret .bar { display: inline-block; width: 2px; height: 34px; margin-left: 2px; background: #1f2430; vertical-align: -6px; }
.s-caret .blk { background: #1f2430; color: #fff; animation-name: ct-block; }
.s-caret small { color: #5b6475; font-size: 12px; text-align: center; }
.s-caret .fld { grid-column: 1/-1; display: grid; gap: 5px; }
.s-caret label { font-weight: 600; }
.s-caret input { width: 100%; height: 42px; border: 1px solid #868e9c; border-radius: 8px; padding: 0 12px; background: #fff; color: #1f2430; font: 16px var(--body); caret-color: #1d4ed8; }
@media (prefers-reduced-motion:reduce) {
  .s-caret i { animation: none; }
}
@keyframes ct-blink {
  50%{opacity:0}
}
@keyframes ct-block {
  50%{background:none;color:#1f2430}
}
`;

class KuiCaret extends (globalThis.HTMLElement || class {}) {
  #life = null;
  connectedCallback() {
    if (this.#life) return;   // it was only moved
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), { signal } = this.#life = new AbortController();
    root.innerHTML = '<style>' + css + '</style>' + html;
  }
  disconnectedCallback() {
    queueMicrotask(() => { if (!this.isConnected && this.#life) { this.#life.abort(); this.#life = null; } });
  }
}
if (globalThis.customElements && !customElements.get('kui-caret')) customElements.define('kui-caret', KuiCaret);
}
