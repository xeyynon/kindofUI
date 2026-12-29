// Fitts's law, from kindofui: https://kindofui.suryapratik.dev/patterns/fitts
// SPDX-License-Identifier: MIT-0
// Use it as <kui-fitts></kui-fitts>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "Big & near". "Small & far" shows the mistake: do not copy it. -->
<div class="stage s-fitts"><div class="vs2">
    <div><span class="lb2 b">Small &amp; far</span><button class="go" data-p="a">Start</button><button class="tg3 sm" data-p="a">OK</button><span class="rs" id="ft-a">Click Start, then OK</span></div>
    <div><span class="lb2 g">Big &amp; near</span><button class="go" data-p="b">Start</button><button class="tg3 bg" data-p="b">OK</button><span class="rs" id="ft-b">Click Start, then OK</span></div>
  </div></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-fitts :where(button) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-fitts, .s-fitts *, .s-fitts *::before, .s-fitts *::after { box-sizing: border-box; }
.s-fitts { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-fitts button { font: inherit; cursor: pointer; }
.vs2 { display: grid; grid-template-columns: 1fr 1fr; min-height: 100%; font-size: 11px; color: #1f2430; }
.vs2 > div { padding: 10px 12px; display: grid; gap: 8px; align-content: start; position: relative; min-width: 0; }
.vs2 > div:first-child { background: #fff; border-right: 1px solid #e5e7eb; }
.vs2 > div:last-child { background: #fafafa; }
.vs2 .lb2 { font: 700 10px var(--mono); letter-spacing: .06em; text-transform: uppercase; }
.vs2 .lb2.b { color: #b42318; }
.vs2 .lb2.g { color: #067647; }
.s-fitts .vs2 > div { display: block; }
.s-fitts .go { position: absolute; left: 12px; bottom: 14px; border: 1px solid #cfd5dd; background: #fff; border-radius: 6px; padding: 5px 10px; font-size: 11px; color: #1f2430; }
.s-fitts .tg3 { position: absolute; border: 0; background: #3557e0; color: #fff; border-radius: 5px; font-weight: 700; }
.s-fitts .sm { right: 10px; top: 34px; width: 26px; height: 18px; font-size: 8px; padding: 0; }
.s-fitts .bg { left: 12px; right: 12px; bottom: 50px; height: 44px; font-size: 13px; }
.s-fitts .rs { position: absolute; left: 12px; top: 3.27em; right: 44px; font: 11px var(--mono); color: #444; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-fitts:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-fitts[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  /* ---------- UX laws ---------- */
  (() => { const t0 = {};
    $$('.s-fitts .go').forEach(b => b.addEventListener('click', () => { t0[b.dataset.p] = performance.now(); $('#ft-' + b.dataset.p).textContent = 'Now click OK…'; }));
    $$('.s-fitts .tg3').forEach(b => b.addEventListener('click', () => { const p = b.dataset.p; if (!t0[p]) return; const ms = Math.round(performance.now() - t0[p]); t0[p] = 0; $('#ft-' + p).textContent = `${ms} ms`; }));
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

class KuiFitts extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-fitts')) customElements.define('kui-fitts', KuiFitts);
}
