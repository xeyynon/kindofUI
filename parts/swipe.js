// Gesture-based UI, from kindofui: https://kindofui.suryapratik.dev/patterns/swipe
// SPDX-License-Identifier: MIT-0
// Use it as <kui-swipe></kui-swipe>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-swipe">
    <span class="hint">drag a card left or right</span>
    <div class="deck" id="deck"></div>
    <div class="acts"><button id="sw-no" aria-label="Skip">✕</button><button id="sw-yes" aria-label="Like" style="color:#e11d48">♥︎</button></div>
    <span class="vh" role="status"></span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; --accent: #3557e0; }
/* fonts used (all on Google Fonts): Figtree, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-swipe :where(button, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-swipe, .s-swipe *, .s-swipe *::before, .s-swipe *::after { box-sizing: border-box; }
.s-swipe { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-swipe button { font: inherit; cursor: pointer; }
.stage.s-skeu,.stage.s-fs,.stage.s-swipe,.stage.s-voice,.stage.s-cb { --ring: var(--accent); }
.s-swipe { overflow-wrap: anywhere; background: linear-gradient(#fff1f2,#ffe4e6); display: grid; place-items: center; }
.s-swipe .deck { position: relative; width: 170px; height: 210px; }
.s-swipe .sc { position: absolute; inset: 0; border-radius: 16px; box-shadow: 0 8px 20px rgba(0,0,0,.18); display: flex; flex-direction: column; justify-content: safe flex-end; overflow: hidden auto; scrollbar-width: none; padding: 12px; color: #fff; font: 700 16px var(--body); touch-action: pan-y; -webkit-user-select: none; user-select: none; cursor: grab; transition: transform .3s; }
.s-swipe .sc small { font-weight: 500; font-size: 11px; opacity: .9; }
.s-swipe .sc.drag { transition: none; cursor: grabbing; }
.s-swipe .acts { direction: ltr; position: absolute; bottom: 10px; left: 0; right: 0; display: flex; justify-content: center; gap: 14px; }
.s-swipe .acts button { width: 38px; height: 38px; border-radius: 50%; border: 0; background: #fff; box-shadow: 0 3px 8px rgba(0,0,0,.15); font-size: 16px; }
.s-swipe .hint { position: absolute; top: 8px; left: 0; right: 0; text-align: center; font: 10px var(--mono); color: #9f1239; }
.s-swipe .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-swipe, .s-swipe *, .s-swipe *::before, .s-swipe *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-swipe:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-swipe[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // swipe deck
  const people=[['Ishita, 26','Loves trekking',"#f472b6,#be185d"],['Aarav, 28','Coffee and code',"#60a5fa,#1d4ed8"],['Zoya, 25','Painter',"#fbbf24,#ea580c"],['Vikram, 29','Plays the tabla',"#34d399,#047857"]];
  const deck=$('#deck');
  function fill(){deck.innerHTML='';people.slice().reverse().forEach(p=>{const c=document.createElement('div');c.className='sc';c.style.background=`linear-gradient(160deg,${p[2]})`;c.innerHTML=`${p[0]}<small>${p[1]}</small>`;deck.appendChild(c);drag(c)});front()}
  function front(){[...deck.children].forEach(c=>c.setAttribute('aria-hidden',c!==top()))}   // the cards under the top one are hidden
  function top(){return deck.lastElementChild}
  function fly(c,dir){if(c.dataset.gone)return;c.dataset.gone='';const next=c.previousElementSibling,name=x=>x.firstChild.data;$('.s-swipe [role=status]').textContent=`${dir>0?'Liked':'Skipped'} ${name(c)}. ${next?'Next: '+name(next)+', '+next.lastChild.textContent:'That was the last card. The first one comes again'}.`;c.style.transform=`translateX(${dir*260}px) rotate(${dir*25}deg)`;c.style.opacity='0';setTimeout(()=>{c.remove();front();if(!deck.children.length)setTimeout(fill,400)},300)}
  function drag(c){let x0=null,dx=0;
    c.addEventListener('pointerdown',e=>{if(c!==top())return;x0=e.clientX;c.classList.add('drag');c.setPointerCapture(e.pointerId)});
    c.addEventListener('pointermove',e=>{if(x0===null)return;dx=e.clientX-x0;c.style.transform=`translateX(${dx}px) rotate(${dx/12}deg)`});
    const end=()=>{if(x0===null)return;c.classList.remove('drag');x0=null;if(Math.abs(dx)>70)fly(c,Math.sign(dx));else c.style.transform='';dx=0};
    c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end)}

  /* the second click of a double click must not choose for the next card */ $('#sw-no').addEventListener('click',e=>{if(e.detail<2&&top())fly(top(),-1)});$('#sw-yes').addEventListener('click',e=>{if(e.detail<2&&top())fly(top(),1)});fill();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s),
      createElement: tag => document.createElement(tag)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiSwipe extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-swipe')) customElements.define('kui-swipe', KuiSwipe);
}
