// Postel's law, from kindofui: https://kindofui.suryapratik.dev/patterns/postel
// SPDX-License-Identifier: MIT-0
// Use it as <kui-postel></kui-postel>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "Tolerant field". "Strict field" shows the mistake: do not copy it. -->
<div class="stage s-post">
    <label for="pl-in">Mobile number</label>
    <input id="pl-in" type="tel" autocomplete="off" value="+91 98765-43210">
    <div class="ex" role="group" aria-label="Examples"><button type="button">098765 43210</button><button type="button">(98765) 43210</button><button type="button">9876 5432</button></div>
    <div class="out" role="status"><div><b>Strict field</b><p class="r-st"></p></div><div><b>Tolerant field</b><p class="r-to"></p></div></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-post :where(button, input, label, p, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-post, .s-post *, .s-post *::before, .s-post *::after { box-sizing: border-box; }
.s-post { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-post button { font: inherit; cursor: pointer; }
.s-post { background: #fff; color: #1f2430; padding: 8px 16px; font: 13px/1.4 var(--body); display: grid; grid-template-columns: minmax(0,1fr); gap: 5px; align-content: start; }
.s-post p { margin: 0; }
.s-post > label { font-weight: 600; }
.s-post input { width: 100%; height: 42px; border: 1px solid #868e9c; border-radius: 8px; background: #fff; color: #1f2430; padding: 0 12px; font: 16px var(--body); }
.s-post input:focus { outline: 2px solid #1d4ed8; outline-offset: 1px; }
.s-post .ex { display: flex; flex-wrap: wrap; gap: 4px 14px; }
.s-post .ex button { min-height: 28px; border: 0; background: none; color: #1d4ed8; padding: 0; font: 12px var(--body); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.s-post .out { display: grid; border-top: 1px solid #e3e6ec; }
.s-post .out div { padding: 5px 0; border-bottom: 1px solid #e3e6ec; min-height: 47px; }
.s-post .out p { color: #475063; }
.s-post .out .r-st { color: #b42318; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-post:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-post[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for]').forEach(el => {
    for (const name of ['id', 'for']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // Postel's law: the tolerant field cleans what people type and saves one form; it asks when the number is not clear, it does not guess
  (() => { const s = demo; const inp = $('input', s), a = $('.r-st', s), z = $('.r-to', s);
    const check = () => { const t = inp.value; a.textContent = /^\d{10}$/.test(t) ? 'Accepted.' : 'Error. Enter 10 digits with no spaces or signs.';
      const odd = t.replace(/[\d\s().+-]/g, ''), d = t.replace(/\D/g, '').replace(/^(0091|91(?=\d{10}$)|0(?=\d{10}$))/, '');
      z.textContent = !t.trim() ? 'Type a number.' : odd ? 'Please check: "' + odd[0] + '" is not part of a number.' : d.length !== 10 ? 'Please check: this has ' + d.length + (d.length === 1 ? ' digit' : ' digits') + ', not 10.' : 'Saved as +91 ' + d.slice(0, 5) + ' ' + d.slice(5) + '.'; };
    inp.addEventListener('input', check); $$('.ex button', s).forEach(b => b.addEventListener('click', () => { inp.value = b.textContent; check(); })); check();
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

class KuiPostel extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-postel')) customElements.define('kui-postel', KuiPostel);
}
