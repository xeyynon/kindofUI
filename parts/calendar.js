// Calendar view, from kindofui: https://kindofui.suryapratik.dev/patterns/calendar
// SPDX-License-Identifier: MIT-0
// Use it as <kui-calendar></kui-calendar>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-cal">
    <div class="mo"><div class="hd"><b id="cal-t" aria-live="polite"></b><button type="button" class="pv" aria-label="Previous month"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.8"></path></svg></button><button type="button" class="nx" aria-label="Next month"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8"></path></svg></button></div>
      <table role="grid" aria-labelledby="cal-t"><thead><tr><th abbr="Monday">Mo</th><th abbr="Tuesday">Tu</th><th abbr="Wednesday">We</th><th abbr="Thursday">Th</th><th abbr="Friday">Fr</th><th abbr="Saturday">Sa</th><th abbr="Sunday">Su</th></tr></thead><tbody></tbody></table></div>
    <div class="ag"><b></b><ul></ul></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-cal :where(button, ul, table, thead, tbody, tr, th, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-cal, .s-cal *, .s-cal *::before, .s-cal *::after { box-sizing: border-box; }
.s-cal { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-cal button { font: inherit; cursor: pointer; }
.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
:is(.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm) :is(p,ul,ol,dl,dd) { margin: 0; padding: 0; list-style: none; }
.s-cal { display: flex; flex-wrap: wrap; align-content: flex-start; gap: 8px 20px; padding: 12px 14px; }
.s-cal .mo { flex: 1 1 260px; max-width: 340px; }
.s-cal .mo .hd { display: flex; align-items: center; gap: 4px; }
.s-cal .hd b { flex: 1; font-size: 15px; }
.s-cal .hd button { width: 30px; height: 30px; padding: 0; display: grid; place-items: center; border: 0; border-radius: 6px; background: none; color: #1f2430; cursor: pointer; }
.s-cal .hd button:hover { background: #eef1f6; }
.s-cal .hd svg { width: 16px; height: 16px; }
.s-cal table { width: 100%; border-collapse: collapse; table-layout: fixed; text-align: center; }
.s-cal th { padding: 2px 0; font-size: 12px; font-weight: 500; color: #5b6475; }
.s-cal td { position: relative; height: 29px; padding: 0 0 5px; border-radius: 6px; font-variant-numeric: tabular-nums; overflow-wrap: normal; }
.s-cal td[tabindex] { cursor: pointer; }
.s-cal td[tabindex]:hover { background: #eef1f6; }
.s-cal td[aria-selected="true"],.s-cal td[aria-selected="true"]:hover { background: #1f2430; color: #fff; }
.s-cal td:focus-visible { outline-offset: 1px; }
.s-cal td[aria-current] { font-weight: 700; text-decoration: underline; text-underline-offset: 2px; }
.s-cal td i { position: absolute; bottom: 3px; left: calc(50% - 7px); width: 14px; height: 3px; border-radius: 2px; background: #0f766e; }
.s-cal td[aria-selected="true"] i { background: #7fd6cb; }
.s-cal .ag { flex: 1 1 150px; min-height: 50px; padding-top: 5px; }
.s-cal .ag li { display: flex; flex-wrap: wrap; gap: 0 10px; margin-top: 6px; }
.s-cal .ag time { color: #475063; font-variant-numeric: tabular-nums; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-cal:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-cal[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-labelledby]').forEach(el => {
    for (const name of ['id', 'aria-labelledby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // calendar view: the plans come from three simple rules, so each month has some; the keys are those of a date grid
  (() => { const s = demo; const body = $('tbody', s), title = $('#cal-t', s), ag = $('.ag', s), day = (y, m, d) => new Date(y, m, d), now = new Date(), today = day(now.getFullYear(), now.getMonth(), now.getDate());
    const text = (d, o) => d.toLocaleDateString('en-GB', o), plus = (d, n) => day(d.getFullYear(), d.getMonth(), d.getDate() + n), month = (d, n) => { const l = day(d.getFullYear(), d.getMonth() + n + 1, 0); return day(l.getFullYear(), l.getMonth(), Math.min(d.getDate(), l.getDate())); };
    const plans = d => { const w = d.getDay(), n = d.getDate(), r = []; if (w === 2) r.push(['18:30', 'Rowing practice']); if (w === 6 && n > 7 && n < 15) r.push(['07:00', 'Race on Lake Moor'], ['13:00', 'Lunch at the boat house']); if (w === 1 && n < 8) r.push(['17:00', 'Boat repair, bring gloves']); return r; };
    const near = d => { while (!plans(d).length) d = plus(d, 1); return d; }; let cur = near(today);
    const draw = focus => { const y = cur.getFullYear(), m = cur.getMonth(), gap = (day(y, m, 1).getDay() + 6) % 7, n = day(y, m + 1, 0).getDate(); title.textContent = text(cur, { month: 'long', year: 'numeric' }); body.replaceChildren();
      for (let i = 0; i < gap + n; i += 7) { const tr = body.insertRow(); for (let j = i; j < i + 7; j++) { const td = tr.insertCell(); if (j < gap || j >= gap + n) continue; const d = day(y, m, j - gap + 1), p = plans(d).length, on = +d === +cur; td._d = d; td.textContent = d.getDate(); td.tabIndex = on ? 0 : -1; td.setAttribute('aria-selected', on); td.setAttribute('aria-label', text(d, { weekday: 'long', day: 'numeric', month: 'long' }) + (p ? `, ${p} ${p === 1 ? 'event' : 'events'}` : '')); if (p) td.append(document.createElement('i')); if (+d === +today) td.setAttribute('aria-current', 'date'); if (on && focus) td.focus({ preventScroll: true }); } }
      $('b', ag).textContent = text(cur, { weekday: 'long', day: 'numeric', month: 'long' }); const p = plans(cur); $('ul', ag).replaceChildren(...(p.length ? p : [['', 'Nothing planned']]).map(([t, x]) => { const li = document.createElement('li'); if (t) { const k = document.createElement('time'); k.textContent = t; li.append(k); } const e = document.createElement('span'); e.textContent = x; li.append(e); return li; })); };
    $('.pv', s).addEventListener('click', () => { cur = month(cur, -1); draw(); }); $('.nx', s).addEventListener('click', () => { cur = month(cur, 1); draw(); });
    body.addEventListener('click', e => { const td = e.target.closest('td'); if (td && td._d) { cur = td._d; draw(true); } });
    body.addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey) return; const w = (cur.getDay() + 6) % 7, to = { ArrowLeft: () => plus(cur, -1), ArrowRight: () => plus(cur, 1), ArrowUp: () => plus(cur, -7), ArrowDown: () => plus(cur, 7), Home: () => plus(cur, -w), End: () => plus(cur, 6 - w), PageUp: () => month(cur, e.shiftKey ? -12 : -1), PageDown: () => month(cur, e.shiftKey ? 12 : 1) }[e.key]; if (to) { e.preventDefault(); cur = to(); draw(true); } }); draw();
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

class KuiCalendar extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-calendar')) customElements.define('kui-calendar', KuiCalendar);
}
