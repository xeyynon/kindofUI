// Ratings & reviews, from kindofui: https://kindofui.suryapratik.dev/patterns/ratings
// SPDX-License-Identifier: MIT-0
// Use it as <kui-ratings></kui-ratings>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-rate">
    <div class="sum"><b>4.3</b><span class="st5" aria-hidden="true">★★★★☆</span><small>1,284 ratings</small></div>
    <div class="hist"><span>5★</span><i><b style="width:62%"></b></i><em>62%</em><span>4★</span><i><b style="width:20%"></b></i><em>20%</em><span>3★</span><i><b style="width:9%"></b></i><em>9%</em><span>2★</span><i><b style="width:4%"></b></i><em>4%</em><span>1★</span><i><b style="width:5%"></b></i><em>5%</em></div>
    <div class="you"><span>Rate this product</span><div class="stars" id="stars" role="group" aria-label="Your rating"><button aria-label="1 star">★</button><button aria-label="2 stars">★</button><button aria-label="3 stars">★</button><button aria-label="4 stars">★</button><button aria-label="5 stars">★</button></div><small id="star-t" role="status">Tap a star</small></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-rate :where(button, b, i, em, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-rate, .s-rate *, .s-rate *::before, .s-rate *::after { box-sizing: border-box; }
.s-rate { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-rate button { font: inherit; cursor: pointer; }
.s-rate { overflow-wrap: anywhere; background: #fff; color: #1f2430; padding: 16px 18px; display: grid; grid-template-columns: auto 1fr; gap: 10px 18px; align-content: safe center; font-size: 11px; }
.s-rate .sum { display: grid; justify-items: center; gap: 2px; }
.s-rate .sum b { font: 800 36px/1 var(--display); }
.s-rate .st5 { color: #f59e0b; font-size: 14px; letter-spacing: 1px; }
.s-rate small { color: #6e6e6e; }
.s-rate .hist { display: grid; grid-template-columns: auto 1fr auto; gap: 5px 8px; align-items: center; font-variant-numeric: tabular-nums; }
.s-rate .hist i { height: 7px; background: #f1f2f5; border-radius: 4px; overflow: hidden; display: block; }
.s-rate .hist i b { display: block; height: 100%; background: #f59e0b; }
.s-rate .hist em { font-style: normal; color: #6e6e6e; text-align: right; }
.s-rate .you { grid-column: 1/-1; border-top: 1px solid #eef0f3; padding-top: 12px; display: grid; justify-items: center; gap: 4px; }
.s-rate .stars { display: flex; gap: 2px; }
.s-rate .stars button { border: 0; background: none; font-size: 28px; line-height: 1; color: #d1d5db; padding: 0 2px; transition: transform .1s; }
.s-rate .stars button.on { color: #f59e0b; }
.s-rate .stars button:hover { transform: scale(1.15); }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-rate, .s-rate *, .s-rate *::before, .s-rate *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-rate:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-rate[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // ratings
  (() => { const bs = $$('#stars button'), t = $('#star-t'); if (!bs.length) return; let v = 0; const L = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];
    const paint = n => bs.forEach((b, i) => b.classList.toggle('on', i < n));
    bs.forEach((b, i) => { b.addEventListener('mouseenter', () => paint(i + 1)); b.addEventListener('focus', () => paint(i + 1));
      b.addEventListener('click', () => { v = i + 1; paint(v); bs.forEach((x, j) => x.setAttribute('aria-pressed', j === v - 1)); t.textContent = `You rated ${v} of 5 · ${L[v]}. Thanks!`; }); });
    $('#stars').addEventListener('mouseleave', () => paint(v));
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

class KuiRatings extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-ratings')) customElements.define('kui-ratings', KuiRatings);
}
