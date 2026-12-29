// Reserve space (no layout shift), from kindofui: https://kindofui.suryapratik.dev/patterns/reserve
// SPDX-License-Identifier: MIT-0
// Use it as <kui-reserve></kui-reserve>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "Space reserved". "Nothing reserved" shows the mistake: do not copy it. -->
<div class="stage s-rsv">
    <div class="two">
      <div><span class="cap">Nothing reserved<small>the banner pushes the page</small></span><div class="ph" data-k="no"><div class="slot"></div><button class="opt buy" type="button">Buy again</button><button class="opt" type="button">Cancel order</button><span class="tap" aria-hidden="true"></span></div><p class="res"></p></div>
      <div><span class="cap">Space reserved<small>a slot waits for the banner</small></span><div class="ph" data-k="yes"><div class="slot keep"></div><button class="opt buy" type="button">Buy again</button><button class="opt" type="button">Cancel order</button><span class="tap" aria-hidden="true"></span></div><p class="res"></p></div>
    </div>
    <div class="bar"><button class="act" type="button">Load the page</button></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-rsv :where(button, p, b, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-rsv, .s-rsv *, .s-rsv *::before, .s-rsv *::after { box-sizing: border-box; }
.s-rsv { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-rsv button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-dly,.s-rsv,.s-esum,.s-lbl,.s-pwd,.s-dbl,.s-deb,.s-inl,.s-fcs,.s-back { background: #fff; color: #1f2430; font-size: 12px; padding: 12px 14px; }
.s-dly .two,.s-rsv .two,.s-dbl .two,.s-deb .two,.s-inl .two { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 10px; }
.s-dly .cap,.s-rsv .cap,.s-dbl .cap,.s-deb .cap,.s-inl .cap { font: 600 11px/1.3 var(--body); color: #1f2430; }
.s-dly .cap small,.s-rsv .cap small,.s-dbl .cap small,.s-deb .cap small,.s-inl .cap small { display: block; font-weight: 400; color: #5f6672; }
.s-dly .act,.s-rsv .act,.s-esum .act,.s-lbl .act,.s-pwd .act,.s-dbl .act,.s-inl .act,.s-fcs .act,.s-back .act { border: 1px solid #1f2430; background: #1f2430; color: #fff; border-radius: 6px; padding: 6px 12px; font: 600 12px var(--body); }
.s-dly .ghost,.s-rsv .ghost,.s-fcs .ghost,.s-back .ghost { border: 1px solid #c9ced8; background: #fff; color: #1f2430; border-radius: 6px; padding: 5px 10px; font: 600 11px var(--body); }
.s-rsv { display: grid; grid-template-rows: 1fr auto; gap: 8px; }
.s-rsv .ph { position: relative; border: 1px solid #e3e6ec; border-radius: 10px; padding: 8px; display: grid; align-content: start; gap: 6px; overflow: clip; min-height: 136px; }
.s-rsv .slot { height: 0; border-radius: 6px; overflow: hidden; }
.s-rsv .slot.keep { height: auto; min-height: 34px; background: #eef0f3; }
.s-rsv .ban { min-height: 34px; border-radius: 6px; background: #1f2430; color: #fff; display: grid; place-items: center; font: 600 11px var(--body); }
.s-rsv .opt { min-height: 34px; border: 1px solid #c9ced8; background: #fff; border-radius: 6px; padding: 0 8px; text-align: left; font: 600 11.5px var(--body); color: #1f2430; }
.s-rsv .opt.buy { border-color: #1f2430; }
.s-rsv .tap { position: absolute; left: 50%; width: 18px; height: 18px; margin: -9px 0 0 -9px; border-radius: 50%; border: 2px solid #c2352b; background: rgba(194,53,43,.15); pointer-events: none; }
.s-rsv .res { margin: 5px 0 0; font-size: 11px; line-height: 1.35; color: #5f6672; min-height: 30px; }
.s-rsv .res b { color: #1f2430; }
.s-rsv .bar { display: flex; justify-content: flex-end; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-rsv:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // reserve space: a banner arrives late; a tap aimed at Cancel lands wherever the page has moved to
  (() => {
    const st = demo;
    const go = $('.act', st), phones = $$('.ph', st);
    const target = ph => $$('.opt', ph)[1];
    const reset = ph => { const sl = $('.slot', ph); sl.innerHTML = ''; sl.style.height = ''; $('.tap', ph).style.top = (target(ph).offsetTop + 17) + 'px'; $('.tap', ph).hidden = true; ph.nextElementSibling.textContent = ''; };
    phones.forEach(reset);
    go.addEventListener('click', () => {
      if (go.hasAttribute('aria-disabled')) return; go.setAttribute('aria-disabled', 'true'); phones.forEach(reset);
      phones.forEach(ph => { const y0 = target(ph).offsetTop, tap = $('.tap', ph); tap.style.top = (y0 + 17) + 'px';
        setTimeout(() => { const sl = $('.slot', ph); sl.innerHTML = '<div class="ban">Free delivery this week</div>'; if (!sl.classList.contains('keep')) sl.style.height = '34px'; }, 900);
        setTimeout(() => { tap.hidden = false; const r = tap.getBoundingClientRect(), hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2), b = hit && hit.closest('.opt'), moved = target(ph).offsetTop - y0;
          ph.nextElementSibling.innerHTML = `Aimed at Cancel order, tapped: <b>${b ? b.textContent : 'the banner'}</b>. Page moved ${moved} px.`; go.removeAttribute('aria-disabled'); }, 980); });
    });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      elementFromPoint: (x, y) => root.elementFromPoint(x, y)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiReserve extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-reserve')) customElements.define('kui-reserve', KuiReserve);
}
