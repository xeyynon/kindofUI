// Sidebar / drawer, from kindofui: https://kindofui.vercel.app/patterns/sidebar
// SPDX-License-Identifier: MIT-0
// Use it as <kui-sidebar></kui-sidebar>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-side">
    <div class="sb"><b>Acme team ▾</b><span>Threads</span><span>Mentions</span><small>Channels</small><span># general</span><span class="on"># design</span><span># launch</span><small>Direct</small><span>Kavya</span><span>Dev</span></div>
    <div class="mn"><b># design</b>
      <div class="msg"><i style="background:#f59e0b"></i><div><b>Kavya</b> <span style="color:#6e6e6e;font-size:10px">10:42</span><br>New icons are in Figma</div></div>
      <div class="msg"><i style="background:#10b981"></i><div><b>Dev</b> <span style="color:#6e6e6e;font-size:10px">10:45</span><br>Looks great, shipping today</div></div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-side :where(b, i, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-side, .s-side *, .s-side *::before, .s-side *::after { box-sizing: border-box; }
.s-side { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-side button { font: inherit; cursor: pointer; }
.s-side { overflow-wrap: anywhere; display: grid; grid-template-columns: min(130px,48%) minmax(0,1fr); font-size: 12px; }
.s-side .sb { background: #3f0e40; color: #d7c6d8; padding: 12px 10px 3px; display: grid; align-content: start; gap: 3px; }
.s-side .sb b { color: #fff; font-size: 13px; margin-bottom: 8px; }
.s-side .sb small { font-size: 10px; text-transform: uppercase; letter-spacing: .08em; opacity: .7; margin-top: 8px; }
.s-side .sb span { padding: 3px 6px; border-radius: 4px; }
.s-side .sb span.on { background: #1164a3; color: #fff; }
.s-side .mn { background: #fff; color: #1d1c1d; padding: 12px; display: grid; align-content: start; gap: 12px; min-width: 0; }
.s-side .msg { display: flex; gap: 8px; }
.s-side .msg i { width: 26px; height: 26px; border-radius: 5px; flex: none; }
`;

class KuiSidebar extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-sidebar')) customElements.define('kui-sidebar', KuiSidebar);
}
