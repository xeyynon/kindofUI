// Parallax scrolling, from kindofui: https://kindofui.suryapratik.dev/patterns/parallax
// SPDX-License-Identifier: MIT-0
// Use it as <kui-parallax></kui-parallax>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-plx">
    <div class="scr" id="plx" tabindex="0" role="region" aria-label="Parallax scene"><div class="pin">
      <span class="ly sky"></span>
      <svg class="ly" data-f=".15" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,200 0,120 60,70 120,110 190,50 260,105 330,60 400,100 400,200" fill="#7b8fd1"></polygon></svg>
      <svg class="ly" data-f=".35" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,200 0,150 80,100 150,140 230,90 310,140 400,110 400,200" fill="#45599a"></polygon></svg>
      <div class="ly tx" data-f="-.4"><b>Into the Himalaya</b><span>scroll inside ↓</span></div>
      <svg class="ly" data-f=".7" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,200 0,175 100,135 200,170 300,130 400,165 400,200" fill="#1c2a52"></polygon></svg>
    </div><div class="sp"></div></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-plx :where(b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-plx, .s-plx *, .s-plx *::before, .s-plx *::after { box-sizing: border-box; }
.s-plx { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-plx button { font: inherit; cursor: pointer; }
.s-plx { background: #f9d29d; color: #fff; }
.s-plx .scr { position: absolute; inset: 0; overflow-y: auto; scrollbar-width: thin; }
.s-plx .pin { position: sticky; top: 0; height: 290px; overflow: hidden; }
.s-plx .ly { position: absolute; left: 0; width: 100%; }
.s-plx .sky { inset: 0; height: 100%; background: linear-gradient(#f6a96b,#f9d29d 60%,#fbe7c6); }
.s-plx svg.ly { bottom: 0; height: 200px; }
.s-plx .tx { top: 56px; display: grid; justify-items: center; gap: 4px; text-align: center; }
.s-plx .tx b { font: 800 26px var(--display); text-shadow: 0 2px 8px rgba(0,0,0,.25); }
.s-plx .tx span { font: 11px var(--mono); }
.s-plx .sp { height: 520px; }
.s-plx .scr:focus-visible { outline: 2px solid #1f2430; outline-offset: -6px; }
.s-plx:has(.scr:focus-visible)::after { content: ""; position: absolute; inset: 4px; border: 2px solid #1f2430; box-shadow: inset 0 0 0 2px #fff; pointer-events: none; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-plx:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-plx[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // parallax
  (() => { const s = $('#plx'); if (!s) return; const ly = $$('#plx [data-f]'), calm = matchMedia('(prefers-reduced-motion:reduce)');
    s.addEventListener('scroll', () => { const t = calm.matches ? 0 : s.scrollTop; ly.forEach(l => l.style.transform = `translateY(${t * l.dataset.f}px)`); }, { passive: true });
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

class KuiParallax extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-parallax')) customElements.define('kui-parallax', KuiParallax);
}
