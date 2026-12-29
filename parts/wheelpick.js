// Wheel picker, from kindofui: https://kindofui.suryapratik.dev/patterns/wheelpick
// SPDX-License-Identifier: MIT-0
// Use it as <kui-wheelpick></kui-wheelpick>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-whl">
    <b class="t">Wake me at <span></span></b>
    <div class="wh"><i class="band" aria-hidden="true"></i><div class="col" data-n="24" data-v="7" tabindex="0" role="spinbutton" aria-label="Hour" aria-valuemin="0" aria-valuemax="23"></div><em aria-hidden="true">:</em><div class="col" data-n="60" data-s="5" data-v="30" tabindex="0" role="spinbutton" aria-label="Minute" aria-valuemin="0" aria-valuemax="55"></div></div>
    <p class="h">Scroll a column, tap a number, or use the arrow keys.</p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-whl :where(p, b, i, em) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-whl, .s-whl *, .s-whl *::before, .s-whl *::after { box-sizing: border-box; }
.s-whl { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-whl button { font: inherit; cursor: pointer; }
.s-whl { background: #f2f3f7; color: #1f2430; padding: 16px; display: grid; justify-items: center; align-content: start; gap: 10px; font-size: 13px; }
.s-whl .t { font: 700 16px var(--body); font-variant-numeric: tabular-nums; }
.s-whl .wh { position: relative; display: flex; align-items: center; height: 13.84616em; padding: 0 18px; border-radius: 12px; background: #fff; overflow: hidden; }
.s-whl .band { position: absolute; left: 8px; right: 8px; top: 5.53847em; height: 2.76924em; border-radius: 8px; background: #e8ebf1; }
.s-whl em { position: relative; font: 600 20px var(--body); }
.s-whl .col { position: relative; width: 5.69231em; height: 13.84616em; overflow-y: auto; overscroll-behavior: contain; scroll-snap-type: y mandatory; scrollbar-width: none; padding: 5.53847em 0; border-radius: 8px; }
.s-whl .col::-webkit-scrollbar { display: none; }
.s-whl .col:focus-visible { outline: 2px solid #3557e0; outline-offset: -2px; }
.s-whl .col div { height: 1.89474em; line-height: 1.89474em; text-align: center; scroll-snap-align: center; font-size: 19px; color: #747c8c; cursor: pointer; font-variant-numeric: tabular-nums; }
.s-whl .col div.on { color: #1f2430; font-weight: 700; }
.s-whl .h { margin: 0; color: #5b6475; font-size: 12px; text-align: center; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, ResizeObserver) {
document.querySelectorAll('.s-whl:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // wheel picker: scroll snap does the turning, the row in the middle is the value
  (() => { const s = demo; const cols = $$('.col', s), two = n => String(n).padStart(2, '0');
    const say = () => { $('.t span', s).textContent = cols.map(c => two(c._v)).join(':'); };
    cols.forEach(c => { const by = +c.dataset.s || 1, n = +c.dataset.n / by; c.innerHTML = Array.from({ length: n }, (_, i) => `<div>${two(i * by)}</div>`).join('');
      const mark = i => { i = Math.max(0, Math.min(n - 1, i)); c._v = i * by; [...c.children].forEach((d, j) => d.classList.toggle('on', j === i)); c.setAttribute('aria-valuenow', c._v); c.setAttribute('aria-valuetext', two(c._v)); return i; };
      const H = () => c.children[0].offsetHeight || 36, go = i => { c.scrollTop = mark(i) * H(); say(); };
      c.addEventListener('scroll', () => { mark(Math.round(c.scrollTop / H())); say(); }, { passive: true });
      c.addEventListener('click', e => { const i = [...c.children].indexOf(e.target); if (i >= 0) go(i); });
      c.addEventListener('keydown', e => { const i = c._v / by, k = { ArrowUp: i + 1, ArrowDown: i - 1, Home: 0, End: n - 1 }[e.key]; if (k === undefined) return; e.preventDefault(); go(k); });
      mark(+c.dataset.v / by); const start = () => { if (c.offsetHeight) c.scrollTop = c._v / by * H(); };
      start(); new ResizeObserver(start).observe(c); }); say();
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const watchers = new Set(); signal.addEventListener('abort', () => watchers.forEach(w => w.disconnect()));
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s)
    },
    function (run, options) { const w = new ResizeObserver(run, options); watchers.add(w); return w; }
  ];
}

class KuiWheelpick extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-wheelpick')) customElements.define('kui-wheelpick', KuiWheelpick);
}
