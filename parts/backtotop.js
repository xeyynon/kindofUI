// Back-to-top button, from kindofui: https://kindofui.suryapratik.dev/patterns/backtotop
// SPDX-License-Identifier: MIT-0
// Use it as <kui-backtotop></kui-backtotop>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-btt">
    <div class="scr" id="btt-s" tabindex="0" role="region" aria-label="Product list"><h5>All products</h5><div class="gr" id="btt-l"></div></div>
    <button class="up" id="btt" hidden="" aria-label="Back to top">↑</button><span class="hint">scroll down ↓</span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-btt :where(button, h5) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-btt, .s-btt *, .s-btt *::before, .s-btt *::after { box-sizing: border-box; }
.s-btt { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-btt button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-btt { background: #fff; color: #1f2430; font-size: 12px; }
.s-btt .scr { position: absolute; inset: 0; overflow-y: auto; padding: 14px; }
.s-btt h5 { margin: 0 0 10px; font: 700 15px var(--display); }
.s-btt .gr { display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; }
.s-btt .scr:focus-visible { outline: 2px solid #1f2430; outline-offset: -6px; }
.s-btt:has(.scr:focus-visible)::after { content: ""; position: absolute; inset: 4px; border: 2px solid #1f2430; box-shadow: inset 0 0 0 2px #fff; pointer-events: none; }
.s-btt .gr div { aspect-ratio: 1; border-radius: 8px; display: flex; align-items: flex-end; padding: 5px; font-size: 10px; color: #fff; font-weight: 600; max-width: 100%; }
.s-btt .up { position: absolute; inset-inline-end: 14px; bottom: 14px; width: 40px; height: 40px; border-radius: 50%; border: 0; background: #111827; color: #fff; font-size: 16px; box-shadow: 0 4px 10px rgba(0,0,0,.3); }
.s-btt .hint { position: absolute; inset-inline-end: 12px; bottom: 10px; font: 10px var(--mono); color: #555; background: #fff; padding: 3px 7px; border-radius: 4px; box-shadow: 0 1px 4px rgba(0,0,0,.15); }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-btt:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-btt[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // back to top
  (() => { const s = $('#btt-s'), l = $('#btt-l'), b = $('#btt'), h = $('.s-btt .hint'); if (!s) return;
    const n = ['Kurta', 'Sneakers', 'Tote', 'Watch', 'Scarf', 'Jeans', 'Shirt', 'Cap', 'Wallet', 'Sandals', 'Jacket', 'Saree', 'Belt', 'Mug', 'Lamp', 'Rug', 'Vase', 'Pillow', 'Bottle', 'Backpack', 'Hoodie', 'Socks', 'Earrings', 'Planter'];
    l.innerHTML = n.map((x, i) => `<div style="background:hsl(${i * 37 % 360} 50% 33%)">${x}</div>`).join('');
    s.addEventListener('scroll', () => { b.hidden = s.scrollTop < 120; h.hidden = s.scrollTop >= 120; }, { passive: true });
    b.addEventListener('click', () => { s.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); s.focus({ preventScroll: true }); });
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

class KuiBacktotop extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-backtotop')) customElements.define('kui-backtotop', KuiBacktotop);
}
