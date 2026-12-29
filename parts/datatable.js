// Sortable data table, from kindofui: https://kindofui.suryapratik.dev/patterns/datatable
// SPDX-License-Identifier: MIT-0
// Use it as <kui-datatable></kui-datatable>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-tbl"><div class="wrap2"><table id="tbl"><caption class="vh">Team members, their tasks and how many are on time</caption><thead><tr><th><button>Name</button></th><th><button>Team</button></th><th class="n"><button>Tasks</button></th><th class="n"><button>On time</button></th></tr></thead><tbody></tbody></table></div></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-tbl :where(button, table, caption, thead, tbody, tr, th, td) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-tbl, .s-tbl *, .s-tbl *::before, .s-tbl *::after { box-sizing: border-box; }
.s-tbl { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-tbl button { font: inherit; cursor: pointer; }
.s-tbl { background: #fff; color: #1f2430; padding: 12px; font-size: 12px; }
.s-tbl .wrap2 { overflow: auto; height: 100%; border: 1px solid #e9ebf0; border-radius: 8px; }
.s-tbl table { border-collapse: collapse; width: 100%; font-variant-numeric: tabular-nums; }
.s-tbl th { position: sticky; top: 0; background: #f7f8fa; text-align: left; border-bottom: 1px solid #e9ebf0; padding: 0; }
.s-tbl th button { all: unset; cursor: pointer; display: block; padding: 8px 10px; font-weight: 600; font-size: 11px; width: 100%; box-sizing: border-box; }
.s-tbl th button:focus-visible { outline: 2px solid #3557e0; outline-offset: -2px; }
.s-tbl th.n,.s-tbl td.n { text-align: right; }
.s-tbl th[aria-sort="ascending"] button::after { content: " ▲"; color: #3557e0; }
.s-tbl th[aria-sort="descending"] button::after { content: " ▼"; color: #3557e0; }
.s-tbl td { padding: 7px 10px; border-bottom: 1px solid #f1f2f5; white-space: nowrap; }
.s-tbl tr:hover td { background: #fafbff; }
.s-tbl .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-tbl:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-tbl[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // sortable table
  (() => { const D = [['Aditi Rao', 'Design', 42, 96], ['Kabir Sen', 'Engineering', 57, 88], ['Meera Iyer', 'Engineering', 38, 92], ['Rohan Shah', 'Product', 21, 99], ['Zoya Khan', 'Design', 33, 85], ['Vikram Das', 'Support', 64, 90]];
    const tb = $('#tbl tbody'), th = $$('#tbl th'); if (!tb) return; let sk = 2, dir = -1;
    const r = () => { const d = D.slice().sort((a, b) => (typeof a[sk] === 'number' ? a[sk] - b[sk] : a[sk].localeCompare(b[sk])) * dir);
      tb.innerHTML = d.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td><td class="n">${x[2]}</td><td class="n">${x[3]}%</td></tr>`).join('');
      th.forEach((h, i) => h.setAttribute('aria-sort', i === sk ? (dir > 0 ? 'ascending' : 'descending') : 'none')); };
    th.forEach((h, i) => h.querySelector('button').addEventListener('click', () => { dir = i === sk ? -dir : (typeof D[0][i] === 'number' ? -1 : 1); sk = i; r(); })); r();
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

class KuiDatatable extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-datatable')) customElements.define('kui-datatable', KuiDatatable);
}
