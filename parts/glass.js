// Glassmorphism, from kindofui: https://kindofui.suryapratik.dev/patterns/glass
// SPDX-License-Identifier: MIT-0
// Use it as <kui-glass></kui-glass>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-glass center">
    <span class="orb o1"></span><span class="orb o2"></span>
    <div class="card">
      <div style="font-size:12px;opacity:.85">Mumbai</div>
      <div class="temp">29°</div>
      <div style="font-size:12px;opacity:.85">Partly cloudy · H 31° L 26°</div>
      <div class="hrs"><span>Now<b>29°</b></span><span>3PM<b>30°</b></span><span>6PM<b>28°</b></span><span>9PM<b>27°</b></span></div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-glass :where(b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-glass, .s-glass *, .s-glass *::before, .s-glass *::after { box-sizing: border-box; }
.s-glass { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-glass button { font: inherit; cursor: pointer; }
.center { display: grid; place-items: center; }
.s-glass { background: radial-gradient(circle at 18% 28%,#ff6fae 0,transparent 32%),radial-gradient(circle at 82% 18%,#6f8bff 0,transparent 38%),radial-gradient(circle at 62% 88%,#ffcf5c 0,transparent 32%),#191d3a; }
.s-glass .orb { position: absolute; border-radius: 50%; }
.s-glass .o1 { width: 90px; height: 90px; background: #ff9a62; left: 22%; top: 20%; }
.s-glass .o2 { width: 70px; height: 70px; background: #5ee0c8; right: 20%; bottom: 16%; }
@media (max-width:360px) {
  .s-glass .o2 { right: 3%; bottom: -24px; }
}
.s-glass .card { position: relative; width: min(78%,280px); padding: 18px; border-radius: 20px; background: rgba(255,255,255,.14); border: 1px solid rgba(255,255,255,.4); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); color: #fff; box-shadow: 0 10px 30px rgba(0,0,0,.25); }
.s-glass .temp { font: 300 46px/1 var(--body); }
.s-glass .hrs { display: flex; justify-content: space-between; margin-top: 12px; font-size: 11px; opacity: .9; }
.s-glass .hrs span { display: grid; text-align: center; gap: 2px; }
@media (prefers-reduced-transparency:reduce) {
  .s-glass .card { background: #2a2f55; backdrop-filter: none; -webkit-backdrop-filter: none; }
}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))) {
  .s-glass .card { background: rgba(255,255,255,.3); }
}
`;

class KuiGlass extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-glass')) customElements.define('kui-glass', KuiGlass);
}
