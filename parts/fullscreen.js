// Full-screen sections (scroll snap), from kindofui: https://kindofui.suryapratik.dev/patterns/fullscreen
// SPDX-License-Identifier: MIT-0
// Use it as <kui-fullscreen></kui-fullscreen>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-fs">
    <div class="scr" id="fs" tabindex="0" role="region" aria-label="Full-screen sections"><div style="background:#0f172a"><b>Fast</b><span>Loads in under a second</span></div><div style="background:#3557e0"><b>Private</b><span>Your data stays on your phone</span></div><div style="background:#15803d"><b>Free</b><span>No ads, no trials</span></div><div style="background:#b45309"><b>Get the app</b><span>iOS and Android</span></div></div>
    <div class="dots" id="fs-d"></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --accent: #3557e0; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-fs :where(button, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-fs, .s-fs *, .s-fs *::before, .s-fs *::after { box-sizing: border-box; }
.s-fs { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-fs button { font: inherit; cursor: pointer; }
.stage.s-skeu,.stage.s-fs,.stage.s-swipe,.stage.s-voice,.stage.s-cb { --ring: var(--accent); }
.s-fs { color: #fff; }
.s-fs .scr { position: absolute; inset: 0; overflow-y: auto; scroll-snap-type: y mandatory; scrollbar-width: none; }
.s-fs .scr::-webkit-scrollbar { display: none; }
.s-fs .scr:focus-visible { background: #0f172a; outline: 2px solid #fff; outline-offset: -6px; }
.s-fs .scr > div { height: 100%; scroll-snap-align: start; display: grid; place-content: center; justify-items: center; gap: 4px; text-align: center; }
.s-fs .scr b { font: 800 34px var(--display); }
.s-fs .scr span { font-size: 13px; opacity: .85; }
.s-fs .dots { position: absolute; inset-inline-end: 12px; top: 50%; transform: translateY(-50%); display: grid; gap: 18px; }
.s-fs .dots button { width: 8px; height: 8px; border-radius: 4px; border: 0; padding: 0; background: rgba(255,255,255,.45); transition: height .2s; }
.s-fs .dots button.on { background: #fff; height: 20px; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-fs, .s-fs *, .s-fs *::before, .s-fs *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-fs:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-fs[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // full-screen snap sections
  (() => { const s = $('#fs'), d = $('#fs-d'); if (!s) return; const n = s.children.length;
    d.innerHTML = Array.from({ length: n }, (_, i) => `<button aria-label="${$('b', s.children[i]).textContent}"></button>`).join(''); const b = [...d.children];
    const upd = () => { const i = Math.round(s.scrollTop / s.clientHeight); b.forEach((x, j) => { x.classList.toggle('on', i === j); x.setAttribute('aria-current', i === j); }); };
    s.addEventListener('scroll', upd, { passive: true }); b.forEach((x, i) => x.addEventListener('click', () => s.scrollTo({ top: i * s.clientHeight, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }))); upd();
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

class KuiFullscreen extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-fullscreen')) customElements.define('kui-fullscreen', KuiFullscreen);
}
