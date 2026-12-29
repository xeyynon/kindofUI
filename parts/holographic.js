// Holographic / iridescent, from kindofui: https://kindofui.suryapratik.dev/patterns/holographic
// SPDX-License-Identifier: MIT-0
// Use it as <kui-holographic></kui-holographic>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-holo"><div class="cd"><span>MEMBER · 2026</span><b>GOLD PASS</b><span class="nm">ADITI RAO <em>Nº 004821</em></span></div></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-holo :where(b, em) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-holo, .s-holo *, .s-holo *::before, .s-holo *::after { box-sizing: border-box; }
.s-holo { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-holo button { font: inherit; cursor: pointer; }
.s-holo { background: #e9e7f5; display: grid; place-items: safe center; color: #3a2f5c; }
.s-holo .cd { overflow-wrap: anywhere; width: 230px; min-height: 144px; border-radius: 14px; padding: 16px; display: flex; flex-direction: column; justify-content: space-between; position: relative; overflow: hidden; background: linear-gradient(115deg,#ffd6e8,#c1f0ff,#e2ffd1,#fff1b8,#e3d1ff,#ffd6e8); background-size: 300% 300%; animation: holo 6s ease-in-out infinite; box-shadow: 0 14px 30px rgba(80,60,140,.25); font: 600 11px var(--mono); color: #3a2f5c; }
.s-holo .cd::after { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(115deg,transparent 0 7px,rgba(255,255,255,.45) 7px 9px); mix-blend-mode: overlay; pointer-events: none; }
.s-holo b { font: 800 24px var(--display); letter-spacing: .04em; }
.s-holo .nm { display: flex; flex-wrap: wrap; justify-content: space-between; }
.s-holo em { font-style: normal; white-space: nowrap; }
@keyframes holo {
  50%{background-position:100% 50%}
}
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-holo, .s-holo *, .s-holo *::before, .s-holo *::after { animation: none !important; transition: none !important; }
}
`;

class KuiHolographic extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-holographic')) customElements.define('kui-holographic', KuiHolographic);
}
