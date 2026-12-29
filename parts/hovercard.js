// Hover card, from kindofui: https://kindofui.suryapratik.dev/patterns/hovercard
// SPDX-License-Identifier: MIT-0
// Use it as <kui-hovercard></kui-hovercard>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-hov">
    <p class="q">Notes from the site visit</p>
    <p>Present: <span class="w"><a href="#hovercard" aria-describedby="hov-1">Ines Duarte</a><span class="cd" role="tooltip" id="hov-1"><i aria-hidden="true">ID</i><b>Ines Duarte</b><small>Structural engineer, Porto office</small><small>In a meeting until 3 PM</small></span></span> and <span class="w"><a href="#hovercard" aria-describedby="hov-2">Tariq Aziz</a><span class="cd" role="tooltip" id="hov-2" hidden=""><i aria-hidden="true">TA</i><b>Tariq Aziz</b><small>Site manager, Harbour Street</small><small>Answers calls from 8 AM to 4 PM</small></span></span>.</p>
    <p>The stairs on the north side need a second handrail. We check them again on Thursday.</p>
    <p class="st" role="status"></p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-hov :where(a, p, b, i, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-hov, .s-hov *, .s-hov *::before, .s-hov *::after { box-sizing: border-box; }
.s-hov { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-hov button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
:is(.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm) :is(p,ul,ol,dl,dd) { margin: 0; padding: 0; list-style: none; }
.s-hov { overflow: auto; padding: 18px 20px; font-size: 14px; line-height: 1.65; }
.s-hov p { position: relative; margin-top: 8px; }
.s-hov .q { margin: 0; font-size: 16px; font-weight: 700; }
.s-hov a { color: #1d4ed8; text-underline-offset: 2px; }
.s-hov .cd { position: absolute; z-index: 2; left: 0; width: 232px; max-width: 100%; display: grid; grid-template-columns: 38px minmax(0,1fr); gap: 0 11px; padding: 12px; border: 1px solid #c3c9d5; border-radius: 10px; background: #fff; box-shadow: 0 8px 20px rgba(16,24,40,.16); line-height: 1.4; }
.s-hov .w+.w .cd { left: clamp(0px,100% - 232px,70px); }
.s-hov .cd::before { content: ""; position: absolute; inset: -8px 0 auto; height: 8px; }
.s-hov .cd i { white-space: nowrap; grid-row: 1/9; width: 38px; height: 38px; display: grid; place-items: center; border-radius: 50%; background: #dfe4ec; font: 600 13px var(--body); }
.s-hov small { font-size: 12.5px; color: #475063; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-hov:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-hov[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-describedby]').forEach(el => {
    for (const name of ['id', 'aria-describedby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // hover card: a short wait before it opens and before it closes, so the pointer can move onto it
  (() => { const s = demo; const all = $$('.w', s), st = $('.st', s); let timer;
    const esc = e => { if (e.key === 'Escape' && all.some(w => !$('.cd', w).hidden)) { e.preventDefault(); e.stopPropagation(); show(null); } };
      /* the focus can be anywhere while the pointer holds a card open, so the whole page listens then */
      const show = w => { clearTimeout(timer); all.forEach(x => { $('.cd', x).hidden = x !== w; }); document[w ? 'addEventListener' : 'removeEventListener']('keydown', esc, true); };
    all.forEach(w => { const a = $('a', w); w.addEventListener('mouseenter', () => { clearTimeout(timer); if ($('.cd', w).hidden) timer = setTimeout(() => show(w), 350); }); w.addEventListener('mouseleave', () => { clearTimeout(timer); if (document.activeElement !== a) timer = setTimeout(() => show(null), 300); });
      a.addEventListener('focus', () => show(w)); a.addEventListener('blur', () => show(null)); a.addEventListener('click', e => { e.preventDefault(); st.textContent = `This opens the page of ${a.textContent}.`; }); });
    s.addEventListener('keydown', esc);
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s),
      get activeElement() { return root.activeElement || document.activeElement; }
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiHovercard extends (globalThis.HTMLElement || class {}) {
  #life = null;
  connectedCallback() {
    if (this.#life) return;   // it was only moved
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), { signal } = this.#life = new AbortController();
    root.innerHTML = '<style>' + css + '</style>' + html;
    // A link such as href="#part" stays inside this copy. It does not change the address of your page.
    root.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      e.preventDefault(); const to = root.getElementById(a.getAttribute('href').slice(1)); if (to) { to.scrollIntoView({ block: 'nearest' }); to.focus({ preventScroll: true }); }
    }, { signal });
    start(...own(root, signal));
  }
  disconnectedCallback() {
    queueMicrotask(() => { if (!this.isConnected && this.#life) { this.#life.abort(); this.#life = null; } });
  }
}
if (globalThis.customElements && !customElements.get('kui-hovercard')) customElements.define('kui-hovercard', KuiHovercard);
}
