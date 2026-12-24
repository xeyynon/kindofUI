// Pull quote, from kindofui: https://kindofui.vercel.app/patterns/pullquote
// SPDX-License-Identifier: MIT-0
// Use it as <kui-pullquote></kui-pullquote>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-pq" tabindex="0" role="region" aria-label="Article with a pull quote">
    <h4 role="none">The last night train</h4>
    <p class="by">Text by Leela Menon</p>
    <div class="ar"><p>For forty years the 23:10 brought the fish to the market and the students home. In spring it will stop. The rail company says that eleven people a night are not enough.</p>
    <p class="pq" aria-hidden="true">I have never met a stranger on this train.</p>
    <p>Anil Rao has sold tea on platform two since he was sixteen. “I have never met a stranger on this train,” he says. He knows who works late, who studies nursing and whose mother is ill.</p><p>A bus will replace the train. It takes an hour longer and does not stop at the market.</p></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-pq :where(h4, p) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-pq, .s-pq *, .s-pq *::before, .s-pq *::after { box-sizing: border-box; }
.s-pq { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-pq button { font: inherit; cursor: pointer; }
.s-lbd,.s-bsh,.s-ash,.s-ban,.s-pq,.s-spl,.s-spsh,.s-anc,.s-cvw,.s-onep { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
.s-pq { height: 290px; padding: 18px 22px; background: #fbfaf7; color: #25221c; overflow: hidden auto; font: 14.5px/1.6 Georgia,serif; }
.s-pq>* { max-width: 580px; margin-inline: auto!important; }
.s-pq h4 { margin: 0; font: 700 23px/1.2 Georgia,serif; }
.s-pq .by { margin: 4px 0 12px; font: 12.5px var(--body); color: #635c4e; }
.s-pq .ar p { margin: 0 0 10px; }
.s-pq .ar .pq { margin: 16px 0; padding: 12px 0; border-block: 1px solid #b9b09c; font: italic 23px/1.3 Georgia,serif; color: #7a2e1d; text-wrap: balance; }
`;

class KuiPullquote extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-pullquote')) customElements.define('kui-pullquote', KuiPullquote);
}
