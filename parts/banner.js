// Banner, from kindofui: https://kindofui.suryapratik.dev/patterns/banner
// SPDX-License-Identifier: MIT-0
// Use it as <kui-banner></kui-banner>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-ban">
    <div class="bn" role="region" aria-label="Library notice"><p><b>All branches are closed on Friday, 2 January.</b> Books due that day are now due on Monday. <a href="#ban-hours" class="more">Opening hours</a></p><button type="button" class="x" aria-label="Close the notice"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path></svg></button></div>
    <div class="hd"><b>Millpond Library</b><button type="button" class="nt" hidden="">Notice about 2 January</button></div>
    <div class="pg"><label for="ban-q">Find a book</label><div class="f"><input id="ban-q" type="search" autocomplete="off"><button type="button">Search</button></div><p class="hr" id="ban-hours" tabindex="-1"><b>Opening hours</b><span>Monday to Friday, 9 AM to 7 PM</span><span>Saturday, 10 AM to 4 PM</span></p></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-ban :where(a, button, input, label, p, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-ban, .s-ban *, .s-ban *::before, .s-ban *::after { box-sizing: border-box; }
.s-ban { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-ban button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-lbd,.s-bsh,.s-ash,.s-ban,.s-pq,.s-spl,.s-spsh,.s-anc,.s-cvw,.s-onep { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
.s-lbd button,.s-bsh .op,.s-bsh .cl,.s-spl .tb button,.s-spsh button,.s-ban .f button,.s-ban .nt { border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: #1f2430; font: 600 12.5px var(--body); min-height: 32px; padding: 3px 11px; cursor: pointer; }
.s-lbd button:hover,.s-bsh .op:hover,.s-bsh .cl:hover,.s-spl .tb button:hover,.s-spsh button:hover,.s-ban .f button:hover,.s-ban .nt:hover { background: #eef1f6; }
.s-ban .bn { display: flex; align-items: flex-start; gap: 8px; padding: 9px 8px 9px 16px; background: #1f3a5f; color: #fff; }
.s-ban .bn p { flex: 1; margin: 5px 0; line-height: 1.45; }
.s-ban .bn a { color: #fff; text-underline-offset: 2px; }
.s-ban .x { flex: none; width: 32px; height: 32px; padding: 0; display: grid; place-items: center; border: 0; border-radius: 6px; background: none; color: #fff; cursor: pointer; }
.s-ban .x:hover { background: rgba(255,255,255,.16); }
.s-ban .bn :focus-visible { outline-color: #fff; }
.s-ban .x svg { width: 16px; height: 16px; }
.s-ban .hd { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 16px; min-height: 50px; padding: 8px 16px; border-bottom: 1px solid #e3e6ec; }
.s-ban .hd b { font-size: 16px; }
.s-ban .pg { padding: 14px 16px; display: grid; grid-template-columns: minmax(0,1fr); gap: 5px; }
.s-ban label { font-weight: 600; }
.s-ban .f { display: flex; flex-wrap: wrap; gap: 8px; }
.s-ban input { flex: 1; min-width: 0; height: 2.7em; padding: 0 10px; border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: #1f2430; font: 13px var(--body); }
.s-ban .hr { margin: 10px 0 0; display: grid; color: #475063; }
.s-ban .hr b { color: #1f2430; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-ban:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-ban[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for], [href^="#"]').forEach(el => {
    for (const name of ['id', 'for', 'href']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // banner: closing it leaves a small button in the header, and the focus goes there
  (() => { const s = demo; const bn = $('.bn', s), nt = $('.nt', s), x = $('.x', s), show = v => { bn.hidden = !v; nt.hidden = v; (v ? x : nt).focus(); };
    x.addEventListener('click', () => show(false)); nt.addEventListener('click', () => show(true)); $('.more', s).addEventListener('click', e => { e.preventDefault(); $('.hr', s).focus(); });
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

class KuiBanner extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-banner')) customElements.define('kui-banner', KuiBanner);
}
