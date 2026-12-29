// Art Deco, from kindofui: https://kindofui.suryapratik.dev/patterns/artdeco
// SPDX-License-Identifier: MIT-0
// Use it as <kui-artdeco></kui-artdeco>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-deco"><span class="fan"></span><div class="box"><small>EST. 1928</small><h4>THE GRAND</h4><span class="say" role="status">BALLROOM · BAR · SUPPER CLUB</span><div class="tm" role="group" aria-label="Time" hidden=""><button type="button">7 PM</button><button type="button">8 PM</button><button type="button">9 PM</button></div><button type="button" class="go">RESERVE A TABLE</button></div></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree, Poiret One */
/* the tag styles of your page do not change this demo */
.s-deco :where(button, h4, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-deco, .s-deco *, .s-deco *::before, .s-deco *::after { box-sizing: border-box; }
.s-deco { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-deco button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.stage.s-dark,.stage.s-aur,.stage.s-neon,.stage.s-pix,.stage.s-deco,.stage.s-scrolly,.stage.s-ff { --ring: #8aa2ff; }
.s-aur,.s-deco,.s-neon,.s-vap,.s-kin { overflow: hidden; }
.s-deco { background: #0f1b2d; color: #d4af37; display: grid; place-items: center; text-align: center; }
.s-deco .fan { position: absolute; left: 50%; bottom: -170px; width: 400px; height: 400px; margin-left: -200px; border-radius: 50%; background: repeating-conic-gradient(rgba(212,175,55,.45) 0 1.5deg,transparent 1.5deg 10deg); -webkit-mask: radial-gradient(circle,transparent 0 30%,#000 30.5% 70%,transparent 70.5%); mask: radial-gradient(circle,transparent 0 30%,#000 30.5% 70%,transparent 70.5%); }
.s-deco .box { position: relative; background: #0f1b2d; border: 2px solid #d4af37; outline: 1px solid #d4af37; outline-offset: 5px; padding: 16px 24px; display: grid; gap: 6px; justify-items: center; }
.s-deco h4 { margin: 0; font: 400 32px/1 "Poiret One",Georgia,serif; letter-spacing: min(.22em,.44rem); }
.s-deco .box small,.s-deco .box span { font: 500 10px var(--body); letter-spacing: .3em; }
.s-deco button { margin-top: 6px; background: #d4af37; color: #0f1b2d; border: 0; padding: 7px 14px; font: 700 10px var(--body); letter-spacing: .2em; }
.s-deco .tm { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-top: 6px; }
.s-deco .box { grid-template-columns: minmax(0,1fr); }
.s-deco .box button { min-height: 26px; }
.s-deco .tm button { margin: 0; background: #0f1b2d; color: #d4af37; border: 1px solid #d4af37; letter-spacing: .1em; }
.s-deco :focus-visible { outline: 2px solid #f0d98a; outline-offset: 3px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-deco:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // Art Deco: choose a time, and the card keeps it
  (() => { const st = demo; const go = $('.go', st), tm = $('.tm', st), say = $('.say', st);
    go.addEventListener('click', () => { tm.hidden = false; go.hidden = true; say.textContent = 'CHOOSE A TIME FOR TONIGHT'; $('button', tm).focus({ preventScroll: true }); });
    $$('button', tm).forEach(b => b.addEventListener('click', () => { tm.hidden = true; go.hidden = false; go.textContent = 'CHANGE THE TIME'; say.textContent = 'YOUR TABLE IS AT ' + b.textContent; go.focus({ preventScroll: true }); }));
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

class KuiArtdeco extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-artdeco')) customElements.define('kui-artdeco', KuiArtdeco);
}
