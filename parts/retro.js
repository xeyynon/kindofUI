// Retro / Y2K / pixel, from kindofui: https://kindofui.suryapratik.dev/patterns/retro
// SPDX-License-Identifier: MIT-0
// Use it as <kui-retro></kui-retro>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-retro">
    <div class="win">
      <div class="tb"><span class="ti">Copying files…</span><span><b>_</b> <b>×</b></span></div>
      <div class="bd">
        <span>From 'C:\\MUSIC' to 'A:\\'</span>
        <div class="pb" role="progressbar" aria-label="Copying files" aria-valuemin="0" aria-valuemax="100" aria-valuenow="45"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
        <span>3 minutes remaining</span>
        <div class="btns"><button type="button">Cancel</button></div>
      </div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* fonts used (all on Google Fonts): VT323 */
/* the tag styles of your page do not change this demo */
.s-retro :where(button, b, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-retro, .s-retro *, .s-retro *::before, .s-retro *::after { box-sizing: border-box; }
.s-retro { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-retro button { font: inherit; cursor: pointer; }
.s-retro { background: #008080; padding: 16px; display: grid; place-items: center; font-family: "VT323",monospace; font-size: 18px; color: #000; }
.s-retro .win { width: min(100%,300px); background: #c0c0c0; border: 2px solid; border-color: #fff #404040 #404040 #fff; box-shadow: 1px 1px 0 #000; }
.s-retro .tb { background: linear-gradient(90deg,#000080,#1084d0); color: #fff; padding: 2px 4px; display: flex; justify-content: space-between; align-items: center; }
.s-retro .tb b { display: inline-grid; place-items: center; width: 1.28572em; height: 1.14286em; background: #c0c0c0; color: #000; border: 2px solid; border-color: #fff #404040 #404040 #fff; font-size: 14px; line-height: 1; }
.s-retro .bd { padding: 10px; display: grid; gap: 8px; }
.s-retro .pb { height: 18px; border: 2px solid; border-color: #404040 #fff #fff #404040; padding: 2px; display: flex; gap: 2px; }
.s-retro .pb i { width: 10px; background: #000080; }
.s-retro .btns { display: flex; justify-content: flex-end; gap: 8px; }
.s-retro .btns button { font: inherit; background: #c0c0c0; border: 2px solid; border-color: #fff #404040 #404040 #fff; padding: 0 14px; }
.s-retro .btns button:active { border-color: #404040 #fff #fff #404040; }
.s-retro .btns button { min-height: 24px; }
.s-retro .bd { grid-template-columns: minmax(0,1fr); }
.s-retro :focus-visible { outline: 2px solid #000; outline-offset: 2px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setInterval) {
document.querySelectorAll('.s-retro:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // Retro: Cancel stops the copy, and the same button starts it again
  (() => { const st = demo; const pb = $('.pb', st), b = $('.btns button', st), say = $('.bd > span:last-of-type', st), title = $('.ti', st), FULL = 22; let timer = 0, going = true; say.setAttribute('role', 'status');
    const fill = n => { while (pb.children.length > n) pb.lastElementChild.remove(); while (pb.children.length < n) pb.append(document.createElement('i')); if (pb.hasAttribute('aria-valuenow')) pb.setAttribute('aria-valuenow', Math.round(n / FULL * 100)); };
    const stop = (name, text) => { clearInterval(timer); going = false; title.textContent = name; say.textContent = text; b.textContent = 'Copy again'; };
    b.addEventListener('click', () => { if (going) { fill(0); return stop('Copy stopped', 'You stopped the copy.'); }
      going = true; fill(0); title.textContent = 'Copying files…'; say.textContent = 'Copying'; b.textContent = 'Cancel'; timer = setInterval(() => { if (!st.isConnected) return clearInterval(timer); fill(pb.children.length + 1); if (pb.children.length >= FULL) stop('Copy complete', 'All files are on A:\\'); }, 250); });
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

class KuiRetro extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-retro')) customElements.define('kui-retro', KuiRetro);
}
