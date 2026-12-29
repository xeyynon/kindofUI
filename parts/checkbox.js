// Checkbox, from kindofui: https://kindofui.suryapratik.dev/patterns/checkbox
// SPDX-License-Identifier: MIT-0
// Use it as <kui-checkbox></kui-checkbox>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-chk">
    <form novalidate="">
      <fieldset aria-describedby="ck-h ck-e"><legend>Download your data</legend>
        <p class="h" id="ck-h">Select everything that you want in the file.</p><p class="er" id="ck-e" role="alert"></p>
        <label class="all"><input type="checkbox" id="ck-all"><span>Everything</span></label>
        <label><input type="checkbox" checked="" value="42"><span>Messages</span><em>42 MB</em></label>
        <label><input type="checkbox" value="1840"><span>Photos and videos</span><em>1.8 GB</em></label>
        <label><input type="checkbox" value="6"><span>Posts, comments and reactions that you shared in groups</span><em>6 MB</em></label>
        <label><input type="checkbox" disabled=""><span>Call history<small>Not available. We delete it after 30 days.</small></span></label>
      </fieldset>
      <div class="ft"><button>Request file</button><span class="st" role="status"></span></div>
    </form>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-chk :where(button, input, label, fieldset, legend, form, p, em, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-chk, .s-chk *, .s-chk *::before, .s-chk *::after { box-sizing: border-box; }
.s-chk { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-chk button { font: inherit; cursor: pointer; }
.s-chk { background: #fff; color: #1f2430; padding: 14px 18px; font-size: 13px; }
.s-chk form { display: grid; gap: 10px; }
.s-chk fieldset { border: 0; margin: 0; padding: 0; min-width: 0; display: grid; }
.s-chk legend { padding: 0; font-weight: 700; font-size: 15px; }
.s-chk p { margin: 1px 0 5px; font-size: 12px; line-height: 1.5em; }
.s-chk .h { color: #5b6475; }
.s-chk .er { color: #b3261e; font-weight: 600; }
.s-chk .er:empty,.s-chk .bad .h { display: none; }
.s-chk label { display: flex; align-items: flex-start; gap: 9px; padding: 4px 0 4px 24px; line-height: 1.38462em; cursor: pointer; }
.s-chk .all { padding-left: 0; border-bottom: 1px solid #e3e6ec; font-weight: 600; }
.s-chk input { width: 16px; height: 16px; margin: 1px 0 0; flex: none; accent-color: #1d4ed8; cursor: inherit; }
.s-chk label span { flex: 1; min-width: 0; }
.s-chk em { font-style: normal; color: #5b6475; font-variant-numeric: tabular-nums; }
.s-chk small { display: block; font-size: 12px; line-height: 1.33334em; }
.s-chk label:has(:disabled) { color: #5b6475; cursor: default; }
.s-chk .ft { display: flex; align-items: center; gap: 12px; }
.s-chk button { flex: none; height: 34px; padding: 0 14px; border: 0; border-radius: 7px; background: #1d4ed8; color: #fff; font: 600 13px var(--body); }
.s-chk .st { color: #475063; font-size: 12px; line-height: 1.33334em; }
@media (hover:hover) {
  .s-chk button:hover { background: #1e40af; }
  .s-chk label:hover input:enabled { outline: 1px solid #1d4ed8; outline-offset: 1px; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-chk:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-chk[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-describedby]').forEach(el => {
    for (const name of ['id', 'aria-describedby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // checkbox: the top box ticks the whole group and shows a line when only some boxes are ticked
  (() => { const s = demo; const f = $('form', s), all = $('.all input', s), kids = $$('label:not(.all) input:not(:disabled)', s), er = $('.er', s), st = $('.st', s), go = $('button', s);
    const say = t => { er.textContent = t; $('fieldset', s).classList.toggle('bad', !!t); };
    const draw = () => { const n = kids.filter(k => k.checked).length; all.checked = n === kids.length; all.indeterminate = n > 0 && n < kids.length; if (n) say(''); st.textContent = ''; };
    all.addEventListener('change', () => { kids.forEach(k => { k.checked = all.checked; }); draw(); });
    kids.forEach(k => k.addEventListener('change', draw));
    f.addEventListener('submit', e => { e.preventDefault(); const on = kids.filter(k => k.checked), mb = on.reduce((a, k) => a + +k.value, 0);
      if (!on.length) { say('Select at least one item to download.'); return kids[0].focus(); }
      if (go.ariaBusy === 'true') return; go.ariaBusy = 'true'; st.textContent = 'Preparing the file…';
      setTimeout(() => { go.ariaBusy = null; st.textContent = `We will email a link to your file (${mb > 999 ? (mb / 1024).toFixed(1) + ' GB' : mb + ' MB'}).`; }, 1100); });
    draw();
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

class KuiCheckbox extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-checkbox')) customElements.define('kui-checkbox', KuiCheckbox);
}
