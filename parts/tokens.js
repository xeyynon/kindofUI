// Design tokens, from kindofui: https://kindofui.suryapratik.dev/patterns/tokens
// SPDX-License-Identifier: MIT-0
// Use it as <kui-tokens></kui-tokens>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-tok" id="tok">
    <pre id="tok-j"></pre>
    <div class="pv"><div class="bs" role="group" aria-label="Brand"><button class="on" data-b="a" aria-pressed="true">Brand A</button><button data-b="b" aria-pressed="false">Brand B</button></div><div class="cd2"><b>Upgrade to Pro</b><span>Unlimited projects and priority support.</span><button>Upgrade</button></div></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-tok :where(button, pre, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-tok, .s-tok *, .s-tok *::before, .s-tok *::after { box-sizing: border-box; }
.s-tok { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-tok button { font: inherit; cursor: pointer; }
.s-tok { background: #f3f4f7; color: #1f2430; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 12px; font-size: 11px; --t-p: #3557e0; --t-s: #fff; --t-x: #1f2430; --t-r: 8px; --t-f: var(--display); }
.s-tok pre { margin: 0; background: #1f2430; color: #d1d5db; border-radius: 8px; padding: 10px; font: 10px/1.5 var(--mono); overflow: auto; white-space: pre-wrap; word-break: break-all; }
.s-tok .pv { display: grid; gap: 10px; align-content: center; min-width: 0; }
.s-tok .bs { display: flex; gap: 4px; }
.s-tok .bs button { flex: 1; border: 1px solid #d6dae1; background: #fff; border-radius: 6px; padding: 4px; font-size: 10px; color: #1f2430; }
.s-tok .bs button.on { background: #1f2430; color: #fff; }
.s-tok .cd2 { background: var(--t-s); color: var(--t-x); border-radius: var(--t-r); padding: 12px; display: grid; gap: 6px; box-shadow: 0 4px 12px rgba(0,0,0,.08); transition: all .3s; }
.s-tok .cd2 b { font: 700 15px/1.1 var(--t-f); }
.s-tok .cd2 span { opacity: .75; }
.s-tok .cd2 button { border: 0; background: var(--t-p); color: #fff; border-radius: var(--t-r); padding: 7px; font-weight: 600; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-tok, .s-tok *, .s-tok *::before, .s-tok *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-tok:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-tok[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  [demo, ...demo.querySelectorAll('[id]')].forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  (() => { const T = { a: { 'color.primary': '#3557e0', 'color.surface': '#ffffff', 'color.text': '#1f2430', 'radius.md': '8px', 'font.heading': 'Bricolage Grotesque' }, b: { 'color.primary': '#c2410c', 'color.surface': '#fff8f1', 'color.text': '#3b1d0c', 'radius.md': '20px', 'font.heading': 'DM Serif Display' } };
    const st = demo, pre = $('#tok-j');
    const ap = k => { const t = T[k]; st.style.setProperty('--t-p', t['color.primary']); st.style.setProperty('--t-s', t['color.surface']); st.style.setProperty('--t-x', t['color.text']); st.style.setProperty('--t-r', t['radius.md']); st.style.setProperty('--t-f', `"${t['font.heading']}",serif`);
      pre.textContent = JSON.stringify(t, null, 2); $$('.s-tok .bs button').forEach(b => { b.classList.toggle('on', b.dataset.b === k); b.setAttribute('aria-pressed', b.dataset.b === k); }); };
    $$('.s-tok .bs button').forEach(b => b.addEventListener('click', () => ap(b.dataset.b))); ap('a');
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    }
  ];
}

class KuiTokens extends (globalThis.HTMLElement || class {}) {
  #life = null;
  connectedCallback() {
    if (this.#life) return;   // it was only moved
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), { signal } = this.#life = new AbortController();
    root.innerHTML = '<style>' + css + '</style>' + html;
    start(...own(root, signal));
  }
  disconnectedCallback() {
    queueMicrotask(() => { if (!this.isConnected && this.#life) { this.#life.abort(); this.#life = null; } });
  }
}
if (globalThis.customElements && !customElements.get('kui-tokens')) customElements.define('kui-tokens', KuiTokens);
}
