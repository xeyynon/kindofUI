// Sidebar / drawer, from kindofui: https://kindofui.suryapratik.dev/patterns/sidebar
// SPDX-License-Identifier: MIT-0
// Use it as <kui-sidebar></kui-sidebar>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-side">
    <nav class="sb" aria-label="Acme team"><b>Acme team ▾</b><ul><li><a href="#sidebar">Threads</a></li><li><a href="#sidebar">Mentions</a></li></ul><small>Channels</small><ul aria-label="Channels"><li><a href="#sidebar"># general</a></li><li><a href="#sidebar" class="on" aria-current="page"># design</a></li><li><a href="#sidebar"># launch</a></li></ul><small>Direct</small><ul aria-label="Direct"><li><a href="#sidebar">Kavya</a></li><li><a href="#sidebar">Dev</a></li></ul></nav>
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
.s-side :where(a, ul, li, b, i, small, nav) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-side, .s-side *, .s-side *::before, .s-side *::after { box-sizing: border-box; }
.s-side { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-side button { font: inherit; cursor: pointer; }
.s-side { overflow-wrap: anywhere; display: grid; grid-template-columns: min(130px,48%) minmax(0,1fr); font-size: 12px; }
.s-side .sb { background: #3f0e40; color: #d7c6d8; padding: 12px 10px 3px; display: grid; align-content: start; gap: 3px; }
.s-side .sb b { color: #fff; font-size: 13px; margin-bottom: 8px; }
.s-side .sb small { font-size: 10px; text-transform: uppercase; letter-spacing: .08em; opacity: .7; margin-top: 8px; }
.s-side .sb ul,.s-side .sb li { display: grid; gap: 3px; margin: 0; padding: 0; list-style: none; }
.s-side .sb a { color: inherit; text-decoration: none; padding: 3px 6px; border-radius: 4px; }
.s-side .sb a.on { background: #1164a3; color: #fff; }
.s-side .mn { background: #fff; color: #1d1c1d; padding: 12px; display: grid; align-content: start; gap: 12px; min-width: 0; }
.s-side .msg { display: flex; gap: 8px; }
.s-side .msg i { width: 26px; height: 26px; border-radius: 5px; flex: none; }
.s-side .sb { --ring: #fff; }
`;

class KuiSidebar extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-sidebar')) customElements.define('kui-sidebar', KuiSidebar);
}
