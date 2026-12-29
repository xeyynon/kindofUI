// Backdrop (scrim), from kindofui: https://kindofui.suryapratik.dev/patterns/scrim
// SPDX-License-Identifier: MIT-0
// Use it as <kui-scrim></kui-scrim>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-scrim">
    <div class="seg" role="group" aria-label="Backdrop"><button type="button" data-m="none" aria-pressed="false">None</button><button type="button" data-m="dim" aria-pressed="true">Dim</button><button type="button" data-m="blur" aria-pressed="false">Blur</button></div>
    <div class="vw" data-m="dim"><div class="pg"><b>Trips</b><p>Goa, 3 nights</p><p>Munnar, 2 nights</p><p>Jaipur, 4 nights</p><button type="button" class="op">Sort trips</button></div><div class="bk"></div><div class="sh" role="dialog" aria-label="Sort trips"><b>Sort trips</b><button type="button">Date</button><button type="button">Price</button></div></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-scrim :where(button, p, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-scrim, .s-scrim *, .s-scrim *::before, .s-scrim *::after { box-sizing: border-box; }
.s-scrim { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-scrim button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-scrim { overflow-wrap: anywhere; background: #f2f3f7; color: #1f2430; padding: 12px 16px; font-size: 13px; }
.s-scrim .seg { display: flex; width: max-content; margin: 0 auto 10px; border: 1px solid #868e9c; border-radius: 8px; overflow: hidden; }
.s-scrim .seg button { min-height: 30px; border: 0; border-left: 1px solid #c3c9d5; padding: 0 14px; background: #fff; color: #1f2430; font: 600 12px var(--body); cursor: pointer; }
.s-scrim .seg button:first-child { border-left: 0; }
.s-scrim .seg button[aria-pressed="true"] { background: #1f2430; color: #fff; }
.s-scrim .seg button:focus-visible { outline-offset: -4px; }
.s-scrim .seg button[aria-pressed="true"]:focus-visible { outline-color: #fff; }
.s-scrim .vw { position: relative; min-height: 222px; max-width: 300px; margin: 0 auto; border: 1px solid #c3c9d5; border-radius: 12px; background: #fff; overflow: hidden; }
.s-scrim .pg { padding: 12px 14px; display: grid; gap: 5px; justify-items: start; }
.s-scrim .pg b { font-size: 15px; }
.s-scrim .pg p { margin: 0; width: 100%; padding: 5px 9px; border-radius: 6px; background: #dbe6fb; }
.s-scrim .pg .op,.s-scrim .sh button { border: 1px solid #868e9c; border-radius: 6px; background: #fff; color: #1f2430; font: 600 12px var(--body); min-height: 30px; padding: 0 12px; cursor: pointer; }
.s-scrim .bk { position: absolute; inset: 0; }
.s-scrim [data-m="dim"] .bk { background: rgba(17,24,39,.55); }
.s-scrim [data-m="blur"] .bk { background: rgba(255,255,255,.25); -webkit-backdrop-filter: blur(5px); backdrop-filter: blur(5px); }
.s-scrim .sh { position: absolute; left: 0; right: 0; bottom: 0; padding: 13px 14px; border-radius: 12px 12px 0 0; border-top: 1px solid #c3c9d5; background: #fff; display: flex; gap: 8px; align-items: center; }
.s-scrim .sh b { margin-right: auto; }
.s-scrim .sh[hidden],.s-bub .bar[hidden] { display: none; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-scrim:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // backdrop: the same sheet with no backdrop, a dark one or a blurred one; a click on it closes the sheet
  (() => { const s = demo; const v = $('.vw', s), bk = $('.bk', s), sh = $('.sh', s), op = $('.op', s), pg = $('.pg', s);
    const open = (o, focus) => { bk.hidden = sh.hidden = !o; pg.inert = o; if (o && focus) sh.setAttribute('aria-modal', 'true'); else sh.removeAttribute('aria-modal'); if (focus) (o ? $('button', sh) : op).focus(); };
    $$('.seg button', s).forEach(b => b.addEventListener('click', () => { v.dataset.m = b.dataset.m; $$('.seg button', s).forEach(x => x.setAttribute('aria-pressed', x === b)); open(true); }));
    bk.addEventListener('click', () => open(false, true)); op.addEventListener('click', () => open(true, true)); $$('button', sh).forEach(b => b.addEventListener('click', () => open(false, true)));
    sh.addEventListener('mousedown', e => { if (!e.target.closest('button')) e.preventDefault(); });   // a click on the words keeps the focus, so Escape still works
    sh.addEventListener('keydown', e => { const b = $$('button', sh), z = b.length - 1;   // Tab stays in the sheet; Escape is the way out
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); open(false, true); }
        else if (e.key === 'Tab' && document.activeElement === b[e.shiftKey ? 0 : z]) { e.preventDefault(); b[e.shiftKey ? z : 0].focus(); } }); open(true);
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      get activeElement() { return root.activeElement || document.activeElement; }
    }
  ];
}

class KuiScrim extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-scrim')) customElements.define('kui-scrim', KuiScrim);
}
