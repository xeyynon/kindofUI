// Gestalt principles, from kindofui: https://kindofui.suryapratik.dev/patterns/gestalt
// SPDX-License-Identifier: MIT-0
// Use it as <kui-gestalt></kui-gestalt>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-gest">
    <figure><div class="px"><span><i></i><i></i><i></i><i></i></span><span><i></i><i></i><i></i><i></i></span></div><figcaption><b>Proximity</b><span role="status">Close items read as a group</span></figcaption><input type="range" class="gap" min="4" max="44" step="4" value="20" aria-label="Space between the groups"></figure>
    <figure><div class="sim"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><figcaption><b>Similarity</b><span role="status">Same look = same kind</span></figcaption><label><input type="checkbox" class="one">All alike</label></figure>
    <figure><div class="cl"></div><figcaption><b>Closure</b><span role="status">We see a full circle</span></figcaption><input type="range" class="ln" min="10" max="100" step="10" value="60" aria-label="Part of the line that is drawn"></figure>
    <figure><div class="cr"><i></i><i></i><i></i><i></i></div><figcaption><b>Common region</b><span role="status">A shared box groups items</span></figcaption><label><input type="checkbox" class="bx1" checked="">Show the box</label></figure>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-gest :where(input, label, b, i, figure, figcaption) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-gest, .s-gest *, .s-gest *::before, .s-gest *::after { box-sizing: border-box; }
.s-gest { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-gest button { font: inherit; cursor: pointer; }
.ln { height: 6px; border-radius: 3px; background: #d6dbe4; }
.s-gest { background: #fff; color: #1f2430; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 14px; font-size: 10.5px; }
.s-gest figure { margin: 0; display: grid; justify-items: center; align-content: center; gap: 8px; text-align: center; background: #f7f8fa; border-radius: 8px; padding: 8px; }
.s-gest figcaption { display: grid; color: #666; }
.s-gest figcaption b { color: #1f2430; font-size: 11px; }
.s-gest .px { display: flex; gap: var(--gap,20px); }
.s-gest .px span { display: grid; grid-template-columns: repeat(2,10px); gap: 4px; }
.s-gest .px i,.s-gest .cr i { width: 10px; height: 10px; border-radius: 50%; background: #3557e0; }
.s-gest .sim { display: grid; grid-template-columns: repeat(4,10px); gap: 6px; }
.s-gest .sim i { width: 10px; height: 10px; border-radius: 50%; background: #cbd5e1; }
.s-gest .sim i:nth-child(2n) { background: #f59e0b; border-radius: 2px; }
.s-gest .cl { width: 42px; height: 42px; border-radius: 50%; background: repeating-conic-gradient(from -11deg,#3557e0 0 var(--ln,21.6deg),transparent 0 36deg); -webkit-mask: radial-gradient(closest-side,transparent 75%,#000 calc(75% + .5px)); mask: radial-gradient(closest-side,transparent 75%,#000 calc(75% + .5px)); }
.s-gest .cr { display: grid; grid-template-columns: repeat(4,10px); gap: 8px; position: relative; }
.s-gest .cr::before { content: ""; position: absolute; left: -5px; top: -5px; width: 38px; height: 20px; border: 1.5px solid #3557e0; border-radius: 6px; }
.s-gest input[type=range] { width: min(100%,130px); height: 24px; margin: -4px 0 0; accent-color: #3557e0; }
.s-gest label { display: flex; gap: 5px; align-items: center; min-height: 24px; margin-top: -4px; cursor: pointer; }
.s-gest label input { width: 14px; height: 14px; margin: 0; accent-color: #3557e0; }
.s-gest .sim.same i { background: #cbd5e1; border-radius: 50%; }
.s-gest .cr.no::before { display: none; }
.s-gest :focus-visible { outline: 2px solid #1d4ed8; outline-offset: 2px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-gest:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // grouping: change the space, the look, the line and the box, and see when the groups go away
  (() => { const s = demo; const say = (e, t) => { $('[role=status]', e.closest('figure')).textContent = t; };
    const gap = $('.gap', s), ln = $('.ln', s);
    gap.addEventListener('input', () => { const v = +gap.value; $('.px', s).style.setProperty('--gap', v + 'px'); gap.setAttribute('aria-valuetext', v + ' pixels'); say(gap, v === 4 ? 'Equal space: one block of 8' : v + ' px between, 4 px inside'); });
    ln.addEventListener('input', () => { const v = +ln.value; $('.cl', s).style.setProperty('--ln', (v * .36).toFixed(1) + 'deg'); ln.setAttribute('aria-valuetext', v + '%'); say(ln, v === 100 ? 'The full line' : v + '% drawn. Still a circle?'); });
    $('.one', s).addEventListener('change', e => { $('.sim', s).classList.toggle('same', e.target.checked); say(e.target, e.target.checked ? 'One look = one kind' : 'Same look = same kind'); });
    $('.bx1', s).addEventListener('change', e => { $('.cr', s).classList.toggle('no', !e.target.checked); say(e.target, e.target.checked ? 'A shared box groups items' : 'No box: four dots in a row'); });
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

class KuiGestalt extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-gestalt')) customElements.define('kui-gestalt', KuiGestalt);
}
