// Pixel art, from kindofui: https://kindofui.suryapratik.dev/patterns/pixel
// SPDX-License-Identifier: MIT-0
// Use it as <kui-pixel></kui-pixel>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-pix">
    <div class="hud"><span role="img" aria-label="2 of 3 lives"><i class="ht"></i><i class="ht"></i><i class="ht e"></i></span><span>◉ ×042</span></div>
    <b class="ttl">WORLD 1-2</b>
    <div class="menu"><button class="pb on">▶︎ CONTINUE</button><button class="pb">NEW GAME</button><button class="pb">OPTIONS</button></div><span class="vh" role="status"></span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* fonts used (all on Google Fonts): Press Start 2P */
/* the tag styles of your page do not change this demo */
.s-pix :where(button, b, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-pix, .s-pix *, .s-pix *::before, .s-pix *::after { box-sizing: border-box; }
.s-pix { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-pix button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.stage.s-dark,.stage.s-aur,.stage.s-neon,.stage.s-pix,.stage.s-deco,.stage.s-scrolly,.stage.s-ff { --ring: #8aa2ff; }
.s-pix { background: #1a1c2c; color: #f4f4f4; font: 9px/1.6 "Press Start 2P",monospace; padding: 16px; display: grid; grid-template-rows: auto 1fr auto; justify-items: center; gap: 10px; }
.s-pix .hud { display: flex; justify-content: space-between; align-items: center; width: 100%; color: #ffcd75; }
.s-pix .ht { display: inline-block; width: 21px; height: 18px; position: relative; margin-right: 4px; color: #e43b44; }
.s-pix .ht.e { color: #3b3f5c; }
.s-pix .ht::before { content: ""; position: absolute; left: 0; top: 0; width: 3px; height: 3px; box-shadow: 3px 0,6px 0,12px 0,15px 0,0 3px,3px 3px,6px 3px,9px 3px,12px 3px,15px 3px,18px 3px,0 6px,3px 6px,6px 6px,9px 6px,12px 6px,15px 6px,18px 6px,3px 9px,6px 9px,9px 9px,12px 9px,15px 9px,6px 12px,9px 12px,12px 12px,9px 15px; }
.s-pix .ttl { font-size: 18px; color: #73eff7; align-self: center; text-shadow: 3px 3px 0 #29366f; }
.s-pix .menu { display: grid; gap: 12px; justify-items: center; }
.s-pix .pb { font: inherit; color: #f4f4f4; background: #3b5dc9; border: 0; padding: 8px 12px; min-width: 150px; box-shadow: 0 3px #000,0 -3px #000,3px 0 #000,-3px 0 #000,inset -3px -3px 0 #29366f; }
.s-pix .pb.on { background: #38b764; color: #1a1c2c; box-shadow: 0 3px #000,0 -3px #000,3px 0 #000,-3px 0 #000,inset -3px -3px 0 #257179; }
.s-pix .pb:hover { background: #41a6f6; color: #1a1c2c; }
.s-pix .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.s-pix :focus-visible { outline: 2px solid #73eff7; outline-offset: 5px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-pix:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // Pixel art: the menu loads the saved game, starts a new one, or hides the coins
  (() => { const st = demo; const menu = $('.menu', st), [a, b, c] = $$('.pb', menu), hearts = $$('.ht', st), row = hearts[0].parentElement, coins = row.nextElementSibling, title = $('.ttl', st), say = $('.vh', st); let options = false, last = a;
    const names = () => { const L = options ? [coins.style.visibility ? 'SHOW COINS' : 'HIDE COINS', 'BACK'] : ['CONTINUE', 'NEW GAME', 'OPTIONS'], on = options ? a : last; [a, b, c].forEach((x, i) => { x.hidden = !L[i]; x.classList.toggle('on', x === on); x.textContent = (x === on ? '▶︎ ' : '') + (L[i] || ''); }); };
    const load = (world, lives, n) => { title.textContent = 'WORLD ' + world; hearts.forEach((h, i) => h.classList.toggle('e', i >= lives)); if (row.hasAttribute('aria-label')) row.setAttribute('aria-label', lives + ' of 3 lives'); coins.textContent = '◉ ×' + n; say.textContent = 'World ' + world + ', ' + lives + ' lives, ' + +n + ' coins'; };
    a.addEventListener('click', () => { if (options) { coins.style.visibility = coins.style.visibility ? '' : 'hidden'; say.textContent = coins.style.visibility ? 'Coins hidden' : 'Coins shown'; } else { last = a; load('1-2', 2, '042'); } names(); });
    b.addEventListener('click', () => { if (options) options = false; else { last = b; load('1-1', 3, '000'); } names(); });
    c.addEventListener('click', () => { options = true; names(); a.focus({ preventScroll: true }); });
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

class KuiPixel extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-pixel')) customElements.define('kui-pixel', KuiPixel);
}
