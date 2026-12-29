// Error summary on submit, from kindofui: https://kindofui.suryapratik.dev/patterns/errsummary
// SPDX-License-Identifier: MIT-0
// Use it as <kui-errsummary></kui-errsummary>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "Error summary on top". "Errors at the fields only" shows the mistake: do not copy it. -->
<div class="stage s-esum">
    <div class="seg" role="group" aria-label="Version"><button type="button" aria-pressed="true" data-m="no">Errors at the fields only</button><button type="button" aria-pressed="false" data-m="yes">Error summary on top</button></div>
    <div class="sc" tabindex="-1"><form novalidate="">
      <label data-f="name">Full name<input autocomplete="off" value=""></label>
      <label data-f="email">Email<input autocomplete="off" value="asha@studio"></label>
      <label data-f="phone">Phone<input autocomplete="off" value="98765"></label>
      <label data-f="pin">PIN code<input autocomplete="off" value="560001"></label>
    </form></div>
    <div class="foot"><span class="st">Press Continue with the mistakes left in</span><button class="act" type="button">Continue</button></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-esum :where(a, button, input, label, form, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-esum, .s-esum *, .s-esum *::before, .s-esum *::after { box-sizing: border-box; }
.s-esum { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-esum button { font: inherit; cursor: pointer; }
.s-dly,.s-rsv,.s-esum,.s-lbl,.s-pwd,.s-dbl,.s-deb,.s-inl,.s-fcs,.s-back { background: #fff; color: #1f2430; font-size: 12px; padding: 12px 14px; }
.s-esum .seg,.s-lbl .seg,.s-pwd .seg,.s-fcs .seg,.s-back .seg { display: flex; flex-wrap: wrap; border: 1px solid #c9ced8; border-radius: 7px; overflow: clip; margin-bottom: 9px; }
.s-esum .seg button,.s-lbl .seg button,.s-pwd .seg button,.s-fcs .seg button,.s-back .seg button { flex: 1; border: 0; border-inline-start: 1px solid #c9ced8; background: #fff; color: #4a5160; padding: 5px 6px; font: 600 11px var(--body); }
.s-esum .seg button:first-child,.s-lbl .seg button:first-child,.s-pwd .seg button:first-child,.s-fcs .seg button:first-child,.s-back .seg button:first-child { border-inline-start: 0; }
.s-esum .seg [aria-pressed="true"],.s-lbl .seg [aria-pressed="true"],.s-pwd .seg [aria-pressed="true"],.s-fcs .seg [aria-pressed="true"],.s-back .seg [aria-pressed="true"] { background: #1f2430; color: #fff; }
.s-esum .seg button:focus-visible,.s-lbl .seg button:focus-visible,.s-pwd .seg button:focus-visible,.s-fcs .seg button:focus-visible,.s-back .seg button:focus-visible { outline: 2px solid #3557e0; outline-offset: -4px; }
.s-esum .seg [aria-pressed="true"]:focus-visible,.s-lbl .seg [aria-pressed="true"]:focus-visible,.s-pwd .seg [aria-pressed="true"]:focus-visible,.s-fcs .seg [aria-pressed="true"]:focus-visible,.s-back .seg [aria-pressed="true"]:focus-visible { outline-color: #fff; }
.s-dly .act,.s-rsv .act,.s-esum .act,.s-lbl .act,.s-pwd .act,.s-dbl .act,.s-inl .act,.s-fcs .act,.s-back .act { border: 1px solid #1f2430; background: #1f2430; color: #fff; border-radius: 6px; padding: 6px 12px; font: 600 12px var(--body); }
.s-esum { display: grid; grid-template-rows: auto 1fr auto; gap: 0; }
.s-esum .sc { overflow: auto; border: 1px solid #e3e6ec; border-radius: 8px; padding: 8px 10px; display: grid; gap: 7px; align-content: start; }
.s-esum .sum { border: 2px solid #c2352b; border-radius: 6px; padding: 7px 9px; outline: none; }
.s-esum .sum:focus { outline: 2px solid var(--ring,#3557e0); outline-offset: 2px; }
.s-esum .sum b { display: block; font-size: 12px; margin-bottom: 3px; }
.s-esum .sum a { display: block; color: #b3261e; font-size: 11.5px; }
.s-esum label { display: grid; gap: 3px; font: 600 11.5px var(--body); }
.s-esum input { border: 1px solid #8a919e; border-radius: 5px; padding: 5px 7px; font: 12px var(--body); }
.s-esum .bad input { border: 2px solid #c2352b; }
.s-esum .msg { color: #b3261e; font-weight: 600; font-size: 11px; }
.s-esum .foot { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding-top: 8px; font-size: 11px; color: #5f6672; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-esum:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // error summary: the same mistakes, with and without a summary that takes focus
  (() => {
    const st = demo;
    const sc = $('.sc', st), form = $('form', st), line = $('.st', st); let mode = 'no';
    const CHECKS = { name: v => v.trim() ? '' : 'Enter your full name', email: v => /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v) ? '' : 'Enter an email address like name@example.com', phone: v => /^\d{10}$/.test(v.replace(/\s/g, '')) ? '' : 'Enter a 10 digit phone number', pin: v => /^\d{6}$/.test(v) ? '' : 'Enter a 6 digit PIN code' };
    const clear = () => { $$('.sum', sc).forEach(x => x.remove()); $$('label', form).forEach(l => { l.classList.remove('bad'); const m = $('.msg', l); if (m) m.remove(); $('input', l).removeAttribute('aria-invalid'); }); };
    $$('.seg button', st).forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; $$('.seg button', st).forEach(x => x.setAttribute('aria-pressed', x === b)); clear(); line.textContent = 'Press Continue with the mistakes left in'; }));
    $('.act', st).addEventListener('click', () => {
      clear(); const errs = $$('label', form).map(l => [l, CHECKS[l.dataset.f]($('input', l).value)]).filter(x => x[1]);
      errs.forEach(([l, msg]) => { l.classList.add('bad'); const i = $('input', l); i.setAttribute('aria-invalid', 'true'); const m = document.createElement('span'); m.className = 'msg'; m.textContent = msg; i.before(m); });
      if (!errs.length) { line.textContent = 'All good, sent.'; return; }
      if (mode === 'yes') { const box = document.createElement('div'); box.className = 'sum'; box.tabIndex = -1; box.setAttribute('role', 'alert');
        box.innerHTML = `<b>There ${errs.length > 1 ? 'are ' + errs.length + ' problems' : 'is a problem'}</b>` + errs.map(([l, msg]) => `<a href="#" data-f="${l.dataset.f}">${msg}</a>`).join('');
        sc.prepend(box); sc.scrollTop = 0; box.focus(); line.textContent = 'Focus moved to the summary'; }
      else { sc.scrollTop = sc.scrollHeight; line.textContent = `${errs.length} errors, all above where you are`; }
    });
    sc.addEventListener('click', e => { const a = e.target.closest('.sum a'); if (!a) return; e.preventDefault(); const i = $(`label[data-f="${a.dataset.f}"] input`, form); i.scrollIntoView({ block: 'nearest' }); i.focus(); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      createElement: tag => document.createElement(tag)
    }
  ];
}

class KuiErrsummary extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-errsummary')) customElements.define('kui-errsummary', KuiErrsummary);
}
