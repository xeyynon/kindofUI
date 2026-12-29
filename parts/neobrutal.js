// Neo-brutalism, from kindofui: https://kindofui.suryapratik.dev/patterns/neobrutal
// SPDX-License-Identifier: MIT-0
// Use it as <kui-neobrutal></kui-neobrutal>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-nb">
    <div class="card">
      <h4>Sell your stuff online.</h4>
      <div class="row"><span class="tag">No code</span><span class="tag" style="background:#7cf5c8">0% setup fee</span></div>
      <form hidden=""><label>Shop name<input autocomplete="off"></label><button>Open shop</button></form>
      <p class="say" role="status"></p>
    </div>
    <div class="row"><button type="button" class="sell" aria-expanded="false">Start selling</button><button type="button" class="alt">See pricing</button></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, Figtree */
/* the tag styles of your page do not change this demo */
.s-nb :where(button, input, label, form, h4, p) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-nb, .s-nb *, .s-nb *::before, .s-nb *::after { box-sizing: border-box; }
.s-nb { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-nb button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-nb { background: #ffe066; color: #000; padding: 22px; display: flex; flex-direction: column; justify-content: safe center; gap: 14px; font-family: var(--body); }
.s-nb .card { background: #fff; border: 3px solid #000; box-shadow: 7px 7px 0 #000; border-radius: 10px; padding: 14px 16px; }
.s-nb h4 { font: 800 24px/1.05 var(--display); margin: 0 0 6px; }
.s-nb .row { display: flex; gap: 10px; flex-wrap: wrap; }
.s-nb button { border: 3px solid #000; background: #ff6b9d; font-weight: 800; padding: 8px 16px; border-radius: 8px; box-shadow: 4px 4px 0 #000; transition: transform .1s,box-shadow .1s; }
.s-nb button:active { transform: translate(4px,4px); box-shadow: 0 0 0 #000; }
.s-nb button.alt { background: #7cf5c8; }
.s-nb .tag { border: 2px solid #000; padding: 2px 8px; border-radius: 999px; font: 700 11px var(--body); background: #c3b5ff; }
.s-nb form { display: flex; flex-wrap: wrap; gap: 8px; align-items: end; margin-top: 10px; }
.s-nb label { flex: 1 1 130px; display: grid; gap: 4px; font: 700 12px var(--body); }
.s-nb input { width: 100%; min-width: 0; border: 3px solid #000; border-radius: 8px; background: #fff; color: #000; padding: 7px 9px; font: 600 14px var(--body); }
.s-nb .say { margin: 0; }
.s-nb .say:not(:empty) { margin-top: 8px; font: 600 13px/1.35 var(--body); }
.s-nb :focus-visible { outline: 2px solid #000; outline-offset: 4px; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-nb, .s-nb *, .s-nb *::before, .s-nb *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-nb:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // Neo-brutalism: one button names a shop, the other shows the price
  (() => { const st = demo; const form = $('form', st), name = $('input', form), say = $('.say', st), sell = $('.sell', st), price = $('.alt', st);
    const open = on => { form.hidden = !on; sell.setAttribute('aria-expanded', on); };
    sell.addEventListener('click', () => { say.textContent = ''; price.textContent = 'See pricing'; open(form.hidden); if (!form.hidden) name.focus({ preventScroll: true }); });
    price.addEventListener('click', () => { const on = price.textContent === 'See pricing'; open(false); say.textContent = on ? 'Free to open. We keep 5% of each sale.' : ''; price.textContent = on ? 'Hide pricing' : 'See pricing'; });
    form.addEventListener('submit', e => { e.preventDefault(); const n = name.value.trim(); if (!n) { say.textContent = 'Give your shop a name.'; return name.focus({ preventScroll: true }); } open(false); say.textContent = n + ' is open. It has nothing to sell yet.'; form.reset(); sell.focus({ preventScroll: true }); });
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

class KuiNeobrutal extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-neobrutal')) customElements.define('kui-neobrutal', KuiNeobrutal);
}
