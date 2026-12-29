// Visible focus states, from kindofui: https://kindofui.suryapratik.dev/patterns/focus
// SPDX-License-Identifier: MIT-0
// Use it as <kui-focus></kui-focus>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "Visible focus ring". "outline: none" shows the mistake: do not copy it. -->
<div class="stage s-foc"><div class="vs2">
    <div class="nofocus"><span class="lb2 b">outline: none</span><button>Save</button><button>Cancel</button><button>Learn more</button></div>
    <div class="okfocus"><span class="lb2 g">Visible focus ring</span><button>Save</button><button>Cancel</button><button>Learn more</button></div>
  </div><p class="hint">Click a button, then press <kbd>Tab</kbd> to move</p></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-foc :where(button, p, kbd) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-foc, .s-foc *, .s-foc *::before, .s-foc *::after { box-sizing: border-box; }
.s-foc { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-foc button { font: inherit; cursor: pointer; }
.vs2 { display: grid; grid-template-columns: 1fr 1fr; min-height: 100%; font-size: 11px; color: #1f2430; }
.vs2 > div { padding: 10px 12px; display: grid; gap: 8px; align-content: start; position: relative; min-width: 0; }
.vs2 > div:first-child { background: #fff; border-right: 1px solid #e5e7eb; }
.vs2 > div:last-child { background: #fafafa; }
.vs2 .lb2 { font: 700 10px var(--mono); letter-spacing: .06em; text-transform: uppercase; }
.vs2 .lb2.b { color: #b42318; }
.vs2 .lb2.g { color: #067647; }
.s-foc .vs2 > div { padding-bottom: 36px; }
.s-foc button,.s-foc a { border: 1px solid #cfd5dd; background: #fff; border-radius: 6px; padding: 7px; font-size: 12px; color: #1f2430; text-align: center; text-decoration: none; }
.s-foc .nofocus :focus,.s-foc .nofocus :focus-visible { outline: none; }
.s-foc .okfocus :focus-visible { outline: 3px solid #3557e0; outline-offset: 2px; }
.s-foc .hint { position: relative; margin: -27px 0 10px; text-align: center; font-size: 11px; color: #555; z-index: 1; }
.s-foc kbd { font: 10px var(--mono); border: 1px solid #ccc; border-radius: 3px; padding: 0 4px; background: #fff; }
`;

class KuiFocus extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-focus')) customElements.define('kui-focus', KuiFocus);
}
