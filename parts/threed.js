// 3D / hyperrealism, from kindofui: https://kindofui.suryapratik.dev/patterns/threed
// SPDX-License-Identifier: MIT-0
// Use it as <kui-threed></kui-threed>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-3d"><div class="cd"><span class="chip"></span><span class="num">4821 •••• •••• 0926</span><span class="nm">PRIYA MENON <em>09/29</em></span></div><span class="hint3">move your pointer over the card</span></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-3d :where(em) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-3d, .s-3d *, .s-3d *::before, .s-3d *::after { box-sizing: border-box; }
.s-3d { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-3d button { font: inherit; cursor: pointer; }
.s-3d { background: radial-gradient(circle at 50% 30%,#2b2f45,#0d0f18); display: grid; grid-template-rows: 1fr max-content; place-items: safe center; padding: 45px 0 12px; perspective: 700px; color: #fff; }
.s-3d .cd { gap: 8px; overflow-wrap: anywhere; width: 220px; min-height: 138px; border-radius: 16px; padding: 16px; display: flex; flex-direction: column; justify-content: space-between; background: linear-gradient(135deg,#ffd194,#d1913c 55%,#8a5a19); color: #3b2508; font: 600 12px var(--mono); transform: rotateX(14deg) rotateY(-20deg); transform-style: preserve-3d; transition: transform .15s; box-shadow: 0 30px 40px rgba(0,0,0,.5); position: relative; }
.s-3d .cd::after { content: ""; position: absolute; inset: 0; border-radius: 16px; background: linear-gradient(115deg,transparent 35%,rgba(255,255,255,.5) 48%,transparent 62%); background-size: 250% 100%; background-position: var(--gx,40%) 0; pointer-events: none; }
.s-3d .chip { width: 36px; height: 27px; border-radius: 5px; background: linear-gradient(135deg,#fef3c7,#b8860b); transform: translateZ(30px); }
.s-3d .num { transform: translateZ(24px); font-size: 13px; letter-spacing: .06em; }
.s-3d .nm { display: flex; flex-wrap: wrap; justify-content: space-between; transform: translateZ(18px); font-size: 10px; }
.s-3d em { font-style: normal; white-space: nowrap; }
.s-3d .hint3 { margin-top: 2em; text-align: center; font: 10px var(--mono); color: #8b93a5; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-3d, .s-3d *, .s-3d *::before, .s-3d *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-3d:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // 3D card tilt
  (() => { const st = demo, cd = $('.s-3d .cd'), calm = matchMedia('(prefers-reduced-motion:reduce)');
    st.addEventListener('pointermove', e => { if (calm.matches) return; const r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      cd.style.transform = `rotateX(${(-y * 34).toFixed(1)}deg) rotateY(${(x * 40).toFixed(1)}deg)`; cd.style.setProperty('--gx', ((x + .5) * 100).toFixed(0) + '%'); });
    st.addEventListener('pointerleave', () => { cd.style.transform = ''; cd.style.removeProperty('--gx'); });
  })();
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

class KuiThreed extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-threed')) customElements.define('kui-threed', KuiThreed);
}
