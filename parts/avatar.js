// Avatar, from kindofui: https://kindofui.suryapratik.dev/patterns/avatar
// SPDX-License-Identifier: MIT-0
// Use it as <kui-avatar></kui-avatar>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-ava">
    <div class="top"><b>Shared with 7 people</b><div class="stk"></div></div>
    <ul>
      <li><span class="a"><img alt="" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36'%3E%3Cpath fill='%23b9d3dc' d='M0 0h36v36H0z'/%3E%3Ccircle cx='25' cy='11' r='4' fill='%23f3d9a4'/%3E%3Cpath fill='%23567a6b' d='m0 27 11-13 9 10 5-5 11 10v7H0z'/%3E%3C/svg%3E"></span><span>Kavya Rao<small>She chose a picture</small></span></li>
      <li><span class="a">DM</span><span>Dev Menon<small>No picture: his initials</small></span></li>
      <li><span class="a"><img alt="" src="data:image/png;base64,AAAA"></span><span>Maria Fernanda de Oliveira e Silva<small>The picture did not load: her initials</small></span></li>
      <li><span class="a"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="7" r="3.2"></circle><path d="M3.5 17c.6-3.6 3.2-5.2 6.5-5.200s5.9 1.6 6.5 5.200z"></path></svg></span><span>Guest<small>No name: an icon</small></span></li>
    </ul>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-ava :where(ul, li, b, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-ava, .s-ava *, .s-ava *::before, .s-ava *::after { box-sizing: border-box; }
.s-ava { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-ava button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-ava { background: #fff; color: #25232b; padding: 14px 18px; font-size: 14px; }
.s-ava .top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 10px; padding-bottom: 11px; border-bottom: 1px solid #e3e1e8; }
.s-ava .a { flex: none; display: grid; place-items: center; width: 2.92308em; height: 2.92308em; border-radius: 50%; background: #dcd6e8; color: #3a2f55; font: 700 13px/1 var(--body); overflow: hidden; }
.s-ava .a.k1 { background: #d3e2dc; color: #1f4a3a; }
.s-ava .a.k2 { background: #f0dccb; color: #62370f; }
.s-ava img { width: 100%; height: 100%; object-fit: cover; }
.s-ava .a svg { width: 26px; height: 26px; fill: #3a2f55; }
.s-ava .stk { display: flex; flex-wrap: wrap; gap: 4px 0; }
.s-ava .stk .a,.s-ava .stk button { width: 2.9091em; height: 2.9091em; margin-left: -7px; border: 2px solid #fff; font-size: 11px; }
.s-ava .stk button { width: auto; min-width: 2.9091em; padding: 0 7px; border-radius: 2em; background: #25232b; color: #fff; font: 700 11px/1 var(--body); }
.s-ava ul { list-style: none; margin: 4px 0 0; padding: 0; }
.s-ava li { display: flex; align-items: center; gap: 11px; margin: 0; padding: 5px 0; }
.s-ava li span+span { min-width: 0; font-weight: 600; line-height: 1.28572em; }
.s-ava small { display: block; font-size: 12px; font-weight: 400; line-height: 1.33334em; color: #5f5a6b; }
@media (hover:hover) {
  .s-ava .stk button:hover { background: #4a4656; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-ava:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // avatar: the picture, then the initials, then an icon; a long row folds behind a button
  (() => { const s = demo; const stk = $('.stk', s), first = n => { const w = n.split(' '); return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase(); };
    $$('li img', s).forEach(i => { const fall = () => { const a = i.parentElement; a.classList.add('k2'); a.textContent = first(a.nextElementSibling.firstChild.textContent); }; if (i.complete && !i.naturalWidth) fall(); else i.addEventListener('error', fall); });
    const all = ['Kavya Rao', 'Dev Menon', 'Maria Silva', 'Imran Khan', 'Asha Pillai', 'Tom Baker', 'Leela Das'], more = document.createElement('button'); more.type = 'button';
    all.forEach((n, i) => { const a = document.createElement('span'); a.className = 'a k' + i % 3; a.setAttribute('role', 'img'); a.setAttribute('aria-label', n); a.title = n; a.textContent = first(n); stk.append(a); }); stk.append(more);
    const fold = v => { [...stk.children].forEach((a, i) => { if (a !== more) a.hidden = v && i > 3; }); more.textContent = v ? '+' + (all.length - 4) : 'Fewer'; more.setAttribute('aria-expanded', !v); if (v) more.setAttribute('aria-label', `Show ${all.length - 4} more people`); else more.removeAttribute('aria-label'); };
    more.addEventListener('click', () => fold(more.getAttribute('aria-expanded') === 'true')); fold(true);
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

class KuiAvatar extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-avatar')) customElements.define('kui-avatar', KuiAvatar);
}
