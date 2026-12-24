// Memphis, from kindofui: https://kindofui.vercel.app/patterns/memphis
// SPDX-License-Identifier: MIT-0
// Use it as <kui-memphis></kui-memphis>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-memphis">
    <svg viewBox="0 0 400 290" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M20 60 q15 -20 30 0 t30 0 t30 0 t30 0" fill="none" stroke="#ff5c8a" stroke-width="6" stroke-linecap="round"></path>
      <polygon points="320,30 360,95 280,95" fill="#3ec1d3"></polygon>
      <circle cx="70" cy="220" r="34" fill="#ffd23f"></circle>
      <rect x="300" y="190" width="60" height="60" fill="none" stroke="#111" stroke-width="5" transform="rotate(20 330 220)"></rect>
      <path d="M150 260 l20 -20 l20 20 l20 -20 l20 20" fill="none" stroke="#6a4cff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"></path>
      <rect x="230" y="20" width="10" height="60" fill="#111" transform="rotate(35 235 50)"></rect>
    </svg>
    <div class="box"><h4 role="none">Party Mode</h4><p>Fri 14 Nov · Doors 8 PM</p></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, Figtree */
/* the tag styles of your page do not change this demo */
.s-memphis :where(h4, p) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-memphis, .s-memphis *, .s-memphis *::before, .s-memphis *::after { box-sizing: border-box; }
.s-memphis { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-memphis button { font: inherit; cursor: pointer; }
.s-memphis { background: #fff4e6; display: grid; place-items: center; color: #111; background-image: radial-gradient(#111 1.2px,transparent 1.4px); background-size: 16px 16px; }
.s-memphis svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.s-memphis .box { position: relative; background: #fff; border: 3px solid #111; padding: 14px 22px; text-align: center; transform: rotate(-3deg); box-shadow: 8px 8px 0 #ff5c8a; }
.s-memphis h4 { font: 800 28px/1 var(--display); margin: 0; }
.s-memphis p { margin: 4px 0 0; font: 600 12px var(--body); }
`;

class KuiMemphis extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-memphis')) customElements.define('kui-memphis', KuiMemphis);
}
