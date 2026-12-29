// Range slider, from kindofui: https://kindofui.suryapratik.dev/patterns/rangeslider
// SPDX-License-Identifier: MIT-0
// Use it as <kui-rangeslider></kui-rangeslider>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-rng">
    <div class="hd"><b>Price per night</b><output></output></div>
    <div class="bars" aria-hidden="true"></div>
    <div class="tr"><i></i><input type="range" min="0" max="10000" step="500" value="2000" aria-label="Lowest price"><input type="range" min="0" max="10000" step="500" value="7000" aria-label="Highest price"></div>
    <div class="ends" aria-hidden="true"><span>₹0</span><span>₹10,000</span></div>
    <p class="n" role="status"></p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-rng :where(input, p, b, i, output) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-rng, .s-rng *, .s-rng *::before, .s-rng *::after { box-sizing: border-box; }
.s-rng { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-rng button { font: inherit; cursor: pointer; }
.s-rng { background: #fff; color: #1f2430; padding: 22px 24px; font-size: 13px; }
.s-rng .hd { display: flex; justify-content: space-between; gap: 10px; }
.s-rng output { font-variant-numeric: tabular-nums; }
.s-rng .bars { display: flex; align-items: flex-end; gap: 2px; height: 92px; margin-top: 14px; padding-inline: 12px; }
.s-rng .bars i { flex: 1; background: #d3d8e2; }
.s-rng .bars i.on { background: #3557e0; }
.s-rng .tr { position: relative; height: 24px; }
.s-rng .tr::before,.s-rng .tr>i { content: ""; position: absolute; top: 0; height: 3px; border-radius: 2px; }
.s-rng .tr::before { left: 0; right: 0; background: #c3c9d5; }
.s-rng .tr>i { background: #3557e0; }
.s-rng .tr::after { content: ""; position: absolute; inset: -11px 0 auto; height: 24px; cursor: pointer; }
.s-rng input { position: absolute; left: 0; top: -11px; width: 100%; height: 24px; margin: 0; background: none; pointer-events: none; -webkit-appearance: none; appearance: none; }
.s-rng input::-webkit-slider-runnable-track { height: 24px; background: none; }
.s-rng input::-moz-range-track { background: none; }
.s-rng input::-webkit-slider-thumb { -webkit-appearance: none; width: 24px; height: 24px; border-radius: 50%; border: 2px solid #3557e0; background: #fff; pointer-events: auto; cursor: grab; }
.s-rng input::-moz-range-thumb { width: 20px; height: 20px; border-radius: 50%; border: 2px solid #3557e0; background: #fff; pointer-events: auto; cursor: grab; }
.s-rng input:focus-visible { outline: none; }
.s-rng input:focus-visible::-webkit-slider-thumb { outline: 3px solid #1f2430; outline-offset: 2px; }
.s-rng input:focus-visible::-moz-range-thumb { outline: 3px solid #1f2430; outline-offset: 2px; }
.s-rng .ends { padding-inline: 4px; display: flex; justify-content: space-between; color: #5b6475; font-size: 12px; }
.s-rng .n { margin: 14px 0 0; font-weight: 600; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-rng:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // range slider: two real range inputs on one line; a handle cannot pass the other one
  (() => { const s = demo; const [a, z] = $$('input', s), bars = $('.bars', s), H = [2, 4, 7, 11, 15, 18, 16, 13, 10, 8, 7, 5, 4, 3, 3, 2, 2, 1, 1, 1], M = 10000, money = n => '₹' + n.toLocaleString('en-IN');
    bars.innerHTML = H.map(h => `<i style="height:${h * 5}%"></i>`).join('');
    const draw = () => { const lo = +a.value, hi = +z.value; $('output', s).textContent = money(lo) + ' to ' + money(hi); a.setAttribute('aria-valuetext', money(lo)); z.setAttribute('aria-valuetext', money(hi));
      const f = $('.tr>i', s); f.style.left = `calc(12px + (100% - 24px) * ${lo / M})`; f.style.right = `calc(12px + (100% - 24px) * ${1 - hi / M})`; let n = 0; [...bars.children].forEach((b, i) => { const on = i * 500 >= lo && i * 500 < hi; b.classList.toggle('on', on); if (on) n += H[i]; }); $('.n', s).textContent = n + ' stays'; a.style.zIndex = lo > M / 2 ? 2 : 1; z.style.zIndex = lo > M / 2 ? 1 : 2; };
    a.addEventListener('input', () => { a.value = Math.min(+a.value, +z.value - 500); draw(); }); z.addEventListener('input', () => { z.value = Math.max(+z.value, +a.value + 500); draw(); }); draw();
    /* a press on the line moves the handle that is nearer, so nobody has to drag (WCAG 2.5.7) */
    const tr = $('.tr', s); let onLine = false; tr.addEventListener('pointerdown', e => { onLine = e.target === tr; });
    tr.addEventListener('click', e => { if (!onLine) return; onLine = false; const b = tr.getBoundingClientRect(), v = Math.round((e.clientX - b.left - 12) / (b.width - 24) * M / 500) * 500, i = Math.abs(v - a.value) < Math.abs(v - z.value) || v < +a.value ? a : z;
      i.focus(); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); });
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

class KuiRangeslider extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-rangeslider')) customElements.define('kui-rangeslider', KuiRangeslider);
}
