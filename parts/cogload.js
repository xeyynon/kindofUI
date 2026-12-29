// Cognitive load, from kindofui: https://kindofui.suryapratik.dev/patterns/cogload
// SPDX-License-Identifier: MIT-0
// Use it as <kui-cogload></kui-cogload>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-cogl">
    <div class="hd"><b>Order</b><div class="sw" role="group" aria-label="Order page"><button type="button" data-k="busy" aria-pressed="true">With extras</button><button type="button" data-k="calm" aria-pressed="false">Order only</button></div></div>
    <p class="st" role="status">Find the delivery date and press it.</p>
    <div class="bd"><button type="button" class="go">Show the page</button><ul hidden=""></ul></div>
    <dl><div><dt>With extras</dt><dd class="r-busy">Not tried</dd></div><div><dt>Order only</dt><dd class="r-calm">Not tried</dd></div></dl>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-cogl :where(button, p, ul, dl, dt, dd, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-cogl, .s-cogl *, .s-cogl *::before, .s-cogl *::after { box-sizing: border-box; }
.s-cogl { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-cogl button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-cogl { background: #fff; color: #1f2430; padding: 8px 14px; font: 13px/1.4 var(--body); display: grid; grid-template-columns: minmax(0,1fr); gap: 6px; align-content: start; }
.s-cogl p { margin: 0; }
.s-cogl { grid-auto-rows: max-content; }
.s-cogl .hd { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; min-height: 32px; }
.s-cogl .hd b { flex: 1 1 2.8em; }
.s-cogl .sw { display: flex; flex: none; border: 1px solid #868e9c; border-radius: 8px; overflow: hidden; }
.s-cogl .sw button { min-height: 30px; border: 0; background: #fff; color: #1f2430; padding: 0 7px; font: 500 12px var(--body); cursor: pointer; }
.s-cogl .sw button + button { border-left: 1px solid #868e9c; }
.s-cogl .sw button[aria-pressed="true"] { background: #1f2430; color: #fff; }
.s-cogl .sw button:focus-visible { outline: 2px solid #1d4ed8; outline-offset: -4px; box-shadow: inset 0 0 0 2px #fff; }
.s-cogl .go { justify-self: start; min-height: 36px; border: 0; border-radius: 8px; background: #1d4ed8; color: #fff; padding: 0 16px; font: 600 13px var(--body); cursor: pointer; }
.s-cogl .go:hover { background: #1e40af; }
.s-cogl dl { margin: 0; border-top: 1px solid #e3e6ec; }
.s-cogl dl div { display: flex; justify-content: space-between; gap: 10px; padding: 2px 0; border-bottom: 1px solid #e3e6ec; }
.s-cogl dt { color: #475063; }
.s-cogl dd { margin: 0; font-weight: 600; text-align: right; font-variant-numeric: tabular-nums; }
.s-cogl .st { color: #475063; }
.s-cogl .st { min-height: 36px; }
.s-cogl .bd { height: 130px; display: grid; align-content: center; }
.s-cogl .bd .go { justify-self: center; }
.s-cogl ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
.s-cogl ul.busy { grid-template-columns: 1fr 1fr; }
.s-cogl li button { width: 100%; min-height: 29px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0 4px; border: 1px solid #d6dae1; border-radius: 6px; background: #fff; color: #1f2430; padding: 2px 7px; font: 11px/1.1 var(--body); text-align: left; cursor: pointer; }
.s-cogl li button:hover { background: #f3f5f8; }
.s-cogl li b { font-weight: 600; white-space: nowrap; }
.s-cogl ul.calm button { min-height: 36px; padding: 2px 12px; font-size: 13px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-cogl:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // cognitive load: the same question on a page with extras and on a short page; the rows change order each time
  (() => { const s = demo; const tabs = $$('.sw button', s), go = $('.go', s), ul = $('ul', s), st = $('.st', s), took = {}; let v = 'busy', t0 = 0;
    const ROWS = { calm: ['Ordered', 'Delivery', 'Return by'], busy: ['Ordered', 'Delivery', 'Return by', 'Invoice due', 'Points expire', 'Sale ends', 'Plan renews', 'Price held to'] };
    const reset = k => { v = k; tabs.forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); go.hidden = false; ul.hidden = true; st.textContent = 'Find the delivery date and press it.'; };
    tabs.forEach(b => b.addEventListener('click', () => reset(b.dataset.k)));
    go.addEventListener('click', () => { const names = ROWS[v].map(n => [Math.random(), n]).sort((a, b) => a[0] - b[0]).map(x => x[1]), day = 3 + Math.floor(Math.random() * 9); ul.className = v; ul.textContent = '';
      names.forEach((n, i) => { const li = document.createElement('li'), b = document.createElement('button'), d = document.createElement('b'); b.type = 'button'; d.textContent = (day + i * 2) + ' March'; b.append(n + ' ', d); li.append(b); ul.append(li);
        b.addEventListener('click', () => { if (n !== 'Delivery') { st.textContent = 'That row is "' + n + '". Look for Delivery.'; return; }
          took[v] = (performance.now() - t0) / 1000; $('.r-' + v, s).textContent = took[v].toFixed(1) + ' s'; const gap = took.busy - took.calm; reset(v);
          st.textContent = took.busy && took.calm ? (Math.abs(gap) < .3 ? 'You took about the same time on both.' : gap > 0 ? 'The extras cost you ' + gap.toFixed(1) + ' s.' : 'The extras did not slow you down.') + ' One try is not a test.' : 'Found. Now try the other page.'; go.focus({ preventScroll: true }); }); });
      go.hidden = true; ul.hidden = false; $('button', ul).focus({ preventScroll: true }); t0 = performance.now(); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      createElement: tag => document.createElement(tag)
    }
  ];
}

class KuiCogload extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-cogload')) customElements.define('kui-cogload', KuiCogload);
}
