// Neo-brutalism, from kindofui: https://kindofui.vercel.app/patterns/neobrutal
// SPDX-License-Identifier: MIT-0
// Use it as <kui-neobrutal></kui-neobrutal>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-nb">
    <div class="card">
      <h4 role="none">Sell your stuff online.</h4>
      <div class="row"><span class="tag">No code</span><span class="tag" style="background:#7cf5c8">0% setup fee</span></div>
    </div>
    <div class="row"><button>Start selling</button><button class="alt">See pricing</button></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, Figtree */
/* the tag styles of your page do not change this demo */
.s-nb :where(button, h4) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-nb, .s-nb *, .s-nb *::before, .s-nb *::after { box-sizing: border-box; }
.s-nb { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-nb button { font: inherit; cursor: pointer; }
.s-nb { background: #ffe066; color: #000; padding: 22px; display: flex; flex-direction: column; justify-content: safe center; gap: 14px; font-family: var(--body); }
.s-nb .card { background: #fff; border: 3px solid #000; box-shadow: 7px 7px 0 #000; border-radius: 10px; padding: 14px 16px; }
.s-nb h4 { font: 800 24px/1.05 var(--display); margin: 0 0 6px; }
.s-nb .row { display: flex; gap: 10px; flex-wrap: wrap; }
.s-nb button { border: 3px solid #000; background: #ff6b9d; font-weight: 800; padding: 8px 16px; border-radius: 8px; box-shadow: 4px 4px 0 #000; transition: transform .1s,box-shadow .1s; }
.s-nb button:active { transform: translate(4px,4px); box-shadow: 0 0 0 #000; }
.s-nb button.alt { background: #7cf5c8; }
.s-nb .tag { border: 2px solid #000; padding: 2px 8px; border-radius: 999px; font: 700 11px var(--body); background: #c3b5ff; }
`;

class KuiNeobrutal extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-neobrutal')) customElements.define('kui-neobrutal', KuiNeobrutal);
}
