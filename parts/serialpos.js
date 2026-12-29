// Serial position effect, from kindofui: https://kindofui.suryapratik.dev/patterns/serialpos
// SPDX-License-Identifier: MIT-0
// Use it as <kui-serialpos></kui-serialpos>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-serp">
    <p class="hd"><b>Shopping list</b><span class="n"></span></p>
    <div class="v-read"><p class="wd" role="status">9 items, one at a time</p><button type="button" class="go">Show the list</button></div>
    <div class="v-pick" hidden=""><p class="qn" tabindex="-1">Which items were on the list?</p><div class="ch"></div><button type="button" class="ck">Check</button></div>
    <div class="v-res" hidden=""><dl><div><dt>First 3</dt><dd></dd></div><div><dt>Middle 3</dt><dd></dd></div><div><dt>Last 3</dt><dd></dd></div></dl><p class="st" tabindex="-1"></p><button type="button" class="ag">Try a new list</button></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-serp :where(button, p, dl, dt, dd, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-serp, .s-serp *, .s-serp *::before, .s-serp *::after { box-sizing: border-box; }
.s-serp { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-serp button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-serp { background: #fff; color: #1f2430; padding: 8px 16px; font: 13px/1.4 var(--body); display: grid; grid-template-columns: minmax(0,1fr); gap: 8px; align-content: start; }
.s-serp p { margin: 0; }
.s-serp .hd { display: flex; justify-content: space-between; align-items: center; gap: 8px; min-height: 32px; }
.s-serp .go { justify-self: start; min-height: 36px; border: 0; border-radius: 8px; background: #1d4ed8; color: #fff; padding: 0 16px; font: 600 13px var(--body); cursor: pointer; }
.s-serp .go:hover { background: #1e40af; }
.s-serp .ck { justify-self: start; min-height: 36px; border: 0; border-radius: 8px; background: #1d4ed8; color: #fff; padding: 0 16px; font: 600 13px var(--body); cursor: pointer; }
.s-serp .ck:hover { background: #1e40af; }
.s-serp .ag { justify-self: start; min-height: 36px; border: 0; border-radius: 8px; background: #1d4ed8; color: #fff; padding: 0 16px; font: 600 13px var(--body); cursor: pointer; }
.s-serp .ag:hover { background: #1e40af; }
.s-serp dl { margin: 0; border-top: 1px solid #e3e6ec; }
.s-serp dl div { display: flex; justify-content: space-between; gap: 10px; padding: 4px 0; border-bottom: 1px solid #e3e6ec; }
.s-serp dt { color: #475063; }
.s-serp dd { margin: 0; font-weight: 600; text-align: right; font-variant-numeric: tabular-nums; }
.s-serp .st { color: #475063; }
.s-serp .ch { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 5px; }
.s-serp .ch button { min-height: 32px; border: 1px solid #868e9c; border-radius: 6px; background: #fff; color: #1f2430; padding: 2px 6px; font: 12px/1.2 var(--body); cursor: pointer; }
.s-serp .ch button[aria-pressed="true"] { background: #1f2430; border-color: #1f2430; color: #fff; }
.s-serp .qn,.s-serp .st { outline: none; }
.s-serp .hd span { color: #475063; font-variant-numeric: tabular-nums; }
.s-serp .v-read { height: 200px; display: grid; gap: 14px; place-content: center; justify-items: center; }
.s-serp .v-read .go { justify-self: center; }
.s-serp .wd.big { font-size: 28px; font-weight: 600; }
.s-serp .v-pick,.s-serp .v-res { display: grid; gap: 9px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-serp:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // serial position: nine items one at a time, then tick the remembered ones; three items that were not on the list keep it honest
  (() => { const s = demo; const views = ['.v-read', '.v-pick', '.v-res'].map(x => $(x, s)), wd = $('.wd', s), go = $('.go', s), ch = $('.ch', s), st = $('.st', s), n = $('.n', s);
    const FOOD = ['Milk', 'Rice', 'Onions', 'Soap', 'Bread', 'Salt', 'Apples', 'Eggs', 'Candles', 'Tea', 'Yogurt', 'Pepper', 'Honey', 'Foil', 'Lentils', 'Butter', 'Limes', 'Oats', 'Sugar', 'Carrots', 'Matches', 'Cheese', 'Spinach', 'Coffee'];
    const mix = a => a.map(x => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]), show = k => views.forEach((x, i) => { x.hidden = i !== k; }); let list = [];
    const pick = () => { n.textContent = ''; ch.textContent = ''; mix(list).forEach(w => { const b = document.createElement('button'); b.type = 'button'; b.textContent = w; b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true')); ch.append(b); }); const at = document.activeElement; show(1); if (at === document.body || s.contains(at)) $('.qn', s).focus({ preventScroll: true }); };
    const run = () => { list = mix(FOOD).slice(0, 12); if (document.activeElement === go) { wd.tabIndex = -1; wd.focus({ preventScroll: true }); } go.hidden = true; let i = 0; const next = () => { if (i === 9) { go.hidden = false; wd.classList.remove('big'); wd.textContent = '9 items, one at a time'; pick(); return; } wd.classList.add('big'); wd.textContent = list[i]; n.textContent = (i + 1) + ' of 9'; i++; setTimeout(next, 1300); }; next(); };
    go.addEventListener('click', run);
    $('.ck', s).addEventListener('click', () => { const on = $$('button', ch).filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.textContent), c = [0, 0, 0]; let wrong = 0; on.forEach(w => { const i = list.indexOf(w); if (i < 9) c[Math.floor(i / 3)]++; else wrong++; });
      $$('dd', s).forEach((d, i) => { d.textContent = c[i] + ' of 3'; }); const ends = Math.min(c[0], c[2]);
      st.textContent = (on.length === wrong ? 'You picked none of the nine.' : c[1] < ends ? 'You remembered the middle least.' : c[1] > Math.max(c[0], c[2]) ? 'You remembered the middle best. One list is not a test.' : 'Your list does not show a clear dip in the middle.') + (wrong ? ' ' + wrong + ' of your picks ' + (wrong === 1 ? 'was' : 'were') + ' not on the list.' : ''); show(2); st.focus({ preventScroll: true }); });
    $('.ag', s).addEventListener('click', () => { show(0); run(); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      get activeElement() { return root.activeElement || document.activeElement; },
      createElement: tag => document.createElement(tag),
      body: document.body
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiSerialpos extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-serialpos')) customElements.define('kui-serialpos', KuiSerialpos);
}
