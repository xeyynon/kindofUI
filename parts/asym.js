// Asymmetric / broken grid, from kindofui: https://kindofui.suryapratik.dev/patterns/asym
// SPDX-License-Identifier: MIT-0
// Use it as <kui-asym></kui-asym>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-asym">
    <span class="big">07</span>
    <div class="img"></div>
    <div class="txt"><b>Autumn<br>Collection</b><span>Raw linen, earth tones and loose cuts.</span></div>
    <span class="strip"></span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-asym :where(b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-asym, .s-asym *, .s-asym *::before, .s-asym *::after { box-sizing: border-box; }
.s-asym { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-asym button { font: inherit; cursor: pointer; }
.s-asym { background: #f0ede6; color: #1a1a1a; }
.s-asym .img { position: absolute; inset-inline-start: 8%; top: 12%; width: 46%; height: 68%; background: linear-gradient(150deg,#c2410c,#7c2d12); transform: rotate(-4deg); }
.s-asym .img:dir(rtl) { transform: rotate(4deg); }
.s-asym .txt { position: absolute; inset-inline-end: 6%; top: 30%; width: 52%; background: #fff; padding: 14px; box-shadow: 0 10px 30px rgba(0,0,0,.12); }
.s-asym .txt b { font: 800 24px/1 var(--display); display: block; margin-bottom: 6px; }
.s-asym .txt span { font-size: 11px; color: #555; }
.s-asym .big { position: absolute; inset-inline-end: 8%; top: 2%; font: 800 70px/1 var(--display); color: transparent; -webkit-text-stroke: 1.5px #1a1a1a; }
.s-asym .strip { position: absolute; inset-inline-start: 0; bottom: 12%; width: 60%; height: 12px; background: #1a1a1a; }
`;

class KuiAsym extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-asym')) customElements.define('kui-asym', KuiAsym);
}
