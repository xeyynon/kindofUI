// Goal-gradient effect, from kindofui: https://kindofui.suryapratik.dev/patterns/goalgradient
// SPDX-License-Identifier: MIT-0
// Use it as <kui-goalgradient></kui-goalgradient>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-goalg">
    <p class="qn">Which card do you want to fill?</p>
    <div class="cs" role="group" aria-label="Coffee cards"><button type="button" data-k="10" aria-pressed="false"><b>10 stamps</b><span class="dots" aria-hidden="true"></span><span class="lf">0 of 10</span></button><button type="button" data-k="12" aria-pressed="false"><b>12 stamps, 2 free</b><span class="dots" aria-hidden="true"></span><span class="lf">2 of 12</span></button></div>
    <button type="button" class="buy" disabled="">Buy a coffee</button>
    <p class="st" role="status">Pick a card first.</p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-goalg :where(button, p, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-goalg, .s-goalg *, .s-goalg *::before, .s-goalg *::after { box-sizing: border-box; }
.s-goalg { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-goalg button { font: inherit; cursor: pointer; }
.s-goalg { background: #fff; color: #1f2430; padding: 10px 16px; font: 13px/1.4 var(--body); display: grid; grid-template-columns: minmax(0,1fr); gap: 6px; align-content: start; }
.s-goalg p { margin: 0; }
.s-goalg .hd { display: flex; justify-content: space-between; align-items: center; gap: 8px; min-height: 32px; }
.s-goalg .buy { justify-self: start; min-height: 36px; border: 0; border-radius: 8px; background: #1d4ed8; color: #fff; padding: 0 16px; font: 600 13px var(--body); cursor: pointer; }
.s-goalg .buy:hover { background: #1e40af; }
.s-goalg .qn { font-weight: 600; }
.s-goalg .cs { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.s-goalg .cs button { display: grid; gap: 8px; align-content: start; min-width: 0; border: 1px solid #868e9c; border-radius: 8px; background: #fff; color: #1f2430; padding: 10px; font: 12px/1.3 var(--body); text-align: left; cursor: pointer; }
.s-goalg .cs button[aria-pressed="true"] { border-color: #1f2430; box-shadow: 0 0 0 1px #1f2430; }
.s-goalg .cs .lf { color: #475063; font-variant-numeric: tabular-nums; }
.s-goalg .dots { display: grid; grid-template-columns: repeat(4,minmax(0,18px)); gap: 5px; min-height: 64px; align-content: start; }
.s-goalg .dots i { aspect-ratio: 1; border-radius: 50%; border: 1px solid #868e9c; }
.s-goalg .dots i.on { background: #6b4423; border-color: #6b4423; }
.s-goalg .buy:disabled { background: #e3e6ec; color: #475063; cursor: default; }
.s-goalg .st { color: #475063; min-height: 36px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-goalg:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // goal gradient: two coffee cards that need the same ten coffees; one starts with two stamps
  (() => { const s = demo; const cards = $$('.cs button', s), buy = $('.buy', s), st = $('.st', s), size = { 10: 10, 12: 12 }, full = { 10: 0, 12: 2 }; let v = '';
    const draw = () => cards.forEach(b => { const k = b.dataset.k; $('.dots', b).innerHTML = Array.from({ length: size[k] }, (_, i) => '<i' + (i < full[k] ? ' class="on"' : '') + '></i>').join(''); $('.lf', b).textContent = full[k] + ' of ' + size[k]; b.setAttribute('aria-pressed', k === v); });
    const left = () => size[v] - full[v], say = () => { const l = left(); buy.textContent = l ? 'Buy a coffee' : 'Start this card again'; st.textContent = l ? l + (l === 1 ? ' coffee' : ' coffees') + ' to a free one.' : 'Free coffee. Both cards need 10 coffees. In a café test, people filled the 12-stamp card faster.'; };
    cards.forEach(b => b.addEventListener('click', () => { v = b.dataset.k; buy.disabled = false; draw(); say(); }));
    buy.addEventListener('click', () => { if (left()) full[v]++; else full[v] = v === '12' ? 2 : 0; draw(); say(); }); draw();
  })();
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

class KuiGoalgradient extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-goalgradient')) customElements.define('kui-goalgradient', KuiGoalgradient);
}
