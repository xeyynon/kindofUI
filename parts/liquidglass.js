// Liquid Glass, from kindofui: https://kindofui.suryapratik.dev/patterns/liquidglass
// SPDX-License-Identifier: MIT-0
// Use it as <kui-liquidglass></kui-liquidglass>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-lg">
    <div class="hd"><small>Lisbon · 6:42 PM</small><b>Golden hour at the Miradouro</b></div>
    <div class="gl np"><i class="art"></i><span class="ti"><b>Harbour Lights</b><small>The Tram Line</small></span><span role="img" aria-label="Pause">❚❚</span></div>
    <div class="gl bar2"><span class="on">⌂<small>Home</small></span><span>♫<small>Library</small></span><span>◎<small>Radio</small></span></div>
    <div class="gl srch" role="img" aria-label="Search">⌕</div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-lg :where(b, i, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-lg, .s-lg *, .s-lg *::before, .s-lg *::after { box-sizing: border-box; }
.s-lg { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-lg button { font: inherit; cursor: pointer; }
.s-lg { overflow-wrap: anywhere; background: repeating-linear-gradient(60deg,rgba(255,255,255,.1) 0 14px,transparent 14px 28px),linear-gradient(150deg,#ff9966,#ff5e62 35%,#8e2de2 70%,#00c6ff); color: #fff; display: grid; grid-template: 1fr auto auto/minmax(0,1fr) auto; gap: 8px; padding: 18px 16px 16px; }
.s-lg .hd { grid-column: 1/-1; align-self: start; padding-left: 2px; display: grid; gap: 2px; text-shadow: 0 1px 6px rgba(0,0,0,.3); }
.s-lg .hd b { font: 700 22px/1.1 var(--display); max-width: 14ch; }
.s-lg small { font-size: 10px; opacity: .85; }
.s-lg .gl { position: relative; background: rgba(255,255,255,.1); backdrop-filter: blur(3px) saturate(190%); -webkit-backdrop-filter: blur(3px) saturate(190%); border-radius: 999px; box-shadow: inset 1.5px 1.5px 0 rgba(255,255,255,.8),inset -1px -1px 0 rgba(255,255,255,.3),inset 0 0 20px rgba(255,255,255,.2),0 10px 26px rgba(0,0,0,.22); }
.s-lg .np { grid-column: 1/-1; display: flex; align-items: center; gap: 10px; padding: 7px 14px 7px 7px; font-size: 12px; }
.s-lg .np .art { width: 34px; height: 34px; border-radius: 50%; background: conic-gradient(#ffd166,#ef476f,#118ab2,#ffd166); flex: none; }
.s-lg .np .ti { flex: 1; min-width: 0; display: grid; }
.s-lg .bar2 { overflow-wrap: break-word; min-width: 0; flex-wrap: wrap; place-self: end start; display: flex; gap: 2px; padding: 5px; }
.s-lg .bar2 span { padding: 5px 14px; border-radius: 999px; display: grid; justify-items: center; font-size: 16px; line-height: 1.1; }
.s-lg .bar2 span.on { background: rgba(255,255,255,.28); }
.s-lg .srch { align-self: end; width: 54px; height: 54px; display: grid; place-items: center; font-size: 20px; }
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))) {
  .s-lg .gl { background: rgba(255,255,255,.28); }
}
`;

class KuiLiquidglass extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-liquidglass')) customElements.define('kui-liquidglass', KuiLiquidglass);
}
