// Dock, from kindofui: https://kindofui.suryapratik.dev/patterns/dock
// SPDX-License-Identifier: MIT-0
// Use it as <kui-dock></kui-dock>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-dock">
    <div class="mb"><b>Files</b><span>File</span><span>Edit</span><span>View</span></div>
    <div class="dk"><button type="button" class="run" data-n="Home" aria-label="Home, running" style="background:linear-gradient(#5ac8fa,#007aff)">⌂</button><button type="button" class="run" data-n="Mail" aria-label="Mail, running" style="background:linear-gradient(#64d2ff,#0a84ff)">✉︎</button><button type="button" data-n="Music" aria-label="Music" style="background:linear-gradient(#ff6b8b,#ff2d55)">♫</button><button type="button" class="run" data-n="Photos" aria-label="Photos, running" style="background:linear-gradient(#ffd60a,#ff9f0a)">✿</button><button type="button" data-n="Notes" aria-label="Notes" style="background:linear-gradient(#ffe082,#ffc107)">✎</button><button type="button" data-n="Settings" aria-label="Settings" style="background:linear-gradient(#a1a1aa,#52525b)">⚙︎</button></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-dock :where(button, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-dock, .s-dock *, .s-dock *::before, .s-dock *::after { box-sizing: border-box; }
.s-dock { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-dock button { font: inherit; cursor: pointer; }
.s-dock { --ring: #fff; background: linear-gradient(160deg,#ee9ca7,#6a82fb 60%,#1c2551) #3b4691; color: #fff; display: grid; align-content: end; justify-items: center; padding-bottom: 14px; }
.s-dock .mb { position: absolute; top: 0; left: 0; right: 0; padding: 4px 12px; background: rgba(255,255,255,.25); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); font-size: 11px; display: flex; gap: 14px; }
.s-dock .dk { display: flex; align-items: flex-end; gap: 6px; padding: 6px 8px; border-radius: 18px; background: rgba(255,255,255,.22); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border: 1px solid rgba(255,255,255,.35); height: 58px; }
.s-dock .dk button { border: 0; padding: 0; font: inherit; width: 40px; height: 40px; border-radius: 10px; display: grid; place-items: center; font-size: 18px; color: #fff; transform-origin: 50% 100%; transition: transform .15s; box-shadow: 0 2px 6px rgba(0,0,0,.2); cursor: pointer; position: relative; }
.s-dock .dk button:is(:hover,:focus-visible) { transform: scale(1.55); }
.s-dock .dk button:hover + button,.s-dock .dk button:has(+ button:hover) { transform: scale(1.25); }
.s-dock .dk button::after { content: attr(data-n); position: absolute; bottom: calc(100% + 6px); background: rgba(30,30,30,.85); font-size: 8px; padding: 2px 5px; border-radius: 4px; white-space: nowrap; opacity: 0; transition: opacity .15s; pointer-events: none; }
.s-dock .dk button:is(:hover,:focus-visible)::after { opacity: 1; }
.s-dock .dk button.run::before { content: ""; position: absolute; bottom: -5px; width: 4px; height: 4px; border-radius: 50%; background: #fff; }
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))) {
  .s-dock .mb { background: rgba(255,255,255,.6); }
  .s-dock .dk { background: rgba(255,255,255,.5); }
}
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-dock, .s-dock *, .s-dock *::before, .s-dock *::after { animation: none !important; transition: none !important; }
}
`;

class KuiDock extends (globalThis.HTMLElement || class {}) {
  #life = null;
  connectedCallback() {
    if (this.#life) return;   // it was only moved
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), { signal } = this.#life = new AbortController();
    root.innerHTML = '<style>' + css + '</style>' + html;
  }
  disconnectedCallback() {
    queueMicrotask(() => { if (!this.isConnected && this.#life) { this.#life.abort(); this.#life = null; } });
  }
}
if (globalThis.customElements && !customElements.get('kui-dock')) customElements.define('kui-dock', KuiDock);
}
