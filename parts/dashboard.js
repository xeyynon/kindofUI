// Dashboard, from kindofui: https://kindofui.suryapratik.dev/patterns/dashboard
// SPDX-License-Identifier: MIT-0
// Use it as <kui-dashboard></kui-dashboard>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage wf s-dash">
    <div class="side"><i class="on"></i><i></i><i></i><i></i><i></i></div>
    <div class="main">
      <div class="tbar"><b>Overview</b><span style="color:#6e6e6e">Last 30 days ▾</span></div>
      <div class="kpis">
        <div class="kpi bx"><span style="color:#6e6e6e">Revenue</span><strong>₹4.2L</strong><span class="up">▲ 12%</span></div>
        <div class="kpi bx"><span style="color:#6e6e6e">Orders</span><strong>1,284</strong><span class="up">▲ 4%</span></div>
        <div class="kpi bx"><span style="color:#6e6e6e">Refunds</span><strong>0.8%</strong><span class="dn">▲ 0.2%</span></div>
      </div>
      <div class="chart bx" role="img" aria-label="Bars for the last 30 days, in percent of the full height: 35, 50, 42, 60, 55, 72, 66, 80, 74, 92"><i style="height:35%"></i><i style="height:50%"></i><i style="height:42%"></i><i style="height:60%"></i><i style="height:55%"></i><i style="height:72%"></i><i style="height:66%"></i><i style="height:80%"></i><i style="height:74%"></i><i style="height:92%"></i></div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-dash :where(b, strong, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-dash, .s-dash *, .s-dash *::before, .s-dash *::after { box-sizing: border-box; }
.s-dash { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-dash button { font: inherit; cursor: pointer; }
.wf { background: #f3f4f7; color: #2b3040; }
.bx { background: #fff; border: 1px solid #dfe3ea; border-radius: 6px; }
.s-dash { display: grid; grid-template-columns: 46px 1fr; font-size: 11px; }
.s-dash .side { background: #1e2230; display: grid; align-content: start; gap: 14px; padding: 14px 0; justify-items: center; }
.s-dash .side i { width: 18px; height: 18px; border-radius: 5px; background: #3a4158; }
.s-dash .side i.on { background: #6c8cff; }
.s-dash .main { padding: 12px; display: grid; gap: 10px; grid-template-rows: auto auto 1fr; min-width: 0; }
.s-dash .tbar { display: flex; justify-content: space-between; align-items: center; }
.s-dash .tbar b { font-size: 14px; }
.s-dash .kpis { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,6em),1fr)); gap: 8px; }
.s-dash .kpi { padding: 8px; display: grid; gap: 2px; min-width: 0; overflow-wrap: anywhere; }
.s-dash .kpi strong { font: 700 16px var(--body); font-variant-numeric: tabular-nums; }
.s-dash .up { color: #15803d; }
.s-dash .dn { color: #dc2626; }
.s-dash .chart { padding: 10px; display: flex; align-items: end; gap: 6px; min-height: 0; }
.s-dash .chart i { flex: 1; background: #6c8cff; border-radius: 3px 3px 0 0; }
.s-dash .chart i:last-child { background: #2541c9; }
`;

class KuiDashboard extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-dashboard')) customElements.define('kui-dashboard', KuiDashboard);
}
