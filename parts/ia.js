// Information architecture (sitemap), from kindofui: https://kindofui.suryapratik.dev/patterns/ia
// SPDX-License-Identifier: MIT-0
// Use it as <kui-ia></kui-ia>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-ia"><div class="tree"><span class="nd r">Home</span><div class="lv">
    <div class="br"><span class="nd">Shop</span><span class="lf">Men</span><span class="lf">Women</span><span class="lf">Kids</span></div>
    <div class="br"><span class="nd">Help</span><span class="lf">Orders</span><span class="lf">Returns</span><span class="lf">Contact</span></div>
    <div class="br"><span class="nd">Account</span><span class="lf">Profile</span><span class="lf">Addresses</span><span class="lf">Wishlist</span></div>
  </div></div></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* base styles the site gives every demo (scoped to this demo) */
.s-ia, .s-ia *, .s-ia *::before, .s-ia *::after { box-sizing: border-box; }
.s-ia { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-ia button { font: inherit; cursor: pointer; }
.s-ia { background: #fff; color: #1f2430; padding: 16px; font-size: 11px; display: grid; place-items: center; }
.s-ia .tree { display: grid; justify-items: center; gap: 20px; width: 100%; }
.s-ia .nd { background: #1f2430; color: #fff; border-radius: 6px; padding: 6px 12px; font-weight: 600; position: relative; }
.s-ia .nd.r { background: #3557e0; }
.s-ia .nd.r::after { content: ""; position: absolute; left: 50%; top: 100%; height: 10px; border-left: 1.5px solid #cbd5e1; }
.s-ia .lv { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; width: 100%; position: relative; }
.s-ia .lv::before { content: ""; position: absolute; top: -10px; left: 16.6%; right: 16.6%; border-top: 1.5px solid #cbd5e1; }
.s-ia .br { display: grid; justify-items: center; gap: 6px; position: relative; }
.s-ia .br::before { content: ""; position: absolute; top: -10px; left: 50%; height: 10px; border-left: 1.5px solid #cbd5e1; }
.s-ia .br .nd { margin-bottom: 4px; }
.s-ia .lf { background: #f3f4f7; border: 1px solid #e3e6ec; border-radius: 5px; padding: 4px 6px; width: 100%; max-width: 90px; text-align: center; }
`;

class KuiIa extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-ia')) customElements.define('kui-ia', KuiIa);
}
