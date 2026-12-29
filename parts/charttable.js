// Chart with a table view, from kindofui: https://kindofui.suryapratik.dev/patterns/charttable
// SPDX-License-Identifier: MIT-0
// Use it as <kui-charttable></kui-charttable>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-charttable s-chb s-cht">
    <div class="hd"><div><p class="cp">Loans in thousands</p><p class="sub">Example data</p></div><button type="button" class="tb" aria-pressed="false">Show as table</button></div>
    <p class="fi">Library books are still ahead, but e-books come closer each year.</p>
    <div class="gr"><ul class="key"><li><i class="a"></i>Books</li><li><i class="b"></i>E-books</li></ul>
    <div class="plot"><div class="dr" aria-hidden="true"></div><i class="cur"></i><input type="range" class="at" min="0" max="5" value="5" aria-label="Read the chart year by year"></div>
    <p class="rd"></p></div>
    <table hidden=""><caption class="vh">Library loans, in thousands</caption><thead><tr><th scope="col">Year</th><th scope="col">Books</th><th scope="col">E-books</th></tr></thead><tbody>
      <tr><th scope="row">2021</th><td>820</td><td>210</td></tr>
      <tr><th scope="row">2022</th><td>790</td><td>260</td></tr>
      <tr><th scope="row">2023</th><td>760</td><td>330</td></tr>
      <tr><th scope="row">2024</th><td>700</td><td>420</td></tr>
      <tr><th scope="row">2025</th><td>690</td><td>480</td></tr>
      <tr><th scope="row">2026</th><td>650</td><td>560</td></tr>
    </tbody></table>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-charttable :where(button, input, p, ul, li, table, caption, thead, tbody, tr, th, td, b, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-charttable, .s-charttable *, .s-charttable *::before, .s-charttable *::after { box-sizing: border-box; }
.s-charttable { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-charttable button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-cht { --c1: #3b62cc; --c2: #d1621f; --c3: #0c8f79; --rest: #a3abb8; --ink: #1f2430; --soft: #5b6475; --grid: #e3e6ec; height: auto; min-height: 290px; background: #fff; color: var(--ink); padding: 12px 16px; font: 13px/1.4 var(--body); display: flex; flex-direction: column; gap: 8px; }
.s-cht p { margin: 0; }
.s-cht svg { display: block; width: 100%; height: auto; overflow: visible; }
.s-cht .cp { font-weight: 600; font-size: 14px; }
.s-cht .sub { font-size: 12px; color: var(--soft); }
.s-chb { container-type: inline-size; }
.s-chb form { display: contents; }
.s-chb .sw { display: flex; flex-wrap: wrap; align-self: flex-start; border: 1px solid #868e9c; border-radius: 8px; overflow: hidden; }
.s-chb .sw label { position: relative; display: flex; }
.s-chb .sw input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.s-chb .sw span { min-height: 30px; display: flex; align-items: center; padding: 0 12px; font-weight: 500; }
.s-chb .sw :checked+span { background: var(--ink); color: #fff; forced-color-adjust: none; }
.s-chb .sw :focus-visible+span { outline: 2px solid #1d4ed8; outline-offset: -4px; box-shadow: inset 0 0 0 2px #fff; }
@supports (hanging-punctuation:first) {
  .s-chb .sw :focus+span { outline: 2px solid #1d4ed8; outline-offset: -4px; box-shadow: inset 0 0 0 2px #fff; }
}
.s-chb :is(ul,ol) { margin: 0; padding: 0; list-style: none; }
.s-chb i { font-style: normal; }
.s-chb .lb { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; }
.s-chb .tt { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 0 12px; }
.s-chb .say { margin-top: auto; font-size: 12.5px; }
.s-chb .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.s-chb .ck { display: flex; align-items: center; gap: 8px; min-height: 24px; cursor: pointer; }
.s-chb .ck input { flex: none; width: 18px; height: 18px; margin: 0; accent-color: #1f2430; }
.s-chb .key { display: flex; flex-wrap: wrap; gap: 2px 14px; font-size: 12px; }
.s-chb .key li { display: flex; align-items: center; gap: 6px; }
.s-chb .key i { width: 12px; height: 12px; border-radius: 3px; background: var(--rest); forced-color-adjust: none; }
.s-chb .key :is(.a,.b) { height: 3px; border-radius: 0; }
.s-chb .key :is(.up,.a) { background: var(--c1); }
.s-chb .key :is(.dn,.b) { background: var(--c2); }
.s-chb .hd { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 10px; }
.s-chb button { white-space: nowrap; min-height: 30px; padding: 0 10px; border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: var(--ink); font-weight: 500; }
.s-chb :is(button,.ck input,.sl input):focus-visible { outline: 2px solid #1d4ed8; outline-offset: 2px; }
.s-chb .sl { display: flex; align-items: center; gap: 8px; min-height: 26px; }
.s-chb .sl input { flex: 1; min-width: 0; height: 24px; margin: 0; accent-color: #1f2430; cursor: pointer; }
.s-chb .sl output { min-width: 1.2em; font-weight: 600; text-align: right; font-variant-numeric: tabular-nums; }
.s-chb .plot { position: relative; isolation: isolate; height: 9.5em; margin: .5em 1em 1.7em 2.9em; touch-action: pan-y; }
.s-chb .dr,.s-chb .dr svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.s-chb .plot .dr { z-index: 1; }
.s-chb .dr path { fill: none; stroke-width: 2px; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
.s-chb .g { position: absolute; left: -.7em; right: -.7em; border-top: 1px solid var(--grid); }
.s-chb :is(.g b,.x) { position: absolute; font-weight: 400; font-size: 11px; line-height: 1.4; color: var(--soft); white-space: nowrap; }
.s-chb .g b { right: 100%; top: -.75em; padding-right: 4px; }
.s-chb .g b.r { right: auto; left: 100%; padding: 0 0 0 4px; }
.s-chb .x { top: calc(100% + .6em); transform: translateX(-50%); }
.s-chb .d { position: absolute; width: 12px; height: 12px; margin: -6px; border: 2px solid #fff; border-radius: 50%; }
.s-chb .n { position: absolute; font-size: 12px; line-height: 1.3; white-space: nowrap; }
.s-chb .cur { position: absolute; top: 0; bottom: 0; left: var(--at); border-left: 1px solid var(--soft); pointer-events: none; }
.s-chb .at { position: absolute; inset: -6px -.7em; width: auto; height: auto; margin: 0; appearance: none; -webkit-appearance: none; background: none; border-radius: 4px; pointer-events: none; z-index: 2; }
.s-chb .at::-webkit-slider-thumb { -webkit-appearance: none; width: 1px; height: 1px; }
.s-chb .at::-moz-range-thumb { width: 1px; height: 1px; border: 0; background: none; }
.s-chb .at::-moz-range-track { background: none; }
.s-chb .at:focus-visible { outline: 2px solid #1d4ed8; outline-offset: 1px; }
.s-chb .rd { min-height: 1.4em; font-size: 12.5px; font-variant-numeric: tabular-nums; }
.s-chb .ax .x { top: 2px; }
.s-charttable .dr .a { stroke: var(--c1); }
.s-charttable .dr .b { stroke: var(--c2); }
.s-charttable .d.a { background: var(--c1); }
.s-charttable .d.b { background: var(--c2); }
.s-chb button[aria-pressed=true] { border-color: var(--ink); background: var(--ink); color: #fff; }
.s-charttable .gr { display: flex; flex-direction: column; gap: 8px; }
.s-charttable .gr[hidden] { display: none; }
.s-charttable table { width: 100%; border-collapse: collapse; }
.s-charttable :is(th,td) { padding: 4px 0; border-top: 1px solid var(--grid); font-weight: 400; text-align: right; font-variant-numeric: tabular-nums; }
.s-charttable tr>:first-child { text-align: left; }
.s-charttable thead th { border: 0; font-size: 12px; color: var(--soft); }
.s-charttable .dr .b { stroke-dasharray: 6 4; }
.s-charttable .key .b { background: linear-gradient(90deg,var(--c2) 5px,transparent 0 7px,var(--c2) 0); }
@container (max-width:14em) {
  .s-chb .o { display: none; }
  .s-chb .z { transform: translateX(-80%); }
  .s-chb .sl { flex-wrap: wrap; }
  .s-chb .sl input { order: 1; flex: 0 0 100%; }
  .s-chb .sl output { margin-left: auto; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-charttable:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  function chartRead(plot, show) {
    const at = $('.at', plot), go = i => { at.value = i; plot.style.setProperty('--at', at.value / at.max * 100 + '%'); at.setAttribute('aria-valuetext', show(+at.value)); };
    const near = e => { const r = plot.getBoundingClientRect(); go(Math.round((e.clientX - r.left) / r.width * at.max)); };
    at.addEventListener('input', () => go(at.value)); plot.addEventListener('pointermove', near); plot.addEventListener('pointerdown', near);
    go(at.value); return go;
  }

  /* Chart with a table view: both come from the same list. */
  (() => { const s = demo;
    const YEARS = [2021, 2022, 2023, 2024, 2025, 2026], LOANS = { Books: [820, 790, 760, 700, 690, 650], 'E-books': [210, 260, 330, 420, 480, 560] }, HIGH = 900, n = YEARS.length - 1, y = v => (HIGH - v) / HIGH * 100, names = Object.keys(LOANS), c = i => 'ab'[i], tb = $('.tb', s);
    $('.dr', s).innerHTML = [0, 300, 600, 900].map(t => `<i class="g" style="top:${y(t)}%"><b>${t}</b></i>`).join('') + `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${names.map((k, i) => `<path class="${c(i)}" d="M${LOANS[k].map((v, j) => `${j / n * 100} ${y(v)}`).join('L')}"/>`).join('')}</svg>` + names.map((k, i) => `<i class="d ${c(i)}" style="left:100%;top:${y(LOANS[k][n])}%"></i>`).join('') + YEARS.map((t, j) => `<span class="x${j % n ? ' o' : ''}" style="left:${j / n * 100}%">${t}</span>`).join('');
    $('thead', s).innerHTML = `<tr><th scope="col">Year</th>${names.map(k => `<th scope="col">${k}</th>`).join('')}</tr>`; $('tbody', s).innerHTML = YEARS.map((t, j) => `<tr><th scope="row">${t}</th>${names.map(k => `<td>${LOANS[k][j]}</td>`).join('')}</tr>`).join('');
    chartRead($('.plot', s), i => { const t = `${YEARS[i]}: ${names.map(k => `${k} ${LOANS[k][i]}`).join(', ')}.`; $('.rd', s).textContent = t; return t; });
    tb.addEventListener('click', () => { const on = tb.getAttribute('aria-pressed') !== 'true'; tb.setAttribute('aria-pressed', on); $('.gr', s).hidden = on; $('table', s).hidden = !on; }); })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s)
    }
  ];
}

class KuiCharttable extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-charttable')) customElements.define('kui-charttable', KuiCharttable);
}
