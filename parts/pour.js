// WCAG POUR principles, from kindofui: https://kindofui.suryapratik.dev/patterns/pour
// SPDX-License-Identifier: MIT-0
// Use it as <kui-pour></kui-pour>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-pour">
    <div><b>P</b><strong>Perceivable</strong><span>Text alternatives, captions, enough contrast</span></div>
    <div><b>O</b><strong>Operable</strong><span>Works with a keyboard, enough time, nothing that flashes</span></div>
    <div><b>U</b><strong>Understandable</strong><span>Clear words, predictable behaviour, helpful errors</span></div>
    <div><b>R</b><strong>Robust</strong><span>Clean markup that works with assistive technology</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-pour :where(b, strong) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-pour, .s-pour *, .s-pour *::before, .s-pour *::after { box-sizing: border-box; }
.s-pour { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-pour button { font: inherit; cursor: pointer; }
.s-pour { background: #fff; color: #1f2430; display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 8px; padding: 14px; font-size: 11px; }
.s-pour > div { border-radius: 10px; padding: 12px; display: grid; gap: 4px; align-content: start; }
.s-pour > div:nth-child(1) { background: #eff6ff; }
.s-pour > div:nth-child(2) { background: #f0fdf4; }
.s-pour > div:nth-child(3) { background: #fefce8; }
.s-pour > div:nth-child(4) { background: #fdf2f8; }
.s-pour b { font: 800 26px/1 var(--display); color: #3557e0; }
.s-pour { overflow-wrap: anywhere; container-type: inline-size; }
@container (max-width:270px) {
  .s-pour > div { grid-column: 1/-1; }
}
.s-pour strong { font-size: 13px; }
.s-pour span { color: #555; line-height: 1.4; }
`;

class KuiPour extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-pour')) customElements.define('kui-pour', KuiPour);
}
