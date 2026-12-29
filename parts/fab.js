// Floating action button (speed dial), from kindofui: https://kindofui.suryapratik.dev/patterns/fab
// SPDX-License-Identifier: MIT-0
// Use it as <kui-fab></kui-fab>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-fab center">
    <div class="phone open" id="fabph">
      <div class="hd2">Notes</div><div class="lst"><div></div><div></div><div></div><div></div></div>
      <span class="scrim"></span>
      <div class="sd"><div class="act"><span>Photo</span><button aria-label="Photo">◉</button></div><div class="act"><span>Checklist</span><button aria-label="Checklist">☑︎</button></div><div class="act"><span>Voice note</span><button aria-label="Voice note">♪</button></div><button class="main" aria-expanded="true" aria-label="Create">+</button></div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-fab :where(button) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-fab, .s-fab *, .s-fab *::before, .s-fab *::after { box-sizing: border-box; }
.s-fab { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-fab button { font: inherit; cursor: pointer; }
.center { display: grid; place-items: center; }
.phone { width: 172px; height: 262px; border-radius: 26px; border: 6px solid #1b1d22; background: #fff; position: relative; overflow: hidden; color: #1b1d22; font-size: 11px; }
.s-fab { background: #e9ecf1; }
.s-fab .hd2 { padding: 12px; font: 700 16px var(--display); }
.s-fab .lst { padding: 0 12px; display: grid; gap: 8px; }
.s-fab .lst div { background: #f3f4f7; border-radius: 8px; height: 34px; }
.s-fab .scrim { position: absolute; inset: 0; background: rgba(255,255,255,.75); opacity: 0; pointer-events: none; transition: opacity .2s; }
.s-fab .phone.open .scrim { opacity: 1; }
.s-fab .sd { position: absolute; inset-inline-end: 12px; bottom: 12px; display: grid; justify-items: end; gap: 10px; z-index: 2; }
.s-fab .act { display: flex; align-items: center; gap: 8px; opacity: 0; transform: translateY(10px); transition: .2s; pointer-events: none; }
.s-fab .phone.open .act { opacity: 1; transform: none; pointer-events: auto; }
.s-fab .act span { background: #fff; box-shadow: 0 1px 4px rgba(0,0,0,.2); border-radius: 4px; padding: 2px 6px; font-size: 10px; }
.s-fab .act button { width: 36px; height: 36px; border-radius: 50%; border: 0; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.25); font-size: 14px; margin-inline-end: 6px; color: #1f2430; }
.s-fab .main { width: 48px; height: 48px; line-height: 1; border-radius: 16px; border: 0; background: #3557e0; color: #fff; font-size: 26px; box-shadow: 0 4px 10px rgba(53,87,224,.4); transition: transform .2s; }
.s-fab .phone.open .main { transform: rotate(45deg); }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-fab, .s-fab *, .s-fab *::before, .s-fab *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-fab:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-fab[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); return el; };

  on('#fabph .main', 'click', e => { const o = $('#fabph').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); });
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

class KuiFab extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-fab')) customElements.define('kui-fab', KuiFab);
}
