// Gen Z maximalism / anti-design, from kindofui: https://kindofui.suryapratik.dev/patterns/genz
// SPDX-License-Identifier: MIT-0
// Use it as <kui-genz></kui-genz>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-genz">
    <div class="strip"><span>✦ FREE SHIPPING ✦ NO CAP ✦ FREE SHIPPING ✦ NO CAP ✦ FREE SHIPPING ✦ NO CAP ✦ FREE SHIPPING ✦ NO CAP ✦</span></div>
    <b class="t1">no thoughts,</b><i class="t2">just fits</i><span class="burst">NEW<br>DROP</span><span class="stk s1">★ 4.9 from 2k+</span><span class="stk s2">limited!!</span><span class="note">trust me lol</span><span class="got" role="status"></span><button class="cta">SHOP THE DROP</button>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --body: "Figtree",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, Figtree, JetBrains Mono, VT323, DM Serif Display, Caveat */
/* the tag styles of your page do not change this demo */
.s-genz :where(button, b, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-genz, .s-genz *, .s-genz *::before, .s-genz *::after { box-sizing: border-box; }
.s-genz { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-genz button { font: inherit; cursor: pointer; }
.s-genz { background: #c6ff00; color: #111; container-type: inline-size; }
.s-genz .strip { background: #111; color: #c6ff00; font: 700 11px var(--mono); padding: 5px 0; white-space: nowrap; overflow: hidden; }
.s-genz .strip span { display: inline-block; animation: mq 12s linear infinite; }
.s-genz .t1 { position: absolute; left: 18px; top: 46px; font: 800 34px/1 var(--display); transform: rotate(-4deg); }
.s-genz .t2 { position: absolute; left: 56px; top: 92px; font: 400 36px/1 "DM Serif Display",serif; font-style: italic; color: #f6339d; transform: rotate(3deg); }
.s-genz .burst { position: absolute; right: 18px; top: 40px; width: 80px; height: 80px; display: grid; place-items: center; text-align: center; background: #e1118c; color: #fff; font: 800 13px/1 var(--display); clip-path: polygon(50% 0,61% 15%,79% 8%,80% 27%,98% 32%,88% 50%,98% 68%,80% 73%,79% 92%,61% 85%,50% 100%,39% 85%,21% 92%,20% 73%,2% 68%,12% 50%,2% 32%,20% 27%,21% 8%,39% 15%); animation: spin 10s linear infinite; }
.s-genz .stk { position: absolute; padding: 5px 10px; border: 2px solid #111; font: 700 12px var(--body); border-radius: 999px; }
.s-genz .s1 { left: 20px; bottom: 60px; background: #7cc7ff; transform: rotate(-6deg); }
.s-genz .s2 { right: 28px; bottom: 96px; background: #fff; transform: rotate(8deg); font: 400 18px "VT323",monospace; }
.s-genz .note { position: absolute; left: 24px; bottom: 18px; font: 500 20px "Caveat",cursive; transform: rotate(-3deg); }
@container (max-width:300px) {
  .s-genz .t1 { left: 14px; font-size: 27px; }
  .s-genz .t2 { left: 46px; font-size: 30px; }
  .s-genz .burst { width: 62px; height: 62px; right: 10px; top: 52px; font-size: 11px; }
}
.s-genz .cta { position: absolute; right: 18px; bottom: 18px; border: 2px solid #111; background: #111; color: #c6ff00; font: 800 12px var(--mono); padding: 9px 12px; box-shadow: 4px 4px 0 #ff3ea5; }
@media (prefers-reduced-motion:reduce) {
  .s-genz .strip span,.s-genz .burst { animation: none; }
}
.s-genz .got:not(:empty) { position: absolute; left: 22px; top: 144px; padding: 4px 10px; background: #fff; border: 2px solid #111; color: #111; font: 800 15px/1.2 var(--display); transform: rotate(-5deg); }
.s-genz :focus-visible { outline: 2px solid #111; outline-offset: 6px; }
@keyframes spin {
  to{transform:rotate(1turn)}
}
@keyframes mq {
  to{transform:translateX(-50%)}
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-genz:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // Gen Z: the button slaps one more sticker on the page, and takes it off again
  (() => { const st = demo; const b = $('.cta', st), got = $('.got', st);
    b.addEventListener('click', () => { const on = !got.textContent; got.textContent = on ? 'it’s in the bag!!' : ''; b.textContent = on ? 'PUT IT BACK' : 'SHOP THE DROP'; });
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

class KuiGenz extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-genz')) customElements.define('kui-genz', KuiGenz);
}
