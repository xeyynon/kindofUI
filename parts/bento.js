// Bento grid, from kindofui: https://kindofui.suryapratik.dev/patterns/bento
// SPDX-License-Identifier: MIT-0
// Use it as <kui-bento></kui-bento>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-bento">
    <div class="b1"><span>Pro camera system</span><big>Titanium.<br>Strong. Light.</big></div>
    <div class="b2"><span>Battery</span><big>22h</big></div>
    <div class="b3"><span>Chip</span><big>A18</big></div>
    <div class="b4"><span>48MP Main · 5× Telephoto</span><div class="bars"><i style="height:40%"></i><i style="height:70%"></i><i style="height:55%"></i><i style="height:90%"></i><i style="height:65%"></i><i style="height:100%"></i></div></div>
    <div class="b5"><span>USB‑C</span><big>10Gb/s</big></div>
    <div class="b6"><span>Action button</span><big>One press.</big></div>
    <div class="b7"><span>Colors</span><big>4</big></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-bento :where(i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-bento, .s-bento *, .s-bento *::before, .s-bento *::after { box-sizing: border-box; }
.s-bento { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-bento button { font: inherit; cursor: pointer; }
.s-bento { background: #ebebee; padding: 10px; display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); grid-template-rows: repeat(3,minmax(min-content,1fr)); gap: 8px; container-type: inline-size; }
.s-bento > div { background: #fff; border-radius: 14px; padding: 10px; color: #111; display: flex; flex-direction: column; justify-content: space-between; overflow: clip; font-size: 10.5px; line-height: 1.25; }
.s-bento big { font: 700 20px/1 var(--display); display: block; }
.s-bento .b1 { grid-column: span 2; grid-row: span 2; background: linear-gradient(155deg,#1d1d20,#43444b); color: #fff; }
.s-bento .b1 big { font-size: 24px; }
@container (max-width:380px) {
  .s-bento > div { padding: 8px; }
  .s-bento big { font-size: 15px; }
  .s-bento .b1 big { font-size: 21px; }
}
@container (max-width:300px) {
  .s-bento > div { padding: 7px; }
  .s-bento big { font-size: 12.5px; }
  .s-bento .b1 big { font-size: 18px; }
}
.s-bento .b3 { background: #d9f99d; }
.s-bento .b4 { grid-column: span 2; }
@container (max-width:15em) {
  .s-bento .b2,.s-bento .b4 { min-height: 5.7em; }
}
.s-bento .b6 { grid-column: span 2; background: #dbe7ff; }
.s-bento .bars { display: flex; gap: 3px; align-items: end; height: 22px; }
.s-bento .bars i { flex: 1; background: #111; border-radius: 2px; }
`;

class KuiBento extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-bento')) customElements.define('kui-bento', KuiBento);
}
