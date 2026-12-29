// Results count for a cut list, from kindofui: https://kindofui.suryapratik.dev/patterns/cutlist
// SPDX-License-Identifier: MIT-0
// Use it as <kui-cutlist></kui-cutlist>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The demo shows one screen in two versions. Build only "Honest". "Misleading" shows the mistake: do not copy it. Leave the switch and the line below the screen out of the product. -->
<div class="stage s-hdcut s-hon">
    <form onsubmit="return false"><div class="sw" role="radiogroup" aria-label="Version of this screen"><label><input type="radio" name="cut-v" value="misleading" checked=""><span>Misleading</span></label><label><input type="radio" name="cut-v" value="honest"><span>Honest</span></label></div></form>
    <table>
      <caption>Orders to pack today</caption>
      <thead><tr><th scope="col">Order</th><th scope="col">Size</th></tr></thead>
      <tbody>
        <tr><th scope="row">1041</th><td>3 items</td></tr>
        <tr><th scope="row">1042</th><td>1 item</td></tr>
        <tr><th scope="row">1043</th><td>6 items</td></tr>
        <tr><th scope="row">1044</th><td>2 items</td></tr>
        <tr class="x" hidden=""><th scope="row">1045</th><td>4 items</td></tr>
        <tr class="x" hidden=""><th scope="row">1046</th><td>1 item</td></tr>
        <tr class="x" hidden=""><th scope="row">1047</th><td>2 items</td></tr>
        <tr class="x" hidden=""><th scope="row">1048</th><td>5 items</td></tr>
        <tr class="x" hidden=""><th scope="row">1049</th><td>1 item</td></tr>
        <tr class="x" hidden=""><th scope="row">1050</th><td>3 items</td></tr>
        <tr class="x" hidden=""><th scope="row">1051</th><td>2 items</td></tr>
        <tr class="x" hidden=""><th scope="row">1052</th><td>1 item</td></tr>
      </tbody>
    </table>
    <div class="ft hon"><span class="ct" role="status">Showing 4 of 12 orders</span><button type="button" class="more" aria-expanded="false">Show all 12</button></div>
    <p class="say" role="status"><span class="mis"><b>Wrong decision:</b> The team packs 4 orders and goes home. The other 8 wait.</span><span class="hon"><b>Clear now:</b> 12 orders must go out today, not 4.</span></p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-hdcut :where(button, input, label, form, p, table, caption, thead, tbody, tr, th, td, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-hdcut, .s-hdcut *, .s-hdcut *::before, .s-hdcut *::after { box-sizing: border-box; }
.s-hdcut { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-hdcut button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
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
.s-hdcut:has([value="misleading"]:checked) .x { display: none; }
.s-hdcut .ft { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 4px 10px; font-weight: 600; }
.s-hdcut .more { min-height: 28px; padding: 0 10px; border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: #1f2430; font-weight: 500; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-hdcut:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  /* ---------- Honest data: the switch works with CSS alone. Only the cut list needs a script, to show the rest of the rows. ---------- */
  (() => { const s = demo; const b = $('.more', s), rest = $$('.x', s);
    b.addEventListener('click', () => { const all = b.getAttribute('aria-expanded') !== 'true'; rest.forEach(r => { r.hidden = !all; }); b.setAttribute('aria-expanded', all);
      b.textContent = all ? 'Show only 4' : 'Show all 12'; $('.ct', s).textContent = `Showing ${all ? 12 : 4} of 12 orders`; }); })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s)
    }
  ];
}

class KuiCutlist extends (globalThis.HTMLElement || class {}) {
  #life = null;
  connectedCallback() {
    if (this.#life) return;   // it was only moved
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), { signal } = this.#life = new AbortController();
    root.innerHTML = '<style>' + css + '</style>' + html;
    start(...own(root, signal));
  }
  disconnectedCallback() {
    queueMicrotask(() => { if (!this.isConnected && this.#life) { this.#life.abort(); this.#life = null; } });
  }
}
if (globalThis.customElements && !customElements.get('kui-cutlist')) customElements.define('kui-cutlist', KuiCutlist);
}
