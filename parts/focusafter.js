// Focus after actions, from kindofui: https://kindofui.suryapratik.dev/patterns/focusafter
// SPDX-License-Identifier: MIT-0
// Use it as <kui-focusafter></kui-focusafter>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "Focus moves on". "Focus is lost" shows the mistake: do not copy it. -->
<div class="stage s-fcs">
    <div class="seg" role="group" aria-label="Version"><button type="button" aria-pressed="true" data-m="lost">Focus is lost</button><button type="button" aria-pressed="false" data-m="kept">Focus moves on</button></div>
    <p class="tip">Use Tab to reach a Delete button and press Enter.</p>
    <ul></ul>
    <div class="now"><span>Focus is on: <b>nothing yet</b></span><button class="ghost" type="button">Reset</button></div>
    <span class="vh" role="status"></span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-fcs :where(button, p, ul, li, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-fcs, .s-fcs *, .s-fcs *::before, .s-fcs *::after { box-sizing: border-box; }
.s-fcs { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-fcs button { font: inherit; cursor: pointer; }
.s-dly,.s-rsv,.s-esum,.s-lbl,.s-pwd,.s-dbl,.s-deb,.s-inl,.s-fcs,.s-back { background: #fff; color: #1f2430; font-size: 12px; padding: 12px 14px; }
.s-esum .seg,.s-lbl .seg,.s-pwd .seg,.s-fcs .seg,.s-back .seg { display: flex; flex-wrap: wrap; border: 1px solid #c9ced8; border-radius: 7px; overflow: clip; margin-bottom: 9px; }
.s-esum .seg button,.s-lbl .seg button,.s-pwd .seg button,.s-fcs .seg button,.s-back .seg button { flex: 1; border: 0; border-inline-start: 1px solid #c9ced8; background: #fff; color: #4a5160; padding: 5px 6px; font: 600 11px var(--body); }
.s-esum .seg button:first-child,.s-lbl .seg button:first-child,.s-pwd .seg button:first-child,.s-fcs .seg button:first-child,.s-back .seg button:first-child { border-inline-start: 0; }
.s-esum .seg [aria-pressed="true"],.s-lbl .seg [aria-pressed="true"],.s-pwd .seg [aria-pressed="true"],.s-fcs .seg [aria-pressed="true"],.s-back .seg [aria-pressed="true"] { background: #1f2430; color: #fff; }
.s-esum .seg button:focus-visible,.s-lbl .seg button:focus-visible,.s-pwd .seg button:focus-visible,.s-fcs .seg button:focus-visible,.s-back .seg button:focus-visible { outline: 2px solid #3557e0; outline-offset: -4px; }
.s-esum .seg [aria-pressed="true"]:focus-visible,.s-lbl .seg [aria-pressed="true"]:focus-visible,.s-pwd .seg [aria-pressed="true"]:focus-visible,.s-fcs .seg [aria-pressed="true"]:focus-visible,.s-back .seg [aria-pressed="true"]:focus-visible { outline-color: #fff; }
.s-dly .act,.s-rsv .act,.s-esum .act,.s-lbl .act,.s-pwd .act,.s-dbl .act,.s-inl .act,.s-fcs .act,.s-back .act { border: 1px solid #1f2430; background: #1f2430; color: #fff; border-radius: 6px; padding: 6px 12px; font: 600 12px var(--body); }
.s-dly .ghost,.s-rsv .ghost,.s-fcs .ghost,.s-back .ghost { border: 1px solid #c9ced8; background: #fff; color: #1f2430; border-radius: 6px; padding: 5px 10px; font: 600 11px var(--body); }
.s-fcs { display: grid; grid-template-rows: auto auto 1fr auto; gap: 0; }
.s-fcs .tip { font-size: 11px; color: #5f6672; margin-bottom: 4px; }
.s-fcs ul { margin: 0; padding: 0; list-style: none; border: 1px solid #e3e6ec; border-radius: 8px; overflow: clip; overflow-wrap: anywhere; }
.s-fcs li button { flex: none; }
.s-fcs li { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 6px 9px; border-top: 1px solid #eef0f3; font-size: 12px; }
.s-fcs li:first-child { border-top: 0; }
.s-fcs .ghost:focus-visible,.s-fcs .act:focus-visible { outline: 3px solid #3557e0; outline-offset: 2px; }
.s-fcs .now { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding-top: 8px; font-size: 11px; color: #5f6672; }
.s-fcs .now b { color: #1f2430; }
.s-fcs .now b.lost { color: #b3261e; }
.s-fcs .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-fcs:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // focus after actions: delete with the keyboard and see where focus goes
  (() => {
    const st = demo;
    const ul = $('ul', st), now = $('.now b', st); let mode = 'lost';
    const reset = () => { ul.innerHTML = ['Invoice 1042', 'Invoice 1041', 'Invoice 1040', 'Invoice 1039'].map(n => `<li><span>${n}</span><button class="ghost" type="button" aria-label="Delete ${n}">Delete</button></li>`).join(''); now.textContent = 'nothing yet'; now.className = ''; };
    const where = () => { const a = document.activeElement; if (a && st.contains(a)) { now.textContent = a.getAttribute('aria-label') || a.textContent; now.className = ''; } else { now.textContent = 'the page (lost)'; now.className = 'lost'; } };
    ul.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || e.detail > 1) return; const li = b.closest('li'), next = li.nextElementSibling || li.previousElementSibling; $('[role=status]', st).textContent = $('span', li).textContent + ' deleted'; li.remove();
      if (mode === 'kept' && next) $('button', next).focus(); else b.blur(); setTimeout(where, 30); });
    st.addEventListener('focusin', where);
    $$('.seg button', st).forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; $$('.seg button', st).forEach(x => x.setAttribute('aria-pressed', x === b)); reset(); }));
    $('.now .ghost', st).addEventListener('click', reset); reset();
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      get activeElement() { return root.activeElement || document.activeElement; }
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiFocusafter extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-focusafter')) customElements.define('kui-focusafter', KuiFocusafter);
}
