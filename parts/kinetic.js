// Kinetic typography, from kindofui: https://kindofui.suryapratik.dev/patterns/kinetic
// SPDX-License-Identifier: MIT-0
// Use it as <kui-kinetic></kui-kinetic>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-kin">
    <div class="mq"><span>NEW SEASON · NEW SOUND · <span aria-hidden="true">NEW SEASON · NEW SOUND ·&nbsp;</span></span><span aria-hidden="true">NEW SEASON · NEW SOUND · NEW SEASON · NEW SOUND ·&nbsp;</span></div>
    <div class="w" role="img" aria-label="Move"><span style="--d:0s">M</span><span style="--d:.1s">O</span><span style="--d:.2s">V</span><span style="--d:.3s">E</span></div>
    <div class="mq r"><span>LIVE 14 NOV · TICKETS OUT NOW · <span aria-hidden="true">LIVE 14 NOV · TICKETS OUT NOW ·&nbsp;</span></span><span aria-hidden="true">LIVE 14 NOV · TICKETS OUT NOW · LIVE 14 NOV · TICKETS OUT NOW ·&nbsp;</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, JetBrains Mono */
/* base styles the site gives every demo (scoped to this demo) */
.s-kin, .s-kin *, .s-kin *::before, .s-kin *::after { box-sizing: border-box; }
.s-kin { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-kin button { font: inherit; cursor: pointer; }
.s-aur,.s-deco,.s-neon,.s-vap,.s-kin { overflow: hidden; }
.s-kin { background: #111; color: #f5f5f0; display: grid; align-content: center; gap: 8px; grid-template-columns: minmax(0,1fr); }
.s-kin .mq { display: flex; white-space: nowrap; font: 700 13px var(--mono); color: #ffde59; width: max-content; justify-self: start; animation: mq 10s linear infinite; }
.s-kin .mq.r { animation-direction: reverse; color: #ff5ca8; }
.s-kin .w { display: flex; justify-content: center; font: 800 88px/1 var(--display); letter-spacing: -.03em; }
.s-kin .w span { display: inline-block; transform-origin: 50% 100%; animation: kin 1.4s cubic-bezier(.6,0,.4,1) infinite; animation-delay: var(--d); }
@media (prefers-reduced-motion:reduce) {
  .s-kin .mq,.s-kin .w span { animation: none; }
}
@keyframes mq {
  to{transform:translateX(-50%)}
}
@keyframes kin {
  0%,100%{transform:scaleY(1)}50%{transform:scaleY(.55);color:#ff5ca8}
}
`;

class KuiKinetic extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-kinetic')) customElements.define('kui-kinetic', KuiKinetic);
}
