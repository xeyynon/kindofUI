// Color-blind safe design, from kindofui: https://kindofui.suryapratik.dev/patterns/colorblind
// SPDX-License-Identifier: MIT-0
// Use it as <kui-colorblind></kui-colorblind>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "Blue vs orange + labels". "Red vs green only" shows the mistake: do not copy it. -->
<div class="stage s-cb"><div class="vs2">
    <div><span class="lb2 b">Red vs green only</span><div class="ch rg"><i style="height:70%"></i><i style="height:45%"></i><i style="height:85%"></i><i style="height:55%"></i></div><small>Profit / loss by color only</small></div>
    <div><span class="lb2 g">Blue vs orange + labels</span><div class="ch bo"><i style="height:70%"><em>+70</em></i><i style="height:45%"><em>−45</em></i><i style="height:85%"><em>+85</em></i><i style="height:55%"><em>−55</em></i></div><small>Color, pattern and labels</small></div>
  </div><button class="sim" id="cb-b" aria-pressed="false">Simulate deuteranopia</button></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; --accent: #3557e0; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-cb :where(button, i, em, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-cb, .s-cb *, .s-cb *::before, .s-cb *::after { box-sizing: border-box; }
.s-cb { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-cb button { font: inherit; cursor: pointer; }
.stage.s-skeu,.stage.s-fs,.stage.s-swipe,.stage.s-voice,.stage.s-cb { --ring: var(--accent); }
.vs2 { display: grid; grid-template-columns: 1fr 1fr; min-height: 100%; font-size: 11px; color: #1f2430; }
.vs2 > div { padding: 10px 12px; display: grid; gap: 8px; align-content: start; position: relative; min-width: 0; }
.vs2 > div:first-child { background: #fff; border-right: 1px solid #e5e7eb; }
.vs2 > div:last-child { background: #fafafa; }
.vs2 .lb2 { font: 700 10px var(--mono); letter-spacing: .06em; text-transform: uppercase; }
.vs2 .lb2.b { color: #b42318; }
.vs2 .lb2.g { color: #067647; }
.s-cb .vs2 > div { padding-bottom: 44px; }
.s-cb .ch { display: flex; gap: 6px; align-items: flex-end; height: 120px; border-bottom: 1px solid #ccc; padding: 14px 4px 0; }
.s-cb .ch i { flex: 1; position: relative; border-radius: 3px 3px 0 0; }
.s-cb .rg i:nth-child(odd) { background: #2fbf4a; }
.s-cb .rg i:nth-child(even) { background: #e5484d; }
.s-cb .bo i:nth-child(odd) { background: #2563eb; }
.s-cb .bo i:nth-child(even) { background: #f59e0b repeating-linear-gradient(45deg,rgba(255,255,255,.45) 0 3px,transparent 3px 6px); }
.s-cb .ch em { position: absolute; top: -14px; left: 0; right: 0; text-align: center; font: 9px var(--mono); font-style: normal; color: #333; }
.s-cb small { color: #555; }
.s-cb .sim { position: absolute; left: 50%; bottom: 12px; transform: translateX(-50%); border: 1px solid #cfd5dd; background: #fff; border-radius: 6px; padding: 5px 12px; font-size: 11px; z-index: 1; color: #1f2430; white-space: nowrap; }
.s-cb .sim[aria-pressed="true"] { background: #1f2430; color: #fff; }
.s-cb.cbs .ch { filter: url(#deut); }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-cb:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-cb[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); return el; };

  /* ---------- Accessibility & motion ---------- */
  on('#cb-b', 'click', e => { const b = e.currentTarget, st = b.closest('.stage'), v = st.classList.toggle('cbs'); b.setAttribute('aria-pressed', v); b.textContent = v ? 'Show normal vision' : 'Simulate deuteranopia'; });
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

class KuiColorblind extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-colorblind')) customElements.define('kui-colorblind', KuiColorblind);
}
