// ASCII / dithering, from kindofui: https://kindofui.suryapratik.dev/patterns/ascii
// SPDX-License-Identifier: MIT-0
// Use it as <kui-ascii></kui-ascii>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-asc">
<pre role="img" aria-label="ASCII art of a sun over mountains">     \\   |   /
   --  .---.  --
      (     )
   --  '---'  --
     /   |   \\
        /\\
   /\\  /  \\  /\\
  /  \\/    \\/  \\
 /    \\     \\   \\
</pre>
    <div class="dth" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    <span class="bar3">LOADING [######----] 62%</span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-asc :where(pre, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-asc, .s-asc *, .s-asc *::before, .s-asc *::after { box-sizing: border-box; }
.s-asc { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-asc button { font: inherit; cursor: pointer; }
.s-asc { background: #0b0b0b; color: #d4d4d4; font: 11px/1.15 var(--mono); display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr auto; gap: 12px; padding: 16px; align-items: center; }
.s-asc pre { margin: 0; color: #9cff8f; font: inherit; overflow: auto; }
.s-asc .dth { display: grid; height: 150px; border: 1px solid #333; }
.s-asc .dth i:nth-child(1) { background: #d4d4d4; }
.s-asc .dth i:nth-child(2) { background: repeating-conic-gradient(#d4d4d4 0 25%,#0b0b0b 0 50%) 0 0/4px 4px; }
.s-asc .dth i:nth-child(3) { background: radial-gradient(#d4d4d4 1px,transparent 1.3px) 0 0/4px 4px; }
.s-asc .dth i:nth-child(4) { background: radial-gradient(#d4d4d4 .9px,transparent 1.1px) 0 0/6px 6px; }
.s-asc .dth i:nth-child(5) { background: #0b0b0b; }
.s-asc .bar3 { grid-column: 1/-1; color: #9cff8f; }
`;

class KuiAscii extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-ascii')) customElements.define('kui-ascii', KuiAscii);
}
