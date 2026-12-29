// Retro-futurism, from kindofui: https://kindofui.suryapratik.dev/patterns/retrofuture
// SPDX-License-Identifier: MIT-0
// Use it as <kui-retrofuture></kui-retrofuture>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-rf">
    <svg class="atom" viewBox="0 0 120 120" aria-hidden="true"><g fill="none" stroke="#1d3c45" stroke-width="3"><ellipse cx="60" cy="60" rx="54" ry="18"></ellipse><ellipse cx="60" cy="60" rx="54" ry="18" transform="rotate(60 60 60)"></ellipse><ellipse cx="60" cy="60" rx="54" ry="18" transform="rotate(120 60 60)"></ellipse></g><circle cx="60" cy="60" r="10" fill="#e8743b"></circle></svg>
    <div><small>WORLD'S FAIR · 1962</small><h4>The Home of Tomorrow</h4><p>Push-button kitchens. Rocket-speed travel. Living, made modern.</p><button>Book a tour</button></div>
    <span class="star"></span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-rf :where(button, h4, p, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-rf, .s-rf *, .s-rf *::before, .s-rf *::after { box-sizing: border-box; }
.s-rf { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-rf button { font: inherit; cursor: pointer; }
.s-rf { background: #f3e9d2; color: #1d3c45; display: flex; flex-wrap: wrap; align-items: center; gap: 0 16px; padding: 0 20px; }
.s-rf > div { flex: 1 1 9.5em; min-width: 0; }
.s-rf .atom { width: 110px; height: 110px; animation: spin 14s linear infinite; }
.s-rf small { font: 700 10px var(--mono); letter-spacing: .15em; color: #b34802; }
.s-rf h4 { font: 800 26px/1 var(--display); font-style: italic; margin: 4px 0 6px; }
.s-rf p { margin: 0 0 10px; font-size: 12px; }
.s-rf button { border: 0; background: #1f766b; color: #fff; font-weight: 700; padding: 8px 16px; border-radius: 999px 999px 999px 4px; }
.s-rf .star { position: absolute; right: 18px; top: 18px; width: 40px; height: 40px; background: #e8743b; clip-path: polygon(50% 0,58% 40%,100% 50%,58% 60%,50% 100%,42% 60%,0 50%,42% 40%); }
@media (prefers-reduced-motion:reduce) {
  .s-rf .atom { animation: none; }
}
@keyframes spin {
  to{transform:rotate(1turn)}
}
`;

class KuiRetrofuture extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-retrofuture')) customElements.define('kui-retrofuture', KuiRetrofuture);
}
