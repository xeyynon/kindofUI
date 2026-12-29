// Scrollytelling, from kindofui: https://kindofui.suryapratik.dev/patterns/scrolly
// SPDX-License-Identifier: MIT-0
// Use it as <kui-scrolly></kui-scrolly>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-scrolly">
    <div class="vis"><div class="dot" id="sc-dot">2015</div></div>
    <div class="steps" id="sc-steps" tabindex="0" role="region" aria-label="Story steps">
      <div class="step on" data-c="#38bdf8" data-s="70" data-l="2015">In 2015, the city had 40 km of metro line.</div>
      <div class="step" data-c="#a78bfa" data-s="100" data-l="2020">By 2020 it had doubled, and daily riders crossed one million.</div>
      <div class="step" data-c="#f472b6" data-s="130" data-l="2025">Today 160 km of track carry three million people a day.</div>
    </div>
    <span class="hint">scroll the right side →</span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* base styles the site gives every demo (scoped to this demo) */
.s-scrolly, .s-scrolly *, .s-scrolly *::before, .s-scrolly *::after { box-sizing: border-box; }
.s-scrolly { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-scrolly button { font: inherit; cursor: pointer; }
.stage.s-dark,.stage.s-aur,.stage.s-neon,.stage.s-pix,.stage.s-deco,.stage.s-scrolly,.stage.s-ff { --ring: #8aa2ff; }
.s-scrolly { display: grid; grid-template-columns: 1fr 1fr; background: #0f172a; color: #e2e8f0; }
.s-scrolly .vis { display: grid; place-items: center; border-inline-end: 1px solid #1e293b; }
.s-scrolly .dot { width: 70px; height: 70px; border-radius: 50%; background: #38bdf8; transition: all .5s; display: grid; place-items: center; font: 700 12px var(--mono); color: #0f172a; }
.s-scrolly .steps { overflow-y: auto; padding: 0 14px; }
.s-scrolly .steps:focus-visible { outline: 2px solid #8aa2ff; outline-offset: -6px; }
.s-scrolly .step { min-height: 200px; display: flex; align-items: center; font-size: 13px; color: #718199; transition: color .3s; }
.s-scrolly .step.on { color: #fff; }
.s-scrolly .step:first-child { min-height: 150px; }
.s-scrolly .step:last-child { min-height: 240px; }
.s-scrolly .hint { position: absolute; bottom: 8px; inset-inline-start: 0; width: 50%; text-align: center; font: 9.5px var(--mono); color: #718199; }
@media (prefers-reduced-motion:reduce) {
  .s-scrolly .dot,.s-scrolly .step { transition: none; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-scrolly:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-scrolly[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // scrollytelling
  const steps=$$('#sc-steps .step'),dot=$('#sc-dot'),box=$('#sc-steps');
  function upd(){
    const mid=box.getBoundingClientRect().top+box.clientHeight/2;let best=steps[0],d=1e9;
    steps.forEach(s=>{const r=s.getBoundingClientRect();const dd=Math.abs(r.top+r.height/2-mid);if(dd<d){d=dd;best=s}});
    steps.forEach(s=>s.classList.toggle('on',s===best));
    dot.style.background=best.dataset.c;dot.style.width=dot.style.height=best.dataset.s+'px';dot.textContent=best.dataset.l;
  }
  box.addEventListener('scroll',upd,{passive:true});
  if(getComputedStyle(box).direction==='rtl')$('.s-scrolly .hint').textContent='scroll the left side ←';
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

class KuiScrolly extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-scrolly')) customElements.define('kui-scrolly', KuiScrolly);
}
