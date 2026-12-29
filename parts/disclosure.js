// Progressive disclosure, from kindofui: https://kindofui.suryapratik.dev/patterns/disclosure
// SPDX-License-Identifier: MIT-0
// Use it as <kui-disclosure></kui-disclosure>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-prog">
    <label>Project name<input value="Q4 launch site"></label>
    <label>Visibility<select><option>Private</option><option>Team</option><option>Public</option></select></label>
    <details>
      <summary>Advanced settings</summary>
      <div style="display:grid;gap:8px">
        <div class="two"><label>Region<select><option>Mumbai</option><option>Singapore</option></select></label><label>Node version<select><option>22</option><option>20</option></select></label></div>
        <label class="chk"><input type="checkbox" checked=""> Enable build cache</label>
      </div>
    </details>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-prog :where(input, select, label, details, summary) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-prog, .s-prog *, .s-prog *::before, .s-prog *::after { box-sizing: border-box; }
.s-prog { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-prog button { font: inherit; cursor: pointer; }
.s-prog { background: #fff; color: #1f2430; padding: 16px 18px; display: grid; gap: 9px; align-content: start; font-size: 12px; overflow: auto; }
.s-prog label { display: grid; gap: 3px; font-weight: 600; }
.s-prog input,.s-prog select { border: 1px solid #cfd5dd; border-radius: 6px; padding: 6px 8px; font: 400 12px var(--body); width: 100%; }
.s-prog details { border: 1px solid #e3e6ec; border-radius: 8px; padding: 8px 10px; }
.s-prog summary { cursor: pointer; color: #3557e0; font-weight: 600; }
.s-prog details[open] summary { margin-bottom: 8px; }
.s-prog .two { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.s-prog .chk { display: flex; gap: 6px; align-items: center; font-weight: 400; }
.s-prog .chk input { width: auto; }
`;

class KuiDisclosure extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-disclosure')) customElements.define('kui-disclosure', KuiDisclosure);
}
