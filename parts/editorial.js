// Editorial / typography-led, from kindofui: https://kindofui.vercel.app/patterns/editorial
// SPDX-License-Identifier: MIT-0
// Use it as <kui-editorial></kui-editorial>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-edit">
    <span class="kick">THE WEEKEND ESSAY</span>
    <h4 role="none">The slow return of the printed page</h4>
    <div class="by">By Meera Iyer · 8 min read</div>
    <div class="cols">Independent bookshops reported their best year in a decade, and readers say the reason is simple. A book asks for nothing back: no alerts, no feeds, no streaks to protect.</div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree, DM Serif Display */
/* the tag styles of your page do not change this demo */
.s-edit :where(h4) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-edit, .s-edit *, .s-edit *::before, .s-edit *::after { box-sizing: border-box; }
.s-edit { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-edit button { font: inherit; cursor: pointer; }
.s-edit { background: #fbfbf9; color: #111; padding: 20px 22px; display: grid; grid-template-columns: minmax(0,1fr); gap: 10px; align-content: start; }
.s-edit .kick { font: 700 10px var(--body); letter-spacing: .2em; color: #c0262d; }
.s-edit h4 { font: 400 36px/.98 "DM Serif Display",Georgia,serif; margin: 0; letter-spacing: -.01em; }
.s-edit .by { font: 11px var(--body); color: #666; border-top: 1px solid #111; border-bottom: 1px solid #ddd; padding: 5px 0; }
.s-edit .cols { columns: 2; column-gap: 16px; font: 12px/1.5 Georgia,serif; color: #333; }
.s-edit .cols::first-letter { float: left; font: 400 40px/.8 "DM Serif Display",serif; margin: 4px 6px 0 0; color: #111; }
`;

class KuiEditorial extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-editorial')) customElements.define('kui-editorial', KuiEditorial);
}
