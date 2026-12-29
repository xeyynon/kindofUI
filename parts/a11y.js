// Accessibility-first (WCAG), from kindofui: https://kindofui.suryapratik.dev/patterns/a11y
// SPDX-License-Identifier: MIT-0
// Use it as <kui-a11y></kui-a11y>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-a11y">
    <span class="hd b">✕ Hard to use</span><span class="hd g">✓ Accessible</span>
    <div class="cell"><span class="lowc">Low contrast text</span><small>1.6:1, fails WCAG</small></div>
    <div class="cell"><span class="hic">Readable text</span><small>15:1, passes AA and AAA</small></div>
    <div class="cell"><div class="tiny"><i></i><i></i><i></i></div><small>14px tap targets</small></div>
    <div class="cell"><div class="big"><i></i><i></i><i></i></div><small>44px or larger tap targets</small></div>
    <div class="cell"><span class="fake">Email</span><small>Placeholder as label, no focus ring</small></div>
    <div class="cell"><div class="real"><span>Email</span><div>you@mail.com</div></div><small>Visible label and focus ring</small></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-a11y :where(i, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-a11y, .s-a11y *, .s-a11y *::before, .s-a11y *::after { box-sizing: border-box; }
.s-a11y { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-a11y button { font: inherit; cursor: pointer; }
.s-a11y { overflow-wrap: anywhere; background: #fff; color: #1f2430; padding: 12px 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px 12px; align-content: start; font-size: 11px; }
.s-a11y .hd { font: 700 10px var(--mono); letter-spacing: .08em; text-transform: uppercase; }
.s-a11y .hd.b { color: #dc2626; }
.s-a11y .hd.g { color: #15803d; }
.s-a11y .cell { border: 1px dashed #e3e6ec; border-radius: 6px; padding: 7px; display: grid; gap: 4px; align-content: start; min-width: 0; }
.s-a11y small { color: #6e6e6e; font-size: 9.5px; }
.s-a11y .lowc { background: #fafafa; color: #c9c9c9; padding: 4px 6px; border-radius: 4px; }
.s-a11y .hic { background: #1f2430; color: #fff; padding: 4px 6px; border-radius: 4px; }
.s-a11y .tiny { display: flex; gap: 2px; }
.s-a11y .tiny i { width: 14px; height: 14px; background: #d6dae1; border-radius: 3px; }
.s-a11y .big { display: flex; flex-wrap: wrap; gap: 6px; }
.s-a11y .big i { width: 30px; height: 30px; background: #c7d2fe; border-radius: 6px; }
.s-a11y .fake { border: 1px solid #ddd; border-radius: 4px; padding: 3px 6px; color: #bbb; }
.s-a11y .real { display: grid; gap: 2px; }
.s-a11y .real span { font-weight: 600; }
.s-a11y .real div { border: 1px solid #9aa3b2; border-radius: 4px; padding: 3px 6px; outline: 2px solid #3557e0; outline-offset: 1px; }
`;

class KuiA11y extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-a11y')) customElements.define('kui-a11y', KuiA11y);
}
