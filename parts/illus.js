// Illustration-led, from kindofui: https://kindofui.suryapratik.dev/patterns/illus
// SPDX-License-Identifier: MIT-0
// Use it as <kui-illus></kui-illus>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-illus">
    <div><h4>Send emails people actually open</h4><p role="status">Templates, scheduling and reports in one place.</p><button type="button">Try it free</button></div>
    <svg viewBox="0 0 200 160" aria-hidden="true">
      <circle cx="160" cy="34" r="18" fill="#ffc94d"></circle>
      <path d="M0 130 Q50 95 100 120 T200 110 V160 H0Z" fill="#8fd3a8"></path>
      <path d="M0 145 Q60 120 120 140 T200 135 V160 H0Z" fill="#5fb883"></path>
      <rect x="120" y="92" width="8" height="40" fill="#8a5a3c"></rect>
      <rect x="106" y="70" width="36" height="26" rx="12" fill="#ff7a45"></rect>
      <rect x="114" y="78" width="14" height="4" rx="2" fill="#fff"></rect>
      <circle cx="62" cy="62" r="13" fill="#f2c4a2"></circle>
      <path d="M48 58 Q62 40 76 58 Q70 50 62 50 Q54 50 48 58Z" fill="#2c2340"></path>
      <rect x="47" y="76" width="30" height="40" rx="12" fill="#5b7cfa"></rect>
      <rect x="40" y="114" width="10" height="20" rx="5" fill="#2c2340"></rect>
      <rect x="74" y="114" width="10" height="20" rx="5" fill="#2c2340"></rect>
      <rect x="76" y="84" width="34" height="6" rx="3" fill="#5b7cfa" transform="rotate(-20 76 84)"></rect>
      <g class="mail"><rect x="96" y="58" width="22" height="15" rx="2" fill="#fff" stroke="#16324f" stroke-width="1.5" transform="rotate(-12 107 65)"></rect>
      <path d="M96 58 L107 67 L118 58" fill="none" stroke="#16324f" stroke-width="1.5" transform="rotate(-12 107 65)"></path></g>
    </svg>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-illus :where(button, h4, p) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-illus, .s-illus *, .s-illus *::before, .s-illus *::after { box-sizing: border-box; }
.s-illus { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-illus button { font: inherit; cursor: pointer; }
.s-illus { background: #e6f2ff; color: #16324f; display: grid; grid-template-columns: 1fr 1fr; align-items: center; padding: 0 18px; gap: 10px; }
.s-illus h4 { font: 800 22px/1.1 var(--display); margin: 0 0 8px; }
.s-illus p { margin: 0 0 12px; font-size: 12px; color: #3d5a7a; }
.s-illus button { border: 0; background: #ff7a45; color: #16324f; font-weight: 700; padding: 8px 14px; border-radius: 8px; }
.s-illus svg { width: 100%; height: auto; }
.s-illus .mail { transition: transform .45s ease-in,opacity .15s .4s; }
.s-illus .sent .mail { transform: translate(9px,14px) scale(.98); opacity: 0; }
@media (prefers-reduced-motion:reduce) {
  .s-illus .mail { transition: none; }
}
.s-illus :focus-visible { outline: 2px solid #16324f; outline-offset: 2px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-illus:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // Illustration: the person in the drawing posts the letter
  (() => { const st = demo; const b = $('button', st), line = $('p', st), pic = $('svg', st), first = line.textContent;
    b.addEventListener('click', () => { const sent = pic.classList.toggle('sent'); line.textContent = sent ? 'Your first letter is in the box.' : first; b.textContent = sent ? 'Take it back' : 'Try it free'; });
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

class KuiIllus extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-illus')) customElements.define('kui-illus', KuiIllus);
}
