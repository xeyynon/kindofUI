// Tag input, from kindofui: https://kindofui.suryapratik.dev/patterns/taginput
// SPDX-License-Identifier: MIT-0
// Use it as <kui-taginput></kui-taginput>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-tagin">
    <label for="tg-in">Skills</label>
    <div class="box"><ul></ul><input id="tg-in" placeholder="Add a skill" autocomplete="off" aria-describedby="tg-h"></div>
    <p class="h" id="tg-h">Press Enter or comma to add. Press Backspace to remove the last one.</p>
    <p class="st" role="status"></p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-tagin :where(input, label, p, ul) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-tagin, .s-tagin *, .s-tagin *::before, .s-tagin *::after { box-sizing: border-box; }
.s-tagin { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-tagin button { font: inherit; cursor: pointer; }
.s-tagin { background: #fff; color: #1f2430; padding: 22px 20px; display: grid; gap: 7px; align-content: start; font-size: 13px; }
.s-tagin label { font-weight: 600; }
.s-tagin .box { display: flex; flex-wrap: wrap; gap: 6px; align-content: flex-start; min-height: 92px; max-height: 120px; overflow: auto; border: 1px solid #868e9c; border-radius: 8px; padding: 8px; cursor: text; }
.s-tagin .box:focus-within { outline: 2px solid #3557e0; outline-offset: 1px; }
.s-tagin ul { display: contents; list-style: none; margin: 0; padding: 0; }
.s-tagin li { display: flex; align-items: center; max-width: 100%; min-height: 28px; padding-left: 9px; border-radius: 5px; background: #e8ecf3; }
.s-tagin li span { min-width: 0; overflow-wrap: anywhere; }
.s-tagin li button { width: 26px; height: 28px; flex: none; border: 0; background: none; color: #475063; font: 16px/1 var(--body); cursor: pointer; }
.s-tagin li button:hover { color: #1f2430; }
.s-tagin li.dup { background: #fbdcb0; }
.s-tagin input { flex: 1; min-width: 90px; height: 28px; border: 0; outline: 0; background: none; font: 13px var(--body); color: #1f2430; }
.s-tagin p { margin: 0; }
.s-tagin .h { color: #5b6475; font-size: 12px; }
.s-tagin .st { min-height: 20px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-tagin:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-tagin[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for], [aria-describedby]').forEach(el => {
    for (const name of ['id', 'for', 'aria-describedby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // tag input: Enter or comma adds, Backspace in an empty field removes the last one, a repeat is shown and not added
  (() => { const s = demo; const ul = $('ul', s), inp = $('input', s), st = $('.st', s);
    const all = () => [...ul.children].map(l => l.firstChild.textContent);
    const add = t => { t = t.trim(); if (!t) return; const i = all().findIndex(x => x.toLowerCase() === t.toLowerCase());
      if (i >= 0) { const l = ul.children[i]; l.classList.add('dup'); setTimeout(() => l.classList.remove('dup'), 900); st.textContent = all()[i] + ' is already there.'; return; }
      const li = document.createElement('li'), n = document.createElement('span'), x = document.createElement('button'); n.textContent = t; x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Remove ' + t);
      x.addEventListener('click', () => { li.remove(); st.textContent = t + ' removed.'; inp.focus(); }); li.append(n, x); ul.append(li); st.textContent = t + ' added.'; };
    ['Figma', 'User research', 'CSS'].forEach(add); st.textContent = '';
    inp.addEventListener('keydown', e => { if (e.isComposing) return; if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(inp.value); inp.value = ''; } else if (e.key === 'Backspace' && !inp.value && ul.lastChild) { st.textContent = ul.lastChild.firstChild.textContent + ' removed.'; ul.lastChild.remove(); } });
    inp.addEventListener('input', () => { if (inp.value.includes(',')) { inp.value.split(',').forEach(add); inp.value = ''; } });
    $('.box', s).addEventListener('click', e => { if (!e.target.closest('li')) inp.focus(); });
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
      createElement: tag => document.createElement(tag)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiTaginput extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-taginput')) customElements.define('kui-taginput', KuiTaginput);
}
