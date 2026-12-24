// Grain / noise texture, from kindofui: https://kindofui.vercel.app/patterns/grain
// SPDX-License-Identifier: MIT-0
// Use it as <kui-grain></kui-grain>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-grain"><div class="tx"><h4 role="none">Golden hour</h4><p>Left half: flat gradient. Right half: the same gradient with grain.</p></div><span class="lb a">no grain</span><span class="lb b">grain</span></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono, DM Serif Display */
/* the tag styles of your page do not change this demo */
.s-grain :where(h4, p) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-grain, .s-grain *, .s-grain *::before, .s-grain *::after { box-sizing: border-box; }
.s-grain { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-grain button { font: inherit; cursor: pointer; }
.s-grain { background: linear-gradient(135deg,#ff8a5b,#f6c453 50%,#7bd3c1); color: #2a1a10; display: grid; place-items: safe center; padding: 2.27em 0; text-align: center; }
.s-grain::after { content: ""; position: absolute; inset: 0 0 0 50%; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); mix-blend-mode: overlay; opacity: .9; pointer-events: none; }
.s-grain::before { content: ""; position: absolute; left: 50%; top: 0; bottom: 0; border-left: 1px dashed rgba(0,0,0,.3); }
.s-grain .tx { position: relative; }
.s-grain h4 { margin: 0; font: 400 38px/1 "DM Serif Display",serif; }
.s-grain p { margin: 6px 0 0; font-size: 12px; }
.s-grain .lb { position: absolute; top: 10px; font: 600 10px var(--mono); text-transform: uppercase; letter-spacing: .1em; }
.s-grain .a { left: 12px; }
.s-grain .b { right: 12px; }
`;

class KuiGrain extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-grain')) customElements.define('kui-grain', KuiGrain);
}
