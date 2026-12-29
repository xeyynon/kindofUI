// Tooltips & popovers, from kindofui: https://kindofui.suryapratik.dev/patterns/tooltip
// SPDX-License-Identifier: MIT-0
// Use it as <kui-tooltip></kui-tooltip>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-tip">
    <div class="row">
      <span class="pw"><button class="sh" id="pop-b" aria-expanded="true">Share ▾</button><div class="pop" id="pop"><b>Share "Q4 plan"</b><input id="pop-l" value="docs.example.com/q4" readonly="" aria-label="Share link"><label for="pop-c"><input type="checkbox" checked="" id="pop-c"> Anyone with the link can view</label><button class="cp2">Copy link</button></div></span>
      <span class="tw"><button class="ib" aria-label="Bold" aria-describedby="tt1">B</button><span role="tooltip" id="tt1" class="tt">Bold <kbd>Ctrl B</kbd></span></span>
      <span class="tw"><button class="ib" aria-label="Italic" aria-describedby="tt2"><i>I</i></button><span role="tooltip" id="tt2" class="tt">Italic <kbd>Ctrl I</kbd></span></span>
      <span class="tw"><button class="ib" aria-label="Insert link" aria-describedby="tt3">⛓︎</button><span role="tooltip" id="tt3" class="tt">Insert link <kbd>Ctrl K</kbd></span></span>
    </div>
    <small class="hint">Hover or Tab to B, I and ⛓︎ for tooltips</small>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-tip :where(button, input, label, kbd, b, i, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-tip, .s-tip *, .s-tip *::before, .s-tip *::after { box-sizing: border-box; }
.s-tip { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-tip button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-tip { background: #fff; color: #1f2430; padding: 16px; font-size: 12px; }
.s-tip .row { display: flex; gap: 4px; align-items: center; border: 1px solid #e3e6ec; border-radius: 8px; padding: 5px; width: max-content; max-width: 100%; }
.s-tip .tw,.s-tip .pw { position: relative; }
.s-tip .ib { width: 30px; height: 30px; border: 0; background: none; border-radius: 6px; font-weight: 700; color: #1f2430; }
.s-tip .ib:hover { background: #f1f3f8; }
.s-tip .tt { position: absolute; top: calc(100% + 8px); left: 50%; transform: translateX(-50%); background: #111827; color: #fff; font-size: 11px; padding: 4px 8px; border-radius: 5px; white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity .15s; z-index: 3; }
.s-tip .tt::before { content: ""; position: absolute; top: -4px; left: 50%; margin-left: -4px; border: 4px solid transparent; border-top: 0; border-bottom-color: #111827; }
.s-tip .tt::after { content: ""; position: absolute; inset: -8px 0 100%; }
.s-tip .tw:hover .tt,.s-tip .tw:focus-within .tt { opacity: 1; pointer-events: auto; }
.s-tip .tw.esc .tt { opacity: 0; pointer-events: none; }
.s-tip kbd { font: 10px var(--mono); opacity: .7; margin-left: 4px; }
.s-tip .sh { border: 1px solid #d6dae1; background: #fff; border-radius: 6px; padding: 6px 10px; margin-right: 4px; color: #1f2430; }
.s-tip .pop { position: absolute; left: 0; top: calc(100% + 10px); width: 220px; background: #fff; border: 1px solid #e3e6ec; border-radius: 10px; box-shadow: 0 14px 30px rgba(0,0,0,.12); padding: 12px; display: grid; gap: 8px; z-index: 2; overflow-wrap: anywhere; }
.s-tip .pop input[readonly] { border: 1px solid #e3e6ec; border-radius: 6px; padding: 6px; font: 11px var(--mono); background: #f7f8fa; color: #1f2430; min-width: 0; }
.s-tip .pop input[readonly]:focus-visible { outline: 2px solid #3557e0; outline-offset: 1px; }
.s-tip .pop label { display: flex; gap: 6px; align-items: center; font-size: 11px; }
.s-tip .cp2 { border: 0; background: #3557e0; color: #fff; border-radius: 6px; padding: 7px; font-weight: 600; }
.s-tip .hint { position: absolute; left: 16px; bottom: 12px; color: #6e6e6e; font-size: 11px; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-tip, .s-tip *, .s-tip *::before, .s-tip *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-tip:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-tip[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for], [aria-describedby]').forEach(el => {
    for (const name of ['id', 'for', 'aria-describedby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); return el; };

  // popover + copy
  on('#pop-b', 'click', e => { const p = $('#pop'); p.hidden = !p.hidden; e.currentTarget.setAttribute('aria-expanded', !p.hidden); });

  // Escape hides an open tooltip (focus stays) and closes the popover (focus goes back to its button)
  (() => { const s = demo; const tips = $$('.tw', s), pop = $('#pop'), b = $('#pop-b');
    document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const t = tips.filter(x => x.matches(':hover,:focus-within') && !x.classList.contains('esc'));
      if (t.length) t.forEach(x => x.classList.add('esc')); else if (!pop.hidden && pop.parentNode.contains(document.activeElement)) { pop.hidden = true; b.setAttribute('aria-expanded', 'false'); b.focus(); } else return;
      e.preventDefault(); e.stopPropagation(); }, true);
    tips.forEach(x => ['mouseleave', 'focusout'].forEach(n => x.addEventListener(n, () => x.classList.remove('esc'))));
  })();

  on('.s-tip .cp2', 'click', e => { const t = e.currentTarget; try { navigator.clipboard && navigator.clipboard.writeText('https://docs.example.com/q4').catch(() => {}); } catch (_) {} t.textContent = 'Link copied ✓'; setTimeout(() => t.textContent = 'Copy link', 1500); });
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s),
      get activeElement() { return root.activeElement || document.activeElement; },
      addEventListener: (type, run, options) => document.addEventListener(type, run, { ...(options === true ? { capture: true } : options), signal })
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiTooltip extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-tooltip')) customElements.define('kui-tooltip', KuiTooltip);
}
