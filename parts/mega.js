// Mega menu, from kindofui: https://kindofui.suryapratik.dev/patterns/mega
// SPDX-License-Identifier: MIT-0
// Use it as <kui-mega></kui-mega>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-mega">
    <div class="nv"><b>Studio</b><button type="button" class="on" id="mg-btn" aria-expanded="true" aria-controls="mg-p">Products ▾</button><a href="#mega">Solutions</a><a href="#mega">Pricing</a></div>
    <div class="panel" id="mg-p">
      <div><h5>Create</h5><ul><li><a href="#mega">Photo editor</a></li><li><a href="#mega">Video editor</a></li><li><a href="#mega">Illustration</a></li><li><a href="#mega">3D</a></li></ul></div>
      <div><h5>Share</h5><ul><li><a href="#mega">Portfolio</a></li><li><a href="#mega">Stock</a></li><li><a href="#mega">Fonts</a></li><li><a href="#mega">Libraries</a></li></ul></div>
      <div class="promo"><b>New: AI fill</b><a href="#mega">Remove objects in one click <span class="go">→</span></a></div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, Figtree */
/* the tag styles of your page do not change this demo */
.s-mega :where(a, button, h5, ul, li, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-mega, .s-mega *, .s-mega *::before, .s-mega *::after { box-sizing: border-box; }
.s-mega { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-mega button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-mega { overflow-wrap: anywhere; background: #f6f7f9; font-size: 12px; color: #1f2430; }
.s-mega .nv { background: #fff; display: flex; flex-wrap: wrap; gap: 0 16px; align-items: center; padding: 10px 14px; border-bottom: 1px solid #e5e7eb; }
.s-mega .nv b { font-family: var(--display); margin-inline-end: 6px; }
.s-mega .nv button { border: 0; background: none; padding: 0; color: #3557e0; font-weight: 600; }
.s-mega a { color: inherit; text-decoration: none; }
.s-mega a:hover { text-decoration: underline; }
.s-mega .promo a { font-size: 11px; }
.s-mega .go:dir(rtl) { display: inline-block; transform: scaleX(-1); }
.s-mega .panel { margin: 0 10px; background: #fff; border: 1px solid #e5e7eb; border-top: 0; border-radius: 0 0 10px 10px; box-shadow: 0 14px 30px rgba(0,0,0,.08); display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; padding: 14px; }
.s-mega .panel h5 { margin: 0 0 6px; font: 700 10px var(--body); letter-spacing: .1em; text-transform: uppercase; color: #6e6e6e; }
.s-mega .panel ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 5px; }
.s-mega .promo { background: linear-gradient(150deg,#3557e0,#7c3aed); color: #fff; border-radius: 8px; padding: 10px; display: flex; flex-direction: column; justify-content: space-between; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-mega:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-mega[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-controls]').forEach(el => {
    for (const name of ['id', 'aria-controls']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // mega menu: a button shows and hides the panel; the entries are links, so Tab reaches each one; Escape closes it
  (() => { const b = $('#mg-btn'), p = $('#mg-p'); if (!b) return;
    const open = (v, back) => { p.hidden = !v; b.setAttribute('aria-expanded', v); if (back) b.focus(); };
    b.addEventListener('click', () => open(p.hidden));
    demo.addEventListener('keydown', e => { if (e.key === 'Escape' && !p.hidden) { e.preventDefault(); e.stopPropagation(); open(false, true); } });
    $$('.s-mega a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); if (p.contains(a)) open(false, true); }));   // demo links go nowhere
  })();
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

class KuiMega extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-mega')) customElements.define('kui-mega', KuiMega);
}
