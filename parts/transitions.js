// Page transitions, from kindofui: https://kindofui.suryapratik.dev/patterns/transitions
// SPDX-License-Identifier: MIT-0
// Use it as <kui-transitions></kui-transitions>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-pt">
    <div class="mode"><span>Transition:</span><button class="on" data-m="slide" aria-pressed="true">Slide</button><button data-m="fade" aria-pressed="false">Fade</button><button data-m="scale" aria-pressed="false">Zoom</button></div>
    <div class="vw"><div class="pg2 ls" id="pt-list"><button data-i="0"><i style="background:linear-gradient(135deg,#f6d365,#fda085)"></i>Goa</button><button data-i="1"><i style="background:linear-gradient(135deg,#84fab0,#8fd3f4)"></i>Munnar</button><button data-i="2"><i style="background:linear-gradient(135deg,#a18cd1,#fbc2eb)"></i>Jaipur</button></div><div class="pg2 det" id="pt-det" hidden=""><button class="bk" id="pt-bk">‹ Back</button><i id="pt-img"></i><h5 id="pt-tt" tabindex="-1">Goa</h5><span>3 nights · from ₹12,400</span></div></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-pt :where(button, h5, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-pt, .s-pt *, .s-pt *::before, .s-pt *::after { box-sizing: border-box; }
.s-pt { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-pt button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-pt { background: #f3f4f7; color: #1f2430; padding: 12px; display: grid; grid-template-rows: auto 1fr; gap: 8px; font-size: 12px; }
.s-pt .mode { display: flex; gap: 4px; align-items: center; flex-wrap: wrap; }
.s-pt .mode span { color: #666; margin-right: 4px; }
.s-pt .mode button { border: 1px solid #d6dae1; background: #fff; border-radius: 999px; padding: 3px 10px; font-size: 11px; color: #1f2430; }
.s-pt .mode button.on { background: #1f2430; color: #fff; border-color: #1f2430; }
.s-pt .vw { position: relative; overflow: hidden; background: #fff; border-radius: 10px; }
.s-pt .pg2 { position: absolute; inset: 0; padding: 10px; display: grid; gap: 8px; align-content: start; background: #fff; }
.s-pt .ls button { display: flex; gap: 10px; align-items: center; border: 1px solid #eef0f3; background: #fff; border-radius: 8px; padding: 6px; font-weight: 600; text-align: left; color: #1f2430; width: 100%; }
.s-pt .ls i { width: 40px; height: 30px; border-radius: 5px; flex: none; }
.s-pt .det i { display: block; height: 90px; border-radius: 8px; }
.s-pt .det h5 { margin: 0; font: 700 18px var(--display); }
.s-pt .det span { color: #666; }
.s-pt .bk { justify-self: start; border: 0; background: none; color: #3557e0; font-weight: 600; padding: 0; }
.s-pt .anim-slide { animation: ptin .35s cubic-bezier(.2,.8,.2,1); }
.s-pt .anim-back { animation: ptback .35s cubic-bezier(.2,.8,.2,1); }
.s-pt .anim-fade { animation: ptfade .3s ease; }
.s-pt .anim-scale { animation: ptzoom .3s cubic-bezier(.2,.8,.2,1); }
@media (prefers-reduced-motion:reduce) {
  .s-pt .pg2 { animation: none; }
}
@keyframes ptin {
  from{transform:translateX(100%)}
}
@keyframes ptback {
  from{transform:translateX(-100%)}
}
@keyframes ptfade {
  from{opacity:0}
}
@keyframes ptzoom {
  from{transform:scale(.85);opacity:0}
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-pt:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-pt[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); return el; };

  (() => { let mode = 'slide', at; const L = $('#pt-list'), D = $('#pt-det'); if (!L) return; const T = ['Goa', 'Munnar', 'Jaipur'], G = ['#f6d365,#fda085', '#84fab0,#8fd3f4', '#a18cd1,#fbc2eb'];
    const mb = $$('.s-pt .mode button'); mb.forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; mb.forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); }));
    const anim = (el, c) => { el.classList.remove('anim-slide', 'anim-back', 'anim-fade', 'anim-scale'); void el.offsetWidth; el.classList.add(c); };
    $$('#pt-list button').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.i; $('#pt-tt').textContent = T[i]; $('#pt-img').style.background = `linear-gradient(135deg,${G[i]})`; L.hidden = true; D.hidden = false; at = b; $('#pt-tt').focus({ preventScroll: true }); anim(D, 'anim-' + mode); }));
    on('#pt-bk', 'click', () => { D.hidden = true; L.hidden = false; if (at) at.focus({ preventScroll: true }); anim(L, mode === 'slide' ? 'anim-back' : 'anim-' + mode); });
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

class KuiTransitions extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-transitions')) customElements.define('kui-transitions', KuiTransitions);
}
