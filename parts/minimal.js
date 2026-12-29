// Minimalism, from kindofui: https://kindofui.suryapratik.dev/patterns/minimal
// SPDX-License-Identifier: MIT-0
// Use it as <kui-minimal></kui-minimal>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-min">
    <small>Notes</small>
    <h4>Write less.<br>Mean more.</h4>
    <p role="status">A blank page, a blinking cursor and nothing else in your way.</p>
    <a href="#minimal">Start writing →</a>
    <div class="ed" hidden=""><textarea aria-label="Your note"></textarea><p><span class="n">0 words</span><button type="button">Done</button></p></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-min :where(a, button, textarea, h4, p, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-min, .s-min *, .s-min *::before, .s-min *::after { box-sizing: border-box; }
.s-min { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-min button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-min { background: #fff; color: #111; padding: 36px 34px; display: flex; flex-direction: column; justify-content: safe center; gap: 12px; }
.s-min small { font: 500 11px var(--body); letter-spacing: .14em; text-transform: uppercase; color: #6e6e6e; }
.s-min h4 { font: 500 30px/1.1 var(--body); margin: 0; letter-spacing: -.02em; }
.s-min p { margin: 0; color: #6e6e6e; font-size: 13px; max-width: 30ch; }
.s-min a { color: #111; font-size: 13px; }
.s-min .ed { flex: 1; display: flex; flex-direction: column; gap: 10px; min-height: 0; }
.s-min textarea { flex: 1; min-height: 90px; width: 100%; border: 0; padding: 4px; resize: none; background: #fff; color: #111; font: 400 18px/1.5 var(--body); caret-color: #111; }
.s-min .ed p { display: flex; justify-content: space-between; align-items: center; max-width: none; }
.s-min .ed button { min-height: 28px; border: 0; background: none; padding: 0 2px; color: #111; font: 13px var(--body); text-decoration: underline; }
.s-min :focus-visible,.s-min a:focus-visible { outline: 2px solid #111; outline-offset: 2px; }
.s-min textarea:focus-visible { outline-offset: 0; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-min:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // Minimalism: the link opens an empty page to write on
  (() => { const st = demo; const ed = $('.ed', st), area = $('textarea', ed), n = $('.n', ed), link = $('a', st), line = $('p[role=status]', st), rest = [...st.children].filter(e => e !== ed && !e.hidden), first = line.textContent;
    const words = () => (area.value.match(/\S+/g) || []).length, count = () => words() + (words() === 1 ? ' word' : ' words'), show = open => { rest.forEach(e => { e.hidden = open; }); ed.hidden = !open; };
    area.addEventListener('input', () => { n.textContent = count(); });
    link.addEventListener('click', e => { e.preventDefault(); show(true); area.focus({ preventScroll: true }); });
    $('button', ed).addEventListener('click', () => { show(false); line.textContent = words() ? 'Your note has ' + count() + '.' : first; link.textContent = words() ? 'Keep writing →' : 'Start writing →'; link.focus({ preventScroll: true }); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s)
    }
  ];
}

class KuiMinimal extends (globalThis.HTMLElement || class {}) {
  #life = null;
  connectedCallback() {
    if (this.#life) return;   // it was only moved
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), { signal } = this.#life = new AbortController();
    root.innerHTML = '<style>' + css + '</style>' + html;
    // A link such as href="#part" stays inside this copy. It does not change the address of your page.
    root.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      e.preventDefault(); const to = root.getElementById(a.getAttribute('href').slice(1)); if (to) { to.scrollIntoView({ block: 'nearest' }); to.focus({ preventScroll: true }); }
    }, { signal });
    start(...own(root, signal));
  }
  disconnectedCallback() {
    queueMicrotask(() => { if (!this.isConnected && this.#life) { this.#life.abort(); this.#life = null; } });
  }
}
if (globalThis.customElements && !customElements.get('kui-minimal')) customElements.define('kui-minimal', KuiMinimal);
}
