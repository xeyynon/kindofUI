// Inline edit, from kindofui: https://kindofui.suryapratik.dev/patterns/inlineedit
// SPDX-License-Identifier: MIT-0
// Use it as <kui-inlineedit></kui-inlineedit>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-ied">
    <b class="hd">Supplier</b>
    <div class="rw"><span class="k" id="ied-n">Name</span><span class="v">Asha Flour Mill</span><button type="button" class="ed" aria-label="Edit name">Edit</button></div>
    <div class="rw"><span class="k" id="ied-p">Phone</span><span class="v">0484 555 0127</span><button type="button" class="ed" aria-label="Edit phone">Edit</button></div>
    <div class="rw"><span class="k" id="ied-o">Note</span><span class="v">Delivers on Tuesday. Ring twice.</span><button type="button" class="ed" aria-label="Edit note">Edit</button></div>
    <p class="st" id="ied-s" role="status"></p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-ied :where(button, input, p, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-ied, .s-ied *, .s-ied *::before, .s-ied *::after { box-sizing: border-box; }
.s-ied { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-ied button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
.s-gal .cl,.s-gal .bt button,.s-cmt .fm button,.s-ied button,.s-cok button,.s-mpl .r button,.s-tlm button { border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: #1f2430; font: 600 12.5px var(--body); min-height: 32px; padding: 3px 11px; cursor: pointer; }
.s-gal .cl:hover,.s-gal .bt button:hover,.s-cmt .fm button:hover,.s-ied button:hover,.s-cok button:hover,.s-mpl .r button:hover,.s-tlm button:hover { background: #eef1f6; }
:is(.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm) :is(p,ul,ol,dl,dd) { margin: 0; padding: 0; list-style: none; }
:is(.s-ctx,.s-cmt,.s-ied,.s-gal) .hd { display: block; font-size: 15px; }
.s-ied { padding: 16px 18px; }
.s-ied .rw { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 0 10px; align-items: center; padding: 10px 0; border-bottom: 1px solid #e3e6ec; }
.s-ied .k { grid-column: 1/-1; font-size: 12px; color: #5b6475; }
.s-ied .v { font-size: 14.5px; }
.s-ied .fm { grid-column: 1/-1; display: flex; flex-wrap: wrap; gap: 8px; }
.s-ied input { flex: 1 1 150px; min-width: 0; height: 2.35em; padding: 0 9px; border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: #1f2430; font: 14.5px var(--body); }
.s-ied [aria-invalid] { border-color: #b42318; }
.s-ied .st { min-height: 22px; margin-top: 9px; color: #475063; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-ied:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-ied[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // inline edit: the value turns into a field; Enter and Save keep the text, Escape and Cancel bring back the old one
  (() => { const s = demo; const st = $('.st', s);
    $$('.rw', s).forEach(rw => { const k = $('.k', rw), v = $('.v', rw), ed = $('.ed', rw), name = k.textContent; ed.addEventListener('click', () => { const f = document.createElement('form'); f.className = 'fm'; f.noValidate = true; f.innerHTML = `<input aria-labelledby="${k.id}" autocomplete="off"><button>Save</button><button type="button">Cancel</button>`; const i = $('input', f); i.value = v.textContent;
        const end = t => { f.remove(); v.hidden = ed.hidden = false; ed.focus(); st.textContent = t; }; v.hidden = ed.hidden = true; rw.append(f); st.textContent = ''; i.focus(); i.select(); const since = Date.now(); $$('button', f)[1].addEventListener('click', () => { if (Date.now() - since > 400) end('Nothing changed.'); }); /* the second press of a double press on Edit lands on a button of the field: the focus stays in the field */ f.addEventListener('mousedown', e => { if (Date.now() - since <= 400 && e.target !== i) e.preventDefault(); }); i.addEventListener('input', () => { i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); }); f.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); end('Nothing changed.'); } });
        f.addEventListener('submit', e => { e.preventDefault(); const t = i.value.trim(); if (!t && name !== 'Note') { i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', st.id); st.textContent = `Enter a ${name.toLowerCase()}, or press Cancel.`; return i.focus(); } const same = t === v.textContent; v.textContent = t; end(same ? 'Nothing changed.' : name + ' saved.'); }); }); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s),
      createElement: tag => document.createElement(tag)
    }
  ];
}

class KuiInlineedit extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-inlineedit')) customElements.define('kui-inlineedit', KuiInlineedit);
}
