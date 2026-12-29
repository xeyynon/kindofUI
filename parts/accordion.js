// Accordion, from kindofui: https://kindofui.suryapratik.dev/patterns/accordion
// SPDX-License-Identifier: MIT-0
// Use it as <kui-accordion></kui-accordion>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The same name on each details element makes a group: only one part is open at a time, on the whole page. A second list on the page needs a name of its own. -->
<div class="stage s-acc">
    <h5>Frequently asked questions</h5>
    <details name="faq" open=""><summary><h6>How long does delivery take?</h6></summary><p>2 to 4 working days in metro cities and 5 to 7 days elsewhere.</p></details>
    <details name="faq"><summary><h6>Can I return an opened product?</h6></summary><p>Yes, within 30 days, as long as it isn't damaged.</p></details>
    <details name="faq"><summary><h6>Do you ship outside India?</h6></summary><p>Not yet. We'll email you when we do.</p></details>
    <details name="faq"><summary><h6>How do I cancel my subscription?</h6></summary><p>Go to Account › Subscriptions and choose Cancel. No calls needed.</p></details>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-acc :where(h5, h6, p, details, summary) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-acc, .s-acc *, .s-acc *::before, .s-acc *::after { box-sizing: border-box; }
.s-acc { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-acc button { font: inherit; cursor: pointer; }
.s-acc { background: #fff; color: #1f2430; padding: 16px 18px; display: grid; align-content: start; font-size: 13px; overflow: auto; }
.s-acc h5 { margin: 0 0 8px; font: 700 15px var(--display); }
.s-acc details { border-bottom: 1px solid #e9ebf0; }
.s-acc summary { list-style: none; cursor: pointer; padding: 10px 0; display: flex; justify-content: space-between; gap: 8px; font-weight: 600; }
.s-acc summary::-webkit-details-marker { display: none; }
.s-acc summary::after { content: "+"; font-size: 18px; line-height: 1; color: #3557e0; transition: transform .2s; }
.s-acc details[open] summary::after { transform: rotate(45deg); }
.s-acc details p { margin: 0 0 10px; color: #555; }
.s-acc summary h6 { margin: 0; font: inherit; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-acc, .s-acc *, .s-acc *::before, .s-acc *::after { animation: none !important; transition: none !important; }
}
`;

class KuiAccordion extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-accordion')) customElements.define('kui-accordion', KuiAccordion);
}
