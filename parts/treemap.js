// Treemap, from kindofui: https://kindofui.suryapratik.dev/patterns/treemap
// SPDX-License-Identifier: MIT-0
// Use it as <kui-treemap></kui-treemap>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-treemap s-chb s-cht">
    <div class="hd"><button type="button" class="bk" hidden=""><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.8"></path></svg>Back</button><div><p class="cp"></p><p class="sub">Example data</p></div></div>
    <ul class="tm"></ul>
    <p class="sub sm"></p>
    <p class="say" role="status"></p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-treemap :where(button, p, ul, li, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-treemap, .s-treemap *, .s-treemap *::before, .s-treemap *::after { box-sizing: border-box; }
.s-treemap { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-treemap button { font: inherit; cursor: pointer; }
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
.s-treemap .hd { justify-content: flex-start; min-height: 30px; }
.s-treemap .bk { display: flex; align-items: center; gap: 4px; padding-left: 6px; }
.s-treemap .bk svg { width: 14px; height: 14px; }
.s-treemap .tm { position: relative; height: 12.5em; }
.s-treemap :is(.tm,.tm *) { transition: none; }
.s-treemap .tm li { position: absolute; padding: 1px; }
.s-treemap .bo { display: flex; flex-direction: column; align-items: flex-start; white-space: normal; width: 100%; height: 100%; min-height: 0; padding: 5px; overflow: hidden; border: 0; border-radius: 3px; color: var(--ink); font: 500 12.5px/1.3 var(--body); text-align: left; overflow-wrap: normal; }
.s-treemap .bo span { display: block; }
.s-treemap .bo b { font-weight: 400; font-variant-numeric: tabular-nums; }
.s-treemap .bo svg { display: inline-block; width: 9px; height: 9px; margin-left: 1px; vertical-align: -1px; }
.s-treemap button.bo:hover { box-shadow: inset 0 0 0 2px var(--c1); }
.s-treemap button.bo:focus-visible { outline-offset: -3px; }
.s-treemap .no>* { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.s-treemap .sm:empty { display: none; }
.s-chb button[aria-pressed=true] { border-color: var(--ink); background: var(--ink); color: #fff; }
@container (max-width:14em) {
  .s-chb .o { display: none; }
  .s-chb .z { transform: translateX(-80%); }
  .s-chb .sl { flex-wrap: wrap; }
  .s-chb .sl input { order: 1; flex: 0 0 100%; }
  .s-chb .sl output { margin-left: auto; }
}
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-treemap, .s-treemap *, .s-treemap *::before, .s-treemap *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, ResizeObserver) {
document.querySelectorAll('.s-treemap:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  /* Treemap: sizes in GB. A part with a list inside can be opened. */
  (() => { const s = demo;
    const PHONE = { name: 'Phone', parts: [{ name: 'Photos and videos', parts: [{ name: 'Videos', n: 27 }, { name: 'Photos', n: 15 }, { name: 'Screenshots', n: 4 }] }, { name: 'Apps', parts: [{ name: 'Games', n: 14 }, { name: 'Maps', n: 8 }, { name: 'Chat', n: 5 }, { name: 'Bank', n: 4 }] }, { name: 'System', n: 18 }, { name: 'Music', parts: [{ name: 'Albums', n: 9 }, { name: 'Podcasts', n: 3 }] }, { name: 'Files', n: 7 }] };
    const size = x => x.n || x.parts.reduce((a, p) => a + size(p), 0), box = $('.tm', s), back = $('.bk', s); let now = PHONE;
    /* fills the rectangle row by row and keeps each box as close to a square as it can */
    const place = (l, w, h) => { const out = [], k = w * h / l.reduce((a, x) => a + size(x), 0); let x = 0, y = 0, i = 0;
      while (i < l.length) { const side = Math.min(w, h), worst = r => { const a = r.map(p => size(p) * k), d = a.reduce((p, q) => p + q, 0) / side; return Math.max(...a.map(q => Math.max(d * d / q, q / (d * d)))); }; let row = [l[i]]; while (i + row.length < l.length && worst([...row, l[i + row.length]]) <= worst(row)) row.push(l[i + row.length]);
        const d = row.reduce((a, p) => a + size(p) * k, 0) / side; let at = 0; row.forEach(p => { const q = size(p) * k / d; out.push(w >= h ? [x, y + at, d, q] : [x + at, y, q, d]); at += q; }); if (w >= h) { x += d; w -= d; } else { y += d; h -= d; } i += row.length; } return out; };
    const fit = () => { const W = box.clientWidth, H = box.clientHeight; if (!W) return; const l = now.parts, small = []; place(l, W, H).forEach(([x, y, w, h], i) => { const li = box.children[i], b = li.firstChild; li.style.cssText = `left:${x / W * 100}%;top:${y / H * 100}%;width:${w / W * 100}%;height:${h / H * 100}%`; b.classList.remove('no'); b.title = ''; const r = b.getBoundingClientRect(); if ([...b.children].some(e => { const q = e.getBoundingClientRect(); return q.right > r.right - 2 || q.bottom > r.bottom - 3; })) { b.classList.add('no'); b.title = `${l[i].name} ${size(l[i])} GB`; small.push(b.title); } }); $('.sm', s).textContent = small.length ? 'Too small for a name: ' + small.join(', ') + '.' : ''; };
    const draw = () => { now.parts.sort((a, b) => size(b) - size(a)); const all = size(now), top = now.parts[0], share = Math.round(size(top) / all * 100);
      box.innerHTML = now.parts.map(p => { const tag = p.parts ? 'button type="button"' : 'div'; return `<li><${tag} class="bo" style="background:rgb(59 98 204/${(.12 + .5 * size(p) / all).toFixed(2)})"><span>${p.name}</span> <b>${size(p)}\u00a0GB${p.parts ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>' : ''}</b></${tag.split(' ')[0]}></li>`; }).join('');
      $('.cp', s).textContent = now === PHONE ? `What fills this phone: ${all} GB` : `${now.name}: ${all} GB`; back.hidden = now === PHONE; $('.say', s).textContent = `${top.name} ${/s$/.test(top.name) ? 'take' : 'takes'} the most space: ${size(top)} of ${all} GB, or ${share}%.`; fit(); };
    box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; now = now.parts[[...box.children].indexOf(b.parentNode)]; draw(); back.focus(); });
    back.addEventListener('click', () => { const from = now; now = PHONE; draw(); $('button', box.children[PHONE.parts.indexOf(from)]).focus(); });
    draw(); new ResizeObserver(fit).observe(box); })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const watchers = new Set(); signal.addEventListener('abort', () => watchers.forEach(w => w.disconnect()));
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s)
    },
    function (run, options) { const w = new ResizeObserver(run, options); watchers.add(w); return w; }
  ];
}

class KuiTreemap extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-treemap')) customElements.define('kui-treemap', KuiTreemap);
}
