// Context menu, from kindofui: https://kindofui.suryapratik.dev/patterns/contextmenu
// SPDX-License-Identifier: MIT-0
// Use it as <kui-contextmenu></kui-contextmenu>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-ctx">
    <b class="hd">Scans</b>
    <ul><li><span><b>Lease 2027.pdf</b><small>2 pages</small></span><button type="button" class="mo" aria-haspopup="menu" aria-expanded="false" aria-label="Actions for Lease 2027.pdf"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v.01M8 8v.01M8 13v.01" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"></path></svg></button></li><li><span><b>Electricity bill.pdf</b><small>1 page</small></span><button type="button" class="mo" aria-haspopup="menu" aria-expanded="false" aria-label="Actions for Electricity bill.pdf"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v.01M8 8v.01M8 13v.01" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"></path></svg></button></li><li><span><b>Passport.jpg</b><small>Photo</small></span><button type="button" class="mo" aria-haspopup="menu" aria-expanded="false" aria-label="Actions for Passport.jpg"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v.01M8 8v.01M8 13v.01" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"></path></svg></button></li></ul>
    <p class="st"><span role="status">Right-click a file, or use its button.</span><button type="button" class="un" hidden="">Undo</button></p>
    <div class="mn" role="menu" aria-label="File actions" hidden=""><button type="button" role="menuitem" tabindex="-1">Move to the top</button><button type="button" role="menuitem" tabindex="-1">Make a copy</button><button type="button" role="menuitem" tabindex="-1" class="del">Delete</button></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-ctx :where(button, p, ul, li, b, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-ctx, .s-ctx *, .s-ctx *::before, .s-ctx *::after { box-sizing: border-box; }
.s-ctx { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-ctx button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
:is(.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm) :is(p,ul,ol,dl,dd) { margin: 0; padding: 0; list-style: none; }
:is(.s-ctx,.s-cmt,.s-ied,.s-gal) .hd { display: block; font-size: 15px; }
.s-ctx { padding: 16px; }
.s-ctx ul { margin: 8px 0; border-block: 1px solid #d6dae1; }
.s-ctx li { display: flex; align-items: center; gap: 8px; padding: 7px 4px; padding-inline-start: 8px; }
.s-ctx li+li { border-top: 1px solid #e3e6ec; }
.s-ctx li.on { background: #eef1f6; }
.s-ctx li span { flex: 1; min-width: 0; display: grid; }
.s-ctx small { font-size: 12px; color: #5b6475; }
.s-ctx .mo { flex: none; width: 32px; height: 32px; padding: 0; display: grid; place-items: center; border: 0; border-radius: 6px; background: none; color: #475063; cursor: pointer; }
.s-ctx .mo:hover { background: #e3e7ee; }
.s-ctx .mo svg { width: 16px; height: 16px; }
.s-ctx .mn { position: absolute; z-index: 2; width: max-content; max-width: calc(100% - 16px); padding: 4px; border: 1px solid #c3c9d5; border-radius: 8px; background: #fff; box-shadow: 0 8px 20px rgba(16,24,40,.16); }
.s-ctx .mn button { display: block; width: 100%; min-height: 32px; padding: 5px 10px; padding-inline-end: 24px; border: 0; border-radius: 5px; background: none; color: #1f2430; font: 13px var(--body); text-align: start; cursor: pointer; }
.s-ctx .mn button:hover,.s-ctx .mn button:focus { background: #eef1f6; }
.s-ctx .mn .del { color: #b42318; }
.s-ctx .st { display: flex; flex-wrap: wrap; gap: 4px 10px; align-items: center; min-height: 30px; color: #475063; }
.s-ctx .un { min-height: 28px; padding: 0 4px; border: 0; background: none; color: #1d4ed8; font: 600 13px var(--body); text-decoration: underline; cursor: pointer; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-ctx:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // context menu: right-click, a long press, the menu key, Shift and F10 or the button with three dots open the same menu
  (() => { const s = demo; const ul = $('ul', s), mn = $('.mn', s), st = $('[role=status]', s), un = $('.un', s), it = $$('button', mn); let li = null, back = null, hold = 0;
    const btn = x => $('.mo', x), name = x => $('b', x).textContent;
    const away = e => { const at = e.composedPath()[0]; if (!mn.contains(at) && !(s.contains(at) && at.closest('.mo'))) close(); };   // a press on any place outside the menu closes it
      const close = focus => { if (mn.hidden) return; mn.hidden = true; document.removeEventListener('pointerdown', away); li.classList.remove('on'); btn(li).setAttribute('aria-expanded', 'false'); if (focus) btn(li).focus(); };
    const open = (row, x, y, last) => { close(); li = row; li.classList.add('on'); btn(li).setAttribute('aria-expanded', 'true'); mn.setAttribute('aria-label', 'Actions for ' + name(li)); mn.hidden = false; document.addEventListener('pointerdown', away); const r = s.getBoundingClientRect(); mn.style.left = Math.max(8, Math.min(x - r.left, s.clientWidth - mn.offsetWidth - 8)) + 'px'; mn.style.top = Math.max(8, Math.min(y - r.top, s.clientHeight - mn.offsetHeight - 8)) + s.scrollTop + 'px'; it[last ? it.length - 1 : 0].focus({ preventScroll: true }); };
    const under = (row, last) => { const r = btn(row).getBoundingClientRect(); open(row, getComputedStyle(s).direction === 'rtl' ? r.left : r.right - 150, r.bottom + 2, last); };
    const wire = row => { btn(row).addEventListener('click', () => !mn.hidden && li === row ? close(true) : under(row)); };
    $$('li', ul).forEach(wire);
    ul.addEventListener('contextmenu', e => { const row = e.target.closest('li'); if (!row) return; e.preventDefault(); clearTimeout(hold); if (e.clientX || e.clientY) open(row, e.clientX, e.clientY); else under(row); });
    ul.addEventListener('touchstart', e => { const row = e.target.closest('li'), t = e.touches[0]; clearTimeout(hold); if (row && !e.target.closest('button')) hold = setTimeout(() => open(row, t.clientX, t.clientY), 550); }, { passive: true }); ['touchend', 'touchmove', 'touchcancel'].forEach(k => ul.addEventListener(k, () => clearTimeout(hold), { passive: true }));
    ul.addEventListener('keydown', e => { const row = e.target.closest('li'); if (row && (e.key === 'ContextMenu' || e.key === 'F10' && e.shiftKey || e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); under(row, e.key === 'ArrowUp'); } });
    const keep = t => { const old = $$('li', ul); back = () => ul.replaceChildren(...old); st.textContent = t; un.hidden = false; };
    const act = [() => { keep(`${name(li)} is at the top.`); ul.prepend(li); btn(li).focus(); }, () => { const c = li.cloneNode(true), n = name(li).replace(/(\.\w+)?$/, ' copy$1'); keep(`Made ${n}.`); c.classList.remove('on'); $('b', c).textContent = n; btn(c).setAttribute('aria-label', 'Actions for ' + n); wire(c); li.after(c); btn(c).focus(); }, () => { const n = li.nextElementSibling || li.previousElementSibling; keep(`Deleted ${name(li)}.`); li.remove(); (n ? btn(n) : un).focus(); }];
    it.forEach((b, i) => b.addEventListener('click', () => { close(); act[i](); })); un.addEventListener('click', () => { back(); st.textContent = 'Undone.'; un.hidden = true; btn(li).focus(); });
    mn.addEventListener('keydown', e => { const i = it.indexOf(document.activeElement), n = { ArrowDown: (i + 1) % it.length, ArrowUp: (i + it.length - 1) % it.length, Home: 0, End: it.length - 1 }[e.key]; if (n !== undefined) { e.preventDefault(); it[n].focus(); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); } else if (e.key === 'Tab') close(true); });
     s.addEventListener('focusout', e => { if (e.relatedTarget && !mn.contains(e.relatedTarget) && !(li && btn(li) === e.relatedTarget)) close(); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      get activeElement() { return root.activeElement || document.activeElement; },
      addEventListener: (type, run, options) => document.addEventListener(type, run, { ...(options === true ? { capture: true } : options), signal }),
      removeEventListener: (type, run, options) => document.removeEventListener(type, run, options)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiContextmenu extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-contextmenu')) customElements.define('kui-contextmenu', KuiContextmenu);
}
