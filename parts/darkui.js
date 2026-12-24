// Dark UI, from kindofui: https://kindofui.vercel.app/patterns/darkui
// SPDX-License-Identifier: MIT-0
// Use it as <kui-darkui></kui-darkui>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-dark">
    <div class="art"></div>
    <div>
      <div class="t">Midnight Drive</div><div class="a">Lofi Collective</div>
      <div class="prog"><i></i></div><div class="time"><span>1:24</span><span>3:18</span></div>
      <div class="ctl"><button aria-label="Previous">⏮</button><button class="play" aria-label="Pause">❚❚</button><button aria-label="Next">⏭</button></div>
    </div>
    <div class="list"><span>Up next: Neon Rain <b>2:56</b></span><span>Slow Tide <b>4:02</b></span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Figtree, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-dark :where(button, b, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-dark, .s-dark *, .s-dark *::before, .s-dark *::after { box-sizing: border-box; }
.s-dark { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-dark button { font: inherit; cursor: pointer; }
.stage.s-dark,.stage.s-aur,.stage.s-neon,.stage.s-pix,.stage.s-deco,.stage.s-scrolly,.stage.s-ff { --ring: #8aa2ff; }
.s-dark { overflow-wrap: anywhere; background: #0c0e12; color: #e8eaf0; padding: 18px; display: grid; grid-template-columns: 110px minmax(0,1fr); gap: 16px; align-items: center; }
.s-dark .art { width: 110px; aspect-ratio: 1; max-width: 100%; border-radius: 12px; background: conic-gradient(from 210deg,#ff5f6d,#ffc371,#47cacc,#7f5af0,#ff5f6d); box-shadow: 0 10px 30px rgba(127,90,240,.35); }
.s-dark .t { font: 700 17px var(--body); }
.s-dark .a { color: #8b93a5; font-size: 12px; }
.s-dark .prog { height: 4px; background: #2a2e38; border-radius: 2px; margin: 14px 0 4px; }
.s-dark .prog i { display: block; height: 100%; width: 42%; background: #e8eaf0; border-radius: 2px; }
.s-dark .time { display: flex; justify-content: space-between; font: 11px var(--mono); color: #8b93a5; }
.s-dark .ctl { display: flex; gap: 18px; align-items: center; margin-top: 10px; }
.s-dark .ctl button { background: none; border: 0; color: #e8eaf0; font-size: 16px; }
.s-dark .ctl .play { width: 42px; height: 42px; border-radius: 50%; background: #e8eaf0; color: #0c0e12; }
.s-dark .list { grid-column: 1/-1; display: grid; gap: 6px; font-size: 12px; color: #8b93a5; border-top: 1px solid #20242d; padding-top: 10px; }
.s-dark .list span { display: flex; justify-content: space-between; }
`;

class KuiDarkui extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-darkui')) customElements.define('kui-darkui', KuiDarkui);
}
