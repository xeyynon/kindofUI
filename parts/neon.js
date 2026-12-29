// Cyberpunk / synthwave neon, from kindofui: https://kindofui.suryapratik.dev/patterns/neon
// SPDX-License-Identifier: MIT-0
// Use it as <kui-neon></kui-neon>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-neon">
    <span class="sun"></span><span class="floor"></span>
    <div class="in"><h4>NIGHT CITY</h4><button type="button">ENTER</button><p class="say" role="status"></p></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --body: "Figtree",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, Figtree, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-neon :where(button, h4, p) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-neon, .s-neon *, .s-neon *::before, .s-neon *::after { box-sizing: border-box; }
.s-neon { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-neon button { font: inherit; cursor: pointer; }
.stage.s-dark,.stage.s-aur,.stage.s-neon,.stage.s-pix,.stage.s-deco,.stage.s-scrolly,.stage.s-ff { --ring: #8aa2ff; }
.s-aur,.s-deco,.s-neon,.s-vap,.s-kin { overflow: hidden; }
.s-neon { background: #08000f; color: #fff; display: grid; place-items: center; text-align: center; font-family: var(--display); }
.s-neon .floor { position: absolute; left: -50%; right: -50%; bottom: -40px; height: 150px; background-image: linear-gradient(#ff2bd6 1px,transparent 1px),linear-gradient(90deg,#ff2bd6 1px,transparent 1px); background-size: 30px 30px; transform: perspective(200px) rotateX(60deg); opacity: .55; }
.s-neon .sun { position: absolute; width: 140px; height: 140px; border-radius: 50%; top: 46px; background: linear-gradient(#ffe259,#ff2bd6); opacity: .85; -webkit-mask: repeating-linear-gradient(#000 0 10px,transparent 10px 14px); mask: repeating-linear-gradient(#000 0 10px,transparent 10px 14px); }
.s-neon .in { position: relative; display: grid; gap: 10px; justify-items: center; margin-top: -30px; }
.s-neon h4 { margin: 0; font-size: 34px; font-weight: 800; letter-spacing: .08em; color: #e8fdff; text-shadow: 0 0 2px #08000f,0 0 3px #08000f,0 0 4px #08000f,0 0 10px #00f0ff,0 0 20px #00f0ff,0 0 36px #00a2ff; }
.s-neon button { background: #08000f; color: #ff7ae9; border: 2px solid #ff2bd6; padding: 7px 18px; border-radius: 4px; font: 700 12px var(--mono); letter-spacing: .15em; box-shadow: 0 0 12px #ff2bd6,inset 0 0 10px #ff2bd6; text-shadow: 0 0 6px #ff2bd6; }
.s-neon .say { margin: 0; }
.s-neon .say:empty { position: absolute; }
.s-neon .say:not(:empty) { font: 600 13px/1.4 var(--body); color: #e8fdff; background: #08000f; padding: 4px 10px; }
.s-neon.in2 .sun { transform: translateY(56px); }
.s-neon.in2 .floor { animation: neon-road 1.2s linear infinite; }
@media (prefers-reduced-motion:reduce) {
  .s-neon.in2 .floor { animation: none; }
}
.s-neon :focus-visible { outline: 2px solid #e8fdff; outline-offset: 4px; }
@keyframes neon-road {
  to{background-position:0 30px}
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-neon:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // Neon: ENTER starts the road, EXIT stops it
  (() => { const st = demo; const b = $('button', st), say = $('.say', st);
    b.addEventListener('click', () => { const on = st.classList.toggle('in2'); b.textContent = on ? 'EXIT' : 'ENTER'; say.textContent = on ? 'The sun is down. The road is open.' : ''; });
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

class KuiNeon extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-neon')) customElements.define('kui-neon', KuiNeon);
}
