// Badge, from kindofui: https://kindofui.suryapratik.dev/patterns/badge
// SPDX-License-Identifier: MIT-0
// Use it as <kui-badge></kui-badge>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-bdg">
    <div class="tb"><b>Northline</b><button type="button" class="in" aria-label="Inbox"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 4.5h14v11H3zM3 11h4l1 2h4l1-2h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path></svg><span class="c" aria-hidden="true"></span></button></div>
    <table><caption>Invoices</caption><tbody>
      <tr><th scope="row">Lakshmi Textiles</th><td>₹18,400</td><td><span class="bg red">Overdue</span></td></tr>
      <tr><th scope="row">Blue Door Cafe</th><td>₹6,250</td><td><span class="bg amb">Waiting for the bank</span></td></tr>
      <tr><th scope="row">Rao and Sons</th><td>₹42,000</td><td><span class="bg grn">Paid</span></td></tr>
      <tr><th scope="row">Hill School</th><td>₹9,900</td><td><span class="bg">Draft</span></td></tr>
    </tbody></table>
    <div class="ft"><button type="button" class="ad">New message</button><button type="button" class="rd">Mark all as read</button><span class="sr" role="status"></span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-bdg :where(button, table, caption, tbody, tr, th, td, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-bdg, .s-bdg *, .s-bdg *::before, .s-bdg *::after { box-sizing: border-box; }
.s-bdg { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-bdg button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-txa .sr,.s-file .sr,.s-bdg .sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.s-bdg { background: #fff; color: #20262e; font-size: 13px; container-type: inline-size; }
.s-bdg .tb { display: flex; align-items: center; justify-content: space-between; min-height: 48px; padding: 0 18px 0 16px; background: #26303c; color: #fff; }
.s-bdg .in { position: relative; width: 44px; height: 40px; padding: 0; border: 0; background: none; color: #fff; }
.s-bdg .in:focus-visible { outline-color: #fff; outline-offset: -3px; }
.s-bdg .in svg { width: 22px; height: 22px; vertical-align: middle; }
.s-bdg .c { position: absolute; left: 25px; top: 3px; min-width: 17px; height: 17px; padding: 0 4px; border-radius: 9px; background: #f2c14e; color: #20262e; font: 700 11px/1.54546em var(--body); font-variant-numeric: tabular-nums; }
.s-bdg table { width: 100%; border-collapse: collapse; }
.s-bdg caption { padding: 9px 16px 4px; text-align: left; font-weight: 700; font-size: 15px; }
.s-bdg th,.s-bdg td { height: 35px; padding: 0 0 0 8px; border-top: 1px solid #e6e9ed; text-align: left; font-weight: 400; line-height: 1.23077em; }
.s-bdg th { padding-left: 16px; overflow-wrap: anywhere; }
.s-bdg td { text-align: right; font-variant-numeric: tabular-nums; }
.s-bdg td:last-child { width: 1%; padding-right: 16px; text-align: left; white-space: nowrap; }
@container (max-width:20em) {
  .s-bdg td:last-child { white-space: normal; }
}
.s-bdg .bg { padding: 2px 6px; border-radius: 3px; background: #e9ecf0; color: #3a434e; font-size: 12px; font-weight: 600; }
.s-bdg .bg.red { background: #fadfdb; color: #8c1d13; }
.s-bdg .bg.amb { background: #fbe9c4; color: #6b4300; }
.s-bdg .bg.grn { background: #d8eddd; color: #1b5530; }
.s-bdg .ft { display: flex; gap: 8px; padding: 10px 16px; border-top: 1px solid #e6e9ed; }
.s-bdg .ft button { min-height: 32px; padding: 4px 11px; border: 1px solid #7b8590; border-radius: 6px; background: #fff; color: #20262e; font: 600 12.5px/1.6em var(--body); }
@media (hover:hover) {
  .s-bdg .ft button:hover { background: #eef1f4; }
  .s-bdg .in:hover { background: #3b4757; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-bdg:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // badge: the count stops at 99+ and goes away at zero; the button's name says the real number
  (() => { const s = demo; const inb = $('.in', s), c = $('.c', s); let n = 98;
    const draw = say => { c.hidden = !n; c.textContent = n > 99 ? '99+' : n; const t = n ? `${n} unread` : 'no unread messages'; inb.setAttribute('aria-label', 'Inbox, ' + t); if (say) $('.sr', s).textContent = 'Inbox, ' + t; };
    $('.ad', s).addEventListener('click', () => { n++; draw(true); }); [inb, $('.rd', s)].forEach(b => b.addEventListener('click', () => { n = 0; draw(true); })); draw();
  })();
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

class KuiBadge extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-badge')) customElements.define('kui-badge', KuiBadge);
}
