// Holy grail layout, from kindofui: https://kindofui.suryapratik.dev/patterns/holygrail
// SPDX-License-Identifier: MIT-0
// Use it as <kui-holygrail></kui-holygrail>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage wf s-hg"><a class="skip" href="#hg-main" data-skip="">Skip to the content</a><header class="h">Header</header><nav class="n" aria-label="Main menu">Nav</nav><div class="m" id="hg-main" tabindex="-1">Main content</div><aside class="a">Aside</aside><footer class="f">Footer</footer></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-hg :where(a, nav, aside, header, footer) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-hg, .s-hg *, .s-hg *::before, .s-hg *::after { box-sizing: border-box; }
.s-hg { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-hg button { font: inherit; cursor: pointer; }
.wf { background: #f3f4f7; color: #2b3040; }
.s-hg { padding: 12px; display: grid; gap: 6px; grid-template: "h h h" 34px "n m a" 1fr "f f f" 28px/60px 1fr 70px; font: 600 11px var(--mono); color: #4b5568; }
.s-hg>:not(.skip) { display: grid; place-items: center; border-radius: 6px; }
.s-hg .h { grid-area: h; background: #c7d2fe; }
.s-hg .n { grid-area: n; background: #ddd6fe; }
.s-hg .m { grid-area: m; background: #fff; border: 1px solid #dfe3ea; }
.s-hg .a { grid-area: a; background: #fde68a; }
.s-hg .f { grid-area: f; background: #cbd5e1; }
.s-hg .skip { position: absolute; inset-inline-start: 8px; top: 6px; z-index: 2; padding: 6px 10px; border-radius: 6px; background: #1f2430; color: #fff; font-size: 12px; text-decoration: none; transform: translateY(-200%); transition: none; }
.s-hg .skip:focus { transform: none; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-hg, .s-hg *, .s-hg *::before, .s-hg *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-hg:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-hg[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [href^="#"]').forEach(el => {
    for (const name of ['id', 'href']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // skip link: a press moves the focus over the menu, to the content
  $$('[data-skip]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); $(a.getAttribute('href')).focus({ preventScroll: true }); }));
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

class KuiHolygrail extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-holygrail')) customElements.define('kui-holygrail', KuiHolygrail);
}
