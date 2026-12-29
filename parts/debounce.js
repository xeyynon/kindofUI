// Search as you type, done right, from kindofui: https://kindofui.suryapratik.dev/patterns/debounce
// SPDX-License-Identifier: MIT-0
// Use it as <kui-debounce></kui-debounce>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "Wait for a pause". "A request per key" shows the mistake: do not copy it. -->
<div class="stage s-deb">
    <input type="search" aria-label="Search products" placeholder="Type lamp quickly">
    <div class="two">
      <div class="pane"><span class="cap">A request per key<small>slow replies can arrive last</small></span><span class="shown">Showing: <b>nothing yet</b></span><ul class="log" aria-label="Requests, every key"></ul></div>
      <div class="pane"><span class="cap">Wait for a pause<small>older requests cancelled</small></span><span class="shown">Showing: <b>nothing yet</b></span><ul class="log" aria-label="Requests, after a pause"></ul></div>
    </div>
    <span class="vh" role="status"></span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Figtree, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-deb :where(input, ul, b, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-deb, .s-deb *, .s-deb *::before, .s-deb *::after { box-sizing: border-box; }
.s-deb { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-deb button { font: inherit; cursor: pointer; }
.s-dly,.s-rsv,.s-esum,.s-lbl,.s-pwd,.s-dbl,.s-deb,.s-inl,.s-fcs,.s-back { background: #fff; color: #1f2430; font-size: 12px; padding: 12px 14px; }
.s-dly .two,.s-rsv .two,.s-dbl .two,.s-deb .two,.s-inl .two { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 10px; }
.s-dly .cap,.s-rsv .cap,.s-dbl .cap,.s-deb .cap,.s-inl .cap { font: 600 11px/1.3 var(--body); color: #1f2430; }
.s-dly .cap small,.s-rsv .cap small,.s-dbl .cap small,.s-deb .cap small,.s-inl .cap small { display: block; font-weight: 400; color: #5f6672; }
.s-deb { overflow-wrap: anywhere; display: grid; grid-template-rows: auto 1fr; gap: 8px; }
.s-deb .two,.s-deb .pane { min-height: 0; }
.s-deb input { width: 100%; border: 1px solid #8a919e; border-radius: 6px; padding: 7px 9px; font: 13px var(--body); }
.s-deb .pane { display: grid; grid-template-rows: auto auto 1fr; gap: 5px; }
.s-deb .shown { font-size: 11px; }
.s-deb .shown b { font-family: var(--mono); }
.s-deb .shown.stale b { color: #b3261e; }
.s-deb .log { margin: 0; padding: 6px 8px; border: 1px solid #e3e6ec; border-radius: 7px; font: 10.5px/1.5 var(--mono); color: #4a5160; overflow: auto; min-height: 0; list-style: none; }
.s-deb .log .x { text-decoration: line-through; color: #8a919e; }
.s-deb .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-deb:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // search as you type: slow replies for short queries arrive last; a pause plus cancelling keeps the right results
  (() => {
    const st = demo;
    const inp = $('input', st), panes = $$('.pane', st); let timer = 0, latest = 0, seq = 0;
    const SHOP = ['Desk lamp', 'Floor lamp', 'Table lamp', 'Clip lamp', 'Lamp shade', 'Lampstand', 'Ladder', 'Large plate', 'Lunch box'];
    const count = q => { const n = SHOP.filter(x => x.toLowerCase().includes(q.toLowerCase())).length; $('[role=status]', st).textContent = `${n || 'No'} ${n === 1 ? 'product' : 'products'} for ${q}`; };   // after the pause only
    const fake = q => new Promise(res => setTimeout(() => res(q), Math.max(120, 900 - q.length * 170)));   // shorter queries are slower here, like a busy index
    const log = (pane, txt, cls) => { const li = document.createElement('li'); li.textContent = txt; if (cls) li.className = cls; $('.log', pane).append(li); $('.log', pane).scrollTop = 1e6; return li; };
    const show = (pane, q) => { const s = $('.shown', pane), b = document.createElement('b'); b.textContent = q || 'nothing'; s.replaceChildren('Showing: ', b); s.classList.toggle('stale', q !== inp.value.trim()); };
    inp.addEventListener('input', () => {
      const q = inp.value.trim(); if (!q) return;
      const li = log(panes[0], 'GET ?q=' + q); fake(q).then(r => { li.textContent += '  done'; show(panes[0], r); });
      clearTimeout(timer); timer = setTimeout(() => { const id = ++seq; latest = id; $$('.log li', panes[1]).forEach(x => { if (/pending/.test(x.textContent)) { x.textContent = x.textContent.replace('pending', 'cancelled'); x.className = 'x'; } });
        const l2 = log(panes[1], 'GET ?q=' + q + '  pending'); fake(q).then(r => { if (id !== latest) return; l2.textContent = 'GET ?q=' + q + '  done'; show(panes[1], r); count(r); }); }, 300);
    });
    inp.addEventListener('input', () => panes.forEach(p => { const s = $('.shown', p); s.classList.toggle('stale', !!$('b', s) && $('b', s).textContent !== 'nothing yet' && $('b', s).textContent !== inp.value.trim()); }));
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      createElement: tag => document.createElement(tag)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiDebounce extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-debounce')) customElements.define('kui-debounce', KuiDebounce);
}
