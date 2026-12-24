// Miller's law (chunking), from kindofui: https://kindofui.vercel.app/patterns/miller
// SPDX-License-Identifier: MIT-0
// Use it as <kui-miller></kui-miller>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "Chunked". "One long string" shows the mistake: do not copy it. -->
<div class="stage s-miller"><div class="vs2">
    <div><span class="lb2 b">One long string</span><code>9876543210</code><code>4821000012345678</code><code>ABCD0001234</code><small>Hard to read back or check</small></div>
    <div><span class="lb2 g">Chunked</span><code>98765 43210</code><code>4821 0000 1234 5678</code><code>ABCD 0001 234</code><small>Small groups are easy to hold in memory</small></div>
  </div></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-miller :where(code, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-miller, .s-miller *, .s-miller *::before, .s-miller *::after { box-sizing: border-box; }
.s-miller { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-miller button { font: inherit; cursor: pointer; }
.vs2 { display: grid; grid-template-columns: 1fr 1fr; min-height: 100%; font-size: 11px; color: #1f2430; }
.vs2 > div { padding: 10px 12px; display: grid; gap: 8px; align-content: start; position: relative; min-width: 0; }
.vs2 > div:first-child { background: #fff; border-right: 1px solid #e5e7eb; }
.vs2 > div:last-child { background: #fafafa; }
.vs2 .lb2 { font: 700 10px var(--mono); letter-spacing: .06em; text-transform: uppercase; }
.vs2 .lb2.b { color: #b42318; }
.vs2 .lb2.g { color: #067647; }
.s-miller .vs2 > div { align-content: center; }
.s-miller code { font: 600 14px var(--mono); background: #fff; border: 1px solid #eee; border-radius: 6px; padding: 8px; overflow-wrap: anywhere; }
.s-miller small { color: #666; font-size: 10px; }
`;

class KuiMiller extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-miller')) customElements.define('kui-miller', KuiMiller);
}
