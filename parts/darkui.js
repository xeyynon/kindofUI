// Dark UI, from kindofui: https://kindofui.suryapratik.dev/patterns/darkui
// SPDX-License-Identifier: MIT-0
// Use it as <kui-darkui></kui-darkui>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-dark">
    <div class="art"></div>
    <div>
      <div class="t">Midnight Drive</div><div class="a">Lofi Collective</div><span class="vh" role="status"></span>
      <div class="prog"><i></i></div><div class="time"><span>1:24</span><span>3:18</span></div>
      <div class="ctl"><button aria-label="Previous">⏮︎</button><button class="play" aria-label="Pause">❚❚</button><button aria-label="Next">⏭︎</button></div>
    </div>
    <div class="list"><span>Up next: Neon Rain <b>2:56</b></span><span>Slow Tide <b>4:02</b></span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Figtree, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-dark :where(button, b, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-dark, .s-dark *, .s-dark *::before, .s-dark *::after { box-sizing: border-box; }
.s-dark { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-dark button { font: inherit; cursor: pointer; }
.stage.s-dark,.stage.s-aur,.stage.s-neon,.stage.s-pix,.stage.s-deco,.stage.s-scrolly,.stage.s-ff { --ring: #8aa2ff; }
.s-dark { overflow-wrap: anywhere; background: #0c0e12; color: #e8eaf0; padding: 18px; display: grid; grid-template-columns: 110px minmax(0,1fr); gap: 16px; align-items: center; }
.s-dark .art { width: 110px; aspect-ratio: 1; max-width: 100%; border-radius: 12px; background: conic-gradient(from 210deg,#ff5f6d,#ffc371,#47cacc,#7f5af0,#ff5f6d); box-shadow: 0 10px 30px rgba(127,90,240,.35); }
.s-dark .t { font: 700 17px var(--body); }
.s-dark .a { color: #8b93a5; font-size: 12px; }
.s-dark .prog { height: 4px; background: #2a2e38; border-radius: 2px; margin: 14px 0 4px; }
.s-dark .prog i { display: block; height: 100%; width: 42%; background: #e8eaf0; border-radius: 2px; }
.s-dark .time { display: flex; justify-content: space-between; font: 11px var(--mono); color: #8b93a5; }
.s-dark .ctl { display: flex; gap: 18px; align-items: center; margin-top: 10px; }
.s-dark .ctl button { background: none; border: 0; color: #e8eaf0; font-size: 16px; }
.s-dark .ctl .play { width: 42px; height: 42px; border-radius: 50%; background: #e8eaf0; color: #0c0e12; }
.s-dark .list { grid-column: 1/-1; display: grid; gap: 6px; font-size: 12px; color: #8b93a5; border-top: 1px solid #20242d; padding-top: 10px; }
.s-dark .list span { display: flex; justify-content: space-between; }
.s-dark .ctl button { min-width: 24px; min-height: 24px; }
.s-dark .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.s-dark :focus-visible { outline: 2px solid #e8eaf0; outline-offset: 2px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setInterval) {
document.querySelectorAll('.s-dark:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // Dark UI: the player changes the track, stops and goes on; there is no sound
  (() => { const st = demo; const play = $('.play', st), [back, , next] = $$('.ctl button', st), bar = $('.prog i', st), [at, end] = $$('.time span', st), rows = $$('.list span', st), say = $('.vh', st);
    const LIST = [['Midnight Drive', 198], ['Neon Rain', 176], ['Slow Tide', 242]], clock = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); let i = 0, s = 84, on = true, timer = 0;
    const draw = () => { at.textContent = clock(s); end.textContent = clock(LIST[i][1]); bar.style.width = s / LIST[i][1] * 100 + '%'; };
    const run = () => { clearInterval(timer); if (on) timer = setInterval(() => { if (!st.isConnected) return clearInterval(timer); if (++s > LIST[i][1]) return go(1); draw(); }, 1000); };
    const go = step => { i = (i + step + 3) % 3; s = 0; $('.t', st).textContent = LIST[i][0]; rows.forEach((r, k) => { const [n, l] = LIST[(i + k + 1) % 3], b = document.createElement('b'); b.textContent = clock(l); r.replaceChildren((k ? '' : 'Up next: ') + n + ' ', b); }); say.textContent = LIST[i][0]; draw(); run(); };
    play.addEventListener('click', () => { on = !on; play.textContent = on ? '❚❚' : '▶︎'; play.setAttribute('aria-label', on ? 'Pause' : 'Play'); say.textContent = on ? 'Playing' : 'Paused at ' + clock(s); run(); });
    next.addEventListener('click', () => go(1)); back.addEventListener('click', () => go(s > 3 ? 0 : -1));   // like most players: first to the start of the track, then to the one before
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const intervals = new Set(); signal.addEventListener('abort', () => intervals.forEach(clearInterval));
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      createElement: tag => document.createElement(tag)
    },
    (...a) => { const id = signal.aborted ? 0 : setInterval(...a); intervals.add(id); return id; }
  ];
}

class KuiDarkui extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-darkui')) customElements.define('kui-darkui', KuiDarkui);
}
