// Time picker, from kindofui: https://kindofui.suryapratik.dev/patterns/timepicker
// SPDX-License-Identifier: MIT-0
// Use it as <kui-timepicker></kui-timepicker>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-tim">
    <label for="tim-i">When do you bring the bike?</label>
    <p class="hi" id="tim-h">We are open from 08:00 to 18:00.</p>
    <div class="f"><input id="tim-i" role="combobox" aria-expanded="false" aria-controls="tim-l" aria-autocomplete="list" aria-describedby="tim-h tim-m" autocomplete="off" value="09:30"><button type="button" class="op" tabindex="-1" aria-label="Show the times"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 5.5V10l3 2M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path></svg></button><ul role="listbox" id="tim-l" aria-label="Times" hidden=""></ul></div>
    <p class="m" id="tim-m" role="status">See you at 09:30.</p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-tim :where(button, input, label, p, ul) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-tim, .s-tim *, .s-tim *::before, .s-tim *::after { box-sizing: border-box; }
.s-tim { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-tim button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
:is(.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm) :is(p,ul,ol,dl,dd) { margin: 0; padding: 0; list-style: none; }
.s-tim { padding: 20px; display: grid; gap: 6px; align-content: start; }
.s-tim label { font-size: 15px; font-weight: 600; }
.s-tim .hi,.s-tim .m { color: #475063; }
.s-tim .f { position: relative; width: 190px; max-width: 100%; display: flex; border: 1px solid #868e9c; border-radius: 8px; background: #fff; }
.s-tim .f:focus-within { outline: 2px solid #3557e0; outline-offset: 1px; }
.s-tim .f.bad { border-color: #b42318; }
.s-tim input { flex: 1; min-width: 0; height: 2.6em; padding: 0 12px; border: 0; border-radius: 8px; outline: 0; background: none; color: #1f2430; font: 15px var(--body); font-variant-numeric: tabular-nums; }
.s-tim .op { flex: none; width: 38px; padding: 0; display: grid; place-items: center; border: 0; background: none; color: #475063; cursor: pointer; }
.s-tim .op svg { width: 20px; height: 20px; }
.s-tim .f ul { position: absolute; z-index: 2; inset: calc(100% + 4px) 0 auto; max-height: 148px; padding: 4px; overflow: auto; border: 1px solid #c3c9d5; border-radius: 8px; background: #fff; box-shadow: 0 8px 20px rgba(16,24,40,.14); }
.s-tim li { padding: 4px 9px; border-radius: 5px; font-size: 14px; font-variant-numeric: tabular-nums; cursor: pointer; }
.s-tim li:hover { background: #eef1f6; }
.s-tim li[aria-selected="true"] { background: #1f2430; color: #fff; }
.s-tim .bad~.m,.s-tim .bad+.m { color: #b42318; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-tim:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-tim[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for], [aria-controls], [aria-describedby]').forEach(el => {
    for (const name of ['id', 'for', 'aria-controls', 'aria-describedby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // time picker: a list of usual times and a field that reads what people type
  (() => { const s = demo; const f = $('.f', s), inp = $('input', s), ul = $('ul', s), m = $('.m', s), two = n => String(n).padStart(2, '0'), times = []; for (let t = 480; t <= 1080; t += 30) times.push(two(Math.floor(t / 60)) + ':' + two(t % 60)); let at = -1;
    const read = v => { const x = /^(\d{1,2})(?:\s*h|[\s:.h]*(\d{2}))?\s*(am|pm|a|p)?\.?$/i.exec(v.trim().replace(/^(\d{1,2})(\d{2})(?!\d)/, '$1:$2')); if (!x) return null; let h = +x[1]; const n = +(x[2] || 0), p = (x[3] || '')[0]; if (p && (h < 1 || h > 12)) return null; if (p) h = h % 12 + (/p/i.test(p) ? 12 : 0); return h < 24 && n < 60 ? two(h) + ':' + two(n) : null; };
    const mark = i => { at = i; [...ul.children].forEach((li, k) => { li.setAttribute('aria-selected', k === i); if (k === i) { inp.setAttribute('aria-activedescendant', li.id); ul.scrollTop = li.offsetTop - 50; } }); if (i < 0) inp.removeAttribute('aria-activedescendant'); };
    const open = some => { const v = inp.value.replace(/\D/g, ''), hit = some && v ? times.filter(t => t.replace(':', '').startsWith(v) || t.replace(':', '').startsWith('0' + v)) : times; ul.replaceChildren(...hit.map((t, i) => { const li = document.createElement('li'); li.id = ul.id + '-' + i; li.setAttribute('role', 'option'); li.textContent = t; return li; })); ul.hidden = !hit.length; inp.setAttribute('aria-expanded', !!hit.length); mark(some ? -1 : hit.indexOf(read(inp.value))); };
    const close = () => { ul.hidden = true; inp.setAttribute('aria-expanded', 'false'); mark(-1); };
    const done = () => { const t = read(inp.value), late = t && (t < '08:00' || t > '18:00'); if (t) inp.value = t; const bad = !t || late; f.classList.toggle('bad', bad); if (bad) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid'); m.textContent = !t ? 'Enter a time, such as 09:30 or 2 pm.' : late ? `We are closed at ${t}. Choose a time from 08:00 to 18:00.` : `See you at ${t}.`; };
    const take = i => { inp.value = ul.children[i].textContent; close(); done(); };
    inp.addEventListener('input', () => open(true)); inp.addEventListener('blur', () => { close(); done(); }); $('.op', s).addEventListener('mousedown', e => e.preventDefault()); $('.op', s).addEventListener('click', () => { if (ul.hidden) { inp.focus(); open(); } else close(); });
    inp.addEventListener('keydown', e => { const n = ul.children.length; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (ul.hidden) return open(); mark(e.key === 'ArrowDown' ? (at + 1) % n : at <= 0 ? n - 1 : at - 1); } else if (e.key === 'Enter') { e.preventDefault(); if (at >= 0 && !ul.hidden) take(at); else { close(); done(); } } else if (e.key === 'Escape' && !ul.hidden) { e.preventDefault(); e.stopPropagation(); close(); } });
    ul.addEventListener('mousedown', e => e.preventDefault()); ul.addEventListener('click', e => { const li = e.target.closest('li'); if (li) take([...ul.children].indexOf(li)); }); open();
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

class KuiTimepicker extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-timepicker')) customElements.define('kui-timepicker', KuiTimepicker);
}
