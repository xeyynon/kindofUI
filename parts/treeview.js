// Tree view, from kindofui: https://kindofui.suryapratik.dev/patterns/treeview
// SPDX-License-Identifier: MIT-0
// Use it as <kui-treeview></kui-treeview>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-tree">
    <b class="hd" id="tv-t">Harbour Street flat</b>
    <ul class="tv" role="tree" aria-labelledby="tv-t">
      <li role="treeitem" aria-expanded="true"><span class="r">Drawings</span><ul role="group">
        <li role="treeitem" aria-selected="true"><span class="r">Floor plan.pdf</span></li>
        <li role="treeitem" aria-selected="false"><span class="r">Kitchen wall, version 4, with notes from the electrician.pdf</span></li>
        <li role="treeitem" aria-expanded="false" class="none"><span class="r">Old versions</span><ul role="group"></ul></li></ul></li>
      <li role="treeitem" aria-expanded="false" class="lazy"><span class="r">Invoices</span><ul role="group"></ul></li>
      <li role="treeitem" aria-expanded="false"><span class="r">Photos</span><ul role="group">
        <li role="treeitem" aria-selected="false"><span class="r">Balcony before.jpg</span></li>
        <li role="treeitem" aria-selected="false"><span class="r">Balcony after.jpg</span></li></ul></li>
      <li role="treeitem" aria-selected="false"><span class="r">Budget.xlsx</span></li>
      <li role="treeitem" aria-selected="false"><span class="r">Contract.pdf</span></li>
    </ul>
    <p class="st" role="status">Open file: Floor plan.pdf</p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-tree :where(p, ul, li, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-tree, .s-tree *, .s-tree *::before, .s-tree *::after { box-sizing: border-box; }
.s-tree { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-tree button { font: inherit; cursor: pointer; }
.s-tree { background: #fbfaf8; color: #29261f; font-size: 13px; display: grid; grid-template-rows: auto 1fr auto; }
.s-tree .hd { padding: 8px 16px 5px; font-size: 14px; }
.s-tree .tv { min-height: 0; overflow-y: auto; padding: 1px 8px; }
.s-tree ul { list-style: none; margin: 0; padding: 0; }
.s-tree li { margin: 0; outline: 0; }
.s-tree .r { position: relative; display: block; min-height: 26px; line-height: 1.23077em; padding: 4px 8px; padding-inline-start: 24px; border-radius: 5px; overflow-wrap: anywhere; cursor: pointer; }
.s-tree li li .r { padding-inline-start: 44px; }
.s-tree li li li .r { padding-inline-start: 64px; }
.s-tree li[aria-expanded]>.r { font-weight: 600; }
.s-tree li[aria-expanded]>.r::before { content: ""; position: absolute; inset-inline-start: 8px; top: 9px; width: 6px; height: 6px; border: solid #5f584a; border-width: 0 2px 2px 0; transform: rotate(-45deg); }
.s-tree li li[aria-expanded]>.r::before { inset-inline-start: 28px; }
.s-tree li[aria-expanded="false"]>.r:dir(rtl)::before { transform: rotate(135deg); }
.s-tree li[aria-expanded="true"]>.r::before { transform: translateY(-2px) rotate(45deg); }
.s-tree li[aria-expanded="false"]>ul { display: none; }
.s-tree li[aria-selected="true"]>.r { background: #e6e0d2; }
.s-tree li[aria-disabled]>.r { color: #6b6454; font-style: italic; cursor: default; }
.s-tree li:focus-visible>.r { outline: 2px solid #1f4fbf; outline-offset: -2px; }
.s-tree .st { margin: 0; padding: 5px 16px 6px; border-top: 1px solid #e4dfd3; font-size: 12px; color: #5f584a; }
@media (hover:hover) {
  .s-tree li:not([aria-selected="true"],[aria-disabled])>.r:hover { background: #f0ece3; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-tree:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-tree[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-labelledby]').forEach(el => {
    for (const name of ['id', 'aria-labelledby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // tree view: one Tab stop; arrow keys, Home, End, first letters and * as in the W3C pattern; Enter opens a file or a folder
  (() => { const s = demo; const tree = $('.tv', s), st = $('.st', s); let typed = '', timer;
    const items = () => $$('li', tree), isOpen = n => n.getAttribute('aria-expanded'), up = n => n.parentElement.closest('li'), name = n => n.firstElementChild.textContent;
    const seen = () => items().filter(n => { for (let p = up(n); p; p = up(p)) if (isOpen(p) === 'false') return false; return true; });
    const stop = n => items().forEach(x => { x.tabIndex = x === n ? 0 : -1; });
    const go = n => { if (!n) return; stop(n); n.focus({ preventScroll: true }); const r = n.firstElementChild, a = r.getBoundingClientRect(), b = tree.getBoundingClientRect(); if (a.top < b.top) tree.scrollTop -= b.top - a.top + 2; else if (a.bottom > b.bottom) tree.scrollTop += a.bottom - b.bottom + 2; };
    const add = (n, names, off) => { $('ul', n).innerHTML = ''; names.forEach(t => { const li = document.createElement('li'), r = document.createElement('span'); li.setAttribute('role', 'treeitem'); li.setAttribute(off ? 'aria-disabled' : 'aria-selected', off ? 'true' : 'false'); r.className = 'r'; r.textContent = t; li.append(r); li.tabIndex = -1; $('ul', n).append(li); }); count(); };
    // items can arrive later, so each one says its level, its place and the size of its group
    const count = () => items().forEach(n => { const g = [...n.parentElement.children]; let l = 1; for (let p = up(n); p; p = up(p)) l++; n.setAttribute('aria-level', l); n.setAttribute('aria-setsize', g.length); n.setAttribute('aria-posinset', g.indexOf(n) + 1); });
    const open = (n, v) => { n.setAttribute('aria-expanded', v); if (!v) return; if (n.classList.contains('none')) add(n, ['This folder is empty'], true);
      if (n.classList.contains('lazy')) { n.classList.remove('lazy'); n.setAttribute('aria-busy', 'true'); add(n, ['Loading…'], true); st.textContent = 'Loading ' + name(n) + '…';
        setTimeout(() => { const at = n.contains(document.activeElement) && document.activeElement !== n; n.removeAttribute('aria-busy'); add(n, ['Paint and brushes.pdf', 'Plumber, March.pdf', 'Tiles.pdf']); st.textContent = '3 files in ' + name(n) + '.'; if (at) go($('li', n)); }, 900); } };
    const act = n => { if (n.getAttribute('aria-disabled')) return; if (isOpen(n)) return open(n, isOpen(n) === 'false'); $$('[aria-selected]', tree).forEach(x => x.setAttribute('aria-selected', x === n)); st.textContent = 'Open file: ' + name(n); };
    tree.addEventListener('click', e => { const r = e.target.closest('.r'); if (r) { go(r.parentElement); act(r.parentElement); } });
    tree.addEventListener('keydown', e => { const n = e.target.closest('li'); if (!n || e.ctrlKey || e.metaKey || e.altKey) return; const v = seen(), i = v.indexOf(n), k = getComputedStyle(tree).direction === 'rtl' && { ArrowLeft: 'ArrowRight', ArrowRight: 'ArrowLeft' }[e.key] || e.key; let to;
      if (k === 'ArrowDown') to = v[i + 1]; else if (k === 'ArrowUp') to = v[i - 1]; else if (k === 'Home') to = v[0]; else if (k === 'End') to = v[v.length - 1];
      else if (k === 'ArrowRight') { if (isOpen(n) === 'false') open(n, true); else if (isOpen(n)) to = $('li', n); }
      else if (k === 'ArrowLeft') { if (isOpen(n) === 'true') open(n, false); else to = up(n); }
      else if (k === 'Enter' || k === ' ') act(n);
      else if (k === '*') [...n.parentElement.children].filter(x => isOpen(x) === 'false').forEach(x => open(x, true));
      else if (k.length === 1) { clearTimeout(timer); timer = setTimeout(() => { typed = ''; }, 600); typed += k.toLowerCase(); const from = typed.length > 1 ? i : i + 1; to = [...v.slice(from), ...v.slice(0, from)].find(x => name(x).toLowerCase().startsWith(typed)); }
      else return; e.preventDefault(); e.stopPropagation(); go(to); });
    // the next Tab into the tree lands on the open file, or on the closed folder that holds it
    const rest = () => { let n = $('[aria-selected="true"]', tree) || $('li', tree); for (let p = up(n); p; p = up(p)) if (isOpen(p) === 'false') n = p; stop(n); };
    tree.addEventListener('focusout', e => { if (!tree.contains(e.relatedTarget)) rest(); }); count(); rest();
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
      createElement: tag => document.createElement(tag)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiTreeview extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-treeview')) customElements.define('kui-treeview', KuiTreeview);
}
