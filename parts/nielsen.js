// Nielsen's 10 heuristics, from kindofui: https://kindofui.vercel.app/patterns/nielsen
// SPDX-License-Identifier: MIT-0
// Use it as <kui-nielsen></kui-nielsen>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-nh"><ol>
    <li><b>Visibility of system status</b>Keep people informed</li><li><b>Match the real world</b>Use their words</li>
    <li><b>User control and freedom</b>Easy undo and exit</li><li><b>Consistency and standards</b>Same thing, same look</li>
    <li><b>Error prevention</b>Stop mistakes early</li><li><b>Recognition over recall</b>Show options, don't make them remember</li>
    <li><b>Flexibility and efficiency</b>Shortcuts for experts</li><li><b>Minimalist design</b>Only what's needed</li>
    <li><b>Help users recover from errors</b>Plain-language fixes</li><li><b>Help and documentation</b>Easy to search</li>
  </ol></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-nh :where(ol, li, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-nh, .s-nh *, .s-nh *::before, .s-nh *::after { box-sizing: border-box; }
.s-nh { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-nh button { font: inherit; cursor: pointer; }
.s-nh { overflow-wrap: anywhere; background: #fff; color: #1f2430; padding: 9px; font-size: 10px; container-type: inline-size; }
.s-nh ol { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 4px; counter-reset: h; }
.s-nh li { counter-increment: h; background: #f7f8fa; border-radius: 6px; padding: 3px 6px 3px 21px; position: relative; display: grid; align-content: center; color: #666; line-height: 1.2; }
.s-nh li::before { content: counter(h); position: absolute; left: 6px; top: 3px; font: 700 11px var(--mono); color: #3557e0; }
.s-nh li b { color: #1f2430; font-size: 11px; }
@container (max-width:300px) {
  .s-nh li { font-size: 0; line-height: 0; padding-block: 4px; }
  .s-nh li b { font-size: 10.5px; line-height: 1.2; }
  .s-nh li::before { top: 4px; }
}
`;

class KuiNielsen extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-nielsen')) customElements.define('kui-nielsen', KuiNielsen);
}
