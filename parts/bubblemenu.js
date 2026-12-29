// Selection toolbar, from kindofui: https://kindofui.suryapratik.dev/patterns/bubblemenu
// SPDX-License-Identifier: MIT-0
// Use it as <kui-bubblemenu></kui-bubblemenu>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-bub">
    <div class="doc" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Draft" spellcheck="false">Our new store opens on Monday in Indiranagar. <span class="sel">The first 50 visitors</span> get a free filter coffee.</div>
    <div class="bar" role="toolbar" aria-label="Format the selected text"><button type="button" data-c="b" aria-pressed="false" aria-label="Bold"><b>B</b></button><button type="button" data-c="i" aria-pressed="false" aria-label="Italic"><i>I</i></button><button type="button" data-c="u" aria-pressed="false" aria-label="Underline"><u>U</u></button><button type="button" data-c="h" aria-pressed="false">Highlight</button></div>
    <p class="h">Select other words. The toolbar follows.</p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-bub :where(button, p, b, i, u) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-bub, .s-bub *, .s-bub *::before, .s-bub *::after { box-sizing: border-box; }
.s-bub { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-bub button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-bub { background: #fff; color: #1f2430; padding: 78px 22px 0; display: flex; flex-direction: column; font-size: 16px; line-height: 1.7; }
.s-bub .doc { flex: none; outline-offset: 6px; border-radius: 4px; }
.s-bub .sel { background: #bcd3fb; }
.s-bub .b { font-weight: 700; }
.s-bub .i { font-style: italic; }
.s-bub .u { text-decoration: underline; text-underline-offset: 3px; }
.s-bub .h:not(p) { background: #ffe58a; }
.s-bub .bar { position: absolute; display: flex; gap: 2px; padding: 4px; border-radius: 8px; background: #1f2430; }
.s-bub .bar button { min-width: 32px; height: 32px; padding: 0 9px; border: 0; border-radius: 5px; background: none; color: #fff; font: 14px var(--body); cursor: pointer; }
.s-bub .bar button:hover { background: #3a4257; }
.s-bub .bar button[aria-pressed="true"] { background: #fff; color: #1f2430; }
.s-bub .bar button:focus-visible { outline: 2px solid #9db4ff; outline-offset: 1px; }
.s-bub p.h { flex: none; margin: auto 0 12px; padding-top: 8px; font-size: 12px; color: #5b6475; }
.s-scrim .sh[hidden],.s-bub .bar[hidden] { display: none; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout, ResizeObserver, getSelection) {
document.querySelectorAll('.s-bub:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // selection toolbar: follows the selected words; the selection is kept as a span, so the buttons know what to change
  (() => { const s = demo; const doc = $('.doc', s), bar = $('.bar', s), F = ['b', 'i', 'u', 'h']; let sel = $('.sel', s);
    const place = () => { bar.hidden = !sel; if (!sel || !s.offsetWidth) return; const k = s.getBoundingClientRect().width / s.offsetWidth || 1, r = sel.getClientRects()[0], o = s.getBoundingClientRect(); if (!r) return;
      bar.style.left = Math.max(10, Math.min(s.clientWidth - bar.offsetWidth - 10, (r.left - o.left) / k)) + 'px'; bar.style.top = Math.max(6, (r.top - o.top) / k - bar.offsetHeight - 6) + 'px'; $$('button', bar).forEach(b => b.setAttribute('aria-pressed', sel.classList.contains(b.dataset.c))); };
    const drop = () => { if (!sel) return; sel.classList.remove('sel'); if (!F.some(c => sel.classList.contains(c))) sel.replaceWith(...sel.childNodes); sel = null; doc.normalize(); };
    const take = () => { const g = getSelection(); if (!g.rangeCount || !doc.contains(g.anchorNode) || !doc.contains(g.focusNode)) return; const r = g.getRangeAt(0); if (r.collapsed || !r.toString().trim()) { drop(); return place(); }
      const n = document.createElement('span'), t = r.toString(); n.className = 'sel'; if (sel && sel.textContent === t) return; n.append(r.extractContents()); $$('span', n).forEach(x => { if (x.textContent === t) F.forEach(c => { if (x.classList.contains(c)) n.classList.add(c); }); x.classList.remove('sel'); }); r.insertNode(n); drop(); sel = n; g.removeAllRanges(); place(); };
    doc.addEventListener('pointerup', () => setTimeout(take)); doc.addEventListener('keyup', e => { if (e.key === 'Shift') take(); }); doc.addEventListener('input', () => { if (sel && !doc.contains(sel)) sel = null; place(); });
    bar.addEventListener('pointerdown', e => e.preventDefault()); const B = $$('button', bar), stop = b => B.forEach(x => { x.tabIndex = x === b ? 0 : -1; }); stop(B[0]);
      // the toolbar is one Tab stop: the arrow keys, Home and End move in it, and it remembers the last button
      bar.addEventListener('keydown', e => { const i = B.indexOf(e.target), n = B.length, to = B[{ ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key]]; if (i < 0 || !to || e.ctrlKey || e.metaKey || e.altKey) return; e.preventDefault(); e.stopPropagation(); stop(to); to.focus(); });
      B.forEach(b => b.addEventListener('click', () => { stop(b); if (sel) { sel.classList.toggle(b.dataset.c); place(); } }));
    new ResizeObserver(place).observe(s); place();
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  const watchers = new Set(); signal.addEventListener('abort', () => watchers.forEach(w => w.disconnect()));
  // Browsers do not agree on how to read a selection inside an element
  const selection = () => {
    if (root.getSelection) return root.getSelection();
    const all = getSelection(); if (!all.getComposedRanges || (all.anchorNode && root.contains(all.anchorNode))) return all;
    const r = all.getComposedRanges({ shadowRoots: [root] })[0] || all.getComposedRanges(root)[0], range = document.createRange(); if (!r) return all;
    range.setStart(r.startContainer, r.startOffset); range.setEnd(r.endContainer, r.endOffset);
    return { rangeCount: 1, anchorNode: r.startContainer, focusNode: r.endContainer, getRangeAt: () => range, removeAllRanges: () => all.removeAllRanges() };
  };
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      createElement: tag => document.createElement(tag)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; },
    function (run, options) { const w = new ResizeObserver(run, options); watchers.add(w); return w; },
    selection
  ];
}

class KuiBubblemenu extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-bubblemenu')) customElements.define('kui-bubblemenu', KuiBubblemenu);
}
