// Autocomplete, from kindofui: https://kindofui.suryapratik.dev/patterns/autocomplete
// SPDX-License-Identifier: MIT-0
// Use it as <kui-autocomplete></kui-autocomplete>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-ac"><label for="ac-in">Deliver to city</label><div><input id="ac-in" value="Ba" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="ac-list" aria-autocomplete="list"><ul id="ac-list" role="listbox" aria-label="City suggestions"></ul></div><span class="vh" role="status"></span><small>Type to search · ↑ ↓ to move · Enter to pick</small></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-ac :where(input, label, ul, li, b, small, mark) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-ac, .s-ac *, .s-ac *::before, .s-ac *::after { box-sizing: border-box; }
.s-ac { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-ac button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-ac { overflow-wrap: anywhere; background: #fff; color: #1f2430; padding: 20px; display: grid; gap: 6px; align-content: start; font-size: 12px; }
.s-ac label { font-weight: 600; }
.s-ac input { width: 100%; border: 1.5px solid #3557e0; border-radius: 8px; padding: 9px 11px; font: 13px var(--body); box-shadow: 0 0 0 3px rgba(53,87,224,.15); color: #1f2430; }
.s-ac ul { position: relative; list-style: none; margin: 4px 0 0; padding: 4px; border: 1px solid #e3e6ec; border-radius: 8px; box-shadow: 0 10px 24px rgba(0,0,0,.1); max-height: 150px; overflow: auto; background: #fff; }
.s-ac li { padding: 6px 8px; border-radius: 5px; cursor: pointer; display: flex; justify-content: space-between; gap: 8px; }
.s-ac li b { font-weight: 400; }
.s-ac li span { color: #6e6e6e; font-size: 10px; }
.s-ac li.on,.s-ac li:hover { background: #eef1ff; }
.s-ac mark { background: none; color: #3557e0; font-weight: 700; }
.s-ac small { color: #6e6e6e; }
.s-ac .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-ac:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-ac[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for], [aria-controls]').forEach(el => {
    for (const name of ['id', 'for', 'aria-controls']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // autocomplete
  (() => { const C = [['Bengaluru', 'Karnataka'], ['Bhopal', 'Madhya Pradesh'], ['Bhubaneswar', 'Odisha'], ['Bareilly', 'Uttar Pradesh'], ['Bathinda', 'Punjab'], ['Chennai', 'Tamil Nadu'], ['Coimbatore', 'Tamil Nadu'], ['Dehradun', 'Uttarakhand'], ['Delhi', 'Delhi'], ['Hyderabad', 'Telangana'], ['Indore', 'Madhya Pradesh'], ['Jaipur', 'Rajasthan'], ['Kochi', 'Kerala'], ['Kolkata', 'West Bengal'], ['Lucknow', 'Uttar Pradesh'], ['Mumbai', 'Maharashtra'], ['Mysuru', 'Karnataka'], ['Nagpur', 'Maharashtra'], ['Patna', 'Bihar'], ['Pune', 'Maharashtra'], ['Surat', 'Gujarat'], ['Vadodara', 'Gujarat'], ['Varanasi', 'Uttar Pradesh'], ['Visakhapatnam', 'Andhra Pradesh']];
    const i = $('#ac-in'), ul = $('#ac-list'); if (!i) return; let k = 0, f = [];
    const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    const r = () => { const q = i.value.trim().toLowerCase();
      f = q ? C.filter(c => c[0].toLowerCase().includes(q)).sort((a, b) => a[0].toLowerCase().indexOf(q) - b[0].toLowerCase().indexOf(q)) : []; k = 0;
      ul.hidden = !q;
      ul.innerHTML = f.length ? f.map((c, j) => { const s = c[0].toLowerCase().indexOf(q);
        return `<li role="option" id="${ul.id}-${j}"><b>${esc(c[0].slice(0, s))}<mark>${esc(c[0].slice(s, s + q.length))}</mark>${esc(c[0].slice(s + q.length))}</b><span>${c[1]}</span></li>`; }).join('') : (q ? '<li role="option" aria-disabled="true">No city found. Check the spelling.</li>' : ''); mark(); };
    // focus stays in the field; aria-activedescendant tells a screen reader which option is marked
    const mark = () => { const o = !ul.hidden, l = o && f.length && ul.children[k]; i.setAttribute('aria-expanded', o);
      if (f.length) [...ul.children].forEach((x, j) => { x.classList.toggle('on', j === k); x.setAttribute('aria-selected', j === k); });
      if (l) { i.setAttribute('aria-activedescendant', l.id); ul.scrollTop = Math.min(l.offsetTop - 4, Math.max(ul.scrollTop, l.offsetTop + l.offsetHeight + 4 - ul.clientHeight)); } else i.removeAttribute('aria-activedescendant'); };
    const pick = j => { if (!f[j]) return; i.value = f[j][0]; ul.hidden = true; mark(); };
    ul.addEventListener('click', e => { const li = e.target.closest('li'); if (li) pick([...ul.children].indexOf(li)); });
    i.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!f.length) return; if (ul.hidden) ul.hidden = false; else k = (k + (e.key === 'ArrowDown' ? 1 : -1) + f.length) % f.length; mark(); }
      else if (e.key === 'Enter') { e.preventDefault(); if (!ul.hidden) pick(k); } else if (e.key === 'Escape' && !ul.hidden) { e.preventDefault(); e.stopPropagation(); ul.hidden = true; mark(); } });
    i.addEventListener('input',()=>{r();$('.s-ac [role=status]').textContent=!i.value.trim()?'':f.length===1?'1 city found':(f.length||'No')+' cities found'});r();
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

class KuiAutocomplete extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-autocomplete')) customElements.define('kui-autocomplete', KuiAutocomplete);
}
