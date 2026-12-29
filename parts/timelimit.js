// Time limit warning, from kindofui: https://kindofui.suryapratik.dev/patterns/timelimit
// SPDX-License-Identifier: MIT-0
// Use it as <kui-timelimit></kui-timelimit>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-tlm">
    <div class="pg"><b>Garden concert, 6 June</b><p>Row F, seats 14 and 15</p><dl><dt>To pay</dt><dd>₹1,800</dd></dl><p class="hold">We hold these seats for 10 minutes.</p><button type="button" class="op">Go to the last minute</button><p class="nb">Scripted demo: this button skips the first nine minutes.</p></div>
    <div class="bk"></div>
    <div class="dg" role="alertdialog" aria-labelledby="tlm-t" aria-describedby="tlm-d"><b id="tlm-t">Do you need more time?</b><p id="tlm-d">We can hold your seats for <span class="s">60</span> more seconds. After that, other people can buy them.</p><div class="r"><button type="button" class="yes">Give me 10 more minutes</button><button type="button" class="no">Let the seats go</button></div></div>
    <span class="vh" role="status"></span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-tlm :where(button, p, dl, dt, dd, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-tlm, .s-tlm *, .s-tlm *::before, .s-tlm *::after { box-sizing: border-box; }
.s-tlm { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-tlm button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
.s-gal .cl,.s-gal .bt button,.s-cmt .fm button,.s-ied button,.s-cok button,.s-mpl .r button,.s-tlm button { border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: #1f2430; font: 600 12.5px var(--body); min-height: 32px; padding: 3px 11px; cursor: pointer; }
.s-gal .cl:hover,.s-gal .bt button:hover,.s-cmt .fm button:hover,.s-ied button:hover,.s-cok button:hover,.s-mpl .r button:hover,.s-tlm button:hover { background: #eef1f6; }
:is(.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm) :is(p,ul,ol,dl,dd) { margin: 0; padding: 0; list-style: none; }
.s-tlm .pg { padding: 18px 20px; display: grid; gap: 7px; justify-items: start; }
.s-tlm .pg>b { font-size: 17px; }
.s-tlm dl { display: flex; gap: 12px; }
.s-tlm dd { font-weight: 600; }
.s-tlm .nb { font-size: 12px; color: #5b6475; }
.s-tlm .bk { position: absolute; inset: 0; background: rgba(17,24,39,.5); }
.s-tlm .dg { position: absolute; z-index: 1; left: 50%; top: 50%; transform: translate(-50%,-50%); width: min(330px,calc(100% - 24px)); max-height: calc(100% - 16px); overflow: auto; padding: 18px; border-radius: 12px; background: #fff; }
.s-tlm .dg>b { font-size: 16px; }
.s-tlm .dg p { margin: 6px 0 14px; line-height: 1.5; }
.s-tlm .s { font-weight: 600; font-variant-numeric: tabular-nums; }
.s-tlm .r { display: flex; flex-wrap: wrap; gap: 8px; }
.s-tlm .yes { border-color: #1d4ed8; background: #1d4ed8; color: #fff; }
.s-tlm .yes:hover { background: #1e40af; }
.s-tlm .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setInterval) {
document.querySelectorAll('.s-tlm:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-tlm[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-labelledby], [aria-describedby]').forEach(el => {
    for (const name of ['id', 'aria-labelledby', 'aria-describedby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // keeps the Tab key in an open sheet, and lets Escape close it. live() says if the sheet was opened by a person; at rest the page stays free
  const holdKeys = (box, live, close) => { box.addEventListener('mousedown', e => { if (!e.target.closest('button,input,label,select')) e.preventDefault(); });
    box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); return close(); } if (e.key !== 'Tab' || !live()) return;
      const f = $$('button,input,select,a[href]', box).filter(x => !x.disabled && x.tabIndex >= 0 && x.getClientRects().length), i = f.indexOf(document.activeElement); if (i === (e.shiftKey ? 0 : f.length - 1)) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }); };

  // time limit warning: Escape and the first button both give more time; a screen reader hears the time only twice
  (() => { const s = demo; const dg = $('.dg', s), bk = $('.bk', s), pg = $('.pg', s), op = $('.op', s), num = $('.s', s), hold = $('.hold', s), say = $('.vh', s); let live = false, clock = 0, end = 0;
    const open = (v, user) => { clearInterval(clock); dg.hidden = bk.hidden = !v; pg.inert = v; live = v && user; num.textContent = 60; if (live) { dg.setAttribute('aria-modal', 'true'); end = Date.now() + 60000; clock = setInterval(tick, 250); $('.yes', s).focus({ preventScroll: true }); } else { dg.removeAttribute('aria-modal'); if (user) op.focus({ preventScroll: true }); } };
    const tick = () => { const n = Math.max(0, Math.ceil((end - Date.now()) / 1000)); if (+num.textContent === n) return; num.textContent = n; if (n === 30 || n === 10) say.textContent = n + ' seconds left'; if (!n) gone('The time is up. We do not hold the seats any more. Your choice is still here.'); };
    const gone = t => { $('.nb', s).hidden = true; open(false, true); hold.textContent = say.textContent = t; op.textContent = 'Ask for the seats again'; }, more = () => { open(false, true); hold.textContent = say.textContent = 'We hold these seats for 10 more minutes.'; };
    op.addEventListener('click', () => { if (op.textContent[0] === 'G') { say.textContent = ''; return open(true, true); } op.textContent = 'Go to the last minute'; $('.nb', s).hidden = false; hold.textContent = say.textContent = 'We hold these seats for you again, for 10 minutes.'; });
    $('.yes', s).addEventListener('click', more); $('.no', s).addEventListener('click', () => gone('The seats are free for other people. Your choice is still here.')); holdKeys(dg, () => live, more); open(true);
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const intervals = new Set(); signal.addEventListener('abort', () => intervals.forEach(clearInterval));
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s),
      get activeElement() { return root.activeElement || document.activeElement; }
    },
    (...a) => { const id = signal.aborted ? 0 : setInterval(...a); intervals.add(id); return id; }
  ];
}

class KuiTimelimit extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-timelimit')) customElements.define('kui-timelimit', KuiTimelimit);
}
