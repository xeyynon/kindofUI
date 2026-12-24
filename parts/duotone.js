// Duotone, from kindofui: https://kindofui.vercel.app/patterns/duotone
// SPDX-License-Identifier: MIT-0
// Use it as <kui-duotone></kui-duotone>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-duo"><span class="ph"></span><span class="o1"></span><span class="o2"></span><div class="tx"><small>YOUR 2026</small><h4 role="none">412 hours<br>of music</h4></div></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-duo :where(h4, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-duo, .s-duo *, .s-duo *::before, .s-duo *::after { box-sizing: border-box; }
.s-duo { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-duo button { font: inherit; cursor: pointer; }
.s-duo { isolation: isolate; color: #fff; display: grid; align-content: end; padding: 18px; }
.s-duo .ph { position: absolute; inset: 0; background: radial-gradient(circle at 62% 32%,#eee 0 13%,transparent 13.5%),radial-gradient(ellipse 34% 30% at 62% 78%,#ccc 0 99%,transparent 100%),radial-gradient(circle at 30% 20%,#999,#222 70%); filter: grayscale(1) contrast(1.2); }
.s-duo .o1 { position: absolute; inset: 0; background: #2b0a6b; mix-blend-mode: lighten; }
.s-duo .o2 { position: absolute; inset: 0; background: #ff4f8b; mix-blend-mode: multiply; }
.s-duo .tx { position: relative; z-index: 1; }
.s-duo small { font: 700 10px var(--mono); letter-spacing: .2em; }
.s-duo h4 { margin: 4px 0 0; font: 800 30px/1 var(--display); }
`;

class KuiDuotone extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-duotone')) customElements.define('kui-duotone', KuiDuotone);
}
