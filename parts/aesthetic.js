// Aesthetic-usability effect, from kindofui: https://kindofui.vercel.app/patterns/aesthetic
// SPDX-License-Identifier: MIT-0
// Use it as <kui-aesthetic></kui-aesthetic>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "Polished". "Unpolished" shows the mistake: do not copy it. -->
<div class="stage s-aes"><div class="vs2">
    <div><span class="lb2 b">Unpolished</span><div class="ug"><span>NAME:</span><input aria-label="Name (unpolished form)"><span>E-MAIL ADDR:</span><input aria-label="Email (unpolished form)"><button>SUBMIT FORM</button></div></div>
    <div><span class="lb2 g">Polished</span><div class="pf"><label>Name<input placeholder="Aditi Rao"></label><label>Email<input placeholder="you@example.com"></label><button>Join the waitlist</button></div></div>
  </div></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Figtree, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-aes :where(button, input, label) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aes, .s-aes *, .s-aes *::before, .s-aes *::after { box-sizing: border-box; }
.s-aes { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aes button { font: inherit; cursor: pointer; }
.vs2 { display: grid; grid-template-columns: 1fr 1fr; min-height: 100%; font-size: 11px; color: #1f2430; }
.vs2 > div { padding: 10px 12px; display: grid; gap: 8px; align-content: start; position: relative; min-width: 0; }
.vs2 > div:first-child { background: #fff; border-right: 1px solid #e5e7eb; }
.vs2 > div:last-child { background: #fafafa; }
.vs2 .lb2 { font: 700 10px var(--mono); letter-spacing: .06em; text-transform: uppercase; }
.vs2 .lb2.b { color: #b42318; }
.vs2 .lb2.g { color: #067647; }
.s-aes .ug { display: grid; gap: 3px; font: 11px "Times New Roman",serif; background: #ddd; padding: 6px; border: 2px ridge #aaa; }
.s-aes .ug input { border: 2px inset #999; font: 11px "Comic Sans MS",cursive; padding: 1px; min-width: 0; background: #fff; color: #000; }
.s-aes .ug button { justify-self: start; font: bold 10px Arial,sans-serif; background: #f0f; color: #0f0; border: 2px outset #ccc; }
.s-aes .pf { display: grid; gap: 4px; background: #fff; border-radius: 10px; padding: 10px; box-shadow: 0 4px 14px rgba(0,0,0,.06); }
.s-aes .pf label { display: grid; gap: 4px; font-weight: 600; font-size: 10.5px; }
.s-aes .pf input { border: 1px solid #d6dae1; border-radius: 6px; padding: 5px 7px; font: 11px var(--body); min-width: 0; color: #1f2430; }
.s-aes .pf button { margin-top: 4px; border: 0; background: #15803d; color: #fff; border-radius: 6px; padding: 7px; font-weight: 600; }
`;

class KuiAesthetic extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-aesthetic')) customElements.define('kui-aesthetic', KuiAesthetic);
}
