// Live collaboration, from kindofui: https://kindofui.suryapratik.dev/patterns/collab
// SPDX-License-Identifier: MIT-0
// Use it as <kui-collab></kui-collab>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-collab">
    <div class="tb"><b>Q4 launch plan</b><span class="avs"><i style="background:#f59e0b;color:#151821">AK</i><i style="background:#047857">RS</i><i style="background:#7c3aed">ZK</i><em>+2</em></span></div>
    <div class="doc">
      <h5>Goals</h5>
      <p>Grow paid sign-ups by <mark class="sel">25% in the first quarter</mark> after launch, while keeping support tickets flat.</p>
      <p>Launch in three cities first: Pune, Kochi and Indore.<span class="caret" style="--c:#047857"></span></p>
      <span class="cur c1" style="--c:#f59e0b"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 1 L13 6 L7 7.5 L5 13 Z"></path></svg><em style="color:#151821">Ananya</em></span>
      <span class="cur c2" style="--c:#7c3aed"><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 1 L13 6 L7 7.5 L5 13 Z"></path></svg><em>Zoya</em></span>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, Figtree */
/* the tag styles of your page do not change this demo */
.s-collab :where(h5, p, b, i, em, mark) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-collab, .s-collab *, .s-collab *::before, .s-collab *::after { box-sizing: border-box; }
.s-collab { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-collab button { font: inherit; cursor: pointer; }
.s-collab { overflow-wrap: anywhere; background: #f3f4f7; color: #1f2430; font-size: 12px; }
.s-collab .tb { background: #fff; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; padding: 9px 14px; border-bottom: 1px solid #e5e7eb; }
.s-collab .avs { display: flex; align-items: center; }
.s-collab .avs i { overflow-wrap: normal; width: 3em; height: 3em; border-radius: 50%; border: 2px solid #fff; margin-left: -.75em; color: #fff; font: 700 8px var(--body); font-style: normal; display: grid; place-items: center; }
.s-collab .avs em { font-style: normal; margin-left: 6px; color: #666; font-size: 11px; }
.s-collab .doc { margin: 12px; background: #fff; border-radius: 8px; padding: 14px 16px; position: relative; min-height: calc(100% - 72px); box-shadow: 0 1px 3px rgba(0,0,0,.06); overflow: hidden; }
.s-collab h5 { margin: 0 0 6px; font: 700 15px var(--display); }
.s-collab p { margin: 0 0 8px; line-height: 1.6; color: #374151; }
.s-collab .sel { background: rgba(245,158,11,.25); color: inherit; border-radius: 2px; }
.s-collab .caret { display: inline-block; width: 2px; height: 15px; background: var(--c); vertical-align: -3px; margin-left: 1px; animation: blink 1s steps(2) infinite; }
.s-collab .cur { position: absolute; display: flex; align-items: flex-start; pointer-events: none; }
.s-collab .cur svg { width: 14px; height: 14px; fill: var(--c); }
.s-collab .cur em { overflow-wrap: anywhere; font-style: normal; background: var(--c); color: #fff; font: 600 10px var(--body); padding: 1px 6px; border-radius: 0 6px 6px 6px; margin: 10px 0 0 -2px; }
.s-collab .c1 { left: 58%; top: 28%; animation: mv1 6s ease-in-out infinite; }
.s-collab .c2 { left: 18%; top: 66%; animation: mv2 7s ease-in-out infinite; }
@keyframes blink {
  50%{opacity:.25}
}
@keyframes mv1 {
  50%{transform:translate(-90px,40px)}
}
@keyframes mv2 {
  50%{transform:translate(110px,-30px)}
}
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-collab, .s-collab *, .s-collab *::before, .s-collab *::after { animation: none !important; transition: none !important; }
}
`;

class KuiCollab extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-collab')) customElements.define('kui-collab', KuiCollab);
}
