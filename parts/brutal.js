// Brutalism, from kindofui: https://kindofui.suryapratik.dev/patterns/brutal
// SPDX-License-Identifier: MIT-0
// Use it as <kui-brutal></kui-brutal>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-bru">
    <h4>RAW DATA ARCHIVE</h4>
    <a href="#brutal" data-page="index" aria-current="page">index</a> | <a href="#brutal" data-page="about">about</a> | <a href="#brutal" data-page="contact">contact</a>
    <hr>
    <div class="pg" tabindex="-1"><table><tbody><tr><th>file</th><th>size</th><th>date</th></tr><tr><td><a href="#brutal" data-page="report">report_q3.txt</a></td><td>12 KB</td><td>2026-10-02</td></tr><tr><td><a href="#brutal" data-page="notes">notes.txt</a></td><td>3 KB</td><td>2026-09-14</td></tr><tr><td><a href="#brutal" data-page="photos">photos/</a></td><td>-</td><td>2026-08-30</td></tr></tbody></table></div>
    <hr>
    <code>last updated 2026-11-07</code>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-bru :where(a, h4, table, tbody, tr, th, td, code, hr) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-bru, .s-bru *, .s-bru *::before, .s-bru *::after { box-sizing: border-box; }
.s-bru { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-bru button { font: inherit; cursor: pointer; }
.s-bru { background: #fff; color: #000; font-family: "Times New Roman",Times,serif; padding: 14px 16px; font-size: 14px; overflow: auto; }
.s-bru h4 { font-size: 26px; margin: 0 0 4px; font-weight: 700; }
.s-bru a { color: #00e; }
.s-bru hr { border: 0; border-top: 1px solid #000; margin: 8px 0; }
.s-bru table { border-collapse: collapse; font-size: 12px; width: 100%; }
.s-bru td,.s-bru th { border: 1px solid #000; padding: 2px 5px; text-align: left; }
.s-bru code { font-family: "Courier New",monospace; }
.s-bru a { padding-block: 5px; }
.s-bru td { padding-block: 2.5px; }
.s-bru .pg p { margin: 0 0 8px; }
.s-bru :focus-visible,.s-bru a:focus-visible { outline: 2px solid #000; outline-offset: 1px; }
.s-bru .pg:focus-visible { outline-offset: 3px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-bru:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // Brutalism: every link opens a page in the same place
  (() => { const st = demo; const pg = $('.pg', st), index = [...pg.childNodes], tabs = $$('a', st).filter(a => !pg.contains(a));
    const TEXT = { about: ['Files of a small office, 2026.', 'No cookies. No scripts to load. No design.'], contact: ['Write to archive@example.com.', 'We read mail on Fridays.'], report: ['report_q3.txt, first lines:', 'Q3 REPORT. Visitors: 1204. Files added: 17. Files lost: 0.'], notes: ['notes.txt, first lines:', '1. Buy paper. 2. Scan the old maps. 3. Fix the clock.'], photos: ['photos/ holds 3 files:', 'roof.jpg, stairs.jpg, cat.jpg'] };
    st.addEventListener('click', e => { const a = e.target.closest('a[data-page]'); if (!a) return; e.preventDefault(); const p = a.dataset.page;
      pg.replaceChildren(...(p === 'index' ? index : TEXT[p].map(t => { const x = document.createElement('p'); x.textContent = t; return x; })));
      tabs.forEach(t => { if (t.dataset.page === p) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current'); }); pg.setAttribute('role', 'region'); pg.setAttribute('aria-label', a.textContent); pg.focus({ preventScroll: true }); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      createElement: tag => document.createElement(tag)
    }
  ];
}

class KuiBrutal extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-brutal')) customElements.define('kui-brutal', KuiBrutal);
}
