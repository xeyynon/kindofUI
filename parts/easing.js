// Easing curves, from kindofui: https://kindofui.suryapratik.dev/patterns/easing
// SPDX-License-Identifier: MIT-0
// Use it as <kui-easing></kui-easing>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-ease go" id="ease">
    <div class="tk3"><span>linear</span><i style="--e:linear"></i></div>
    <div class="tk3"><span>ease-out</span><i style="--e:cubic-bezier(0,0,.2,1)"></i></div>
    <div class="tk3"><span>ease-in-out</span><i style="--e:cubic-bezier(.4,0,.2,1)"></i></div>
    <div class="tk3"><span>spring</span><i style="--e:cubic-bezier(.34,1.56,.64,1)"></i></div>
    <button id="ease-b">Replay</button>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-ease :where(button, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-ease, .s-ease *, .s-ease *::before, .s-ease *::after { box-sizing: border-box; }
.s-ease { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-ease button { font: inherit; cursor: pointer; }
.s-ease { background: #fff; color: #1f2430; padding: 16px 18px; display: grid; gap: 12px; align-content: safe center; font-size: 11px; }
.s-ease .tk3 { display: grid; grid-template-columns: 76px 1fr; align-items: center; gap: 10px; }
.s-ease .tk3 span { font: 11px var(--mono); color: #555; }
.s-ease .tk3 i { display: block; height: 26px; background: #f3f4f7; border-radius: 13px; position: relative; }
.s-ease .tk3 i::after { content: ""; position: absolute; left: 3px; top: 3px; width: 20px; height: 20px; border-radius: 50%; background: #3557e0; }
.s-ease.go .tk3 i::after { animation: slide 1.2s var(--e) forwards; }
.s-ease button { justify-self: start; border: 1px solid #cfd5dd; background: #fff; border-radius: 6px; padding: 5px 12px; color: #1f2430; }
@media (prefers-reduced-motion:reduce) {
  .s-ease.go .tk3 i::after { animation: none; left: calc(100% - 23px); }
}
@keyframes slide {
  to{left:calc(100% - 23px)}
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-ease:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-ease[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  [demo, ...demo.querySelectorAll('[id]')].forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); return el; };

  on('#ease-b', 'click', () => { const s = demo; s.classList.remove('go'); void s.offsetWidth; s.classList.add('go'); });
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

class KuiEasing extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-easing')) customElements.define('kui-easing', KuiEasing);
}
