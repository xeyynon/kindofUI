// Faceted search & filters, from kindofui: https://kindofui.suryapratik.dev/patterns/facets
// SPDX-License-Identifier: MIT-0
// Use it as <kui-facets></kui-facets>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-fac">
    <div class="fl"><fieldset><legend>Brand</legend><label for="fac-b1"><input type="checkbox" id="fac-b1" value="Aero" data-k="brand">Aero</label><label for="fac-b2"><input type="checkbox" id="fac-b2" value="Stride" data-k="brand">Stride</label><label for="fac-b3"><input type="checkbox" id="fac-b3" value="Kora" data-k="brand">Kora</label></fieldset><fieldset><legend>Price</legend><label for="fac-p"><input type="checkbox" id="fac-p">Under ₹3,000</label></fieldset><fieldset><legend>Rating</legend><label for="fac-r"><input type="checkbox" id="fac-r" checked="">4★ &amp; up</label></fieldset></div>
    <div class="rs"><div class="ct"><span role="status"><b id="fac-n">4</b> results</span> <button id="fac-clr">Clear all</button></div><div class="chips" id="fac-chips"></div><ul id="fac-list"></ul></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-fac :where(button, input, label, fieldset, legend, ul, li, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-fac, .s-fac *, .s-fac *::before, .s-fac *::after { box-sizing: border-box; }
.s-fac { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-fac button { font: inherit; cursor: pointer; }
.s-fac { overflow-wrap: anywhere; background: #fff; color: #1f2430; display: grid; grid-template-columns: minmax(120px,min-content) minmax(0,1fr); font-size: 12px; }
.s-fac .fl { padding: 12px; border-inline-end: 1px solid #eef0f3; display: grid; grid-auto-rows: max-content; gap: 4px; align-content: start; }
.s-fac fieldset { display: grid; gap: 4px; border: 0; margin: 0; padding: 0; min-width: 0; }
.s-fac legend { padding: 6px 0 0; margin-bottom: 4px; font-weight: 700; font-size: 10px; text-transform: uppercase; letter-spacing: .08em; color: #6e6e6e; }
.s-fac label { display: flex; gap: 6px; align-items: center; min-height: 20px; }
.s-fac .rs { padding: 12px; display: grid; gap: 8px; align-content: start; min-width: 0; }
.s-fac .ct { display: flex; gap: 4px; align-items: center; }
.s-fac .ct button { margin-inline-start: auto; border: 0; background: none; color: #3557e0; font-size: 11px; font-weight: 600; }
.s-fac .chips { display: flex; flex-wrap: wrap; gap: 8px 4px; }
.s-fac .chips button { background: #eef1ff; color: #3557e0; border: 0; border-radius: 999px; padding: 2px 8px; font: inherit; font-size: 10px; cursor: pointer; }
.s-fac ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 5px; }
.s-fac li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px; border: 1px solid #eef0f3; border-radius: 6px; padding: 6px 8px; }
.s-fac li span { color: #6e6e6e; white-space: nowrap; }
.s-fac .ct span { display: flex; gap: 4px; align-items: center; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-fac:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-fac[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for]').forEach(el => {
    for (const name of ['id', 'for']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); return el; };

  // faceted filters
  (() => { const P = [['Aero Run 2', 'Aero', 2799, 4.5], ['Aero Glide', 'Aero', 4499, 4.2], ['Stride Lite', 'Stride', 1999, 3.9], ['Stride Pro', 'Stride', 3599, 4.6], ['Kora Trail', 'Kora', 3299, 4.1], ['Kora Flex', 'Kora', 2499, 3.8]];
    const cb = $$('.s-fac input'), ul = $('#fac-list'), n = $('#fac-n'), ch = $('#fac-chips'); if (!ul) return;
    const fmt = x => '₹' + x.toLocaleString('en-IN');
    const r = () => { const br = cb.filter(c => c.dataset.k === 'brand' && c.checked).map(c => c.value), cheap = $('#fac-p').checked, top = $('#fac-r').checked;
      const f = P.filter(p => (!br.length || br.includes(p[1])) && (!cheap || p[2] < 3000) && (!top || p[3] >= 4));
      n.textContent = f.length; ch.innerHTML = cb.map((c, i) => { const t = c.parentNode.textContent.trim(); return c.checked ? `<button type="button" data-i="${i}" aria-label="Remove ${t}">${t} <span aria-hidden="true">×</span></button>` : ''; }).join('');
      ul.innerHTML = f.map(p => `<li><b>${p[0]}</b><span>${fmt(p[2])} · ★${p[3]}</span></li>`).join('') || '<li>No shoes match. Remove a filter.</li>'; };
    /* a press on a chip clears that filter; the focus goes to the next chip */
    ch.addEventListener('click', e => { const x = e.target.closest('button'); if (!x) return; const at = [...ch.children].indexOf(x); cb[x.dataset.i].checked = false; r(); (ch.children[at] || ch.lastElementChild || $('#fac-clr')).focus(); });
    cb.forEach(c => c.addEventListener('change', r)); on('#fac-clr', 'click', () => { cb.forEach(c => c.checked = false); r(); }); r();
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

class KuiFacets extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-facets')) customElements.define('kui-facets', KuiFacets);
}
