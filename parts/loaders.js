// Loaders & progress, from kindofui: https://kindofui.suryapratik.dev/patterns/loaders
// SPDX-License-Identifier: MIT-0
// Use it as <kui-loaders></kui-loaders>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-load">
    <figure><span class="sp1"></span><figcaption>Spinner</figcaption></figure>
    <figure><span class="dts"><i></i><i></i><i></i></span><figcaption>Typing dots</figcaption></figure>
    <figure><span class="ring" id="ld-ring" role="progressbar" aria-label="Circular progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><b id="ld-pct">0%</b></span><figcaption>Circular progress</figcaption></figure>
    <figure class="wide"><span class="pbar" role="progressbar" aria-label="Upload of report.pdf" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="ld-bar"></i></span><figcaption id="ld-txt">Uploading report.pdf · 0.0 of 4.2 MB</figcaption></figure>
    <figure class="wide"><button class="lb" id="ld-btn">Save changes</button><figcaption>Button loading state (click it)</figcaption></figure>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-load :where(button, b, i, figure, figcaption) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-load, .s-load *, .s-load *::before, .s-load *::after { box-sizing: border-box; }
.s-load { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-load button { font: inherit; cursor: pointer; }
.s-load { overflow-wrap: anywhere; background: #fff; color: #1f2430; display: grid; grid-template-columns: repeat(3,1fr); gap: 14px; padding: 18px; align-content: safe center; font-size: 11px; }
.s-load figure { margin: 0; display: grid; justify-items: center; gap: 8px; color: #6e6e6e; }
.s-load .wide { grid-column: 1/-1; justify-items: stretch; text-align: center; }
.s-load .sp1 { width: 28px; height: 28px; border-radius: 50%; border: 3px solid #e3e6ec; border-top-color: #3557e0; animation: spin .8s linear infinite; }
.s-load .dts { display: flex; gap: 4px; height: 28px; align-items: center; }
.s-load .dts i { width: 7px; height: 7px; border-radius: 50%; background: #3557e0; animation: bnc 1s infinite; }
.s-load .dts i:nth-child(2) { animation-delay: .15s; }
.s-load .dts i:nth-child(3) { animation-delay: .3s; }
.s-load .ring { width: 44px; height: 44px; border-radius: 50%; background: conic-gradient(#3557e0 calc(var(--p,0)*1%),#e3e6ec 0); display: grid; place-items: center; position: relative; }
.s-load .ring::before { content: ""; position: absolute; inset: 5px; border-radius: 50%; background: #fff; }
.s-load .ring b { position: relative; font: 600 10px var(--mono); color: #1f2430; font-variant-numeric: tabular-nums; }
.s-load .pbar { height: 8px; background: #eceef2; border-radius: 4px; overflow: hidden; display: block; }
.s-load .pbar i { display: block; height: 100%; width: 0; background: #3557e0; border-radius: 4px; transition: width .2s; }
.s-load .lb { justify-self: center; border: 0; background: #3557e0; color: #fff; border-radius: 7px; padding: 8px 16px; font-weight: 600; min-width: 140px; display: inline-flex; gap: 8px; justify-content: center; align-items: center; }
.s-load .lb.busy { background: #4a63c4; cursor: progress; }
.s-load .lb.busy::before { content: ""; width: 12px; height: 12px; border-radius: 50%; border: 2px solid rgba(255,255,255,.5); border-top-color: #fff; animation: spin .7s linear infinite; }
@keyframes spin {
  to{transform:rotate(1turn)}
}
@keyframes bnc {
  0%,60%,100%{transform:none;opacity:.4}30%{transform:translateY(-6px);opacity:1}
}
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-load, .s-load *, .s-load *::before, .s-load *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout, setInterval) {
document.querySelectorAll('.s-load:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-load[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); return el; };

  // loaders
  (() => { const ring = $('#ld-ring'), pct = $('#ld-pct'), bar = $('#ld-bar'), txt = $('#ld-txt'); if (!ring) return; let p = 0;
    setInterval(() => { p = p >= 100 ? 0 : p + 2; ring.style.setProperty('--p', p); pct.textContent = p + '%'; bar.style.width=p+'%';[ring,bar.parentNode].forEach(x=>x.setAttribute('aria-valuenow',p)); txt.textContent = p >= 100 ? 'Upload complete ✓' : `Uploading report.pdf · ${(p * 4.2 / 100).toFixed(1)} of 4.2 MB`; }, 120);
    on('#ld-btn', 'click', e => { const b = e.currentTarget; if (b.classList.contains('busy')) return; b.classList.add('busy'); b.textContent = 'Saving…';
      setTimeout(() => { b.classList.remove('busy'); b.textContent = 'Saved ✓'; setTimeout(() => b.textContent = 'Save changes', 1500); }, 1600); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  const intervals = new Set(); signal.addEventListener('abort', () => intervals.forEach(clearInterval));
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; },
    (...a) => { const id = signal.aborted ? 0 : setInterval(...a); intervals.add(id); return id; }
  ];
}

class KuiLoaders extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-loaders')) customElements.define('kui-loaders', KuiLoaders);
}
