// Tag and chip, from kindofui: https://kindofui.suryapratik.dev/patterns/tagchip
// SPDX-License-Identifier: MIT-0
// Use it as <kui-tagchip></kui-tagchip>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-tch">
    <div class="ch" role="group" aria-label="Filter the recipes"><button type="button" aria-pressed="false">Vegetarian</button><button type="button" aria-pressed="true">30 minutes</button><button type="button" aria-pressed="false">No nuts</button><button type="button" aria-pressed="false">Good for lunch the next day</button><button type="button" aria-pressed="false" aria-disabled="true">Gluten free</button></div>
    <p class="st" role="status"></p>
    <ul>
      <li>Lemon dal<span><i>Vegetarian</i><i>30 minutes</i><i>No nuts</i></span></li>
      <li>Peanut noodles<span><i>Vegetarian</i><i>30 minutes</i></span></li>
      <li>Fish curry with raw mango<span><i>No nuts</i><i>30 minutes</i></span></li>
      <li>Mushroom biryani<span><i>Vegetarian</i><i>Good for lunch the next day</i></span></li>
    </ul>
    <div class="no" hidden="">No recipe has all of these.<button type="button">Clear the chips</button></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-tch :where(button, p, ul, li, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-tch, .s-tch *, .s-tch *::before, .s-tch *::after { box-sizing: border-box; }
.s-tch { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-tch button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-tch { background: #fff; color: #2a2a22; padding: 12px 16px 6px; font-size: 14px; }
.s-tch .ch { display: flex; flex-wrap: wrap; gap: 6px; }
.s-tch .ch button { min-height: 30px; max-width: 100%; padding: 4px 10px; border: 1px solid #7f7f6e; border-radius: 6px; background: #fff; color: #2a2a22; font: 600 12.5px/1.6em var(--body); text-align: left; }
.s-tch .ch [aria-pressed="true"] { background: #4a5423; border-color: #4a5423; color: #fff; }
.s-tch .ch [aria-pressed="true"]::before { content: ""; display: inline-block; width: 5px; height: 9px; margin: 0 8px 0 2px; border: solid; border-width: 0 2px 2px 0; transform: rotate(45deg); }
.s-tch .ch [aria-disabled="true"] { border-style: dashed; color: #65655a; }
.s-tch .st { margin: 6px 0 2px; min-height: 18px; font-size: 12px; line-height: 1.5em; color: #5f5f52; }
.s-tch ul { list-style: none; margin: 0; padding: 0; }
.s-tch li { margin: 0; padding: 3px 0 4px; border-top: 1px solid #e4e4da; line-height: 1.28572em; }
.s-tch li span { display: flex; flex-wrap: wrap; gap: 2px 5px; }
.s-tch li i { padding: 0 5px; border-radius: 3px; background: #efefe6; font-style: normal; font-size: 11.5px; line-height: 1.47827em; color: #4d4d41; }
.s-tch .no { padding-top: 14px; border-top: 1px solid #e4e4da; }
.s-tch .no button { display: block; margin-top: 8px; padding: 0; border: 0; background: none; color: #4a5423; font: 600 13px/1.84616em var(--body); text-decoration: underline; text-underline-offset: 3px; }
@media (hover:hover) {
  .s-tch .ch button:not([aria-pressed="true"],[aria-disabled="true"]):hover { background: #f1f1e8; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-tch:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // tag and chip: the chips are buttons that filter; the tags in the list only describe
  (() => { const s = demo; const chips = $$('.ch button', s), li = $$('li', s), st = $('.st', s), no = $('.no', s);
    const draw = () => { const on = chips.filter(c => c.getAttribute('aria-pressed') === 'true').map(c => c.textContent); let n = 0; li.forEach(x => { const has = $$('i', x).map(i => i.textContent), ok = on.every(t => has.includes(t)); x.hidden = !ok; if (ok) n++; }); no.hidden = n > 0; st.textContent = n === 1 ? '1 recipe' : n + ' recipes'; };
    chips.forEach(c => c.addEventListener('click', () => { if (c.getAttribute('aria-disabled')) { st.textContent = 'There is no gluten free recipe this week.'; return; } c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true'); draw(); }));
    $('button', no).addEventListener('click', () => { chips.forEach(c => c.setAttribute('aria-pressed', 'false')); draw(); chips[0].focus(); }); draw();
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

class KuiTagchip extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-tagchip')) customElements.define('kui-tagchip', KuiTagchip);
}
