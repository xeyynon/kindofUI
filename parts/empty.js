// Empty states & onboarding, from kindofui: https://kindofui.suryapratik.dev/patterns/empty
// SPDX-License-Identifier: MIT-0
// Use it as <kui-empty></kui-empty>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-empty">
    <div class="e">
      <svg viewBox="0 0 90 70" aria-hidden="true"><rect x="10" y="20" width="70" height="44" rx="6" fill="#eef1ff" stroke="#3557e0" stroke-width="2"></rect><path d="M10 40 H32 L38 48 H52 L58 40 H80" fill="none" stroke="#3557e0" stroke-width="2"></path><circle cx="68" cy="14" r="8" fill="#ffd23f"></circle></svg>
      <b>No messages yet</b><span>When customers write in, their messages will show up here.</span><button>Connect email</button>
    </div>
    <div class="o">
      <button class="tgt">+ New project</button>
      <div class="tip"><b>Create your first project</b><span style="color:#666;font-size:11px">Projects keep tasks, files and people together.</span><div class="ft"><span class="dots"><i class="on"></i><i></i><i></i></span><button>Next</button></div></div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-empty :where(button, b, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-empty, .s-empty *, .s-empty *::before, .s-empty *::after { box-sizing: border-box; }
.s-empty { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-empty button { font: inherit; cursor: pointer; }
.s-empty { display: grid; grid-template-columns: 1fr 1fr; background: #fff; color: #1f2430; font-size: 12px; }
.s-empty .e { display: grid; justify-items: center; align-content: center; text-align: center; gap: 8px; padding: 14px; border-right: 1px solid #eef0f3; }
.s-empty .e svg { width: 90px; height: 70px; }
.s-empty .e b { font-size: 14px; }
.s-empty .e span { color: #6e6e6e; font-size: 11px; }
.s-empty .e button { border: 0; background: #3557e0; color: #fff; border-radius: 6px; padding: 6px 12px; font-weight: 600; }
.s-empty .o { position: relative; background: #f3f4f7; padding: 12px; }
.s-empty .o .tgt { position: absolute; left: 18px; top: 24px; border: 0; background: #3557e0; color: #fff; border-radius: 6px; padding: 6px 10px; font-size: 11px; box-shadow: 0 0 0 4px rgba(53,87,224,.25),0 0 0 9999px rgba(15,23,42,.35); }
.s-empty .o .tip { position: absolute; left: 14px; right: 14px; top: 72px; background: #fff; border-radius: 10px; padding: 10px; box-shadow: 0 10px 24px rgba(0,0,0,.2); display: grid; gap: 6px; }
.s-empty .o .tip::before { content: ""; position: absolute; top: -6px; left: 26px; width: 12px; height: 12px; background: #fff; transform: rotate(45deg); }
.s-empty .o .tip .ft { display: flex; justify-content: space-between; align-items: center; }
.s-empty .dots { display: flex; gap: 4px; }
.s-empty .dots i { width: 6px; height: 6px; border-radius: 50%; background: #cfd5de; }
.s-empty .dots i.on { background: #3557e0; }
.s-empty .tip button { border: 0; background: #3557e0; color: #fff; border-radius: 5px; padding: 4px 10px; font-size: 11px; }
`;

class KuiEmpty extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-empty')) customElements.define('kui-empty', KuiEmpty);
}
