// Image gallery, from kindofui: https://kindofui.suryapratik.dev/patterns/gallery
// SPDX-License-Identifier: MIT-0
// Use it as <kui-gallery></kui-gallery>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-gal">
    <div class="pg"><b class="hd">Floor tiles from the workshop</b><ul></ul></div>
    <div class="fv" role="dialog" aria-modal="true" aria-labelledby="gal-t" hidden=""><div class="tp"><b id="gal-t"></b><span role="status"><span class="n"></span><span class="vh"></span></span><button type="button" class="cl">Close</button></div><img alt=""><div class="bt"><button type="button" class="pv">Previous</button><button type="button" class="nx">Next</button></div></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-gal :where(button, ul, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-gal, .s-gal *, .s-gal *::before, .s-gal *::after { box-sizing: border-box; }
.s-gal { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-gal button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
.s-gal .cl,.s-gal .bt button,.s-cmt .fm button,.s-ied button,.s-cok button,.s-mpl .r button,.s-tlm button { border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: #1f2430; font: 600 12.5px var(--body); min-height: 32px; padding: 3px 11px; cursor: pointer; }
.s-gal .cl:hover,.s-gal .bt button:hover,.s-cmt .fm button:hover,.s-ied button:hover,.s-cok button:hover,.s-mpl .r button:hover,.s-tlm button:hover { background: #eef1f6; }
:is(.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm) :is(p,ul,ol,dl,dd) { margin: 0; padding: 0; list-style: none; }
:is(.s-ctx,.s-cmt,.s-ied,.s-gal) .hd { display: block; font-size: 15px; }
.s-gal .pg { padding: 16px; }
.s-gal ul { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 8px; margin-top: 10px; }
.s-gal .pg button { display: block; width: 100%; padding: 0; border: 0; background: none; cursor: zoom-in; }
.s-gal .pg img { display: block; width: 100%; aspect-ratio: 4/3; object-fit: cover; }
.s-gal .pg button:hover img { opacity: .85; }
.s-gal .fv { position: absolute; inset: 0; z-index: 2; display: grid; grid-template-rows: auto minmax(110px,1fr) auto; gap: 8px; padding: 9px 12px; overflow: auto; background: #16181d; color: #fff; }
.s-gal .tp { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; }
.s-gal .tp [role=status] { flex: 1; color: #c3c9d5; }
.s-gal .fv>img { width: 100%; height: 100%; min-height: 0; object-fit: contain; touch-action: pan-y; }
.s-gal .bt { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
.s-gal .fv button:focus-visible { outline-color: #fff; }
.s-gal .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-gal:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-gal[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-labelledby]').forEach(el => {
    for (const name of ['id', 'aria-labelledby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // keeps the Tab key in an open sheet, and lets Escape close it. live() says if the sheet was opened by a person; at rest the page stays free
  const holdKeys = (box, live, close) => { box.addEventListener('mousedown', e => { if (!e.target.closest('button,input,label,select')) e.preventDefault(); });
    box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); return close(); } if (e.key !== 'Tab' || !live()) return;
      const f = $$('button,input,select,a[href]', box).filter(x => !x.disabled && x.tabIndex >= 0 && x.getClientRects().length), i = f.indexOf(document.activeElement); if (i === (e.shiftKey ? 0 : f.length - 1)) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }); };

  // image gallery: small pictures, and a large view over the page that keeps its place
  (() => { const s = demo; const ul = $('ul', s), pg = $('.pg', s), fv = $('.fv', s), big = $('img', fv), way = () => getComputedStyle(fv).direction === 'rtl' ? -1 : 1; let at = 0, x0 = null;
    const tiles = [['Harbour', 'Blue and white quarter circles in a wave', '#e9eef2', '<path d="M0 0a20 20 0 0 1 20 20H0zM40 40a20 20 0 0 1-20-20h20z" fill="#27567d"/>'], ['Orchard', 'Green leaves that meet in the middle', '#f3efe2', '<path d="M0 20C0 9 9 0 20 0c0 11-9 20-20 20zM40 20c0 11-9 20-20 20 0-11 9-20 20-20z" fill="#4c6b3c"/>'], ['Brick lane', 'Red bricks in rows with light lines', '#e6d9cc', '<path d="M1 1h38v18H1zM-19 21h38v18h-38zM21 21h38v18H21z" fill="#a4513a"/>'], ['Night market', 'Yellow diamonds on a dark ground', '#22283a', '<path d="m20 6 14 14-14 14L6 20z" fill="#e0ab45"/><path d="M0-5 5 0 0 5-5 0zM40 35l5 5-5 5-5-5zM40-5l5 5-5 5-5-5zM0 35l5 5-5 5-5-5z" fill="#c8573f"/>'], ['Chess club', 'Grey and cream squares', '#efe9dc', '<path d="M0 0h20v20H0zM20 20h20v20H20z" fill="#6c7076"/>'], ['Rain', 'Thin slanted lines on pale grey', '#e8ebec', '<path d="M-10 30 30-10M10 50 50 10" stroke="#3f7480" stroke-width="5"/>']];
    const src = i => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240"><pattern id="p" width="40" height="40" patternUnits="userSpaceOnUse">${tiles[i][3]}</pattern><path fill="${tiles[i][2]}" d="M0 0h320v240H0z"/><path fill="url(#p)" d="M0 0h320v240H0z"/></svg>`);
    const show = i => { at = (i + tiles.length) % tiles.length; big.src = src(at); big.alt = tiles[at][1]; $('#gal-t', s).textContent = tiles[at][0]; $('.n', s).textContent = `${at + 1} of ${tiles.length}`; $('.tp .vh', s).textContent = `. ${tiles[at][0]}: ${tiles[at][1]}`; };
    const open = i => { show(i); fv.hidden = false; pg.inert = true; $('.cl', s).focus({ preventScroll: true }); }, close = () => { fv.hidden = true; pg.inert = false; $$('button', ul)[at].focus({ preventScroll: true }); };
    tiles.forEach(([n, a], i) => { const li = document.createElement('li'), b = document.createElement('button'), im = document.createElement('img'); b.type = 'button'; b.setAttribute('aria-label', `${n}: ${a}. Open large`); im.src = src(i); im.alt = ''; b.append(im); li.append(b); ul.append(li); b.addEventListener('click', () => open(i)); });
    $('.pv', s).addEventListener('click', () => show(at - 1)); $('.nx', s).addEventListener('click', () => show(at + 1)); $('.cl', s).addEventListener('click', close); holdKeys(fv, () => !fv.hidden, close);
    fv.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); show(at + d * way()); } }); big.addEventListener('pointerdown', e => { x0 = e.clientX; big.setPointerCapture(e.pointerId); }); big.addEventListener('pointerup', e => { const d = e.clientX - x0; if (x0 !== null && Math.abs(d) > 40) show(at + (d < 0 ? 1 : -1) * way()); x0 = null; });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s),
      get activeElement() { return root.activeElement || document.activeElement; },
      createElement: tag => document.createElement(tag)
    }
  ];
}

class KuiGallery extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-gallery')) customElements.define('kui-gallery', KuiGallery);
}
