// Flat design, from kindofui: https://kindofui.suryapratik.dev/patterns/flat
// SPDX-License-Identifier: MIT-0
// Use it as <kui-flat></kui-flat>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-flat">
    <div class="w2 h2" style="background:#1976d2"><i>✉︎</i><span>Mail · 3 new</span></div>
    <div style="background:#fb8c00;color:#151821"><i>☀︎</i><span>31°</span></div>
    <div style="background:#2e7d32"><i>♫</i><span>Music</span></div>
    <div class="w2" style="background:#8e24aa"><i>◷</i><span>Meeting at 10:30</span></div>
    <div style="background:#d32f2f"><i>⌂</i><span>Home</span></div>
    <div style="background:#00796b"><i>✎</i><span>Notes</span></div>
    <div class="w2" style="background:#3949ab"><i>☷</i><span>Calendar</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-flat :where(i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-flat, .s-flat *, .s-flat *::before, .s-flat *::after { box-sizing: border-box; }
.s-flat { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-flat button { font: inherit; cursor: pointer; }
.s-flat { background: #263238; padding: 12px; display: grid; grid-template-columns: repeat(4,1fr); grid-template-rows: repeat(3,1fr); gap: 6px; color: #fff; font-family: "Segoe UI",system-ui,sans-serif; }
.s-flat div { padding: 8px; display: flex; flex-direction: column; justify-content: space-between; font-size: 11px; }
.s-flat i { font-style: normal; font-size: 22px; line-height: 1; }
.s-flat .w2 { grid-column: span 2; }
.s-flat .h2 { grid-row: span 2; }
`;

class KuiFlat extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-flat')) customElements.define('kui-flat', KuiFlat);
}
