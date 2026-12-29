// Claymorphism, from kindofui: https://kindofui.suryapratik.dev/patterns/clay
// SPDX-License-Identifier: MIT-0
// Use it as <kui-clay></kui-clay>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-clay">
    <div class="c"><span class="ic" style="background:#ffb4c6"></span>Lessons<small>12 left</small></div>
    <div class="c"><span class="ic" style="background:#9fe0c8"></span>Streak<small>7 days</small></div>
    <div class="c"><span class="ic" style="background:#ffd98a"></span>Badges<small>5 earned</small></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-clay :where(small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-clay, .s-clay *, .s-clay *::before, .s-clay *::after { box-sizing: border-box; }
.s-clay { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-clay button { font: inherit; cursor: pointer; }
.s-clay { background: #efe4ff; display: flex; gap: 14px; align-items: center; justify-content: center; flex-wrap: wrap; align-content: safe center; padding: 12px; font-family: var(--body); color: #3b2a5c; container-type: inline-size; }
.s-clay .c { width: 118px; padding: 12px 12px; border-radius: 30px; background: #fff; text-align: center; box-shadow: 12px 14px 26px rgba(138,99,210,.35),inset -6px -6px 14px rgba(160,120,220,.25),inset 6px 6px 12px #fff; display: grid; gap: 6px; justify-items: center; font-weight: 700; font-size: 13px; }
.s-clay .ic { width: 44px; height: 44px; border-radius: 18px; box-shadow: inset -5px -5px 10px rgba(0,0,0,.15),inset 5px 5px 10px rgba(255,255,255,.6); }
.s-clay small { font-weight: 500; font-size: 11px; color: #7a6a99; }
@container (max-width:300px) {
  .s-clay { gap: 10px; padding: 8px; }
  .s-clay .c { width: 100px; padding: 9px 8px; gap: 4px; font-size: 12px; }
  .s-clay .ic { width: 34px; height: 34px; border-radius: 14px; }
}
@container (max-width:240px) {
  .s-clay .c { padding: 5px 8px; gap: 2px; }
  .s-clay .ic { width: 26px; height: 26px; border-radius: 12px; }
}
`;

class KuiClay extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-clay')) customElements.define('kui-clay', KuiClay);
}
