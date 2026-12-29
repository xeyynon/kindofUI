// Optimistic UI, from kindofui: https://kindofui.suryapratik.dev/patterns/optimistic
// SPDX-License-Identifier: MIT-0
// Use it as <kui-optimistic></kui-optimistic>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-opt">
    <form id="opt-f"><input id="opt-in" value="Book flight to Kochi" aria-label="New task"><button>Add</button></form>
    <label class="fail" for="opt-fail"><input type="checkbox" id="opt-fail"> Simulate network failure</label>
    <ul id="opt-l"><li><span>Send invoice to client</span><em>Saved ✓</em></li><li><span>Renew domain</span><em>Saved ✓</em></li></ul>
    <p class="vh" role="status"></p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-opt :where(button, input, label, form, p, ul, li, em) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-opt, .s-opt *, .s-opt *::before, .s-opt *::after { box-sizing: border-box; }
.s-opt { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-opt button { font: inherit; cursor: pointer; }
.s-opt { overflow-wrap: anywhere; background: #fff; color: #1f2430; padding: 16px 18px; display: grid; grid-template-columns: minmax(0,1fr); gap: 8px; align-content: start; font-size: 12px; }
.s-opt form { display: flex; gap: 6px; }
.s-opt form input { flex: 1; min-width: 0; border: 1px solid #cfd5dd; border-radius: 7px; padding: 8px 10px; font: 13px var(--body); color: #1f2430; }
.s-opt form button { border: 0; background: #3557e0; color: #fff; border-radius: 7px; padding: 0 14px; font-weight: 600; }
.s-opt .fail { display: flex; gap: 6px; align-items: center; color: #666; font-size: 11px; }
.s-opt ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 5px; }
.s-opt li { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; border: 1px solid #eef0f3; border-radius: 7px; padding: 7px 10px; animation: fadeIn .25s; }
.s-opt li em { font-style: normal; font-size: 10px; color: #15803d; white-space: nowrap; }
.s-opt li.pend { color: #6e6e6e; }
.s-opt li.pend em { color: #6e6e6e; }
.s-opt li.err { border-color: #fecaca; background: #fef2f2; }
.s-opt li.err em { color: #b91c1c; }
.s-opt li em button { border: 0; background: none; color: #3557e0; font-weight: 600; font-size: 11px; padding: 0; margin-left: 6px; }
.s-opt .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@keyframes fadeIn {
  from{opacity:0;transform:translateY(-4px)}
}
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-opt, .s-opt *, .s-opt *::before, .s-opt *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-opt:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-opt[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for]').forEach(el => {
    for (const name of ['id', 'for']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // optimistic UI
  (() => { const f = $('#opt-f'), i = $('#opt-in'), l = $('#opt-l'), fail = $('#opt-fail'); if (!f) return;
    const said=$('.s-opt [role=status]');
      const save=li=>{li.className='pend';said.textContent=''; $('em', li).textContent = 'Saving…';
      setTimeout(() => { if (fail.checked) { li.className='err';said.textContent='Not saved: '+li.firstChild.textContent;$('em',li).innerHTML='Not saved<button type="button">Retry</button>'; $('em button', li).addEventListener('click', () => save(li)); }
        else { li.className = ''; $('em', li).textContent = 'Saved ✓'; } }, 900); };
    f.addEventListener('submit', e => { e.preventDefault(); const t = i.value.trim(); if (!t) return; const li = document.createElement('li'); li.innerHTML = '<span></span><em></em>'; li.firstChild.textContent = t; l.prepend(li); save(li); i.value = ''; });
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

class KuiOptimistic extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-optimistic')) customElements.define('kui-optimistic', KuiOptimistic);
}
