// Lazy loading (blur-up), from kindofui: https://kindofui.suryapratik.dev/patterns/lazyload
// SPDX-License-Identifier: MIT-0
// Use it as <kui-lazyload></kui-lazyload>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-lazy"><div class="scr" id="lz" tabindex="0" role="region" aria-label="Photo grid"></div><button class="rp" id="lz-r">Reset</button></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-lazy :where(button) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-lazy, .s-lazy *, .s-lazy *::before, .s-lazy *::after { box-sizing: border-box; }
.s-lazy { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-lazy button { font: inherit; cursor: pointer; }
.s-lazy { background: #fff; color: #1f2430; font-size: 11px; }
.s-lazy .scr { position: absolute; inset: 0; overflow-y: auto; padding: 12px; display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: max-content; gap: 8px; align-content: start; }
.s-lazy .im { aspect-ratio: 4/3; border-radius: 8px; background: #e5e7eb; position: relative; overflow: clip; max-width: 100%; display: grid; align-items: end; justify-items: start; padding: 5px 6px; }
.s-lazy .im::before { content: ""; position: absolute; inset: -12px; background: var(--bg2); filter: blur(12px); opacity: .45; transition: filter .6s,opacity .6s; }
.s-lazy .im.ld::before { filter: blur(0); opacity: 1; }
.s-lazy .scr:focus-visible { outline: 2px solid #1f2430; outline-offset: -6px; }
.s-lazy:has(.scr:focus-visible)::after { content: ""; position: absolute; inset: 4px; border: 2px solid #1f2430; box-shadow: inset 0 0 0 2px #fff; pointer-events: none; }
.s-lazy .im span { position: relative; max-width: 100%; overflow-wrap: anywhere; font: 10px var(--mono); color: #fff; background: rgba(0,0,0,.65); padding: 1px 5px; border-radius: 3px; }
.s-lazy .rp { position: absolute; right: 12px; bottom: 10px; border: 1px solid #d6dae1; background: #fff; border-radius: 6px; padding: 4px 10px; font-size: 11px; color: #1f2430; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-lazy, .s-lazy *, .s-lazy *::before, .s-lazy *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout, IntersectionObserver) {
document.querySelectorAll('.s-lazy:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-lazy[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); return el; };

  // lazy loading (blur-up)
  (() => { const s = $('#lz'); if (!s) return; let io;
    const g = ['#f6d365,#fda085', '#84fab0,#8fd3f4', '#a18cd1,#fbc2eb', '#fccb90,#d57eeb', '#e0c3fc,#8ec5fc', '#f093fb,#f5576c', '#4facfe,#00f2fe', '#43e97b,#38f9d7', '#fa709a,#fee140', '#30cfd0,#330867', '#ff9a9e,#fecfef', '#667eea,#764ba2'];
    const alt=['yellow to orange','green to light blue','purple to pink','orange to purple','lilac to blue','pink to red','blue to cyan','green to turquoise','pink to yellow','turquoise to dark purple','salmon to light pink','blue to purple'];
      const build=()=>{s.innerHTML=g.map((c,i)=>`<div class="im" role="img" aria-label="Colors from ${alt[i]}" style="--bg2:linear-gradient(135deg,${c})"><span>photo_${String(i + 1).padStart(2, '0')}.jpg</span></div>`).join(''); s.scrollTop = 0;
      if ('IntersectionObserver' in window) { io && io.disconnect(); io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { const t = en.target; io.unobserve(t); setTimeout(() => t.classList.add('ld'), 500 + Math.random() * 500); } }), { root: s }); $$('.im', s).forEach(x => io.observe(x)); }
      else $$('.im', s).forEach(x => x.classList.add('ld')); };
    build(); on('#lz-r', 'click', build);
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  const watchers = new Set(); signal.addEventListener('abort', () => watchers.forEach(w => w.disconnect()));
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; },
    function (run, options) { const w = new IntersectionObserver(run, options); watchers.add(w); return w; }
  ];
}

class KuiLazyload extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-lazyload')) customElements.define('kui-lazyload', KuiLazyload);
}
