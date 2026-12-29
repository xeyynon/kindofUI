// Carousel / slider, from kindofui: https://kindofui.suryapratik.dev/patterns/carousel
// SPDX-License-Identifier: MIT-0
// Use it as <kui-carousel></kui-carousel>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-car" role="region" aria-roledescription="carousel" aria-label="Offers">
    <div class="tr" id="car-tr" tabindex="0" role="group" aria-label="Slides"><div class="sl" role="group" aria-roledescription="slide" aria-label="1 of 4" style="background:linear-gradient(135deg,#f6d365,#fda085)"><b>Summer sale</b><span>Up to 40% off sandals</span></div><div class="sl" role="group" aria-roledescription="slide" aria-label="2 of 4" style="background:linear-gradient(135deg,#43cea2,#185a9d)"><b>New: Trail series</b><span>Built for monsoon hikes</span></div><div class="sl" role="group" aria-roledescription="slide" aria-label="3 of 4" style="background:linear-gradient(135deg,#a18cd1,#7b4397)"><b>Members get more</b><span>Free delivery, always</span></div><div class="sl" role="group" aria-roledescription="slide" aria-label="4 of 4" style="background:linear-gradient(135deg,#30cfd0,#330867)"><b>Gift cards</b><span>From ₹500</span></div></div>
    <button class="ar l" id="car-p" aria-label="Previous slide">‹</button><button class="ar r" id="car-n" aria-label="Next slide">›</button>
    <div class="dots" id="car-d"></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-car :where(button, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-car, .s-car *, .s-car *::before, .s-car *::after { box-sizing: border-box; }
.s-car { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-car button { font: inherit; cursor: pointer; }
.s-car { background: #fff; padding: 14px; display: grid; grid-template-rows: 1fr auto; gap: 10px; color: #1f2430; }
.s-car .tr { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; border-radius: 12px; }
.s-car .tr::-webkit-scrollbar { display: none; }
.s-car .sl { flex: 0 0 100%; scroll-snap-align: center; border-radius: 12px; padding: 18px; display: flex; flex-direction: column; justify-content: flex-end; color: #fff; text-shadow: 0 1px 4px rgba(0,0,0,.25); }
.s-car .sl b { font: 800 22px var(--display); }
.s-car .ar { position: absolute; top: calc(50% - 28px); width: 32px; height: 32px; border-radius: 50%; border: 0; background: rgba(255,255,255,.92); box-shadow: 0 2px 6px rgba(0,0,0,.2); font-size: 18px; line-height: 1; color: #1f2430; }
.s-car .ar.l { inset-inline-start: 22px; }
.s-car .ar.r { inset-inline-end: 22px; }
.s-car .dots { display: flex; gap: 16px; justify-content: center; }
.s-car .dots button { width: 8px; height: 8px; border-radius: 4px; border: 0; background: #d1d5db; padding: 0; transition: width .2s; }
.s-car .dots button.on { width: 22px; background: #3557e0; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-car, .s-car *, .s-car *::before, .s-car *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-car:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-car[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); return el; };

  // carousel
  (() => { const tr = $('#car-tr'), d = $('#car-d'); if (!tr) return; const n = tr.children.length;
    d.innerHTML = Array.from({ length: n }, (_, i) => `<button aria-label="Slide ${i + 1}"></button>`).join(''); const dots = [...d.children];
    /* in a right-to-left page scrollLeft counts down from 0 */
    const cur = () => Math.round(Math.abs(tr.scrollLeft) / (tr.clientWidth + 10)), side = () => getComputedStyle(tr).direction === 'rtl' ? -1 : 1;
    const go = i => tr.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * (tr.clientWidth + 10) * side(), behavior: 'smooth' });
    const upd = () => { const i = cur(); dots.forEach((b, j) => { b.classList.toggle('on', i === j); if (i === j) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); };
    tr.addEventListener('scroll', upd, { passive: true }); dots.forEach((b, i) => b.addEventListener('click', () => go(i)));
    on('#car-p', 'click', () => go(cur() - 1)); on('#car-n', 'click', () => go(cur() + 1)); upd();
  })();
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

class KuiCarousel extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-carousel')) customElements.define('kui-carousel', KuiCarousel);
}
