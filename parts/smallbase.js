// Percentage with its base, from kindofui: https://kindofui.suryapratik.dev/patterns/smallbase
// SPDX-License-Identifier: MIT-0
// Use it as <kui-smallbase></kui-smallbase>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The demo shows one screen in two versions. Build only "Honest". "Misleading" shows the mistake: do not copy it. Leave the switch and the line below the screen out of the product. -->
<div class="stage s-hdbase s-hon">
    <form onsubmit="return false"><div class="sw" role="radiogroup" aria-label="Version of this screen"><label><input type="radio" name="base-v" value="misleading" checked=""><span>Misleading</span></label><label><input type="radio" name="base-v" value="honest"><span>Honest</span></label></div></form>
    <table>
      <caption>Would you shop here again?</caption>
      <thead><tr><th scope="col">Store</th><th scope="col">Said yes</th></tr></thead>
      <tbody>
        <tr><th scope="row">Airport<small class="hon">2 of 3 people. Too few.</small></th><td>67%<i class="br" style="--p:67%"></i></td></tr>
        <tr><th scope="row">Station<small class="hon">156 of 300 people</small></th><td>52%<i class="br" style="--p:52%"></i></td></tr>
        <tr><th scope="row">Market<small class="hon">120 of 250 people</small></th><td>48%<i class="br" style="--p:48%"></i></td></tr>
      </tbody>
    </table>
    <p class="say" role="status"><span class="mis"><b>Wrong decision:</b> Every store copies the airport store, because 67% is the best result.</span><span class="hon"><b>Clear now:</b> 67% is two people. Ask more people at the airport first.</span></p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-hdbase :where(input, label, form, p, table, caption, thead, tbody, tr, th, td, b, i, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-hdbase, .s-hdbase *, .s-hdbase *::before, .s-hdbase *::after { box-sizing: border-box; }
.s-hdbase { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-hdbase button { font: inherit; cursor: pointer; }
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
.s-hdbase td { width: 46%; }
.s-hdbase .br { display: block; height: 6px; margin-top: 3px; background: linear-gradient(#5b74c4,#5b74c4) 0/var(--p) no-repeat #e3e6ec; }
`;

class KuiSmallbase extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-smallbase')) customElements.define('kui-smallbase', KuiSmallbase);
}
