// F-pattern & Z-pattern, from kindofui: https://kindofui.suryapratik.dev/patterns/fz
// SPDX-License-Identifier: MIT-0
// Use it as <kui-fz></kui-fz>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage wf s-fz">
    <div class="pg bx">
      <span class="lbl">F-pattern · text page</span>
      <div class="ln" style="width:95%"></div><div class="ln" style="width:90%"></div><div class="ln" style="width:60%"></div><div class="ln" style="width:55%"></div><div class="ln" style="width:30%"></div><div class="ln" style="width:35%"></div><div class="ln" style="width:25%"></div><div class="ln" style="width:28%"></div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="10,20 90,20 10,20 10,42 60,42 10,42 10,95" fill="none" stroke="#e5484d" stroke-width="2" vector-effect="non-scaling-stroke" stroke-dasharray="4 3"></polyline></svg>
    </div>
    <div class="pg bx">
      <span class="lbl">Z-pattern · landing page</span>
      <div style="display:flex;justify-content:space-between"><div class="ln" style="width:30%"></div><div class="ln" style="width:30%"></div></div>
      <div style="height:60px"></div>
      <div style="display:flex;justify-content:space-between;align-items:center"><div class="ln" style="width:40%"></div><span style="background:#3557e0;color:#fff;border-radius:4px;padding:3px 8px;font-size:10px">CTA</span></div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="12,24 88,24 12,82 88,82" fill="none" stroke="#e5484d" stroke-width="2" vector-effect="non-scaling-stroke" stroke-dasharray="4 3"></polyline></svg>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* base styles the site gives every demo (scoped to this demo) */
.s-fz, .s-fz *, .s-fz *::before, .s-fz *::after { box-sizing: border-box; }
.s-fz { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-fz button { font: inherit; cursor: pointer; }
.wf { background: #f3f4f7; color: #2b3040; }
.bx { background: #fff; border: 1px solid #dfe3ea; border-radius: 6px; }
.ln { height: 6px; border-radius: 3px; background: #d6dbe4; }
.s-fz { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; padding: 14px; }
.s-fz .pg { position: relative; padding: 10px; display: grid; gap: 7px; align-content: start; }
.s-fz .pg svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.s-fz svg:dir(rtl) { transform: scaleX(-1); }
.s-fz .lbl { font: 700 11px var(--mono); margin-bottom: 2px; }
`;

class KuiFz extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-fz')) customElements.define('kui-fz', KuiFz);
}
