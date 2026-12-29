// Swiss / International style, from kindofui: https://kindofui.suryapratik.dev/patterns/swiss
// SPDX-License-Identifier: MIT-0
// Use it as <kui-swiss></kui-swiss>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-swiss">
    <span class="no" lang="de">Nº 47 · Zürich</span>
    <div class="red"></div>
    <h4 lang="de">Form<br>folgt<br>Funktion.</h4>
    <span class="circ"></span>
    <div class="small" lang="de">Kunstgewerbe­museum. Ausstellung vom 4. bis 28. November. Täglich geöffnet 10 bis 18 Uhr. Eintritt frei.</div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-swiss :where(h4) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-swiss, .s-swiss *, .s-swiss *::before, .s-swiss *::after { box-sizing: border-box; }
.s-swiss { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-swiss button { font: inherit; cursor: pointer; }
.s-swiss { background: #fff; color: #000; font-family: "Helvetica Neue",Helvetica,Arial,sans-serif; display: grid; grid-template-columns: repeat(6,1fr); grid-template-rows: repeat(6,1fr); gap: 0; padding: 16px; }
.s-swiss .red { grid-column: 4/7; grid-row: 1/4; background: #e30613; }
.s-swiss .circ { grid-column: 5/6; grid-row: 4/6; border-radius: 50%; background: #000; aspect-ratio: 1; max-width: 100%; align-self: center; }
.s-swiss h4 { grid-column: 1/5; grid-row: 2/5; font: 700 42px/.9 "Helvetica Neue",Helvetica,Arial,sans-serif; margin: 0; letter-spacing: -.03em; z-index: 1; align-self: center; }
.s-swiss .small { grid-column: 1/4; grid-row: 5/7; font-size: 10px; line-height: 1.35; align-self: end; columns: 2; column-gap: 10px; }
.s-swiss .no { grid-column: 1/3; grid-row: 1/2; font-size: 10px; font-weight: 700; }
`;

class KuiSwiss extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-swiss')) customElements.define('kui-swiss', KuiSwiss);
}
