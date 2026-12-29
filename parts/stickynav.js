// Top navbar (sticky header), from kindofui: https://kindofui.suryapratik.dev/patterns/stickynav
// SPDX-License-Identifier: MIT-0
// Use it as <kui-stickynav></kui-stickynav>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-sticky" style="background:#fff;color:#1f2430">
    <div class="scr" tabindex="0" role="region" aria-label="Page content">
      <a class="skip" href="#sn-main" data-skip="">Skip to the content</a>
      <div class="hd"><b>Brewly</b><span><span>Shop</span><span>Learn</span><span>Cart (2)</span></span></div>
      <div class="body wf" id="sn-main" tabindex="-1" style="background:#fff">
        <b style="font:700 18px var(--display)">Single-origin coffee, roasted weekly</b>
        <div class="ln"></div><div class="ln" style="width:85%"></div><div class="ln" style="width:92%"></div><div class="ln" style="width:70%"></div>
        <div style="height:60px;border-radius:8px;background:linear-gradient(135deg,#a16207,#451a03)"></div>
        <div class="ln"></div><div class="ln" style="width:80%"></div><div class="ln" style="width:88%"></div><div class="ln" style="width:60%"></div>
        <div style="height:60px;border-radius:8px;background:linear-gradient(135deg,#d97706,#78350f)"></div>
        <div class="ln"></div><div class="ln" style="width:75%"></div><div class="ln" style="width:90%"></div>
        <div style="height:60px;border-radius:8px;background:linear-gradient(135deg,#92400e,#1c1917)"></div>
        <div class="ln"></div><div class="ln" style="width:65%"></div>
      </div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-sticky :where(a, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-sticky, .s-sticky *, .s-sticky *::before, .s-sticky *::after { box-sizing: border-box; }
.s-sticky { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-sticky button { font: inherit; cursor: pointer; }
.wf { background: #f3f4f7; color: #2b3040; }
.ln { height: 6px; border-radius: 3px; background: #d6dbe4; }
.s-sticky .scr { position: absolute; inset: 0; overflow-y: auto; }
.s-sticky .scr:focus-visible { outline: 2px solid #3557e0; outline-offset: -6px; }
.s-sticky:has(.scr:focus-visible)::after { content: ""; position: absolute; inset: 4px; z-index: 1; border: 2px solid #3557e0; pointer-events: none; }
.s-sticky .hd { position: sticky; top: 0; background: rgba(255,255,255,.9); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); border-bottom: 1px solid #e5e7eb; display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; font-size: 12px; z-index: 1; }
.s-sticky .hd span { display: flex; gap: 12px; color: #555; }
.s-sticky .hd b { font-family: var(--display); font-size: 15px; }
.s-sticky .body { padding: 14px; display: grid; gap: 9px; }
.s-sticky .skip { position: absolute; inset-inline-start: 8px; top: 6px; z-index: 2; padding: 6px 10px; border-radius: 6px; background: #1f2430; color: #fff; font-size: 12px; text-decoration: none; transform: translateY(-200%); transition: none; }
.s-sticky .skip:focus { transform: none; }
.s-sticky .body:focus { outline: none; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-sticky, .s-sticky *, .s-sticky *::before, .s-sticky *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-sticky:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-sticky[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [href^="#"]').forEach(el => {
    for (const name of ['id', 'href']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // skip link: a press moves the focus over the menu, to the content
  $$('[data-skip]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); $(a.getAttribute('href')).focus({ preventScroll: true }); }));
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    }
  ];
}

class KuiStickynav extends (globalThis.HTMLElement || class {}) {
  #life = null;
  connectedCallback() {
    if (this.#life) return;   // it was only moved
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), { signal } = this.#life = new AbortController();
    root.innerHTML = '<style>' + css + '</style>' + html;
    // A link such as href="#part" stays inside this copy. It does not change the address of your page.
    root.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      e.preventDefault(); const to = root.getElementById(a.getAttribute('href').slice(1)); if (to) { to.scrollIntoView({ block: 'nearest' }); to.focus({ preventScroll: true }); }
    }, { signal });
    start(...own(root, signal));
  }
  disconnectedCallback() {
    queueMicrotask(() => { if (!this.isConnected && this.#life) { this.#life.abort(); this.#life = null; } });
  }
}
if (globalThis.customElements && !customElements.get('kui-stickynav')) customElements.define('kui-stickynav', KuiStickynav);
}
