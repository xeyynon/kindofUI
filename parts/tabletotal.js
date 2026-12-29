// Table total, from kindofui: https://kindofui.suryapratik.dev/patterns/tabletotal
// SPDX-License-Identifier: MIT-0
// Use it as <kui-tabletotal></kui-tabletotal>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The demo shows one screen in two versions. Build only "Honest". "Misleading" shows the mistake: do not copy it. Leave the switch and the line below the screen out of the product. -->
<div class="stage s-hdsum s-hon">
    <form onsubmit="return false"><div class="sw" role="radiogroup" aria-label="Version of this screen"><label><input type="radio" name="sum-v" value="misleading" checked=""><span>Misleading</span></label><label><input type="radio" name="sum-v" value="honest"><span>Honest</span></label></div></form>
    <table>
      <caption>Sales yesterday, area West</caption>
      <thead><tr><th scope="col">Store</th><th scope="col">Sales</th></tr></thead>
      <tbody>
        <tr><th scope="row">Hill Road</th><td>₹42,000</td></tr>
        <tr><th scope="row">Lake View</th><td>₹38,500</td></tr>
        <tr><th scope="row">Station</th><td>₹27,500</td></tr>
      </tbody>
      <tfoot>
        <tr class="hon"><th scope="row">These 3 stores</th><td>₹1,08,000</td></tr>
        <tr><th scope="row"><span class="mis">Total</span><span class="hon">All 8 stores, all areas</span></th><td>₹2,61,000</td></tr>
      </tfoot>
    </table>
    <p class="say" role="status"><span class="mis"><b>Wrong decision:</b> The West team reports ₹2,61,000. Its 3 stores sold ₹1,08,000.</span><span class="hon"><b>Clear now:</b> The three rows add up to ₹1,08,000. The other number counts all areas.</span></p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-hdsum :where(input, label, form, p, table, caption, thead, tbody, tfoot, tr, th, td, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-hdsum, .s-hdsum *, .s-hdsum *::before, .s-hdsum *::after { box-sizing: border-box; }
.s-hdsum { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-hdsum button { font: inherit; cursor: pointer; }
.s-hon { height: auto; min-height: 290px; background: #fff; color: #1f2430; padding: 11px 16px 10px; font: 13px/1.4 var(--body); display: flex; flex-direction: column; gap: 7px; }
.s-hon:has([value="misleading"]:checked) .hon { display: none; }
.s-hon:has([value="honest"]:checked) .mis { display: none; }
.s-hon form { display: contents; }
.s-hon .sw { display: flex; flex-wrap: wrap; align-self: flex-start; border: 1px solid #868e9c; border-radius: 8px; overflow: hidden; }
.s-hon .sw label { position: relative; display: flex; }
.s-hon .sw input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.s-hon .sw span { min-height: 30px; display: flex; align-items: center; padding: 0 12px; font-weight: 500; }
.s-hon .sw :checked+span { background: #1f2430; color: #fff; forced-color-adjust: none; }
.s-hon .sw :focus-visible+span { outline: 2px solid #1d4ed8; outline-offset: -4px; box-shadow: inset 0 0 0 2px #fff; }
@supports (hanging-punctuation:first) {
  .s-hon .sw :focus+span { outline: 2px solid #1d4ed8; outline-offset: -4px; box-shadow: inset 0 0 0 2px #fff; }
}
.s-hon p { margin: 0; }
.s-hon table { width: 100%; border-collapse: collapse; font-size: 13px; }
.s-hon caption,.s-hon .cp { text-align: left; font-weight: 600; font-size: 14px; padding-bottom: 3px; }
.s-hon th,.s-hon td { padding: 4px 0; border-top: 1px solid #e3e6ec; font-weight: 400; text-align: left; vertical-align: top; }
.s-hon td,.s-hon th:last-child { text-align: right; padding-left: 12px; font-variant-numeric: tabular-nums; }
.s-hon thead th { border: 0; font-size: 12px; color: #5b6475; }
.s-hon :is(caption,tbody th) { overflow-wrap: anywhere; }
.s-hon small { display: block; font-size: 12px; color: #5b6475; }
.s-hon .say { margin-top: auto; font-size: 12.5px; }
.s-hon .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.s-hdsum tfoot :is(th,td) { font-weight: 600; }
.s-hdsum tfoot tr:first-child>* { border-color: #868e9c; }
`;

class KuiTabletotal extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-tabletotal')) customElements.define('kui-tabletotal', KuiTabletotal);
}
