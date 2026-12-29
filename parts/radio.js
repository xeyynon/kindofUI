// Radio buttons, from kindofui: https://kindofui.suryapratik.dev/patterns/radio
// SPDX-License-Identifier: MIT-0
// Use it as <kui-radio></kui-radio>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-rad">
    <form novalidate="">
      <fieldset aria-describedby="rd-e"><legend>When should we bring your sofa?</legend>
        <p class="er" id="rd-e" role="alert"></p>
        <div class="op">
          <label><input type="radio" name="rd-day" disabled=""><span>Today<small>All vans have left</small></span></label>
          <label><input type="radio" name="rd-day" value="tomorrow, 9 AM to noon"><span>Tomorrow<small>9 AM to noon</small></span><em>₹349</em></label>
          <label><input type="radio" name="rd-day" value="on Saturday"><span>Saturday<small>Any time. We call you first.</small></span><em>Free</em></label>
          <label><input type="radio" name="rd-day" value="later"><span>I do not know yet</span></label>
        </div>
      </fieldset>
      <button>Continue</button><span class="st" role="status"></span>
    </form>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-rad :where(button, input, label, fieldset, legend, form, p, em, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-rad, .s-rad *, .s-rad *::before, .s-rad *::after { box-sizing: border-box; }
.s-rad { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-rad button { font: inherit; cursor: pointer; }
.s-rad { background: #f3f1f0; color: #262120; padding: 12px 16px 10px; font-size: 13px; }
.s-rad fieldset { border: 0; margin: 0 0 10px; padding: 0; min-width: 0; }
.s-rad legend { padding: 0; font-weight: 700; font-size: 15px; }
.s-rad .er { margin: 2px 0 0; color: #ad2419; font-size: 12px; font-weight: 600; line-height: 1.5em; }
.s-rad .er:empty { display: none; }
.s-rad .op { margin-top: 8px; background: #fff; border: 1px solid #cbc5c2; border-radius: 8px; overflow: hidden; }
.s-rad label { display: flex; align-items: center; gap: 10px; min-height: 38px; padding: 5px 12px; border-top: 1px solid #e5e0de; line-height: 1.3077em; cursor: pointer; }
.s-rad label:first-child { border-top: 0; }
.s-rad label span { flex: 1; min-width: 0; font-weight: 600; }
.s-rad small { display: block; font-weight: 400; font-size: 12px; line-height: 1.25em; color: #645b58; }
.s-rad em { font-style: normal; font-variant-numeric: tabular-nums; }
.s-rad input { -webkit-appearance: none; appearance: none; flex: none; width: 18px; height: 18px; margin: 0; border: 2px solid #766c68; border-radius: 50%; background: #fff; cursor: inherit; }
.s-rad input:checked { border: 6px solid #8a3b12; }
@supports (hanging-punctuation:first) {
  .s-rad input:focus { outline: 2px solid #1f4fbf; outline-offset: 2px; }
}
.s-rad label:has(:checked) { background: #faf0e9; }
.s-rad label:has(:disabled) { color: #645b58; cursor: default; }
.s-rad input:disabled { border-color: #c4bdba; background: #efecea; }
.s-rad .bad .op { border-color: #ad2419; }
.s-rad button { min-height: 34px; padding: 5px 16px; border: 0; border-radius: 7px; background: #8a3b12; color: #fff; font: 600 13px/1.53847em var(--body); }
.s-rad .st { margin-left: 12px; font-size: 12px; }
@media (hover:hover) {
  .s-rad button:hover { background: #6c2c0b; }
  .s-rad label:hover input:enabled { border-color: #8a3b12; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-rad:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-rad[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-describedby]').forEach(el => {
    for (const name of ['id', 'aria-describedby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // radio buttons: nothing is chosen in advance; Continue with no choice says what to do
  (() => { const s = demo; const r = $$('input:not(:disabled)', s), fs = $('fieldset', s), er = $('.er', s), st = $('.st', s);
    r.forEach(x => x.addEventListener('change', () => { er.textContent = st.textContent = ''; fs.classList.remove('bad'); }));
    $('form', s).addEventListener('submit', e => { e.preventDefault(); const on = r.find(x => x.checked); if (!on) { er.textContent = 'Select a day.'; fs.classList.add('bad'); return r[0].focus(); } st.textContent = on.value === 'later' ? 'We will ask you again by email.' : `We will come ${on.value}.`; });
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

class KuiRadio extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-radio')) customElements.define('kui-radio', KuiRadio);
}
