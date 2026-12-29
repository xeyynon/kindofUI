// Number stepper, from kindofui: https://kindofui.suryapratik.dev/patterns/numstep
// SPDX-License-Identifier: MIT-0
// Use it as <kui-numstep></kui-numstep>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-num">
    <div class="it"><i aria-hidden="true"></i><div><b>Filter coffee, 250 g</b><span>₹320 each</span></div></div>
    <div class="ln2"><label for="ns-q">Quantity</label><div class="ns"><button type="button" data-d="-1" aria-label="One pack fewer" tabindex="-1">−</button><input id="ns-q" value="2" inputmode="numeric" autocomplete="off" role="spinbutton" aria-valuemin="1" aria-valuemax="10" aria-valuenow="2"><button type="button" data-d="1" aria-label="One more pack" tabindex="-1">+</button></div></div>
    <p class="msg" role="status"></p>
    <div class="tot"><span>Total</span><b></b></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-num :where(button, input, label, p, b, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-num, .s-num *, .s-num *::before, .s-num *::after { box-sizing: border-box; }
.s-num { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-num button { font: inherit; cursor: pointer; }
.s-num { overflow-wrap: anywhere; background: #fff; color: #1f2430; padding: 22px 20px; display: grid; gap: 14px; align-content: start; font-size: 13px; }
.s-num .it { display: flex; gap: 12px; align-items: center; }
.s-num .it i { width: 46px; height: 52px; border-radius: 6px; background: #6b4423; flex: none; }
.s-num .it div { display: grid; }
.s-num .it span { color: #5b6475; }
.s-num .ln2,.s-num .tot { display: flex; justify-content: space-between; align-items: center; }
.s-num .ln2 label { font-weight: 600; }
.s-num .ns { display: flex; border: 1px solid #868e9c; border-radius: 8px; overflow: hidden; }
.s-num .ns button { width: 38px; height: 38px; border: 0; background: #f3f5f8; color: #1f2430; font: 500 18px/1 var(--body); cursor: pointer; touch-action: manipulation; }
.s-num .ns button:hover { background: #e6e9ef; }
.s-num .ns button:disabled { color: #a3aab8; background: #f8f9fb; cursor: default; }
.s-num .ns input { width: 46px; border: 0; border-inline: 1px solid #d6dae1; text-align: center; font: 600 15px var(--body); color: #1f2430; background: #fff; font-variant-numeric: tabular-nums; }
.s-num .ns input:focus { outline: 2px solid #3557e0; outline-offset: -2px; }
.s-num .ns button:focus-visible { outline: 2px solid #3557e0; outline-offset: -4px; }
.s-num .msg { margin: -6px 0 0; min-height: 18px; font-size: 12px; color: #5b6475; text-align: right; }
.s-num .tot { border-top: 1px solid #e3e6ec; padding-top: 12px; }
.s-num .tot b { font-size: 17px; font-variant-numeric: tabular-nums; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-num:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-num[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for]').forEach(el => {
    for (const name of ['id', 'for']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // number stepper: buttons, typing and arrow keys share one check; a number outside the limits is corrected with a reason
  (() => { const s = demo; const q = $('input', s), msg = $('.msg', s), b = $$('.ns button', s), MIN = 1, MAX = 10; let v = 2;
    const show = why => { q.value = v; q.setAttribute('aria-valuenow', v); b[0].disabled = v <= MIN; b[1].disabled = v >= MAX; msg.textContent = why || (v >= MAX ? 'The limit is 10 per order.' : ''); $('.tot b', s).textContent = '₹' + (v * 320).toLocaleString('en-IN'); };
    const set = n => { const c = Math.max(MIN, Math.min(MAX, n)); v = c; show(c < n ? 'The limit is 10 per order.' : c > n ? 'The smallest order is 1.' : ''); };
    b.forEach(x => x.addEventListener('click', () => set(v + +x.dataset.d)));
    q.addEventListener('keydown', e => { const n = { ArrowUp: v + 1, ArrowDown: v - 1, Home: MIN, End: MAX }[e.key]; if (n === undefined) return; e.preventDefault(); set(n); });
    q.addEventListener('change', () => { const n = parseInt(q.value, 10); if (Number.isNaN(n)) show('Type a number from 1 to 10.'); else set(n); });
    show();
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    }
  ];
}

class KuiNumstep extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-numstep')) customElements.define('kui-numstep', KuiNumstep);
}
