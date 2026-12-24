// Vaporwave, from kindofui: https://kindofui.vercel.app/patterns/vaporwave
// SPDX-License-Identifier: MIT-0
// Use it as <kui-vaporwave></kui-vaporwave>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-vap"><span class="sky"></span><span class="sun"></span><span class="fl"></span><h4 role="none">ＶＡＰＯＲＷＡＶＥ</h4><span class="sub">ｍａｌｌ ｓｏｆｔ ９５</span></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* fonts used (all on Google Fonts): VT323 */
/* the tag styles of your page do not change this demo */
.s-vap :where(h4) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-vap, .s-vap *, .s-vap *::before, .s-vap *::after { box-sizing: border-box; }
.s-vap { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-vap button { font: inherit; cursor: pointer; }
.s-aur,.s-deco,.s-neon,.s-vap,.s-kin { overflow: hidden; }
.s-vap { background: #1a0933; color: #fff; }
.s-vap .sky { position: absolute; inset: 0 0 40% 0; background: linear-gradient(#2b1055,#7597de 45%,#ff71ce); }
.s-vap .sun { position: absolute; left: 50%; top: 12%; width: 120px; height: 120px; margin-left: -60px; border-radius: 50%; background: linear-gradient(#fffb96,#ff71ce 80%); -webkit-mask: linear-gradient(#000 55%,transparent 55% 60%,#000 60% 68%,transparent 68% 72%,#000 72% 80%,transparent 80% 84%,#000 84%); mask: linear-gradient(#000 55%,transparent 55% 60%,#000 60% 68%,transparent 68% 72%,#000 72% 80%,transparent 80% 84%,#000 84%); }
.s-vap .fl { position: absolute; left: -40%; right: -40%; top: 60%; bottom: -20%; background: repeating-conic-gradient(#ff71ce 0 25%,#1a0933 0 50%) 0 0/36px 36px; transform: perspective(140px) rotateX(50deg); transform-origin: top; }
.s-vap h4 { position: absolute; left: 0; right: 0; top: 47%; margin: 0; text-align: center; font: 400 30px/1 "VT323",monospace; letter-spacing: .04em; color: #fff; text-shadow: 3px 3px 0 #01cdfe,-2px -2px 0 #ff71ce; }
.s-vap .sub { position: absolute; left: 0; right: 0; bottom: 16px; text-align: center; font: 400 18px "VT323",monospace; color: #fffb96; text-shadow: 0 0 6px #ff71ce; }
`;

class KuiVaporwave extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-vaporwave')) customElements.define('kui-vaporwave', KuiVaporwave);
}
