// Organic / biophilic, from kindofui: https://kindofui.suryapratik.dev/patterns/organic
// SPDX-License-Identifier: MIT-0
// Use it as <kui-organic></kui-organic>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-org">
    <div class="blob"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 92 C50 62 50 40 50 14" stroke="#2f5d3a" stroke-width="3" fill="none"></path><path d="M50 56 C30 51 20 36 22 22 C38 24 48 38 50 56Z" fill="#3e7c4f"></path><path d="M50 42 C68 38 78 24 76 12 C60 14 52 26 50 42Z" fill="#4f9461"></path><path d="M50 72 C70 70 82 58 82 46 C66 46 54 56 50 72Z" fill="#3e7c4f"></path></svg></div>
    <div><small>Indoor plants</small><h4>Monstera Deliciosa</h4><p>Loves bright, indirect light. Water once a week.</p><span class="row"><b>₹1,249</b><button>Add to basket</button></span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree, DM Serif Display */
/* the tag styles of your page do not change this demo */
.s-org :where(button, h4, p, b, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-org, .s-org *, .s-org *::before, .s-org *::after { box-sizing: border-box; }
.s-org { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-org button { font: inherit; cursor: pointer; }
.s-org { background: #f1efe4; color: #2f3e2c; display: flex; flex-wrap: wrap; align-items: center; gap: 0 16px; padding: 0 20px; }
.s-org > div + div { flex: 1 1 8em; min-width: 0; }
.s-org .blob { width: 130px; height: 150px; background: #c9d8b6; border-radius: 63% 37% 54% 46%/55% 48% 52% 45%; display: grid; place-items: center; animation: morph 8s ease-in-out infinite; max-width: 100%; }
.s-org .blob svg { width: 90px; height: 90px; }
.s-org small { font: 600 10px var(--body); letter-spacing: .14em; text-transform: uppercase; color: #62724c; }
.s-org h4 { font: 400 24px/1.05 "DM Serif Display",Georgia,serif; margin: 4px 0 6px; }
.s-org p { margin: 0 0 12px; font-size: 12px; color: #5b6650; }
.s-org .row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
.s-org button { border: 0; background: #b55f2d; color: #fff; border-radius: 999px; padding: 8px 14px; font-weight: 600; }
@keyframes morph {
  50%{border-radius:40% 60% 38% 62%/60% 40% 58% 42%}
}
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-org, .s-org *, .s-org *::before, .s-org *::after { animation: none !important; transition: none !important; }
}
`;

class KuiOrganic extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-organic')) customElements.define('kui-organic', KuiOrganic);
}
