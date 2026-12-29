// Dropdown menu, from kindofui: https://kindofui.suryapratik.dev/patterns/dropdown
// SPDX-License-Identifier: MIT-0
// Use it as <kui-dropdown></kui-dropdown>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-dd">
    <div class="nv"><b>Brewly</b><span>Shop</span><span>Learn</span>
      <div class="acct"><button type="button" class="ab" id="dd-btn" aria-expanded="true" aria-haspopup="menu">Neha ▾</button>
        <div class="menu" id="dd-menu" role="menu" aria-labelledby="dd-btn"><span class="who"><b>Neha Kulkarni</b><small>neha@example.com</small></span><button type="button" tabindex="-1" role="menuitem">Profile</button><button type="button" tabindex="-1" role="menuitem">Orders</button><button type="button" tabindex="-1" role="menuitem">Subscriptions</button><hr><button type="button" tabindex="-1" role="menuitem" class="out">Sign out</button></div>
      </div>
    </div>
    <div class="wfb"><div class="ln"></div><div class="ln" style="width:70%"></div><div class="ln" style="width:85%"></div></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-dd :where(button, b, small, hr) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-dd, .s-dd *, .s-dd *::before, .s-dd *::after { box-sizing: border-box; }
.s-dd { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-dd button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.ln { height: 6px; border-radius: 3px; background: #d6dbe4; }
.s-dd { background: #f3f4f7; color: #1f2430; font-size: 12px; }
.s-dd .nv { background: #fff; display: flex; gap: 16px; align-items: center; padding: 10px 14px; border-bottom: 1px solid #e5e7eb; }
.s-dd .nv b { font-family: var(--display); font-size: 14px; }
.s-dd .acct { margin-inline-start: auto; min-width: 0; position: relative; }
.s-dd .ab { overflow-wrap: anywhere; border: 1px solid #d6dae1; background: #fff; border-radius: 999px; padding: 5px 12px; font-size: 12px; }
.s-dd .menu { position: absolute; inset-inline-end: 0; top: calc(100% + 6px); width: max-content; min-width: 190px; max-width: 280px; overflow-wrap: anywhere; background: #fff; border: 1px solid #e5e7eb; border-radius: 10px; box-shadow: 0 14px 30px rgba(0,0,0,.12); padding: 6px; display: grid; z-index: 2; }
.s-dd .who { display: grid; padding: 6px 8px 8px; border-bottom: 1px solid #eee; margin-bottom: 4px; }
.s-dd .who small { color: #6e6e6e; }
.s-dd .menu button { border: 0; background: none; text-align: start; padding: 7px 8px; border-radius: 6px; font-size: 12px; color: #1f2430; }
.s-dd .menu button:hover { background: #f1f3f8; }
.s-dd hr { border: 0; border-top: 1px solid #eee; margin: 4px 0; width: 100%; }
.s-dd .menu .out { color: #dc2626; }
.s-dd .wfb { padding: 14px; display: grid; gap: 8px; width: 50%; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-dd:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-dd[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-labelledby]').forEach(el => {
    for (const name of ['id', 'aria-labelledby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // dropdown menu: Enter, Space or Down Arrow opens it on the first item; arrows, Home and End move; Escape closes it and focus returns
  (() => { const b = $('#dd-btn'), m = $('#dd-menu'); if (!b) return; const it = $$('[role=menuitem]', m);
    const open = (v, to) => { m.hidden = !v; b.setAttribute('aria-expanded', v); if (to) to.focus(); };
    b.addEventListener('click', () => m.hidden ? open(true, it[0]) : open(false));
    b.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(true, it[e.key === 'ArrowDown' ? 0 : it.length - 1]); }
      else if (e.key === 'Escape' && !m.hidden) { e.preventDefault(); e.stopPropagation(); open(false); } });
    it.forEach(x => x.addEventListener('click', () => open(false, b)));
    m.addEventListener('keydown', e => { const i = it.indexOf(document.activeElement), n = it.length, k = { ArrowDown: (i + 1) % n, ArrowUp: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key];
      if (k !== undefined) { e.preventDefault(); it[k].focus(); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); open(false, b); } else if (e.key === 'Tab') open(false); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s),
      get activeElement() { return root.activeElement || document.activeElement; }
    }
  ];
}

class KuiDropdown extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-dropdown')) customElements.define('kui-dropdown', KuiDropdown);
}
