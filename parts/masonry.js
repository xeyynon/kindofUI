// Masonry grid, from kindofui: https://kindofui.suryapratik.dev/patterns/masonry
// SPDX-License-Identifier: MIT-0
// Use it as <kui-masonry></kui-masonry>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage wf s-mason"><div class="w">
    <div style="height:90px;background:#fca5a5"></div><div style="height:140px;background:#fdba74"></div><div style="height:70px;background:#fde047"></div>
    <div style="height:120px;background:#86efac"></div><div style="height:80px;background:#67e8f9"></div><div style="height:150px;background:#93c5fd"></div>
    <div style="height:100px;background:#c4b5fd"></div><div style="height:65px;background:#f9a8d4"></div><div style="height:130px;background:#a7f3d0"></div>
    <div style="height:85px;background:#fcd34d"></div><div style="height:110px;background:#bfdbfe"></div><div style="height:95px;background:#fecaca"></div>
  </div></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* base styles the site gives every demo (scoped to this demo) */
.s-mason, .s-mason *, .s-mason *::before, .s-mason *::after { box-sizing: border-box; }
.s-mason { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-mason button { font: inherit; cursor: pointer; }
.wf { background: #f3f4f7; color: #2b3040; }
.s-mason { padding: 12px; overflow: hidden; }
.s-mason .w { columns: 4 56px; column-gap: 8px; }
.s-mason .w div { break-inside: avoid; margin-bottom: 8px; border-radius: 8px; }
`;

class KuiMasonry extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-masonry')) customElements.define('kui-masonry', KuiMasonry);
}
