// Holy grail layout, from kindofui: https://kindofui.vercel.app/patterns/holygrail
// SPDX-License-Identifier: MIT-0
// Use it as <kui-holygrail></kui-holygrail>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage wf s-hg"><div class="h">Header</div><div class="n">Nav</div><div class="m">Main content</div><div class="a">Aside</div><div class="f">Footer</div></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* base styles the site gives every demo (scoped to this demo) */
.s-hg, .s-hg *, .s-hg *::before, .s-hg *::after { box-sizing: border-box; }
.s-hg { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-hg button { font: inherit; cursor: pointer; }
.wf { background: #f3f4f7; color: #2b3040; }
.s-hg { padding: 12px; display: grid; gap: 6px; grid-template: "h h h" 34px "n m a" 1fr "f f f" 28px/60px 1fr 70px; font: 600 11px var(--mono); color: #4b5568; }
.s-hg > div { display: grid; place-items: center; border-radius: 6px; }
.s-hg .h { grid-area: h; background: #c7d2fe; }
.s-hg .n { grid-area: n; background: #ddd6fe; }
.s-hg .m { grid-area: m; background: #fff; border: 1px solid #dfe3ea; }
.s-hg .a { grid-area: a; background: #fde68a; }
.s-hg .f { grid-area: f; background: #cbd5e1; }
`;

class KuiHolygrail extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-holygrail')) customElements.define('kui-holygrail', KuiHolygrail);
}
