// Last known value (stale-while-revalidate), from kindofui: https://kindofui.suryapratik.dev/patterns/lastknown
// SPDX-License-Identifier: MIT-0
// Use it as <kui-lastknown></kui-lastknown>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-lkv">
    <div class="lk-row" data-lk="spin"><span class="lk-lbl">Spinner<small>nothing to read<b>0 s</b></small></span><div class="lk-tile"><div class="lk-top"><span>Orders today</span><span class="lk-when"></span></div><div class="lk-num">1,284</div><div class="lk-sub">₹4.21L revenue</div></div></div>
    <div class="lk-row" data-lk="skel"><span class="lk-lbl">Skeleton<small>nothing to read<b>0 s</b></small></span><div class="lk-tile"><div class="lk-top"><span>Orders today</span><span class="lk-when"></span></div><div class="lk-num">1,284</div><div class="lk-sub">₹4.21L revenue</div></div></div>
    <div class="lk-row" data-lk="last"><span class="lk-lbl">Last known value<small>nothing to read<b>0 s</b></small></span><div class="lk-tile"><div class="lk-top"><span>Orders today</span><span class="lk-when">2 min ago</span></div><div class="lk-num">1,284</div><div class="lk-sub">₹4.21L revenue</div></div></div>
    <div class="lk-bar"><span>Slow network: each refresh takes 1.6 s</span><button class="lk-btn" type="button">Refresh</button></div>
    <span class="vh" role="status"></span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --body: "Figtree",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, Figtree, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-lkv :where(button, b, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-lkv, .s-lkv *, .s-lkv *::before, .s-lkv *::after { box-sizing: border-box; }
.s-lkv { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-lkv button { font: inherit; cursor: pointer; }
.s-lkv { background: #fff; color: #1f2430; display: grid; grid-template-rows: repeat(3,minmax(min-content,1fr)) auto; gap: 8px; padding: 12px 14px; font-size: 12px; }
.s-lkv .lk-row { display: grid; grid-template-columns: minmax(84px,min-content) minmax(0,1fr); gap: 10px; align-items: center; }
.s-lkv .lk-lbl { display: grid; gap: 2px; font-weight: 600; font-size: 12px; line-height: 1.25; }
.s-lkv .lk-lbl small { display: grid; font: 10px/1.3 var(--mono); color: #5f6672; font-weight: 400; }
.s-lkv .lk-lbl small b { color: #1f2430; font-weight: 600; }
@media (max-width:420px) {
  .s-lkv .lk-row { grid-template-columns: minmax(72px,min-content) minmax(0,1fr); gap: 8px; }
  .s-lkv .lk-tile { padding: 1px 8px; }
  .s-lkv .lk-top { font-size: 10px; }
}
.s-lkv .lk-tile { border: 1px solid #e3e6ec; border-radius: 8px; padding: 1px 10px; min-height: 60px; display: grid; align-content: center; gap: 1px; }
.s-lkv .lk-top { display: flex; justify-content: space-between; align-items: center; gap: 0 8px; flex-wrap: wrap; color: #5f6672; font-size: 10.5px; }
.s-lkv .lk-num { font: 700 18px/1.15 var(--display); font-variant-numeric: tabular-nums; transition: color 1.2s; }
.s-lkv .lk-num.chg { color: #3557e0; transition: none; }
.s-lkv .lk-sub { color: #5f6672; font-size: 10.5px; font-variant-numeric: tabular-nums; }
.s-lkv .lk-mid { display: grid; place-items: center; height: 100%; }
.s-lkv .lk-ring { display: inline-block; width: 16px; height: 16px; border: 2px solid #d3d7df; border-top-color: #3557e0; border-radius: 50%; animation: lkspin .8s linear infinite; }
.s-lkv .lk-top .lk-ring { width: 10px; height: 10px; border-width: 1.5px; margin-right: 4px; vertical-align: -1px; }
.s-lkv .lk-sk { display: block; height: 8px; border-radius: 4px; background: linear-gradient(90deg,#eceef2 25%,#f6f7f9 50%,#eceef2 75%); background-size: 200% 100%; animation: lkshine 1.2s linear infinite; }
.s-lkv .lk-bar { display: flex; justify-content: space-between; align-items: center; gap: 10px; color: #5f6672; font-size: 10.5px; }
.s-lkv .lk-btn { border: 1px solid #c9ced8; background: #fff; color: #1f2430; border-radius: 6px; padding: 5px 12px; font: 600 12px var(--body); flex: none; }
.s-lkv .lk-btn[aria-disabled] { opacity: .55; cursor: progress; }
.s-lkv .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (prefers-reduced-motion:reduce) {
  .s-lkv .lk-ring,.s-lkv .lk-sk { animation: none; }
  .s-lkv .lk-num { transition: none; }
}
@keyframes lkspin {
  to{transform:rotate(360deg)}
}
@keyframes lkshine {
  to{background-position:-200% 0}
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout, requestAnimationFrame) {
document.querySelectorAll('.s-lkv:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // last known value vs spinner vs skeleton: same data, same slow network, measured time with nothing to read
  (() => {
    const st = demo;
    const btn = $('.lk-btn', st), rows = $$('.lk-row', st), DELAY = 1600;
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    let orders = 1284, rev = 4.21, busy = false;
    const fmt = n => n.toLocaleString('en-IN');
    const tile = (r, o, v, when) => { $('.lk-tile', r).innerHTML = `<div class="lk-top"><span>Orders today</span><span class="lk-when">${when}</span></div><div class="lk-num">${fmt(o)}</div><div class="lk-sub">₹${v.toFixed(2)}L revenue</div>`; };
    const blank = (r, ms) => { $('.lk-lbl small b', r).textContent = ms ? (ms / 1000).toFixed(1) + ' s' : '0 s'; };
    btn.addEventListener('click', () => {
      if (busy) return; busy = true; btn.setAttribute('aria-disabled', 'true'); btn.textContent = 'Refreshing';
      const t0 = performance.now(), next = [orders + 13 + Math.floor(Math.random() * 9), rev + 0.04 + Math.random() * 0.04];
      rows.forEach(r => {
        const k = r.dataset.lk, t = $('.lk-tile', r);
        if (k === 'spin') t.innerHTML = '<div class="lk-mid"><span class="lk-ring" role="img" aria-label="Loading"></span></div>';
        if (k === 'skel') t.innerHTML = '<span class="lk-sk" style="width:40%"></span><span class="lk-sk" style="width:55%;height:14px"></span><span class="lk-sk" style="width:35%"></span>';
        if (k === 'last') $('.lk-when', r).innerHTML = '<span class="lk-ring" aria-hidden="true"></span>Updating';
      }); $('[role=status]', st).textContent = 'Updating';
      setTimeout(() => {
        const ms = performance.now() - t0; [orders, rev] = next;
        rows.forEach(r => {
          const k = r.dataset.lk;
          if (k === 'last') {
            const n = $('.lk-num', r); n.textContent = fmt(orders); $('.lk-sub', r).textContent = '₹' + rev.toFixed(2) + 'L revenue'; $('.lk-when', r).textContent = 'Just updated';
            if (!calm.matches) { n.classList.add('chg'); requestAnimationFrame(() => requestAnimationFrame(() => n.classList.remove('chg'))); }
            blank(r, 0);
          } else { tile(r, orders, rev, ''); blank(r, ms); }
        });
        $('[role=status]', st).textContent = 'The numbers are new';   // one short line, not each number
        busy = false; btn.removeAttribute('aria-disabled'); btn.textContent = 'Refresh';
      }, DELAY);
    });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  const frames = new Set(); signal.addEventListener('abort', () => frames.forEach(cancelAnimationFrame));
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; },
    (...a) => { const id = signal.aborted ? 0 : requestAnimationFrame(...a); frames.add(id); return id; }
  ];
}

class KuiLastknown extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-lastknown')) customElements.define('kui-lastknown', KuiLastknown);
}
