// Double-submit protection, from kindofui: https://kindofui.suryapratik.dev/patterns/doublesubmit
// SPDX-License-Identifier: MIT-0
// Use it as <kui-doublesubmit></kui-doublesubmit>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "Protected". "Unprotected" shows the mistake: do not copy it. -->
<div class="stage s-dbl">
    <p class="tip" style="margin:0">Click Pay three times quickly on each side.</p>
    <div class="two">
      <div class="pane"><span class="cap">Unprotected<small>every click sends an order</small></span><button class="act" type="button" data-k="no">Pay ₹499</button><ol aria-label="Orders created, unprotected"></ol></div>
      <div class="pane"><span class="cap">Protected<small>pressed at once, repeats ignored</small></span><button class="act" type="button" data-k="yes">Pay ₹499</button><ol aria-label="Orders created, protected"></ol><span class="vh" role="status"></span></div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Figtree, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-dbl :where(button, p, ol, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-dbl, .s-dbl *, .s-dbl *::before, .s-dbl *::after { box-sizing: border-box; }
.s-dbl { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-dbl button { font: inherit; cursor: pointer; }
.s-dly,.s-rsv,.s-esum,.s-lbl,.s-pwd,.s-dbl,.s-deb,.s-inl,.s-fcs,.s-back { background: #fff; color: #1f2430; font-size: 12px; padding: 12px 14px; }
.s-dly .two,.s-rsv .two,.s-dbl .two,.s-deb .two,.s-inl .two { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 10px; }
.s-dly .cap,.s-rsv .cap,.s-dbl .cap,.s-deb .cap,.s-inl .cap { font: 600 11px/1.3 var(--body); color: #1f2430; }
.s-dly .cap small,.s-rsv .cap small,.s-dbl .cap small,.s-deb .cap small,.s-inl .cap small { display: block; font-weight: 400; color: #5f6672; }
.s-dly .act,.s-rsv .act,.s-esum .act,.s-lbl .act,.s-pwd .act,.s-dbl .act,.s-inl .act,.s-fcs .act,.s-back .act { border: 1px solid #1f2430; background: #1f2430; color: #fff; border-radius: 6px; padding: 6px 12px; font: 600 12px var(--body); }
.s-dbl { display: grid; grid-template-rows: auto 1fr; gap: 8px; }
.s-dbl .tip { font-size: 11px; color: #5f6672; }
.s-dbl .pane { display: grid; grid-template-rows: auto auto 1fr; gap: 6px; min-height: 0; }
.s-dbl .act[aria-disabled] { opacity: .7; cursor: progress; }
.s-dbl ol { margin: 0; padding: 6px 8px 6px 24px; border: 1px solid #e3e6ec; border-radius: 7px; font: 11px/1.5 var(--mono); overflow: auto; min-height: 0; }
.s-dbl .n { font: 600 11.5px var(--body); }
.s-dbl .n.bad { color: #b3261e; }
.s-dbl .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-dbl:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // double submit: three quick clicks on each side, a ledger of orders
  (() => {
    const st = demo;
    $$('.act', st).forEach(btn => { const ol = btn.nextElementSibling, safe = btn.dataset.k === 'yes'; let n = 0, busy = false; const say = $('[role=status]', st);
      btn.addEventListener('click', () => {
        if (safe) { if (busy) return; busy = true; btn.setAttribute('aria-disabled', 'true'); btn.textContent = 'Paying…'; say.textContent = 'Paying'; }
        setTimeout(() => { n++; const li = document.createElement('li'); li.textContent = `Order ${1040 + n}, ₹499 charged`; ol.append(li); ol.setAttribute('aria-label', `${n} orders created`);
          if (safe) { busy = false; btn.removeAttribute('aria-disabled'); btn.textContent = 'Pay ₹499'; say.textContent = 'Paid. ' + li.textContent; } }, 1500); }); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      createElement: tag => document.createElement(tag)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiDoublesubmit extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-doublesubmit')) customElements.define('kui-doublesubmit', KuiDoublesubmit);
}
