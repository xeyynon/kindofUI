// Select, from kindofui: https://kindofui.suryapratik.dev/patterns/select
// SPDX-License-Identifier: MIT-0
// Use it as <kui-select></kui-select>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-slct">
    <form novalidate="">
      <b>Find a repair centre</b>
      <label for="sl-s">State</label>
      <select id="sl-s" aria-describedby="sl-e"><option value="">Select a state</option><optgroup label="States"><option>Goa</option><option>Karnataka</option><option>Maharashtra</option><option>Tamil Nadu</option></optgroup><optgroup label="Union territories"><option>Dadra and Nagar Haveli and Daman and Diu</option><option>Delhi</option></optgroup></select>
      <p class="m" id="sl-e" role="alert"></p>
      <label for="sl-c">City</label>
      <select id="sl-c" aria-describedby="sl-m" disabled=""><option value="">Select a city</option></select>
      <p class="m" id="sl-m" role="status">Select a state first.</p>
      <div class="ft"><button class="go">Show centres</button><button type="button" class="re" hidden="">Load cities again</button></div>
    </form>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-slct :where(button, select, label, form, p, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-slct, .s-slct *, .s-slct *::before, .s-slct *::after { box-sizing: border-box; }
.s-slct { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-slct button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-slct { background: #fff; color: #1d2730; padding: 16px 20px; font-size: 13px; }
.s-slct form { display: grid; justify-items: start; }
.s-slct b { font-size: 16px; margin-bottom: 10px; }
.s-slct label { font-weight: 600; margin-bottom: 4px; }
.s-slct select { width: 100%; height: 38px; border: 1px solid #75818c; border-radius: 6px; padding: 0 8px; background: #fff; color: #1d2730; font: 14px var(--body); text-overflow: ellipsis; }
.s-slct select:disabled { background: #eef1f3; border-color: #c5ccd2; color: #5a6670; opacity: 1; }
.s-slct .bad { border-color: #b3261e; box-shadow: inset 0 0 0 1px #b3261e; }
.s-slct .m { margin: 3px 0 7px; min-height: 18px; font-size: 12px; line-height: 1.5em; color: #56616b; }
.s-slct .m[role="alert"],.s-slct .bad+.m { color: #b3261e; font-weight: 600; }
.s-slct .ft { display: flex; gap: 8px; margin-top: 2px; }
.s-slct button { min-height: 36px; padding: 5px 14px; border: 1px solid #75818c; border-radius: 6px; background: #fff; color: #1d2730; font: 600 13px/1.53847em var(--body); }
.s-slct .go { background: #22516f; border-color: #22516f; color: #fff; }
@media (hover:hover) {
  .s-slct button:hover { background: #eef1f3; }
  .s-slct .go:hover { background: #183b52; }
  .s-slct select:enabled:hover { border-color: #1d2730; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-slct:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-slct[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for], [aria-describedby]').forEach(el => {
    for (const name of ['id', 'for', 'aria-describedby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // select: the second list waits for the first one; it can load, fail or have nothing in it
  (() => { const s = demo; const a = $('#sl-s', s), c = $('#sl-c', s), er = $('#sl-e', s), m = $('#sl-m', s), re = $('.re', s); let run = 0, fails = 1;
    const CITY = { Goa: [], Karnataka: ['Bengaluru', 'Hubballi', 'Mysuru'], Maharashtra: ['Mumbai', 'Nagpur', 'Nashik', 'Pune'], 'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'], 'Dadra and Nagar Haveli and Daman and Diu': ['Silvassa'], Delhi: ['New Delhi'] };
    const fill = (names, off, text) => { c.innerHTML = '<option value="">Select a city</option>'; names.forEach(n => c.add(new Option(n))); c.disabled = off; c.classList.remove('bad'); m.textContent = text; };
    const load = () => { const st = a.value, me = ++run; re.hidden = true; if (!st) return fill([], true, 'Select a state first.'); fill([], true, 'Loading cities…');
      setTimeout(() => { if (me !== run) return; if (st === 'Karnataka' && fails) { fails--; fill([], true, 'The cities did not load.'); c.classList.add('bad'); re.hidden = false; return; }
        const n = CITY[st]; fill(n, !n.length, n.length ? '' : `We have no centre in ${st} yet.`); }, 800); };
    const wrong = (el, p, t) => { el.classList.toggle('bad', !!t); if (t) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); p.textContent = t; };
    a.addEventListener('change', () => { wrong(a, er, ''); load(); }); c.addEventListener('change', () => wrong(c, m, ''));
    re.addEventListener('click', () => { load(); a.focus(); });
    $('form', s).addEventListener('submit', e => { e.preventDefault(); if (!a.value) { wrong(a, er, 'Select a state.'); return a.focus(); } if (c.disabled) return; if (!c.value) { wrong(c, m, 'Select a city.'); return c.focus(); } m.textContent = `Centres in ${c.value} are on the map.`; });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiSelect extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-select')) customElements.define('kui-select', KuiSelect);
}
