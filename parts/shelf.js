// Horizontal scroll rows (shelves), from kindofui: https://kindofui.suryapratik.dev/patterns/shelf
// SPDX-License-Identifier: MIT-0
// Use it as <kui-shelf></kui-shelf>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-shelf">
    <div><div class="rh"><b>Continue watching</b><a href="#shelf">See all<span class="vh"> of Continue watching</span></a></div><div class="tk" role="group" aria-label="Continue watching" tabindex="0"></div></div>
    <div><div class="rh"><b>Top picks for you</b><a href="#shelf">See all<span class="vh"> of Top picks for you</span></a></div><div class="tk p" role="group" aria-label="Top picks for you" tabindex="0"></div></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-shelf :where(a, b, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-shelf, .s-shelf *, .s-shelf *::before, .s-shelf *::after { box-sizing: border-box; }
.s-shelf { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-shelf button { font: inherit; cursor: pointer; }
.s-shelf { background: #141414; color: #fff; padding: 12px 0 4px; padding-inline-start: 14px; display: grid; grid-template-columns: minmax(0,1fr); gap: 12px; align-content: start; font-size: 12px; }
.s-shelf .rh { display: flex; justify-content: space-between; padding-inline-end: 14px; margin-bottom: 6px; }
.s-shelf .rh a { text-decoration: none; color: #aaa; font-size: 11px; }
.s-shelf .tk { display: flex; gap: 8px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; padding-inline-end: 14px; }
.s-shelf .tk::-webkit-scrollbar { display: none; }
.s-shelf .tk:focus-visible { outline: 2px solid #fff; outline-offset: -2px; }
.s-shelf .t { flex: 0 0 132px; aspect-ratio: 16/9; border-radius: 6px; scroll-snap-align: start; position: relative; display: flex; align-items: flex-end; padding: 6px; font-weight: 700; font-size: 11px; max-width: 100%; overflow: clip; overflow-wrap: anywhere; }
.s-shelf .t i { position: absolute; left: 0; bottom: 0; height: 3px; background: #e50914; }
.s-shelf .tk.p .t { flex-basis: 92px; aspect-ratio: 2/3; }
.s-shelf .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-shelf:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // shelves
  (() => { const r = $$('.s-shelf .tk'); if (r.length < 2) return;
    const a = [['Monsoon Diaries', 62, '#7c3aed,#db2777'], ['The Last Over', 30, '#0ea5e9,#1e3a8a'], ['Spice Route', 85, '#f59e0b,#b91c1c'], ['Night Shift', 12, '#10b981,#064e3b'], ['Hill Station', 50, '#64748b,#0f172a'], ['Old City', 70, '#f97316,#7c2d12']];
    r[0].innerHTML = a.map(x => `<div class="t" style="background:linear-gradient(135deg,${x[2]})">${x[0]}<i style="width:${x[1]}%"></i></div>`).join('');
    r[1].innerHTML = a.slice().reverse().map(x => `<div class="t" style="background:linear-gradient(160deg,${x[2]})">${x[0]}</div>`).join('');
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

class KuiShelf extends (globalThis.HTMLElement || class {}) {
  #life = null;
  connectedCallback() {
    if (this.#life) return;   // it was only moved
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), { signal } = this.#life = new AbortController();
    root.innerHTML = '<style>' + css + '</style>' + html;
    // A link such as href="#part" stays inside this copy. It does not change the address of your page.
    root.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      e.preventDefault(); const to = root.getElementById(a.getAttribute('href').slice(1)); if (to) { to.scrollIntoView({ block: 'nearest' }); to.focus({ preventScroll: true }); }
    }, { signal });
    start(...own(root, signal));
  }
  disconnectedCallback() {
    queueMicrotask(() => { if (!this.isConnected && this.#life) { this.#life.abort(); this.#life = null; } });
  }
}
if (globalThis.customElements && !customElements.get('kui-shelf')) customElements.define('kui-shelf', KuiShelf);
}
