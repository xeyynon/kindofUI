// Delayed spinner (no flash of loading), from kindofui: https://kindofui.suryapratik.dev/patterns/delayspin
// SPDX-License-Identifier: MIT-0
// Use it as <kui-delayspin></kui-delayspin>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "Delayed spinner". "Spinner at once" shows the mistake: do not copy it. -->
<div class="stage s-dly">
    <label class="ctl">Response time <input type="range" min="100" max="3000" step="50" value="150" aria-label="Response time in milliseconds"><output>150 ms</output></label>
    <div class="two">
      <div class="pane"><span class="cap">Spinner at once<small>shown for every request</small></span><div class="box" data-k="now"><b>Orders</b><i style="width:80%"></i><i style="width:60%"></i><i style="width:70%"></i><div class="ov" hidden=""><span class="ring" aria-hidden="true"></span></div></div><span class="vh" role="status"></span><span class="cnt">flashes: <b>0</b></span></div>
      <div class="pane"><span class="cap">Delayed spinner<small>after 300 ms, kept 500 ms</small></span><div class="box" data-k="late"><b>Orders</b><i style="width:80%"></i><i style="width:60%"></i><i style="width:70%"></i><div class="ov" hidden=""><span class="ring" aria-hidden="true"></span></div></div><span class="vh" role="status"></span><span class="cnt">flashes: <b>0</b></span></div>
    </div>
    <div class="bar"><span>A flash is a spinner seen for under 300 ms</span><button class="act" type="button">Refresh</button></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --body: "Figtree",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, Figtree, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-dly :where(button, input, label, b, i, small, output) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-dly, .s-dly *, .s-dly *::before, .s-dly *::after { box-sizing: border-box; }
.s-dly { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-dly button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-dly,.s-rsv,.s-esum,.s-lbl,.s-pwd,.s-dbl,.s-deb,.s-inl,.s-fcs,.s-back { background: #fff; color: #1f2430; font-size: 12px; padding: 12px 14px; }
.s-dly .two,.s-rsv .two,.s-dbl .two,.s-deb .two,.s-inl .two { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 10px; }
.s-dly .cap,.s-rsv .cap,.s-dbl .cap,.s-deb .cap,.s-inl .cap { font: 600 11px/1.3 var(--body); color: #1f2430; }
.s-dly .cap small,.s-rsv .cap small,.s-dbl .cap small,.s-deb .cap small,.s-inl .cap small { display: block; font-weight: 400; color: #5f6672; }
.s-dly .act,.s-rsv .act,.s-esum .act,.s-lbl .act,.s-pwd .act,.s-dbl .act,.s-inl .act,.s-fcs .act,.s-back .act { border: 1px solid #1f2430; background: #1f2430; color: #fff; border-radius: 6px; padding: 6px 12px; font: 600 12px var(--body); }
.s-dly .ghost,.s-rsv .ghost,.s-fcs .ghost,.s-back .ghost { border: 1px solid #c9ced8; background: #fff; color: #1f2430; border-radius: 6px; padding: 5px 10px; font: 600 11px var(--body); }
.s-dly { display: grid; grid-template: auto 1fr auto/minmax(0,1fr); gap: 8px; }
.s-dly .ctl { display: flex; align-items: center; gap: 8px; font-size: 11.5px; }
.s-dly .ctl input { flex: 1; min-width: 0; accent-color: #3557e0; }
.s-dly .ctl output { font: 600 11.5px var(--mono); min-width: 52px; text-align: right; }
.s-dly .pane { display: grid; grid-template-rows: auto 1fr auto; gap: 5px; }
.s-dly .box { position: relative; border: 1px solid #e3e6ec; border-radius: 8px; padding: 7px 9px; display: grid; gap: 5px; align-content: start; overflow: clip; }
.s-dly .box i { display: block; height: 7px; border-radius: 4px; background: #e3e6ec; }
.s-dly .box b { font: 700 13px var(--display); }
.s-dly .ov { position: absolute; inset: 0; display: grid; place-items: center; background: rgba(255,255,255,.88); }
.s-dly .ov[hidden] { display: none; }
.s-dly .ring { width: 18px; height: 18px; border: 2px solid #d3d7df; border-top-color: #3557e0; border-radius: 50%; animation: s2spin .8s linear infinite; }
.s-dly .cnt { font: 11px var(--mono); color: #5f6672; }
.s-dly .bar { display: flex; justify-content: space-between; align-items: center; gap: 8px; color: #5f6672; font-size: 11px; }
.s-dly .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (prefers-reduced-motion:reduce) {
  .s-dly .ring { animation: none; }
}
@keyframes s2spin {
  to{transform:rotate(360deg)}
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-dly:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // delayed spinner: same response time, two loading policies, real flash count
  (() => {
    const st = demo;
    const range = $('input', st), out = $('output', st), go = $('.act', st), boxes = $$('.box', st), cnt = $$('.cnt b', st), says = $$('[role=status]', st), flashes = [0, 0];
    const spin = (i, on) => { $('.ov', boxes[i]).hidden = !on; says[i].textContent = on ? 'Loading' : ''; };
    range.addEventListener('input', () => { out.textContent = range.value + ' ms'; });
    go.addEventListener('click', e => {
      if (e.detail > 1 || go.hasAttribute('aria-disabled')) return; const d = +range.value; go.setAttribute('aria-disabled', 'true');
      boxes.forEach((box, i) => { const t0 = performance.now();
        if (i === 0) { spin(i, true); setTimeout(() => { spin(i, false); if (performance.now() - t0 < 300) cnt[0].textContent = ++flashes[0]; }, d); }
        else if (d > 300) { setTimeout(() => { spin(i, true); const shownAt = performance.now(); setTimeout(() => { spin(i, false); if (performance.now() - shownAt < 300) cnt[1].textContent = ++flashes[1]; }, Math.max(d - 300, 500)); }, 300); } });
      setTimeout(() => { go.removeAttribute('aria-disabled'); }, Math.max(d, d > 300 ? 800 : 0) + 50);
    });
  })();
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

class KuiDelayspin extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-delayspin')) customElements.define('kui-delayspin', KuiDelayspin);
}
