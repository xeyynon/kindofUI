// E-ink / paper, from kindofui: https://kindofui.suryapratik.dev/patterns/eink
// SPDX-License-Identifier: MIT-0
// Use it as <kui-eink></kui-eink>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-eink">
    <div class="tp"><span>Chapter 4 · The Harbour</span><span class="bat" role="img" aria-label="Battery 60%"></span></div>
    <p>The boats came in before dawn, their lamps still lit, and the whole town seemed to lean toward the water. Meena stood at the end of the pier with her father's old coat around her shoulders and counted the hulls the way he had taught her: by their sound against the posts, not by sight.</p>
    <div class="ft"><span>Page 87 of 312</span><span>12 min left in chapter</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-eink :where(p) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-eink, .s-eink *, .s-eink *::before, .s-eink *::after { box-sizing: border-box; }
.s-eink { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-eink button { font: inherit; cursor: pointer; }
.s-eink { background: #e8e6df; color: #1a1a1a; font-family: Georgia,"Times New Roman",serif; padding: 16px 22px; display: grid; grid-template-rows: auto 1fr auto; gap: 10px; }
.s-eink .tp,.s-eink .ft { display: flex; justify-content: space-between; align-items: center; font: 11px Georgia,serif; color: #555; }
.s-eink p { margin: 0; font-size: 14px; line-height: 1.6; text-align: justify; hyphens: auto; overflow: clip; }
.s-eink .bat { width: 22px; height: 10px; border: 1.5px solid #333; border-radius: 2px; background: linear-gradient(90deg,#333 60%,transparent 60%) 1px 1px/calc(100% - 2px) calc(100% - 2px) no-repeat; }
`;

class KuiEink extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-eink')) customElements.define('kui-eink', KuiEink);
}
