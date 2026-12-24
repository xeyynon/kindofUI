// Von Restorff effect, from kindofui: https://kindofui.vercel.app/patterns/vonrestorff
// SPDX-License-Identifier: MIT-0
// Use it as <kui-vonrestorff></kui-vonrestorff>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "One stands out". "All the same" shows the mistake: do not copy it. -->
<div class="stage s-vr"><div class="vs2">
    <div><span class="lb2 b">All the same</span><div class="pl"><span>Basic <b>₹199</b></span><span>Plus <b>₹499</b></span><span>Pro <b>₹999</b></span></div></div>
    <div><span class="lb2 g">One stands out</span><div class="pl"><span>Basic <b>₹199</b></span><span class="hl">Plus <em>Best value</em><b>₹499</b></span><span>Pro <b>₹999</b></span></div></div>
  </div></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-vr :where(b, em) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-vr, .s-vr *, .s-vr *::before, .s-vr *::after { box-sizing: border-box; }
.s-vr { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-vr button { font: inherit; cursor: pointer; }
.vs2 { display: grid; grid-template-columns: 1fr 1fr; min-height: 100%; font-size: 11px; color: #1f2430; }
.vs2 > div { padding: 10px 12px; display: grid; gap: 8px; align-content: start; position: relative; min-width: 0; }
.vs2 > div:first-child { background: #fff; border-right: 1px solid #e5e7eb; }
.vs2 > div:last-child { background: #fafafa; }
.vs2 .lb2 { font: 700 10px var(--mono); letter-spacing: .06em; text-transform: uppercase; }
.vs2 .lb2.b { color: #b42318; }
.vs2 .lb2.g { color: #067647; }
.s-vr .vs2 > div { align-content: safe center; }
.s-vr .pl { display: grid; gap: 6px; }
.s-vr .pl span { background: #fff; border: 1px solid #e3e6ec; border-radius: 6px; padding: 9px 10px; font-weight: 600; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 4px; }
.s-vr .pl .hl { background: #3557e0; color: #fff; border-color: #3557e0; transform: scale(1.05); box-shadow: 0 6px 14px rgba(53,87,224,.3); }
.s-vr .pl em { font-style: normal; font-size: 9px; background: #fff; color: #3557e0; border-radius: 999px; padding: 1px 6px; white-space: nowrap; }
`;

class KuiVonrestorff extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-vonrestorff')) customElements.define('kui-vonrestorff', KuiVonrestorff);
}
