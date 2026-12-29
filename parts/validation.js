// Inline form validation, from kindofui: https://kindofui.suryapratik.dev/patterns/validation
// SPDX-License-Identifier: MIT-0
// Use it as <kui-validation></kui-validation>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-val">
    <form id="val" novalidate="">
      <div class="sum" id="v-sum" role="alert" tabindex="-1" hidden=""><b>There is a problem:</b><ul></ul></div>
      <label for="v-email">Email</label><input id="v-email" type="email" value="neha@brewly" autocomplete="off" aria-describedby="v-em"><span class="msg" id="v-em"></span>
      <label for="v-pw">Password</label><input id="v-pw" type="password" value="Coffee1" autocomplete="off" aria-describedby="v-pm"><div class="mt" aria-hidden="true"><i id="v-bar"></i></div><span class="msg" id="v-pm"></span>
      <button type="submit">Create account</button><span class="msg ok" id="v-done" role="status"></span>
    </form>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-val :where(a, button, input, label, form, ul, li, b, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-val, .s-val *, .s-val *::before, .s-val *::after { box-sizing: border-box; }
.s-val { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-val button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-val { background: #fff; color: #1f2430; padding: 8px 16px; font-size: 12px; overflow: auto; }
.s-val form { display: grid; gap: 3px; }
.s-val label { font-weight: 600; margin-top: 2px; }
.s-val input { border: 1.5px solid #cfd5dd; border-radius: 7px; padding: 6px 10px; font: 13px var(--body); color: #1f2430; }
.s-val input.bad { border-color: #c2352b; border-width: 2px; }
.s-val input.ok { border-color: #16a34a; }
.s-val .msg { font-size: 11px; line-height: 1.3; min-height: 14px; }
.s-val button+.msg:empty { min-height: 0; }
.s-val .msg.bad { color: #b3261e; }
.s-val .msg.ok { color: #15803d; }
.s-val :focus-visible { outline-color: #3557e0; }
.s-val .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.s-val .sum { border: 2px solid #c2352b; border-radius: 6px; padding: 4px 8px; margin-bottom: 2px; outline: none; }
.s-val .sum:focus { outline: 2px solid var(--ring,#3557e0); outline-offset: 2px; }
.s-val .sum b { font-size: 12px; }
.s-val .sum ul { display: inline; margin: 0; padding: 0; list-style: none; }
.s-val .sum li { display: inline; margin-left: 8px; }
.s-val .sum a { color: #b3261e; font-size: 12px; }
.s-val .mt { height: 5px; background: #eceef2; border-radius: 3px; overflow: hidden; }
.s-val .mt i { display: block; height: 100%; width: 0; transition: width .2s,background .2s; }
.s-val button { margin-top: 4px; border: 0; background: #3557e0; color: #fff; border-radius: 7px; padding: 8px; font-weight: 600; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-val, .s-val *, .s-val *::before, .s-val *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-val:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-val[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for], [aria-describedby]').forEach(el => {
    for (const name of ['id', 'for', 'aria-describedby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // inline validation: no errors on load; a field is checked when it loses focus, re-checked as you type once it shows an error; Submit stays enabled, checks both and moves focus to a summary
  (() => { const e = $('#v-email'), p = $('#v-pw'), em = $('#v-em'), pm = $('#v-pm'), bar = $('#v-bar'), sum = $('#v-sum'), done = $('#v-done'); if (!e) return;
    const set = (inp, msg, err, ok) => { inp.classList.toggle('bad', !!err); inp.classList.toggle('ok', !err);
      if (err) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid');
      msg.className = 'msg ' + (err ? 'bad' : 'ok'); msg.textContent = err || ok; if (err) msg.insertAdjacentHTML('afterbegin', '<span class="vh">Error: </span>'); };
    const ve = () => { const v = e.value.trim();
      const err = !v ? 'Enter your email address.' : !/^[^@\s]+@[^@\s]+$/.test(v) ? 'Email needs an @, like name@example.com.'
        : !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v) ? 'Email needs an ending, like .com or .in.' : '';
      set(e, em, err, 'Looks good.'); return err; };
    const meter = () => { const v = p.value, s = [4, 7, 11, 15].filter(n => v.length >= n).length;   /* only the length counts: NIST says not to ask for mixed characters */
      bar.style.width = (s * 25 || 6) + '%'; bar.style.background = ['#dc2626', '#f97316', '#eab308', '#22c55e', '#16a34a'][s]; return s; };
    const vp = () => { const v = p.value, s = meter(), more = 8 - v.length;
      const err = more > 0 ? `Password needs ${more} more character${more > 1 ? 's' : ''}.` : '';
      set(p, pm, err, s >= 4 ? 'Good. This is a long password.' : 'Good. A longer password is stronger.'); return err; };
    const fields = [[e, ve, em], [p, vp, pm]];
    const fixed = i => { const li = $(`li[data-f="${i.id}"]`, sum); if (li && !i.getAttribute('aria-invalid')) li.remove(); if (!$('li', sum)) sum.hidden = true; };
    fields.forEach(([i, check]) => {
      i.addEventListener('blur', () => { check(); fixed(i); });
      i.addEventListener('input', () => { done.textContent = ''; if (i === p) meter(); if (!i.getAttribute('aria-invalid')) return; check(); fixed(i); });
    });
    $('#val').addEventListener('submit', ev => { ev.preventDefault(); fields.forEach(([, check]) => check());
      const bad = fields.filter(([i]) => i.getAttribute('aria-invalid'));
      if (!bad.length) { sum.hidden = true; done.textContent = 'Account created.'; return; }
      /* R-01: the summary names each field to fix (one line, so the 290 px stage never overflows); the full message stays at the field */
      $('ul', sum).innerHTML = bad.map(([i]) => `<li data-f="${i.id}"><a href="#${i.id}">${$(`label[for="${i.id}"]`).textContent}</a></li>`).join('');
      done.textContent = ''; sum.hidden = false; sum.focus(); });
    sum.addEventListener('click', ev => { const a = ev.target.closest('a'); if (!a) return; ev.preventDefault(); $(a.getAttribute('href')).focus(); });
    meter();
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

class KuiValidation extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-validation')) customElements.define('kui-validation', KuiValidation);
}
