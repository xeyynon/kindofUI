// Bottom tab bar, from kindofui: https://kindofui.suryapratik.dev/patterns/tabbar
// SPDX-License-Identifier: MIT-0
// Use it as <kui-tabbar></kui-tabbar>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-tabbar center">
    <div class="phone" data-tabs="">
      <div class="scr" data-panel="home"><h5>Home</h5><div style="height:90px;border-radius:8px;background:linear-gradient(135deg,#f58529,#dd2a7b,#8134af)"></div><div class="ln" style="width:70%"></div></div>
      <div class="scr" data-panel="search" hidden=""><h5>Search</h5><div style="border:1px solid #ddd;border-radius:8px;padding:6px;color:#999">Search</div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:3px"><div style="aspect-ratio:1;background:#fbcfe8"></div><div style="aspect-ratio:1;background:#bfdbfe"></div><div style="aspect-ratio:1;background:#bbf7d0"></div><div style="aspect-ratio:1;background:#fde68a"></div><div style="aspect-ratio:1;background:#ddd6fe"></div><div style="aspect-ratio:1;background:#fecaca"></div></div></div>
      <div class="scr" data-panel="add" hidden=""><h5>New post</h5><div style="height:110px;border:2px dashed #ccc;border-radius:8px;display:grid;place-items:center;color:#999">Add photo</div></div>
      <div class="scr" data-panel="likes" hidden=""><h5>Activity</h5><span>Priya liked your photo</span><span>Arjun followed you</span></div>
      <div class="scr" data-panel="me" hidden=""><h5>Profile</h5><div style="width:50px;height:50px;border-radius:50%;background:#ddd"></div><span>128 posts · 2.4k followers</span></div>
      <div class="tb">
        <button class="on" data-tab="home" aria-current="true"><span>⌂</span>Home</button><button data-tab="search" aria-current="false"><span>⌕</span>Search</button><button data-tab="add" aria-current="false"><span>＋</span>Post</button><button data-tab="likes" aria-current="false"><span>♡</span>Activity</button><button data-tab="me" aria-current="false"><span>◯</span>Profile</button>
      </div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-tabbar :where(button, h5) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-tabbar, .s-tabbar *, .s-tabbar *::before, .s-tabbar *::after { box-sizing: border-box; }
.s-tabbar { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-tabbar button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.center { display: grid; place-items: center; }
.phone { width: 172px; height: 262px; border-radius: 26px; border: 6px solid #1b1d22; background: #fff; position: relative; overflow: hidden; color: #1b1d22; font-size: 11px; }
.ln { height: 6px; border-radius: 3px; background: #d6dbe4; }
.s-tabbar { background: #e9ecf1; }
.s-tabbar .scr { padding: 10px; display: grid; gap: 8px; }
.s-tabbar .scr h5 { margin: 0; font: 700 15px var(--display); }
.s-tabbar .tb { position: absolute; bottom: 0; left: 0; right: 0; display: flex; flex-wrap: wrap; border-top: 1px solid #e5e7eb; background: #fff; padding: 5px 0 7px; }
.s-tabbar .tb button { flex: 1; min-width: min-content; padding: 0 1px; border: 0; background: none; display: grid; justify-items: center; gap: 1px; font-size: 9px; color: #6b7280; }
.s-tabbar .tb button span { font-size: 16px; line-height: 1; }
.s-tabbar .tb button.on { color: #dd2c69; }
.s-tabbar .tb button:focus-visible { outline: 2px solid #3557e0; outline-offset: -2px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-tabbar:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  /* generic tabs: a click shows the panel. A group whose markup has role="tablist" also gets the W3C APG keyboard:
     one Tab stop on the selected tab, Left and Right Arrow wrap, Home and End, and a tab opens its panel as soon as it gets focus */
  $$('[data-tabs]').forEach(g=>{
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

class KuiTabbar extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-tabbar')) customElements.define('kui-tabbar', KuiTabbar);
}
