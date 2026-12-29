// Doherty threshold, from kindofui: https://kindofui.suryapratik.dev/patterns/doherty
// SPDX-License-Identifier: MIT-0
// Use it as <kui-doherty></kui-doherty>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "Under 400 ms". "1.5 s response" shows the mistake: do not copy it. -->
<div class="stage s-doh"><div class="vs2">
    <div><span class="lb2 b">1.5 s response</span><button class="ld2" data-ms="1500">Load photos</button><div class="out"><span>Click to feel the wait</span></div><span class="vh" role="status"></span></div>
    <div><span class="lb2 g">Under 400 ms</span><button class="ld2" data-ms="120">Load photos</button><div class="out"><span>Click to compare</span></div><span class="vh" role="status"></span></div>
  </div></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-doh :where(button, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-doh, .s-doh *, .s-doh *::before, .s-doh *::after { box-sizing: border-box; }
.s-doh { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-doh button { font: inherit; cursor: pointer; }
.vs2 { display: grid; grid-template-columns: 1fr 1fr; min-height: 100%; font-size: 11px; color: #1f2430; }
.vs2 > div { padding: 10px 12px; display: grid; gap: 8px; align-content: start; position: relative; min-width: 0; }
.vs2 > div:first-child { background: #fff; border-right: 1px solid #e5e7eb; }
.vs2 > div:last-child { background: #fafafa; }
.vs2 .lb2 { font: 700 10px var(--mono); letter-spacing: .06em; text-transform: uppercase; }
.vs2 .lb2.b { color: #b42318; }
.vs2 .lb2.g { color: #067647; }
.s-doh .ld2 { border: 0; background: #3557e0; color: #fff; border-radius: 6px; padding: 7px; font-weight: 600; }
.s-doh .out { display: grid; grid-template-columns: repeat(3,1fr); gap: 4px; min-height: 60px; align-content: start; }
.s-doh .out i { aspect-ratio: 1; border-radius: 4px; max-width: 100%; }
.s-doh .out span { grid-column: 1/-1; font: 10px var(--mono); color: #666; }
.s-doh .out .sp4 { grid-column: 1/-1; justify-self: center; width: 18px; height: 18px; border-radius: 50%; border: 2px solid #cfd5dd; border-top-color: #3557e0; animation: spin .7s linear infinite; margin-top: 10px; }
.s-doh .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@keyframes spin {
  to{transform:rotate(1turn)}
}
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-doh, .s-doh *, .s-doh *::before, .s-doh *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-doh:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  $$('.s-doh .ld2').forEach(b => b.addEventListener('click', () => { const o = b.nextElementSibling, ms = +b.dataset.ms, t = performance.now(), say = o.nextElementSibling; o.innerHTML = '<span class="sp4"></span>'; say.textContent = 'Loading photos';
    setTimeout(() => { o.innerHTML = Array.from({ length: 6 }, (_, i) => `<i style="background:hsl(${200 + i * 25} 70% 70%)"></i>`).join('') + `<span>Loaded in ${Math.round(performance.now() - t).toLocaleString()} ms</span>`; say.textContent = 'Photos loaded'; }, ms); }));
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiDoherty extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-doherty')) customElements.define('kui-doherty', KuiDoherty);
}
