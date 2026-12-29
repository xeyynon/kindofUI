// Infinite scroll vs pagination, from kindofui: https://kindofui.suryapratik.dev/patterns/infinite
// SPDX-License-Identifier: MIT-0
// Use it as <kui-infinite></kui-infinite>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-inf">
    <div class="col"><span class="lbl">Infinite scroll</span><div class="feed" id="inf-feed" role="feed" aria-label="Notes"></div><span class="ld">↓ scroll for more</span></div>
    <div class="col"><span class="lbl">Pagination</span><div class="feed" id="pg-feed"></div><div class="pg" id="pg-btns"></div></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-inf :where(button) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-inf, .s-inf *, .s-inf *::before, .s-inf *::after { box-sizing: border-box; }
.s-inf { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-inf button { font: inherit; cursor: pointer; }
.s-inf { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; padding: 12px; background: #f3f4f7; font-size: 11px; color: #2b3040; }
.s-inf .col { display: grid; grid-template-rows: auto 1fr auto; gap: 6px; min-height: 0; }
.s-inf .lbl { font: 10px var(--mono); color: #6e6e6e; text-transform: uppercase; }
.s-inf .feed { overflow-y: auto; display: grid; gap: 5px; align-content: start; padding-inline-end: 2px; }
.s-inf .it { background: #fff; border: 1px solid #e3e6ec; border-radius: 6px; padding: 7px 8px; }
.s-inf .ld { text-align: center; color: #6e6e6e; padding: 4px; }
.s-inf .pg { display: flex; gap: 4px; justify-content: center; }
.s-inf .pg button { border: 1px solid #d6dae1; background: #fff; border-radius: 5px; min-width: 24px; height: 24px; font-size: 11px; }
.s-inf .pg button.on { background: #3557e0; color: #fff; border-color: #3557e0; }
.s-inf .it:focus-visible { outline: 2px solid #3557e0; outline-offset: -2px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-inf:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-inf[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // infinite + pagination
  const titles=['Morning standup notes','Hiring plan for Q1','Logo feedback round','Pricing page draft','Customer interview #12','Sprint retro','Bug: login timeout','Launch checklist','Holiday calendar','API rate limits','Design crit recap','Onboarding emails'];
  const feed=$('#inf-feed');let n=0;
  function more(k){for(let i=0;i<k&&n<60;i++,n++){const d=document.createElement('div');d.className='it';d.textContent=`#${n+1} ${titles[n%titles.length]}`;d.setAttribute('role','article');d.setAttribute('aria-label',d.textContent);d.setAttribute('aria-posinset',n+1);d.setAttribute('aria-setsize',60);d.tabIndex=n?-1:0;feed.appendChild(d)}}
  more(8);feed.addEventListener('scroll',()=>{if(feed.scrollTop+feed.clientHeight>feed.scrollHeight-20)more(5)},{passive:true});

  // keys of a feed: Page Down and Page Up go to the next and the previous item, Control+End leaves the list
  const toItem=d=>{if(!d||d.className!=='it')return;[...feed.children].forEach(x=>{x.tabIndex=x===d?0:-1});d.focus()};
  feed.addEventListener('focusin',e=>{if(e.target.tabIndex<0)toItem(e.target)});
  feed.addEventListener('keydown',e=>{const d=document.activeElement;if(e.key==='PageDown'){e.preventDefault();if(!d.nextElementSibling)more(5);toItem(d.nextElementSibling)}else if(e.key==='PageUp'){e.preventDefault();toItem(d.previousElementSibling)}else if(e.key==='End'&&e.ctrlKey){e.preventDefault();$('#pg-btns button').focus()}});
  const pf=$('#pg-feed'),pb=$('#pg-btns');let pgi=0;
  function rp(){pf.innerHTML=Array.from({length:5},(_,i)=>{const k=pgi*5+i;return `<div class="it">#${k+1} ${titles[k%titles.length]}</div>`}).join('');
    pb.innerHTML=['‹',1,2,3,'›'].map(x=>`<button class="${x===pgi+1?'on':''}"${x===pgi+1?' aria-current="page"':''} data-p="${x}"${x==='‹'?' aria-label="Previous page"':x==='›'?' aria-label="Next page"':''}>${x}</button>`).join('')}
  pb.addEventListener('click',e=>{const p=e.target.dataset.p;if(!p)return;pgi=p==='‹'?Math.max(0,pgi-1):p==='›'?Math.min(2,pgi+1):p-1;rp();pb.querySelector(`[data-p="${p}"]`).focus()});rp();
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

class KuiInfinite extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-infinite')) customElements.define('kui-infinite', KuiInfinite);
}
