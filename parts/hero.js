// Hero + sections, from kindofui: https://kindofui.suryapratik.dev/patterns/hero
// SPDX-License-Identifier: MIT-0
// Use it as <kui-hero></kui-hero>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage wf s-hero">
    <div class="nav"><b style="font-family:var(--display)">Taskly</b><span><span>Features</span><span>Pricing</span><span>Docs</span></span></div>
    <div class="h"><h2 class="ti"><b>Plan your week in five minutes</b></h2><span style="font-size:11px;color:#666">Tasks, calendar and notes in one place.</span><button>Start free</button></div>
    <div class="feat"><div class="bx"><h3 class="ti"><b>Smart lists</b></h3><div class="ln"></div><div class="ln" style="width:70%"></div></div><div class="bx"><h3 class="ti"><b>Calendar sync</b></h3><div class="ln"></div><div class="ln" style="width:60%"></div></div><div class="bx"><h3 class="ti"><b>Reminders</b></h3><div class="ln"></div><div class="ln" style="width:80%"></div></div></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-hero :where(button, h2, h3, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-hero, .s-hero *, .s-hero *::before, .s-hero *::after { box-sizing: border-box; }
.s-hero { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-hero button { font: inherit; cursor: pointer; }
.wf { background: #f3f4f7; color: #2b3040; }
.bx { background: #fff; border: 1px solid #dfe3ea; border-radius: 6px; }
.ln { height: 6px; border-radius: 3px; background: #d6dbe4; }
.s-hero { padding: 10px; display: grid; gap: 8px; grid-template-rows: auto 1fr auto; }
.s-hero .nav { display: flex; justify-content: space-between; align-items: center; font-size: 11px; }
.s-hero .nav span { display: flex; gap: 10px; color: #666; }
.s-hero .h { display: grid; justify-items: center; text-align: center; gap: 8px; align-content: center; background: linear-gradient(#fff,#eef2ff); border-radius: 10px; padding: 10px; }
.s-hero .h b { font: 800 22px/1.05 var(--display); max-width: 22ch; }
.s-hero .h button { border: 0; background: #3557e0; color: #fff; border-radius: 6px; padding: 6px 14px; font-size: 12px; font-weight: 600; }
.s-hero .feat { display: grid; grid-template-columns: repeat(3,1fr); gap: 8px; }
.s-hero .feat div { padding: 8px; display: grid; gap: 5px; font-size: 10px; }
.s-hero .ti { margin: 0; font: inherit; display: grid; }
.s-hero h2.ti { justify-items: center; }
`;

class KuiHero extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-hero')) customElements.define('kui-hero', KuiHero);
}
