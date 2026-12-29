// Bauhaus, from kindofui: https://kindofui.suryapratik.dev/patterns/bauhaus
// SPDX-License-Identifier: MIT-0
// Use it as <kui-bauhaus></kui-bauhaus>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-bau"><span class="sq"></span><span class="ci"></span><span class="tr"></span><span class="bk"></span><div class="tx" lang="de">bauhaus<br>ausstellung<small>weimar · juli bis sept 1923</small></div></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-bau :where(small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-bau, .s-bau *, .s-bau *::before, .s-bau *::after { box-sizing: border-box; }
.s-bau { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-bau button { font: inherit; cursor: pointer; }
.s-bau { background: #f2ece0; color: #111; display: grid; grid-template-columns: repeat(4,1fr); grid-template-rows: repeat(4,1fr); font-family: "Helvetica Neue",Arial,sans-serif; }
.s-bau .sq { grid-area: 1/1/3/3; background: #d62828; }
.s-bau .ci { grid-area: 1/3/3/5; background: #003f88; border-radius: 50%; width: min(100%,136px); aspect-ratio: 1; max-width: 100%; justify-self: center; align-self: center; }
.s-bau .tr { grid-area: 3/1/5/2; background: #fcbf49; clip-path: polygon(0 100%,100% 100%,50% 0); }
.s-bau .bk { grid-area: 3/2/5/3; background: #111; width: 30%; justify-self: center; }
.s-bau .tx { grid-area: 3/3/5/5; padding: 10px; font: 700 22px/1 "Helvetica Neue",Arial,sans-serif; align-self: end; letter-spacing: -.02em; }
.s-bau small { display: block; font: 500 10px/1.3 "Helvetica Neue",Arial,sans-serif; margin-top: 6px; letter-spacing: .04em; }
`;

class KuiBauhaus extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-bauhaus')) customElements.define('kui-bauhaus', KuiBauhaus);
}
