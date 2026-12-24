// Card layout, from kindofui: https://kindofui.vercel.app/patterns/cards
// SPDX-License-Identifier: MIT-0
// Use it as <kui-cards></kui-cards>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage wf s-cards">
    <div class="cd"><div class="im" style="background:linear-gradient(135deg,#fbbf24,#f97316)"></div><div class="tx"><b>Goa beach villa</b><span>★ 4.8</span><span class="pr">₹8,400 / night</span></div></div>
    <div class="cd"><div class="im" style="background:linear-gradient(135deg,#34d399,#0f766e)"></div><div class="tx"><b>Munnar tea estate</b><span>★ 4.9</span><span class="pr">₹5,200 / night</span></div></div>
    <div class="cd"><div class="im" style="background:linear-gradient(135deg,#93c5fd,#4f46e5)"></div><div class="tx"><b>Manali cabin</b><span>★ 4.7</span><span class="pr">₹3,900 / night</span></div></div>
    <div class="cd"><div class="im" style="background:linear-gradient(135deg,#fda4af,#be185d)"></div><div class="tx"><b>Jaipur haveli</b><span>★ 4.6</span><span class="pr">₹6,100 / night</span></div></div>
    <div class="cd"><div class="im" style="background:linear-gradient(135deg,#c4b5fd,#7c3aed)"></div><div class="tx"><b>Udaipur lake room</b><span>★ 4.9</span><span class="pr">₹7,300 / night</span></div></div>
    <div class="cd"><div class="im" style="background:linear-gradient(135deg,#fde68a,#ca8a04)"></div><div class="tx"><b>Rishikesh camp</b><span>★ 4.5</span><span class="pr">₹2,800 / night</span></div></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-cards :where(b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-cards, .s-cards *, .s-cards *::before, .s-cards *::after { box-sizing: border-box; }
.s-cards { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-cards button { font: inherit; cursor: pointer; }
.wf { background: #f3f4f7; color: #2b3040; }
.s-cards { padding: 10px 12px; display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 8px; align-content: safe center; container-type: inline-size; }
.s-cards .cd { background: #fff; border-radius: 10px; overflow: clip; box-shadow: 0 1px 3px rgba(0,0,0,.08); font-size: 11px; min-width: 0; }
.s-cards .im { aspect-ratio: 16/9; max-width: 100%; max-height: 64px; width: 100%; }
@container (max-width:420px) {
  .s-cards .im { aspect-ratio: 5/2; }
}
.s-cards .tx { padding: 6px 8px; display: grid; gap: 1px; }
.s-cards .tx b,.s-cards .tx span { min-width: 0; overflow-wrap: anywhere; }
.s-cards .pr { color: #555; }
@container (max-width:240px) {
  .s-cards .im { aspect-ratio: 4; }
  .s-cards .tx { padding: 4px 5px; }
}
`;

class KuiCards extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-cards')) customElements.define('kui-cards', KuiCards);
}
