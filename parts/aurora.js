// Aurora / mesh gradient, from kindofui: https://kindofui.vercel.app/patterns/aurora
// SPDX-License-Identifier: MIT-0
// Use it as <kui-aurora></kui-aurora>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-aur">
    <span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span>
    <div class="in"><h4>Ship faster.</h4><p>Deploy from git in seconds, on every push.</p><button>Get started</button></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-aur :where(button, h4, p) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aur, .s-aur *, .s-aur *::before, .s-aur *::after { box-sizing: border-box; }
.s-aur { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aur button { font: inherit; cursor: pointer; }
.stage.s-dark,.stage.s-aur,.stage.s-neon,.stage.s-pix,.stage.s-deco,.stage.s-scrolly,.stage.s-ff { --ring: #8aa2ff; }
.s-aur,.s-deco,.s-neon,.s-vap,.s-kin { overflow: hidden; }
.s-aur { background: #070b1a; color: #fff; display: grid; place-items: center; text-align: center; }
.s-aur .blob { position: absolute; width: 220px; height: 220px; border-radius: 50%; filter: blur(50px); opacity: .75; animation: drift 12s ease-in-out infinite alternate; }
.s-aur .b1 { background: #00d4ff; left: -40px; top: -60px; }
.s-aur .b2 { background: #a855f7; right: -40px; top: 20px; animation-delay: -4s; }
.s-aur .b3 { background: #22c55e; left: 30%; bottom: -120px; animation-delay: -8s; }
.s-aur .in { position: relative; display: grid; gap: 12px; justify-items: center; padding: 0 20px; }
.s-aur h4 { font: 800 32px/1 var(--display); margin: 0; letter-spacing: -.02em; }
.s-aur p { margin: 0; font-size: 13px; opacity: .8; }
.s-aur button { border: 0; background: #fff; color: #070b1a; padding: 9px 18px; border-radius: 999px; font-weight: 700; }
@media (prefers-reduced-motion:reduce) {
  .s-aur .blob { animation: none; }
}
@keyframes drift {
  to{transform:translate(40px,30px) scale(1.15)}
}
`;

class KuiAurora extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-aurora')) customElements.define('kui-aurora', KuiAurora);
}
