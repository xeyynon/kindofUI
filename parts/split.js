// Split screen, from kindofui: https://kindofui.suryapratik.dev/patterns/split
// SPDX-License-Identifier: MIT-0
// Use it as <kui-split></kui-split>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-split">
    <div class="l"><b style="font-family:var(--display)">Ledgerly</b><q>We closed our books three days faster in the first month.</q><span style="font-size:11px;opacity:.8">Neha, Finance lead</span></div>
    <form class="r" onsubmit="event.preventDefault()">
      <b style="font-size:16px">Welcome back</b>
      <label class="wr"><span>Email</span><input type="email" value="neha@company.in"></label>
      <label class="wr"><span>Password</span><input type="password" value="password"></label>
      <button type="submit">Sign in</button>
      <span style="color:#666;text-align:center">New here? <u>Create an account</u></span>
    </form>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-split :where(button, input, label, form, q, b, u) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-split, .s-split *, .s-split *::before, .s-split *::after { box-sizing: border-box; }
.s-split { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-split button { font: inherit; cursor: pointer; }
.s-split { display: grid; grid-template-columns: 1fr 1fr; }
.s-split .l { background: linear-gradient(160deg,#0f766e,#134e4a); color: #e6fffa; padding: 20px; display: flex; flex-direction: column; justify-content: space-between; }
.s-split .l q { font: 600 15px/1.35 var(--display); }
.s-split .r { background: #fff; padding: 18px; display: grid; gap: 8px; align-content: center; color: #111; font-size: 12px; }
.s-split label { display: block; margin-bottom: 3px; font-weight: 600; }
.s-split input { width: 100%; border: 1px solid #cfd5dd; border-radius: 6px; padding: 7px 8px; font: inherit; }
.s-split .wr { margin: 0; }
.s-split .wr span { display: block; margin-bottom: 3px; }
.s-split .wr input { font-weight: 400; }
.s-split button { background: #0f766e; color: #fff; border: 0; border-radius: 6px; padding: 8px; font-weight: 700; }
@media (max-width:360px) {
  .s-split { grid-template-columns: minmax(0,1fr); }
  .s-split .l { gap: 14px; }
}
`;

class KuiSplit extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-split')) customElements.define('kui-split', KuiSplit);
}
