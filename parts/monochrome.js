// Monochrome, from kindofui: https://kindofui.suryapratik.dev/patterns/monochrome
// SPDX-License-Identifier: MIT-0
// Use it as <kui-monochrome></kui-monochrome>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-mono">
    <div class="l"><svg viewBox="0 0 120 70" aria-hidden="true"><path d="M8 52 C20 50 34 40 44 26 L58 30 C64 40 80 44 104 46 C112 47 114 56 108 60 L14 62 C8 62 6 56 8 52Z" fill="#fff"></path><path d="M14 62 L108 60" stroke="#000" stroke-width="3"></path><path d="M50 34 l6 2 M54 38 l6 2 M58 42 l6 2" stroke="#000" stroke-width="2"></path></svg></div>
    <div class="r"><small>MODEL 01</small><h4>Everyday Runner</h4><p>One colour. Zero noise.</p><b>₹6,999</b><button type="button">Add to bag</button><p class="say" role="status"></p></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-mono :where(button, h4, p, b, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-mono, .s-mono *, .s-mono *::before, .s-mono *::after { box-sizing: border-box; }
.s-mono { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-mono button { font: inherit; cursor: pointer; }
.s-mono { background: #fff; color: #000; display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); overflow-wrap: anywhere; container-type: inline-size; }
.s-mono .l { background: #000; display: grid; place-items: center; padding: 16px; }
.s-mono .l svg { width: 100%; max-width: 150px; }
.s-mono .r { padding: 18px; display: grid; gap: 6px; align-content: center; }
.s-mono small { font: 600 10px var(--mono); letter-spacing: .2em; }
.s-mono h4 { margin: 0; font: 800 24px/1 var(--display); }
.s-mono p { margin: 0; font-size: 12px; color: #555; }
.s-mono button { justify-self: start; background: #000; color: #fff; border: 0; padding: 8px 16px; font-weight: 600; }
@container (max-width:270px) {
  .s-mono .r { padding: 18px 10px; }
  .s-mono h4 { font-size: 19px; }
  .s-mono button { padding-inline: 12px; }
}
.s-mono .r .say:empty { position: absolute; }
.s-mono .r .say { color: #000; }
.s-mono :focus-visible { outline: 2px solid #000; outline-offset: 2px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-mono:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // Monochrome: the bag
  (() => { const st = demo; const b = $('button', st), say = $('.say', st);
    b.addEventListener('click', () => { const on = !say.textContent; say.textContent = on ? 'One pair is in your bag.' : ''; b.textContent = on ? 'Remove' : 'Add to bag'; });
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

class KuiMonochrome extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-monochrome')) customElements.define('kui-monochrome', KuiMonochrome);
}
