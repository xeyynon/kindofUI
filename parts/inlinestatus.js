// Inline message vs toast, from kindofui: https://kindofui.suryapratik.dev/patterns/inlinestatus
// SPDX-License-Identifier: MIT-0
// Use it as <kui-inlinestatus></kui-inlinestatus>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "Inline message". "Toast" shows the mistake: do not copy it. -->
<div class="stage s-inl">
    <div class="two">
      <div class="pane" data-k="toast"><span class="cap">Toast<small>gone after 3 seconds</small></span><div class="fld">Display name<span>Asha Kumar</span></div><button class="act" type="button">Save changes</button><div class="toast" role="status" hidden=""></div></div>
      <div class="pane" data-k="inline"><span class="cap">Inline message<small>stays until it is fixed</small></span><div class="fld">Display name<span>Asha Kumar</span></div><button class="act" type="button">Save changes</button><p class="im" role="alert" hidden=""></p></div>
    </div>
    <div class="bar"><span>Both saves fail. Look away for a moment, then back.</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-inl :where(button, p, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-inl, .s-inl *, .s-inl *::before, .s-inl *::after { box-sizing: border-box; }
.s-inl { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-inl button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-dly,.s-rsv,.s-esum,.s-lbl,.s-pwd,.s-dbl,.s-deb,.s-inl,.s-fcs,.s-back { background: #fff; color: #1f2430; font-size: 12px; padding: 12px 14px; }
.s-dly .two,.s-rsv .two,.s-dbl .two,.s-deb .two,.s-inl .two { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 10px; }
.s-dly .cap,.s-rsv .cap,.s-dbl .cap,.s-deb .cap,.s-inl .cap { font: 600 11px/1.3 var(--body); color: #1f2430; }
.s-dly .cap small,.s-rsv .cap small,.s-dbl .cap small,.s-deb .cap small,.s-inl .cap small { display: block; font-weight: 400; color: #5f6672; }
.s-dly .act,.s-rsv .act,.s-esum .act,.s-lbl .act,.s-pwd .act,.s-dbl .act,.s-inl .act,.s-fcs .act,.s-back .act { border: 1px solid #1f2430; background: #1f2430; color: #fff; border-radius: 6px; padding: 6px 12px; font: 600 12px var(--body); }
.s-inl { display: grid; grid-template-rows: 1fr auto; gap: 8px; }
.s-inl .pane { position: relative; border: 1px solid #e3e6ec; border-radius: 10px; padding: 10px; display: grid; align-content: start; gap: 8px; overflow: clip; }
.s-inl .fld { display: grid; gap: 3px; font: 600 11px var(--body); }
.s-inl .fld span { border: 1px solid #c9ced8; border-radius: 5px; padding: 5px 7px; font-weight: 400; font-size: 12px; overflow-wrap: anywhere; }
.s-inl .im { color: #b3261e; font-size: 11px; font-weight: 600; }
.s-inl .im button { border: 0; background: none; padding: 0; color: #3557e0; font: 600 11px var(--body); text-decoration: underline; }
.s-inl .toast { position: absolute; left: 8px; right: 8px; bottom: 8px; background: #1f2430; color: #fff; border-radius: 7px; padding: 7px 9px; font-size: 11px; transition: opacity .2s; }
.s-inl .toast[hidden] { display: block; opacity: 0; pointer-events: none; }
.s-inl .bar { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 11px; color: #5f6672; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-inl, .s-inl *, .s-inl *::before, .s-inl *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-inl:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // inline message vs toast: both saves fail; one message waits for you, the other does not
  (() => {
    const st = demo;
    $$('.pane', st).forEach(p => { const btn = $('.act', p), toast = p.dataset.k === 'toast';
      btn.addEventListener('click', () => { if (btn.hasAttribute('aria-disabled')) return; btn.textContent = 'Saving…'; btn.setAttribute('aria-disabled', 'true');
        setTimeout(() => { btn.textContent = 'Save changes'; btn.removeAttribute('aria-disabled');
          if (toast) { const t = $('.toast', p); t.textContent = "Couldn't save. Try again."; t.hidden = false; clearTimeout(t._t); t._t = setTimeout(() => { t.hidden = true; }, 3000); }
          else { const m = $('.im', p); m.hidden = false; m.innerHTML = 'Couldn\u2019t save your name. <button type="button">Try again</button>'; } }, 700); });
      p.addEventListener('click', e => { if (e.target.closest('.im button')) { $('.im', p).hidden = true; btn.focus(); btn.click(); } }); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiInlinestatus extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-inlinestatus')) customElements.define('kui-inlinestatus', KuiInlinestatus);
}
