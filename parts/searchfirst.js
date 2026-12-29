// Search-first navigation, from kindofui: https://kindofui.suryapratik.dev/patterns/searchfirst
// SPDX-License-Identifier: MIT-0
// Use it as <kui-searchfirst></kui-searchfirst>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-sf">
    <b class="lg">find</b>
    <div class="sb"><span>⌕</span><input id="sf-in" placeholder="Search recipes, chefs, ingredients" aria-label="Search recipes" autocomplete="off"></div>
    <div class="rc"><small>Recent:</small><button>paneer</button><button>dal makhani</button><button>chai</button></div>
    <ul id="sf-list"></ul>
    <span class="vh" role="status"></span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, Figtree */
/* the tag styles of your page do not change this demo */
.s-sf :where(button, input, ul, li, b, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-sf, .s-sf *, .s-sf *::before, .s-sf *::after { box-sizing: border-box; }
.s-sf { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-sf button { font: inherit; cursor: pointer; }
.s-sf .sb:focus-within,.s-pb .box:focus-within { outline: 2px solid var(--ring,#3557e0); outline-offset: 2px; }
.s-sf { overflow-wrap: anywhere; background: #fff; color: #1f2430; padding: 20px; display: grid; grid-template-columns: minmax(0,1fr); align-content: start; justify-items: center; gap: 10px; font-size: 12px; }
.s-sf .lg { font: 800 28px var(--display); letter-spacing: -.03em; color: #e8590c; }
.s-sf .sb { width: 100%; display: flex; align-items: center; gap: 8px; border: 1px solid #dfe3ea; border-radius: 999px; padding: 8px 14px; box-shadow: 0 2px 8px rgba(0,0,0,.06); }
.s-sf .sb input { flex: 1; min-width: 0; border: 0; outline: none; font: 13px var(--body); background: none; color: #1f2430; }
.s-sf .sb:focus-within { border-color: #e8590c; box-shadow: 0 0 0 3px rgba(232,89,12,.15); }
.s-sf .rc { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; justify-content: center; }
.s-sf .rc small { color: #6e6e6e; }
.s-sf .rc button { border: 1px solid #e3e6ec; background: #f7f8fa; border-radius: 999px; padding: 3px 10px; font-size: 11px; color: #1f2430; }
.s-sf ul { list-style: none; margin: 0; padding: 0; width: 100%; display: grid; gap: 2px; }
.s-sf li { padding: 5px 10px; border-radius: 6px; display: flex; flex-wrap: wrap; gap: 0 8px; justify-content: space-between; }
.s-sf li span { color: #6e6e6e; font-size: 10px; }
.s-sf li:hover { background: #f3f4f7; }
.s-sf .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-sf:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-sf[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // search-first
  (() => { const d = [['Paneer butter masala', 'Recipe'], ['Palak paneer', 'Recipe'], ['Paneer', 'Ingredient'], ['Pav bhaji', 'Recipe'], ['Poha', 'Recipe'], ['Masala chai', 'Recipe'], ['Chef Anita Rao', 'Chef'], ['Dal makhani', 'Recipe'], ['Dosa batter', 'Recipe'], ['Chef Rohan Iyer', 'Chef'], ['Peas', 'Ingredient'], ['Quick breakfast ideas', 'Collection']];
    const i = $('#sf-in'), ul = $('#sf-list'); if (!i) return;
    const r = () => { const q = i.value.trim().toLowerCase(); const f = q ? d.filter(x => x[0].toLowerCase().includes(q)).slice(0, 4) : d.slice(0, 3);
      ul.innerHTML = (q ? '' : '<li style="color:#6e6e6e;font-size:10px">Trending</li>') + (f.length ? f.map(x => `<li><b style="font-weight:500">${x[0]}</b><span>${x[1]}</span></li>`).join('') : '<li style="color:#6e6e6e">No results. Try "paneer" or "chai".</li>'); return q ? f.length === 1 ? '1 result' : (f.length || 'No') + ' results' : ''; };
      const say = $('.s-sf [role=status]'), go = () => { say.textContent = r(); };
    i.addEventListener('input', go); $$('.s-sf .rc button').forEach(b => b.addEventListener('click', () => { i.value = b.textContent; go(); i.focus(); })); r();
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

class KuiSearchfirst extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-searchfirst')) customElements.define('kui-searchfirst', KuiSearchfirst);
}
