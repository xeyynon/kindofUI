// Minimalism, from kindofui: https://kindofui.vercel.app/patterns/minimal
// SPDX-License-Identifier: MIT-0
// Use it as <kui-minimal></kui-minimal>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-min">
    <small>Notes</small>
    <h4 role="none">Write less.<br>Mean more.</h4>
    <p>A blank page, a blinking cursor and nothing else in your way.</p>
    <a href="#minimal">Start writing →</a>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-min :where(a, h4, p, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-min, .s-min *, .s-min *::before, .s-min *::after { box-sizing: border-box; }
.s-min { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-min button { font: inherit; cursor: pointer; }
.s-min { background: #fff; color: #111; padding: 36px 34px; display: flex; flex-direction: column; justify-content: safe center; gap: 12px; }
.s-min small { font: 500 11px var(--body); letter-spacing: .14em; text-transform: uppercase; color: #6e6e6e; }
.s-min h4 { font: 500 30px/1.1 var(--body); margin: 0; letter-spacing: -.02em; }
.s-min p { margin: 0; color: #6e6e6e; font-size: 13px; max-width: 30ch; }
.s-min a { color: #111; font-size: 13px; }
`;

class KuiMinimal extends (globalThis.HTMLElement || class {}) {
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
  }
  disconnectedCallback() {
    queueMicrotask(() => { if (!this.isConnected && this.#life) { this.#life.abort(); this.#life = null; } });
  }
}
if (globalThis.customElements && !customElements.get('kui-minimal')) customElements.define('kui-minimal', KuiMinimal);
}
