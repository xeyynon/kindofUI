// Window splitter, from kindofui: https://kindofui.suryapratik.dev/patterns/splitter
// SPDX-License-Identifier: MIT-0
// Use it as <kui-splitter></kui-splitter>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-spl">
    <div class="tb" role="group" aria-label="Width of the chapter list"><button type="button" data-w="0">Hide</button><button type="button" data-w="25">Narrow</button><button type="button" data-w="40">Medium</button><button type="button" data-w="60">Wide</button></div>
    <div class="ps">
      <div class="a" id="spl-a" tabindex="0" role="region" aria-labelledby="spl-t"><b id="spl-t">Chapters</b><ul><li>1. The river in winter</li><li aria-current="true">2. A boat with no name</li><li>3. Two letters from Kochi</li><li>4. The flood</li></ul></div>
      <div class="bar" role="separator" aria-orientation="vertical" tabindex="0" aria-labelledby="spl-t" aria-controls="spl-a" aria-valuemin="0" aria-valuemax="70" aria-valuenow="40"></div>
      <div class="z" tabindex="0" role="region" aria-label="Chapter 2"><b>2. A boat with no name</b><p>The boat lay under the mango tree for three summers. My uncle painted it each April and never put it in the water.</p><p>“It needs a name first,” he said, when we asked him.</p></div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-spl :where(button, p, ul, li, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-spl, .s-spl *, .s-spl *::before, .s-spl *::after { box-sizing: border-box; }
.s-spl { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-spl button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-lbd,.s-bsh,.s-ash,.s-ban,.s-pq,.s-spl,.s-spsh,.s-anc,.s-cvw,.s-onep { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
.s-lbd button,.s-bsh .op,.s-bsh .cl,.s-spl .tb button,.s-spsh button,.s-ban .f button,.s-ban .nt { border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: #1f2430; font: 600 12.5px var(--body); min-height: 32px; padding: 3px 11px; cursor: pointer; }
.s-lbd button:hover,.s-bsh .op:hover,.s-bsh .cl:hover,.s-spl .tb button:hover,.s-spsh button:hover,.s-ban .f button:hover,.s-ban .nt:hover { background: #eef1f6; }
.s-spl { display: grid; grid-template-rows: auto 1fr; }
.s-spl .tb { display: flex; flex-wrap: wrap; gap: 6px; padding: 9px 12px; border-bottom: 1px solid #d6dae1; }
.s-spl .tb button { min-height: 28px; padding: 2px 9px; font-weight: 500; }
.s-spl .tb [aria-pressed="true"] { background: #1f2430; border-color: #1f2430; color: #fff; }
.s-spl .ps { display: grid; grid-template-columns: minmax(0,var(--w,40%)) 11px minmax(0,1fr); height: 238px; }
.s-spl .a { min-width: 0; overflow: auto; padding: 10px; background: #f6f7f9; }
.s-spl .ps:has(.a[hidden]) { grid-template-columns: 11px minmax(0,1fr); }
.s-spl .a ul { list-style: none; margin: 6px 0 0; padding: 0; display: grid; gap: 7px; }
.s-spl .a [aria-current] { font-weight: 600; }
.s-spl .bar { position: relative; background: #d6dae1; cursor: col-resize; touch-action: none; }
.s-spl .bar::before { content: ""; position: absolute; left: 4px; top: calc(50% - 13px); width: 3px; height: 26px; border-radius: 2px; background: #5b6475; }
.s-spl .bar:hover { background: #c3c9d5; }
.s-spl .bar:focus-visible { background: #3557e0; outline-offset: 0; }
.s-spl .bar:focus-visible::before { background: #fff; }
.s-spl .z { min-width: 0; overflow: auto; padding: 10px 14px; line-height: 1.55; }
.s-spl .a:focus-visible,.s-spl .z:focus-visible { outline-offset: -3px; }
.s-spl .z p { margin: 7px 0 0; }
.s-spl .tb [aria-pressed="true"]:hover { background: #1f2430; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-spl:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-spl[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-labelledby], [aria-controls]').forEach(el => {
    for (const name of ['id', 'aria-labelledby', 'aria-controls']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // window splitter: the bar holds the width of the first part in percent; arrows, Home, End and Enter as in the W3C pattern
  (() => { const s = demo; const bar = $('.bar', s), ps = $('.ps', s), a = $('.a', s), pre = $$('.tb button', s), rtl = () => getComputedStyle(ps).direction === 'rtl'; let now = 40, last = 40;
    const set = n => { now = n < 5 ? 0 : Math.max(10, Math.min(70, Math.round(n))); if (now) last = now; ps.style.setProperty('--w', now + '%'); a.hidden = !now; bar.setAttribute('aria-valuenow', now); bar.setAttribute('aria-valuetext', now ? now + ' percent' : 'Closed'); pre.forEach(b => b.setAttribute('aria-pressed', +b.dataset.w === now)); };
    pre.forEach(b => b.addEventListener('click', () => set(+b.dataset.w)));
    bar.addEventListener('keydown', e => { const n = { ArrowLeft: now <= 10 ? 0 : now - 5, ArrowRight: now ? now + 5 : 10, Home: 0, End: 70, Enter: now ? 0 : last }[rtl() && { ArrowLeft: 'ArrowRight', ArrowRight: 'ArrowLeft' }[e.key] || e.key]; if (n === undefined) return; e.preventDefault(); set(n); });
    bar.addEventListener('pointerdown', e => { if (e.button) return; bar.setPointerCapture(e.pointerId); bar.focus(); e.preventDefault(); });
    bar.addEventListener('pointermove', e => { if (!bar.hasPointerCapture(e.pointerId)) return; const r = ps.getBoundingClientRect(); set(((rtl() ? r.right - e.clientX : e.clientX - r.left) - 5) / r.width * 100); }); set(40);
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

class KuiSplitter extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-splitter')) customElements.define('kui-splitter', KuiSplitter);
}
