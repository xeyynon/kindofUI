// Two measures, one time line, from kindofui: https://kindofui.suryapratik.dev/patterns/twoaxes
// SPDX-License-Identifier: MIT-0
// Use it as <kui-twoaxes></kui-twoaxes>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-twoaxes s-chb s-cht">
    <form onsubmit="return false"><div class="sw" role="radiogroup" aria-label="Way to show two measures"><label><input type="radio" name="two-v" value="dual" checked=""><span>Two scales</span></label><label><input type="radio" name="two-v" value="split"><span>Two charts</span></label><label><input type="radio" name="two-v" value="index"><span>Index</span></label></div></form>
    <div class="tt"><ul class="key"><li><i class="a"></i>Orders</li><li><i class="b"></i>App visits</li></ul><p class="sub">Example data</p></div>
    <div class="plot"><div class="dr" aria-hidden="true"></div><i class="cur"></i><input type="range" class="at" min="0" max="7" value="7" aria-label="Read the chart month by month"></div>
    <p class="rd"></p>
    <label class="sl"><span>Right scale ends at</span><input type="range" min="9000" max="18000" step="3000" value="9000"><output></output></label>
    <p class="say" role="status"></p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-twoaxes :where(input, label, form, p, ul, li, b, i, output) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-twoaxes, .s-twoaxes *, .s-twoaxes *::before, .s-twoaxes *::after { box-sizing: border-box; }
.s-twoaxes { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-twoaxes button { font: inherit; cursor: pointer; }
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
.s-twoaxes .plot { margin-inline: 3.2em; }
.s-twoaxes .dr .a { stroke: var(--c1); }
.s-twoaxes .dr .b { stroke: var(--c2); }
.s-twoaxes .d.a { background: var(--c1); }
.s-twoaxes .d.b { background: var(--c2); }
.s-twoaxes .sl.off { visibility: hidden; }
.s-twoaxes .dr .b { stroke-dasharray: 6 4; }
.s-twoaxes .key .b { background: linear-gradient(90deg,var(--c2) 5px,transparent 0 7px,var(--c2) 0); }
.s-chb button[aria-pressed=true] { border-color: var(--ink); background: var(--ink); color: #fff; }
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
document.querySelectorAll('.s-twoaxes:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  function chartRead(plot, show) {
    const at = $('.at', plot), go = i => { at.value = i; plot.style.setProperty('--at', at.value / at.max * 100 + '%'); at.setAttribute('aria-valuetext', show(+at.value)); };
    const near = e => { const r = plot.getBoundingClientRect(); go(Math.round((e.clientX - r.left) / r.width * at.max)); };
    at.addEventListener('input', () => go(at.value)); plot.addEventListener('pointermove', near); plot.addEventListener('pointerdown', near);
    go(at.value); return go;
  }

  /* Two measures, one time line. The right scale can end anywhere, and that is the problem. */
  (() => { const s = demo;
    const MON = 'Jan Feb Mar Apr May Jun Jul Aug'.split(' '), A = [200, 210, 205, 220, 230, 228, 240, 250], B = [4000, 4600, 5200, 5600, 6400, 7000, 7900, 8800], no = n => n.toLocaleString('en'), n = MON.length - 1, ix = (l, i) => Math.round(l[i] / l[0] * 100), top = $('.sl input', s), view = () => $('.sw :checked', s).value;
    const go = chartRead($('.plot', s), i => { const t = view() === 'index' ? `${MON[i]}: orders ${ix(A, i)}, app visits ${ix(B, i)}.` : `${MON[i]}: ${no(A[i])} orders, ${no(B[i])} app visits.`; $('.rd', s).textContent = t; return t; });
    const line = (l, y, c) => `<path class="${c}" d="M${l.map((v, i) => `${i / n * 100} ${y(v)}`).join('L')}"/>`, dot = (l, y, c) => `<i class="d ${c}" style="left:100%;top:${y(l[n])}%"></i>`, grid = (t, y, r) => `<i class="g" style="top:${y(t)}%"><b>${no(t)}</b>${r === undefined ? '' : `<b class="r">${no(r)}</b>`}</i>`;
    const draw = () => { const v = view(), end = +top.value, scale = (hi, a = 0, h = 100) => q => a + h - q / hi * h; let ya, yb, lines, say;
      if (v === 'dual') { ya = scale(300); yb = scale(end); lines = [0, 1, 2, 3].map(k => grid(k * 100, ya, k * end / 3)).join(''); const k = A.findIndex((_, i) => i && (ya(A[i]) - yb(B[i])) * (ya(A[i - 1]) - yb(B[i - 1])) <= 0);
        say = k > 0 ? `The lines cross between ${MON[k - 1]} and ${MON[k]}. That comes from the scales, not from the data.` : 'Now the lines do not meet. The data did not change, only the right scale.'; }
      else if (v === 'split') { ya = scale(300, 0, 42); yb = scale(9000, 58, 42); lines = [0, 300].map(t => grid(t, ya)).join('') + [0, 9000].map(t => grid(t, yb)).join(''); say = 'Each measure has its own chart and its own scale from zero. Nothing can cross.'; }
      else { ya = q => scale(250)(q / A[0] * 100); yb = q => scale(250)(q / B[0] * 100); lines = [0, 50, 100, 150, 200, 250].map(t => grid(t, scale(250))).join(''); say = `Since January, orders grew by ${ix(A, n) - 100}% and app visits by ${ix(B, n) - 100}%. January is 100.`; }
      $('.dr', s).innerHTML = lines + `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${line(A, ya, 'a')}${line(B, yb, 'b')}</svg>${dot(A, ya, 'a')}${dot(B, yb, 'b')}` + [0, 2, 4, 7].map(i => `<span class="x${i % 7 ? ' o' : ''}" style="left:${i / n * 100}%">${MON[i]}</span>`).join('');
      $('.sl', s).classList.toggle('off', v !== 'dual'); $('.sl output', s).textContent = no(end); $('.say', s).textContent = say; go($('.at', s).value); };
    $('.sw', s).addEventListener('change', draw); top.addEventListener('input', draw); draw(); })();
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

class KuiTwoaxes extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-twoaxes')) customElements.define('kui-twoaxes', KuiTwoaxes);
}
