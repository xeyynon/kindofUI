// Design systems, from kindofui: https://kindofui.suryapratik.dev/patterns/designsystem
// SPDX-License-Identifier: MIT-0
// Use it as <kui-designsystem></kui-designsystem>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-ds">
    <div><div class="lbl">Color tokens</div><div class="sw"><div style="background:#3557e0">primary</div><div style="background:#1f2430">ink</div><div style="background:#15803d">success</div><div style="background:#f59e0b;color:#151821">warning</div><div style="background:#dc2626">danger</div></div></div>
    <div><div class="lbl">Type scale</div><div class="type"><span style="font:800 26px var(--display)">H1</span><span style="font:700 20px var(--display)">H2</span><span style="font:600 16px var(--body)">H3</span><span>Body 14</span><span style="font-size:11px;color:#6e6e6e">Caption 11</span></div></div>
    <div><div class="lbl">Buttons</div><div class="btns"><button class="p">Primary</button><button class="s">Secondary</button><button class="gh">Ghost</button><button class="dn">Danger</button></div></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --body: "Figtree",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, Figtree, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-ds :where(button) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-ds, .s-ds *, .s-ds *::before, .s-ds *::after { box-sizing: border-box; }
.s-ds { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-ds button { font: inherit; cursor: pointer; }
.s-ds { background: #fff; color: #1f2430; padding: 14px 16px; display: grid; gap: 12px; align-content: start; font-size: 12px; }
.s-ds .lbl { font: 10px var(--mono); color: #6e6e6e; text-transform: uppercase; letter-spacing: .08em; margin-bottom: 4px; }
.s-ds .sw { display: flex; flex-wrap: wrap; gap: 6px; }
.s-ds .sw div { flex: 1; min-width: min-content; min-height: 34px; border-radius: 6px; display: flex; align-items: flex-end; padding: 3px 5px; font: 9px var(--mono); color: #fff; }
.s-ds .type { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; }
.s-ds .btns { display: flex; gap: 6px; flex-wrap: wrap; }
.s-ds .btns button { border-radius: 6px; padding: 6px 12px; font-size: 12px; font-weight: 600; border: 1px solid #3557e0; }
.s-ds .p { background: #3557e0; color: #fff; }
.s-ds .s { background: #fff; color: #3557e0; }
.s-ds .gh { background: none; border-color: transparent!important; color: #3557e0; }
.s-ds .dn { background: #dc2626; border-color: #dc2626!important; color: #fff; }
`;

class KuiDesignsystem extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-designsystem')) customElements.define('kui-designsystem', KuiDesignsystem);
}
