// A/B testing, from kindofui: https://kindofui.suryapratik.dev/patterns/abtest
// SPDX-License-Identifier: MIT-0
// Use it as <kui-abtest></kui-abtest>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-ab">
    <div class="vr"><div class="hd3"><b>A · Control</b></div><button class="ba">Sign up</button><div class="mt3"><span>5,000 visitors</span><span>210 sign-ups</span></div><div class="cr2"><i style="width:42%"></i><b>4.2%</b></div></div>
    <div class="vr win"><div class="hd3"><b>B · Variant</b><em>Winner</em></div><button class="bb">Start free, no card needed</button><div class="mt3"><span>5,000 visitors</span><span>260 sign-ups</span></div><div class="cr2"><i style="width:52%"></i><b>5.2%</b></div></div>
    <div class="res"><b>+23.8% lift</b> · about 98% confidence (two-sided z-test)</div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-ab :where(button, b, i, em) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-ab, .s-ab *, .s-ab *::before, .s-ab *::after { box-sizing: border-box; }
.s-ab { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-ab button { font: inherit; cursor: pointer; }
.s-ab { overflow-wrap: anywhere; background: #fff; color: #1f2430; padding: 14px; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr auto; gap: 10px; font-size: 11px; }
.s-ab .vr { border: 1px solid #e3e6ec; border-radius: 10px; padding: 10px; display: grid; gap: 8px; align-content: start; min-width: 0; }
.s-ab .vr.win { border: 2px solid #16a34a; }
.s-ab .hd3 { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 4px; }
.s-ab .hd3 span { color: #6e6e6e; }
.s-ab em { overflow-wrap: break-word; font-style: normal; background: #15803d; color: #fff; border-radius: 999px; padding: 1px 7px; font-size: 9px; font-weight: 700; }
.s-ab .ba,.s-ab .bb { border: 0; border-radius: 6px; padding: 8px; font-weight: 600; font-size: 11px; color: #fff; }
.s-ab .ba { background: #6b7280; }
.s-ab .bb { background: #15803d; }
.s-ab .mt3 { display: grid; color: #666; font-variant-numeric: tabular-nums; }
.s-ab .cr2 { display: flex; align-items: center; gap: 6px; }
.s-ab .cr2 i { height: 8px; background: #3557e0; border-radius: 4px; }
.s-ab .win .cr2 i { background: #16a34a; }
.s-ab .cr2 b { font: 700 13px var(--mono); }
.s-ab .res { grid-column: 1/-1; background: #f0fdf4; color: #166534; border-radius: 8px; padding: 8px 10px; text-align: center; }
`;

class KuiAbtest extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-abtest')) customElements.define('kui-abtest', KuiAbtest);
}
