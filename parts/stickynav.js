// Top navbar (sticky header), from kindofui: https://kindofui.vercel.app/patterns/stickynav
// SPDX-License-Identifier: MIT-0
// Use it as <kui-stickynav></kui-stickynav>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-sticky" style="background:#fff;color:#1f2430">
    <div class="scr" tabindex="0" role="region" aria-label="Page content">
      <div class="hd"><b>Brewly</b><span><span>Shop</span><span>Learn</span><span>Cart (2)</span></span></div>
      <div class="body wf" style="background:#fff">
        <b style="font:700 18px var(--display)">Single-origin coffee, roasted weekly</b>
        <div class="ln"></div><div class="ln" style="width:85%"></div><div class="ln" style="width:92%"></div><div class="ln" style="width:70%"></div>
        <div style="height:60px;border-radius:8px;background:linear-gradient(135deg,#a16207,#451a03)"></div>
        <div class="ln"></div><div class="ln" style="width:80%"></div><div class="ln" style="width:88%"></div><div class="ln" style="width:60%"></div>
        <div style="height:60px;border-radius:8px;background:linear-gradient(135deg,#d97706,#78350f)"></div>
        <div class="ln"></div><div class="ln" style="width:75%"></div><div class="ln" style="width:90%"></div>
        <div style="height:60px;border-radius:8px;background:linear-gradient(135deg,#92400e,#1c1917)"></div>
        <div class="ln"></div><div class="ln" style="width:65%"></div>
      </div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-sticky :where(b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-sticky, .s-sticky *, .s-sticky *::before, .s-sticky *::after { box-sizing: border-box; }
.s-sticky { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-sticky button { font: inherit; cursor: pointer; }
.wf { background: #f3f4f7; color: #2b3040; }
.ln { height: 6px; border-radius: 3px; background: #d6dbe4; }
.s-sticky .scr { position: absolute; inset: 0; overflow-y: auto; }
.s-sticky .hd { position: sticky; top: 0; background: rgba(255,255,255,.9); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); border-bottom: 1px solid #e5e7eb; display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; font-size: 12px; z-index: 1; }
.s-sticky .hd span { display: flex; gap: 12px; color: #555; }
.s-sticky .hd b { font-family: var(--display); font-size: 15px; }
.s-sticky .body { padding: 14px; display: grid; gap: 9px; }
`;

class KuiStickynav extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-stickynav')) customElements.define('kui-stickynav', KuiStickynav);
}
