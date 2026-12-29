// Product tour, from kindofui: https://kindofui.suryapratik.dev/patterns/tour
// SPDX-License-Identifier: MIT-0
// Use it as <kui-tour></kui-tour>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-tour" id="tr-s">
    <div class="app"><div class="tb"><b>Boards</b><span data-t="1">Search</span><span data-t="2">Share</span></div><div class="bd"><span class="nw" data-t="0">+ New board</span><i></i><i></i><i></i></div></div>
    <div class="hole" aria-hidden="true"></div>
    <div class="tip" role="group" aria-label="Product tour"><small></small><b></b><p></p><div class="ft"><button type="button" class="skp">Skip</button><button type="button" class="bk">Back</button><button type="button" class="nx">Next</button></div></div>
    <p class="vh" role="status"></p>
    <button type="button" class="again" hidden="">Start the tour again</button>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-tour :where(button, p, b, i, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-tour, .s-tour *, .s-tour *::before, .s-tour *::after { box-sizing: border-box; }
.s-tour { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-tour button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-tour { background: #fff; color: #1f2430; font-size: 12px; }
.s-tour .app { position: absolute; inset: 0; }
.s-tour .tb { display: flex; align-items: center; gap: 8px; height: 46px; padding: 0 14px; border-bottom: 1px solid #e3e6ec; }
.s-tour .tb b { margin-right: auto; font-size: 14px; }
.s-tour .tb span,.s-tour .nw { border: 1px solid #c3c9d5; border-radius: 6px; padding: 5px 10px; background: #fff; }
.s-tour .bd { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 14px; }
.s-tour .nw,.s-tour .bd i { height: 84px; border-radius: 8px; }
.s-tour .nw { display: grid; place-items: center; font-weight: 600; }
.s-tour .bd i { background: #e8ecf3; }
.s-tour .hole { position: absolute; border-radius: 9px; box-shadow: 0 0 0 999px rgba(17,24,39,.62); transition: left .25s,top .25s,width .25s,height .25s; pointer-events: none; }
.s-tour .tip { position: absolute; width: 212px; padding: 12px 14px; border-radius: 10px; background: #fff; color: #1f2430; display: grid; gap: 3px; }
.s-tour .tip small { color: #5b6475; font-size: 11px; }
.s-tour .tip b { font-size: 14px; }
.s-tour .tip p { margin: 0; line-height: 1.45; }
.s-tour .ft { display: flex; gap: 6px; margin-top: 8px; }
.s-tour .ft button,.s-tour .again { height: 30px; border: 1px solid #c3c9d5; border-radius: 6px; padding: 0 11px; background: #fff; color: #1f2430; font: 600 12px var(--body); cursor: pointer; }
.s-tour .ft .skp { margin-right: auto; border-color: transparent; padding-inline: 0; }
.s-tour .ft .nx { background: #1f2430; border-color: #1f2430; color: #fff; }
.s-tour .again { position: absolute; right: 14px; bottom: 12px; }
.s-tour .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (prefers-reduced-motion:reduce) {
  .s-tour .hole { transition: none; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, ResizeObserver) {
document.querySelectorAll('.s-tour:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-tour[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  [demo, ...demo.querySelectorAll('[id]')].forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // product tour: a hole in a dark layer shows the part, the tip sits next to it; Skip and Escape always work
  (() => { const s = demo; const hole = $('.hole', s), tip = $('.tip', s), again = $('.again', s); let i = 0;
    const T = [['Make your first board', 'A board holds one project.'], ['Find anything', 'Search looks in every board.'], ['Work together', 'Share a board by link or email.']];
    const place = () => { if (tip.hidden || !s.offsetWidth) return; const t = $(`[data-t="${i}"]`, s), p = 4; let x = 0, y = 0; for (let e = t; e && e !== s; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
      Object.assign(hole.style, { left: x - p + 'px', top: y - p + 'px', width: t.offsetWidth + p * 2 + 'px', height: t.offsetHeight + p * 2 + 'px' });
      tip.style.left = Math.max(10, Math.min(s.clientWidth - tip.offsetWidth - 10, x)) + 'px'; tip.style.top = Math.min(s.clientHeight - tip.offsetHeight - 8, y + t.offsetHeight + 14) + 'px'; };
    const show=(n,say)=>{i=n;tip.hidden=hole.hidden=false;if(say)$('[role=status]',s).textContent=`${n+1} of ${T.length}. ${T[n][0]}. ${T[n][1]}`; again.hidden = true; $('small', tip).textContent = `${i + 1} of ${T.length}`; $('b', tip).textContent = T[i][0]; $('p', tip).textContent = T[i][1]; $('.bk', tip).hidden = !i; $('.nx', tip).textContent = i === T.length - 1 ? 'Done' : 'Next'; place(); };
    const end = () => { tip.hidden = hole.hidden = true; again.hidden = false; again.focus(); };
    $('.nx', tip).addEventListener('click', () => i === T.length - 1 ? end():show(i+1,true)); $('.bk', tip).addEventListener('click', () => { show(i-1,true);if(!i) $('.nx', tip).focus(); }); $('.skp', tip).addEventListener('click', end);
    tip.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); end(); } }); again.addEventListener('click', () => {show(0,true);$('.nx',tip).focus(); });
    new ResizeObserver(place).observe(s); show(0);
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const watchers = new Set(); signal.addEventListener('abort', () => watchers.forEach(w => w.disconnect()));
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    },
    function (run, options) { const w = new ResizeObserver(run, options); watchers.add(w); return w; }
  ];
}

class KuiTour extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-tour')) customElements.define('kui-tour', KuiTour);
}
