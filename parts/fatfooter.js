// Fat footer, from kindofui: https://kindofui.suryapratik.dev/patterns/fatfooter
// SPDX-License-Identifier: MIT-0
// Use it as <kui-fatfooter></kui-fatfooter>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-ff">
    <div class="cols5">
      <div class="brand"><b>Brewly</b><p>Fresh coffee, roasted in Pune every Monday.</p><form onsubmit="event.preventDefault()"><input id="ff-mail" placeholder="Email for offers" aria-label="Email for offers"><button>Join</button></form></div>
      <div><h5>Shop</h5><ul><li>Beans</li><li>Gear</li><li>Gift cards</li><li>Subscriptions</li></ul></div>
      <div><h5>Learn</h5><ul><li>Brew guides</li><li>Origins</li><li>Blog</li></ul></div>
      <div><h5>Help</h5><ul><li>Shipping</li><li>Returns</li><li>Contact</li></ul></div>
    </div>
    <div class="legal"><span>© 2026 Brewly</span><span>Privacy · Terms · Cookies</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-ff :where(button, input, form, h5, p, ul, li, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-ff, .s-ff *, .s-ff *::before, .s-ff *::after { box-sizing: border-box; }
.s-ff { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-ff button { font: inherit; cursor: pointer; }
.stage.s-dark,.stage.s-aur,.stage.s-neon,.stage.s-pix,.stage.s-deco,.stage.s-scrolly,.stage.s-ff { --ring: #8aa2ff; }
.s-ff { background: #111827; color: #9ca3af; padding: 16px; display: grid; grid-template-rows: 1fr auto; gap: 12px; font-size: 11px; container-type: inline-size; }
.s-ff .cols5 { display: grid; grid-template-columns: 1.6fr repeat(3,1fr); gap: 12px; }
.s-ff .cols5 > div { display: grid; grid-template-columns: minmax(0,1fr); align-content: start; gap: 5px; min-width: 0; }
@container (max-width:520px) {
  .s-ff .cols5 { grid-template-columns: repeat(3,minmax(0,1fr)); }
  .s-ff .brand { grid-column: 1/-1; }
}
.s-ff .brand b { color: #fff; font: 700 15px var(--display); }
.s-ff p { margin: 0 0 4px; }
.s-ff form { display: flex; gap: 4px; }
.s-ff input { flex: 1; min-width: 0; background: #1f2937; border: 1px solid #374151; border-radius: 5px; color: #fff; padding: 5px 7px; font-size: 11px; }
.s-ff form button { border: 0; background: #fbbf24; color: #111; border-radius: 5px; padding: 0 8px; font-weight: 700; font-size: 11px; }
.s-ff h5 { margin: 0 0 3px; color: #fff; font-size: 11px; }
.s-ff .legal { border-top: 1px solid #1f2937; padding-top: 8px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 4px; }
.s-ff ul { display: grid; gap: 5px; margin: 0; padding: 0; list-style: none; }
`;

class KuiFatfooter extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-fatfooter')) customElements.define('kui-fatfooter', KuiFatfooter);
}
