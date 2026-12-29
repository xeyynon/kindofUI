// Bottom sheet, from kindofui: https://kindofui.suryapratik.dev/patterns/bottomsheet
// SPDX-License-Identifier: MIT-0
// Use it as <kui-bottomsheet></kui-bottomsheet>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-bsh">
    <div class="vw">
      <div class="pg"><b>Order 4821</b><p>2 kg mangoes, 1 jar of pickle</p><dl><dt>Pay</dt><dd>₹640 at the counter</dd><dt>Pick up at</dt><dd class="at">Station Road shop</dd></dl><button type="button" class="op">Change the shop</button></div>
      <div class="bk"></div>
      <div class="sh" role="dialog" aria-labelledby="bsh-t"><div class="hd"><button type="button" class="gr" aria-expanded="false" aria-label="Full height"><i></i></button><b id="bsh-t">Pick up at</b><button type="button" class="cl">Close</button></div>
        <ul><li><button type="button" aria-pressed="true"><b>Station Road shop</b><small>400 m, open until 9 PM</small></button></li><li><button type="button" aria-pressed="false"><b>Lake View market</b><small>1.2 km, open until 8 PM</small></button></li><li><button type="button" aria-pressed="false"><b>Old Mill Lane</b><small>2 km, open until 10 PM</small></button></li><li><button type="button" aria-pressed="false"><b>Temple Street corner</b><small>3.5 km, open until 7 PM</small></button></li></ul></div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-bsh :where(button, p, ul, li, dl, dt, dd, b, i, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-bsh, .s-bsh *, .s-bsh *::before, .s-bsh *::after { box-sizing: border-box; }
.s-bsh { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-bsh button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-lbd,.s-bsh,.s-ash,.s-ban,.s-pq,.s-spl,.s-spsh,.s-anc,.s-cvw,.s-onep { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
.s-lbd button,.s-bsh .op,.s-bsh .cl,.s-spl .tb button,.s-spsh button,.s-ban .f button,.s-ban .nt { border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: #1f2430; font: 600 12.5px var(--body); min-height: 32px; padding: 3px 11px; cursor: pointer; }
.s-lbd button:hover,.s-bsh .op:hover,.s-bsh .cl:hover,.s-spl .tb button:hover,.s-spsh button:hover,.s-ban .f button:hover,.s-ban .nt:hover { background: #eef1f6; }
.s-bsh,.s-ash { background: #e9ecf1; padding: 14px; }
.s-bsh .vw,.s-ash .vw { position: relative; height: 290px; max-width: 310px; margin: 0 auto; border: 1px solid #c3c9d5; border-radius: 14px; background: #fff; overflow: hidden; }
.s-bsh .pg,.s-ash .pg { height: 100%; overflow: auto; padding: 14px 16px; }
.s-bsh .pg>b { font-size: 16px; }
.s-bsh .pg p { margin: 2px 0 8px; color: #475063; }
.s-bsh dl { margin: 0 0 12px; display: grid; grid-template-columns: auto 1fr; gap: 4px 14px; }
.s-bsh dt { color: #5b6475; }
.s-bsh dd { margin: 0; font-weight: 600; }
.s-bsh .bk,.s-ash .bk { position: absolute; inset: 0; background: rgba(17,24,39,.5); }
.s-bsh .sh { position: absolute; inset: auto 0 0; height: 63%; display: flex; flex-direction: column; border-radius: 14px 14px 0 0; background: #fff; overflow: hidden; transition: height .2s,transform .2s; }
.s-bsh .sh.full { height: 94%; }
.s-bsh .sh.pull { transition: none; }
.s-bsh .hd { flex: none; display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 0 10px; padding: 0 10px 8px; padding-inline-start: 16px; border-bottom: 1px solid #e3e6ec; touch-action: none; }
.s-bsh .gr { grid-column: 1/-1; justify-self: center; width: 72px; height: 24px; padding: 0; border: 0; background: none; cursor: pointer; }
.s-bsh .gr i { display: block; width: 36px; height: 4px; margin: auto; border-radius: 2px; background: #868e9c; }
.s-bsh .gr:focus-visible { outline: 2px solid #3557e0; outline-offset: -2px; }
.s-bsh .hd>b { font-size: 15px; }
.s-bsh .sh ul { flex: 1; min-height: 0; overflow: auto; list-style: none; margin: 0; padding: 4px 8px 8px; }
.s-bsh li button { position: relative; display: grid; width: 100%; padding: 7px 8px; padding-inline-end: 34px; border: 0; border-radius: 7px; background: none; color: #1f2430; font: 13px/1.4 var(--body); text-align: start; cursor: pointer; }
.s-bsh li small { font-size: 12px; color: #5b6475; }
.s-bsh li button:hover { background: #f3f5f8; }
.s-bsh li button:focus-visible { outline-offset: -2px; }
.s-bsh li [aria-pressed="true"]::after { content: ""; position: absolute; inset-inline-end: 14px; top: 12px; width: 6px; height: 11px; border: solid #1d4ed8; border-width: 0 2px 2px 0; transform: rotate(45deg); }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-bsh, .s-bsh *, .s-bsh *::before, .s-bsh *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-bsh:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-bsh[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-labelledby]').forEach(el => {
    for (const name of ['id', 'aria-labelledby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // keeps the Tab key in an open sheet, and lets Escape close it. live() says if the sheet was opened by a person; at rest the page stays free
  const holdKeys = (box, live, close) => { box.addEventListener('mousedown', e => { if (!e.target.closest('button,input,label,select')) e.preventDefault(); });
    box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); return close(); } if (e.key !== 'Tab' || !live()) return;
      const f = $$('button,input,select,a[href]', box).filter(x => !x.disabled && x.tabIndex >= 0 && x.getClientRects().length), i = f.indexOf(document.activeElement); if (i === (e.shiftKey ? 0 : f.length - 1)) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }); };

  // bottom sheet: half height, full height, closed. A drag on its top does the same as the short line, Close and Escape
  (() => { const s = demo; const sh = $('.sh', s), bk = $('.bk', s), pg = $('.pg', s), op = $('.op', s), gr = $('.gr', s), hd = $('.hd', s), list = $$('li button', s); let live = false, from = null, held = false, grew = 0;
    const full = v => { sh.classList.toggle('full', v); gr.setAttribute('aria-expanded', v); };
    const open = (v, user) => { sh.hidden = bk.hidden = !v; pg.inert = v; live = v && user; if (live) sh.setAttribute('aria-modal', 'true'); else sh.removeAttribute('aria-modal'); full(false); if (user) (v ? list.find(b => b.ariaPressed === 'true') : op).focus({ preventScroll: true }); };
    op.addEventListener('click', () => open(true, true)); [bk, $('.cl', s)].forEach(b => b.addEventListener('click', () => open(false, true))); gr.addEventListener('click', () => { if (!held) { grew = Date.now(); full(!sh.classList.contains('full')); } });
    list.forEach(b => b.addEventListener('click', () => { if (Date.now() - grew < 400) return; list.forEach(x => x.setAttribute('aria-pressed', x === b)); $('.at', s).textContent = $('b', b).textContent; open(false, true); }));
    hd.addEventListener('pointerdown', e => { held = false; if (!e.target.closest('.cl') && !e.button) from = { y: e.clientY, h: sh.offsetHeight }; });
    document.addEventListener('pointermove', e => { if (!from) return; const d = e.clientY - from.y; if (!held && Math.abs(d) < 5) return; if (!held) { held = true; hd.setPointerCapture(e.pointerId); sh.classList.add('pull'); } sh.style.height = d < 0 ? Math.min(from.h - d, sh.parentNode.clientHeight * .94) + 'px' : ''; sh.style.transform = d > 0 ? `translateY(${d}px)` : ''; });
    const end = e => { if (!from) return; const d = e.clientY - from.y; from = null; sh.classList.remove('pull'); sh.style.height = sh.style.transform = ''; setTimeout(() => { held = false; }); if (!held || e.type === 'pointercancel') return; if (d > 50) sh.classList.contains('full') && d < 130 ? full(false) : open(false, true); else if (d < -30) full(true); };
    document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end); holdKeys(sh, () => live, () => open(false, true)); open(true);
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s),
      get activeElement() { return root.activeElement || document.activeElement; },
      addEventListener: (type, run, options) => document.addEventListener(type, run, { ...(options === true ? { capture: true } : options), signal })
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiBottomsheet extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-bottomsheet')) customElements.define('kui-bottomsheet', KuiBottomsheet);
}
