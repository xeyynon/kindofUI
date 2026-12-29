// Apple HIG (iOS style), from kindofui: https://kindofui.suryapratik.dev/patterns/ios
// SPDX-License-Identifier: MIT-0
// Use it as <kui-ios></kui-ios>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-ios">
    <h4>Settings</h4><div class="sr">⌕ Search</div>
    <div class="grp"><div class="row"><i style="background:#ff9500">✈</i><span>Airplane Mode</span><button class="isw" aria-pressed="false" aria-label="Airplane Mode" data-toggle></button></div><div class="row"><i style="background:#007aff">≋</i><span>Wi‑Fi</span><em>Home_5G</em><b>›</b></div><div class="row"><i style="background:#34c759">◉</i><span>Mobile Data</span><b>›</b></div></div>
    <div class="grp"><div class="row"><i style="background:#ff3b30">◔</i><span>Notifications</span><b>›</b></div></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-ios :where(button, h4, b, i, em) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-ios, .s-ios *, .s-ios *::before, .s-ios *::after { box-sizing: border-box; }
.s-ios { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-ios button { font: inherit; cursor: pointer; }
.s-ios { overflow-wrap: anywhere; background: #f2f2f7; color: #000; font: 13px -apple-system,"SF Pro Text",system-ui,sans-serif; padding: 14px 16px; display: grid; grid-auto-rows: max-content; gap: 8px; align-content: start; }
.s-ios h4 { margin: 0; font-size: 26px; font-weight: 700; }
.s-ios .sr { background: #e3e3e8; border-radius: 10px; padding: 6px 10px; color: #65656a; }
.s-ios .grp { background: #fff; border-radius: 10px; overflow: hidden; }
.s-ios .row { display: flex; align-items: center; gap: 10px; padding: 6px 12px; border-bottom: .5px solid #d1d1d6; min-height: 38px; }
.s-ios .row:last-child { border: 0; }
.s-ios .row i { width: 26px; height: 26px; border-radius: 7px; color: #fff; font-style: normal; display: grid; place-items: center; font-size: 13px; flex: none; }
.s-ios .row span { flex: 1; min-width: min-content; overflow-wrap: break-word; }
.s-ios .row em { min-width: 0; }
.s-ios em { font-style: normal; color: #76767b; }
.s-ios .row b { color: #c4c4c7; font-size: 18px; font-weight: 400; line-height: 1; }
.s-ios .isw { width: 46px; height: 28px; border-radius: 14px; border: 0; background: #e9e9ea; position: relative; padding: 0; transition: background .2s; flex: none; }
.s-ios .isw::after { content: ""; position: absolute; top: 2px; left: 2px; width: 24px; height: 24px; border-radius: 50%; background: #fff; box-shadow: 0 2px 4px rgba(0,0,0,.2); transition: left .2s; }
.s-ios .isw[aria-pressed="true"] { background: #34c759; }
.s-ios .isw[aria-pressed="true"]::after { left: 20px; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-ios, .s-ios *, .s-ios *::before, .s-ios *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-ios:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // generic toggles
  $$('[data-toggle]').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')));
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

class KuiIos extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-ios')) customElements.define('kui-ios', KuiIos);
}
