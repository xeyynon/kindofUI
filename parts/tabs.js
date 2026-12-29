// Tabs & segmented control, from kindofui: https://kindofui.suryapratik.dev/patterns/tabs
// SPDX-License-Identifier: MIT-0
// Use it as <kui-tabs></kui-tabs>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-tabs">
    <span class="lbl">Underline tabs</span>
    <div data-tabs="">
      <div class="ul" role="tablist" aria-label="Product details"><button type="button" class="on" role="tab" id="tb-o" aria-selected="true" aria-controls="tb-po" data-tab="o">Overview</button><button type="button" role="tab" id="tb-s" aria-selected="false" aria-controls="tb-ps" tabindex="-1" data-tab="s">Specs</button><button type="button" role="tab" id="tb-r" aria-selected="false" aria-controls="tb-pr" tabindex="-1" data-tab="r">Reviews (214)</button></div>
      <p role="tabpanel" id="tb-po" aria-labelledby="tb-o" tabindex="0" data-panel="o" style="margin:10px 0 0">Noise-cancelling headphones with 40 hours of battery.</p>
      <p role="tabpanel" id="tb-ps" aria-labelledby="tb-s" tabindex="0" data-panel="s" hidden="" style="margin:10px 0 0">Bluetooth 5.3 · 250 g · USB‑C fast charge</p>
      <p role="tabpanel" id="tb-pr" aria-labelledby="tb-r" tabindex="0" data-panel="r" hidden="" style="margin:10px 0 0">★★★★½ "Best I've owned for the price."</p>
    </div>
    <span class="lbl">Segmented control</span>
    <div data-tabs="" style="display:grid;gap:8px">
      <div class="seg" role="group" aria-label="Period"><button type="button" aria-pressed="false" data-tab="d">Day</button><button type="button" class="on" aria-pressed="true" data-tab="w">Week</button><button type="button" aria-pressed="false" data-tab="m">Month</button></div>
      <span data-panel="d" hidden="">6,240 steps today</span><span data-panel="w">41,880 steps this week</span><span data-panel="m" hidden="">182,400 steps this month</span>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-tabs :where(button, p) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-tabs, .s-tabs *, .s-tabs *::before, .s-tabs *::after { box-sizing: border-box; }
.s-tabs { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-tabs button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-tabs { background: #fff; color: #1f2430; padding: 18px; display: grid; gap: 18px; align-content: start; font-size: 13px; }
.s-tabs .ul { display: flex; gap: 18px; border-bottom: 1px solid #e3e6ec; }
.s-tabs .ul button { border: 0; background: none; padding: 8px 0; color: #5f6672; border-bottom: 2px solid transparent; margin-bottom: -1px; }
.s-tabs .ul button.on { color: #3557e0; border-color: #3557e0; font-weight: 600; }
.s-tabs .seg { display: inline-flex; background: #eef0f4; border-radius: 9px; padding: 3px; gap: 2px; justify-self: start; }
.s-tabs .seg button { border: 0; background: none; padding: 5px 14px; border-radius: 7px; font-size: 12px; color: #555; }
.s-tabs .seg button.on { background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.15); color: #111; font-weight: 600; }
.s-tabs :focus-visible { outline-color: #3557e0; }
.s-tabs .lbl { font: 10px var(--mono); color: #6b7280; text-transform: uppercase; letter-spacing: .08em; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-tabs:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-tabs[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-controls], [aria-labelledby]').forEach(el => {
    for (const name of ['id', 'aria-controls', 'aria-labelledby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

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
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    }
  ];
}

class KuiTabs extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-tabs')) customElements.define('kui-tabs', KuiTabs);
}
