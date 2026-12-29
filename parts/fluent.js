// Fluent (Windows style), from kindofui: https://kindofui.suryapratik.dev/patterns/fluent
// SPDX-License-Identifier: MIT-0
// Use it as <kui-fluent></kui-fluent>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-flu">
    <nav class="nv" aria-label="Settings"><a href="#fluent">⌂ Home</a><a href="#fluent" class="on" aria-current="page">▭ System</a><a href="#fluent">✱ Bluetooth</a><a href="#fluent">◐ Personalisation</a><a href="#fluent">☰ Apps</a></nav>
    <div class="mn"><h4>Display</h4><div class="fc"><span>Brightness</span><input type="range" id="flu-r" value="70" aria-label="Brightness"></div><div class="fc"><span>Night light<small>Warmer colours at night</small></span><button class="fsw" aria-pressed="true" aria-label="Night light" data-toggle></button></div><div class="fc"><span>HDR<small>Brighter, more vivid video</small></span><button class="fsw" aria-pressed="false" aria-label="HDR" data-toggle></button></div></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-flu :where(a, button, input, h4, small, nav) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-flu, .s-flu *, .s-flu *::before, .s-flu *::after { box-sizing: border-box; }
.s-flu { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-flu button { font: inherit; cursor: pointer; }
.s-flu { background: #f2f3f7 linear-gradient(135deg,#eef2f7,#f5eff3); color: #1b1b1b; font: 12px "Segoe UI Variable","Segoe UI",system-ui,sans-serif; display: grid; grid-template-columns: 118px minmax(0,1fr); }
.s-flu .nv { padding: 12px 3px; display: grid; grid-template-columns: minmax(0,1fr); gap: 2px; align-content: start; }
.s-flu .nv a { color: inherit; text-decoration: none; padding: 6px 8px; border-radius: 5px; position: relative; }
.s-flu .nv a.on { background: rgba(0,0,0,.05); }
.s-flu .nv a:focus-visible { outline-offset: 1px; }
.s-flu .nv a.on::before { content: ""; position: absolute; left: 0; top: 25%; bottom: 25%; width: 3px; border-radius: 2px; background: #0067c0; }
.s-flu .mn { padding: 12px; display: grid; gap: 6px; align-content: start; min-width: 0; }
.s-flu h4 { margin: 0 0 6px; font-size: 18px; font-weight: 600; }
.s-flu .fc { background: rgba(255,255,255,.75); border: 1px solid #e5e5e5; border-radius: 6px; padding: 9px 12px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px 4px; }
.s-flu .fc span { display: grid; flex: 1 1 0; min-width: min-content; }
.s-flu small { color: #666; font-size: 10.5px; }
.s-flu input[type=range] { accent-color: #0067c0; flex: 1 1 60px; max-width: 90px; min-width: 0; margin-inline: 0; }
.s-flu .fsw { width: 40px; height: 20px; border-radius: 10px; border: 1px solid #868686; background: #fff; position: relative; padding: 0; flex: none; }
.s-flu .fsw::after { content: ""; position: absolute; top: 3px; left: 3px; width: 12px; height: 12px; border-radius: 50%; background: #5d5d5d; transition: left .15s; }
.s-flu .fsw[aria-pressed="true"] { background: #0067c0; border-color: #0067c0; }
.s-flu .fsw[aria-pressed="true"]::after { left: 23px; background: #fff; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-flu, .s-flu *, .s-flu *::before, .s-flu *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-flu:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-flu[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // generic toggles
  $$('[data-toggle]').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')));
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

class KuiFluent extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-fluent')) customElements.define('kui-fluent', KuiFluent);
}
