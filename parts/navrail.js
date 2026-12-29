// Navigation rail, from kindofui: https://kindofui.suryapratik.dev/patterns/navrail
// SPDX-License-Identifier: MIT-0
// Use it as <kui-navrail></kui-navrail>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-rail" data-tabs="">
    <div class="rl"><button class="fb" aria-label="Compose">✎</button><button class="on" data-tab="m" aria-current="true"><i>✉︎</i>Mail</button><button data-tab="c" aria-current="false"><i>☷</i>Chat</button><button data-tab="s" aria-current="false"><i>◫</i>Spaces</button><button data-tab="v" aria-current="false"><i>◉</i>Meet</button></div>
    <div class="pn">
      <div data-panel="m"><h5>Inbox</h5><div class="it3"><b>Ravi Menon</b><span>Invoice for October</span></div><div class="it3"><b>Design team</b><span>Crit notes from Thursday</span></div><div class="it3"><b>Neha</b><span>Coffee on Friday?</span></div></div>
      <div data-panel="c" hidden=""><h5>Chat</h5><div class="it3"><b>Arjun</b><span>Pushed the fix 👍</span></div><div class="it3"><b>Zoya</b><span>Can you review my PR?</span></div></div>
      <div data-panel="s" hidden=""><h5>Spaces</h5><div class="it3"><b># launch</b><span>12 new messages</span></div><div class="it3"><b># research</b><span>3 new messages</span></div></div>
      <div data-panel="v" hidden=""><h5>Meet</h5><div class="it3"><b>Start a meeting</b><span>Get a link to share</span></div><div class="it3"><b>Join with a code</b><span>abc-defg-hij</span></div></div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-rail :where(button, h5, b, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-rail, .s-rail *, .s-rail *::before, .s-rail *::after { box-sizing: border-box; }
.s-rail { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-rail button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-rail { overflow-wrap: anywhere; background: #fef7ff; color: #1d1b20; display: grid; grid-template-columns: 76px 1fr; font: 11px Roboto,system-ui,sans-serif; }
.s-rail .rl { display: grid; align-content: start; justify-items: center; gap: 6px; padding: 8px 0; border-inline-end: 1px solid #ece6f0; }
.s-rail .fb { width: 44px; height: 44px; border-radius: 14px; border: 0; background: #ffd8e4; font-size: 18px; margin-bottom: 4px; color: #31111d; }
.s-rail .rl button[data-tab] { border: 0; background: none; display: grid; justify-items: center; gap: 3px; font-size: 11px; color: #49454f; }
.s-rail .rl button i { font-style: normal; width: 52px; height: 30px; border-radius: 15px; display: grid; place-items: center; font-size: 15px; }
.s-rail .rl button.on i { background: #e8def8; color: #1d192b; }
.s-rail .rl button.on { font-weight: 700; color: #1d1b20; }
.s-rail .pn { padding: 14px; min-width: 0; }
.s-rail .pn > div { display: grid; gap: 8px; }
.s-rail h5 { margin: 0; font-size: 18px; font-weight: 500; }
.s-rail .it3 { background: #fff; border-radius: 12px; padding: 8px 10px; display: grid; gap: 2px; }
.s-rail .it3 span { color: #666; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-rail:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  /* generic tabs: a click shows the panel. A group whose markup has role="tablist" also gets the W3C APG keyboard:
     one Tab stop on the selected tab, Left and Right Arrow wrap, Home and End, and a tab opens its panel as soon as it gets focus */
  [demo, ...$$('[data-tabs]')].forEach(g=>{
    const tabs=$$('[data-tab]',g),aria=!!$('[role=tablist]',g);
    const pick=(b,focus)=>{
      tabs.forEach(x=>{const on=x===b;x.classList.toggle('on',on);if(aria){x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1}else for(const a of['aria-pressed','aria-current'])if(x.hasAttribute(a))x.setAttribute(a,on)});
      $$('[data-panel]',g).forEach(p=>p.hidden=p.dataset.panel!==b.dataset.tab);
      if(focus)b.focus();
    };
    tabs.forEach(b=>b.addEventListener('click',()=>pick(b)));
    if(aria)g.addEventListener('keydown',e=>{
      const i=tabs.indexOf(e.target),n=tabs.length;if(i<0)return;
      const d=getComputedStyle(g).direction==='rtl'?n-1:1,j={ArrowRight:(i+d)%n,ArrowLeft:(i+n-d)%n,Home:0,End:n-1}[e.key];
      if(j===undefined)return;e.preventDefault();pick(tabs[j],true);
    });
  });
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s)
    }
  ];
}

class KuiNavrail extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-navrail')) customElements.define('kui-navrail', KuiNavrail);
}
