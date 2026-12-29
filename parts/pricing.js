// Pricing table, from kindofui: https://kindofui.suryapratik.dev/patterns/pricing
// SPDX-License-Identifier: MIT-0
// Use it as <kui-pricing></kui-pricing>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-price">
    <div class="bill"><button class="on" data-b="m" aria-pressed="true">Monthly</button><button data-b="y" aria-pressed="false">Yearly <em>−20%</em></button></div>
    <div class="tiers">
      <div class="tr"><b>Free</b><strong data-m="₹0" data-y="₹0">₹0</strong><small>/ month</small><span>1 project</span><button aria-label="Start with Free">Start</button></div>
      <div class="tr pop"><em class="bd">Most popular</em><b>Pro</b><strong data-m="₹499" data-y="₹399">₹499</strong><small data-m="/ month" data-y="/ month, ₹4,788 a year">/ month</small><span>Unlimited projects</span><button aria-label="Upgrade to Pro">Upgrade</button></div>
      <div class="tr"><b>Team</b><strong data-m="₹1,299" data-y="₹1,039">₹1,299</strong><small data-m="/ month" data-y="/ month, ₹12,468 a year">/ month</small><span>10 seats, SSO</span><button aria-label="Contact us about Team">Contact</button></div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, Figtree */
/* the tag styles of your page do not change this demo */
.s-price :where(button, b, strong, em, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-price, .s-price *, .s-price *::before, .s-price *::after { box-sizing: border-box; }
.s-price { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-price button { font: inherit; cursor: pointer; }
.s-price { background: #f6f7fb; color: #1f2430; padding: 14px; display: grid; grid-template-rows: auto 1fr; gap: 12px; font-size: 11px; }
.s-price .bill { justify-self: center; display: inline-flex; background: #e7e9f0; border-radius: 999px; padding: 3px; }
.s-price .bill button { border: 0; background: none; border-radius: 999px; padding: 5px 12px; font-size: 11px; color: #555; }
.s-price .bill button.on { background: #fff; color: #111; font-weight: 600; box-shadow: 0 1px 3px rgba(0,0,0,.12); }
.s-price .bill em { font-style: normal; color: #166534; }
.s-price .tiers { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.s-price .tr { background: #fff; border: 1px solid #e3e6ec; border-radius: 10px; padding: 12px 6px; display: grid; gap: 6px; justify-items: center; text-align: center; position: relative; flex: 1 1 0; min-width: min-content; }
.s-price .tr strong { font: 800 19px var(--display); font-variant-numeric: tabular-nums; }
.s-price .tr small { color: #6e6e6e; }
.s-price .tr button { border: 1px solid #3557e0; color: #3557e0; background: #fff; border-radius: 6px; padding: 5px 10px; font-size: 11px; font-weight: 600; }
.s-price .pop { border: 2px solid #3557e0; padding: 20px 6px; box-shadow: 0 10px 24px rgba(53,87,224,.18); }
.s-price .pop button { background: #3557e0; color: #fff; }
.s-price .bd { position: absolute; top: -9px; background: #3557e0; color: #fff; font: 600 9px var(--body); font-style: normal; padding: 2px 8px; border-radius: 999px; white-space: nowrap; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-price:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // pricing monthly/yearly
  (() => { const b = $$('.s-price .bill button');
    b.forEach(x => x.addEventListener('click', () => { b.forEach(y => { y.classList.toggle('on', y === x); y.setAttribute('aria-pressed', y === x); }); $$('.s-price [data-m]').forEach(s => s.textContent = s.dataset[x.dataset.b]); }));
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

class KuiPricing extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-pricing')) customElements.define('kui-pricing', KuiPricing);
}
