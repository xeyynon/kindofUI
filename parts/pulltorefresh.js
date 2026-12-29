// Pull to refresh, from kindofui: https://kindofui.suryapratik.dev/patterns/pulltorefresh
// SPDX-License-Identifier: MIT-0
// Use it as <kui-pulltorefresh></kui-pulltorefresh>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-ptr center">
    <div class="phone"><div class="ind" id="ptr-i"><span class="spin"></span></div>
      <div class="lst" id="ptr-l"><div class="hd2">Inbox<button type="button" id="ptr-b">Refresh</button></div><div class="it4"><b>Priya</b><span>Lunch tomorrow?</span></div><div class="it4"><b>Bank</b><span>Statement for October</span></div><div class="it4"><b>Kabir</b><span>Slides attached</span></div><div class="it4"><b>Delivery</b><span>Arriving today</span></div></div>
    </div>
    <small class="hint">drag the list down</small><span class="sr" id="ptr-s" role="status"></span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --body: "Figtree",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, Figtree, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-ptr :where(button, b, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-ptr, .s-ptr *, .s-ptr *::before, .s-ptr *::after { box-sizing: border-box; }
.s-ptr { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-ptr button { font: inherit; cursor: pointer; }
.center { display: grid; place-items: center; }
.phone { width: 172px; height: 262px; border-radius: 26px; border: 6px solid #1b1d22; background: #fff; position: relative; overflow: hidden; color: #1b1d22; font-size: 11px; }
.s-ptr { background: #e9ecf1; }
.s-ptr .ind { position: absolute; top: 8px; left: 50%; margin-left: -14px; width: 28px; height: 28px; border-radius: 50%; background: #fff; box-shadow: 0 2px 6px rgba(0,0,0,.2); display: grid; place-items: center; transform: translateY(-50px); z-index: 2; }
.s-ptr .spin { width: 14px; height: 14px; border-radius: 50%; border: 2px solid #3557e0; border-right-color: transparent; }
.s-ptr .ind.go .spin { animation: spin .7s linear infinite; }
.s-ptr .lst { touch-action: pan-y; cursor: grab; background: #fff; position: absolute; inset: 0; overflow-y: auto; overflow-wrap: anywhere; user-select: none; -webkit-user-select: none; }
.s-ptr .hd2 { padding: 10px 12px; font: 700 15px var(--display); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; }
.s-ptr .hd2 button { min-height: 24px; margin: -3px 0; margin-inline-end: -6px; padding: 0 6px; border: 0; border-radius: 4px; background: none; color: #3557e0; font: 600 11px var(--body); cursor: pointer; }
.s-ptr .hd2 button:focus-visible { outline: 2px solid #3557e0; }
.s-ptr .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.s-ptr .it4 { padding: 7px 12px; border-bottom: 1px solid #f1f2f5; display: grid; }
.s-ptr .it4 span { color: #6e6e6e; font-size: 10px; }
.s-ptr .it4.new { background: #eef1ff; }
.s-ptr .hint { position: absolute; inset-inline-end: 10px; bottom: 10px; max-width: 72px; font: 10px/1.3 var(--mono); color: #555; text-align: end; }
@keyframes spin {
  to{transform:rotate(1turn)}
}
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-ptr, .s-ptr *, .s-ptr *::before, .s-ptr *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-ptr:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-ptr[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // pull to refresh
  (() => { const l = $('#ptr-l'), ind = $('#ptr-i'); if (!l) return; let y0 = null, dy = 0, busy = false, k = 0;
    const nm = [['Arjun', 'Tickets are booked'], ['Mom', 'Call when free'], ['HR', 'Holiday list for 2027'], ['Ishita', 'Sent the photos']];
    const begin = y => { if (busy) return; y0 = y; dy = 0; l.style.transition = ind.style.transition = 'none'; };
    const pull = y => { dy = Math.max(0, Math.min(90, (y - y0) * .6)); l.style.transform = `translateY(${dy}px)`; ind.style.transform = `translateY(${dy - 40}px) rotate(${dy * 4}deg)`; };
    /* the pull and the Refresh button load in the same way */
    const load = () => { if (busy) return; busy = true; $('#ptr-s').textContent = 'Checking for new messages'; l.style.transition = ind.style.transition = 'transform .25s'; l.style.transform = 'translateY(48px)'; ind.style.transform = 'translateY(8px)'; ind.classList.add('go');
        setTimeout(() => { const x = nm[k++ % nm.length]; const d = document.createElement('div'); d.className = 'it4 new'; d.innerHTML = `<b>${x[0]}</b><span>${x[1]}</span>`; $('.hd2', l).after(d); $('#ptr-s').textContent = `1 new message from ${x[0]}`;
          ind.classList.remove('go'); l.style.transform = ''; ind.style.transform = ''; busy = false; }, 1000); };
    const end = () => { if (y0 === null) return; y0 = null; l.style.transition = ind.style.transition = 'transform .25s';
      if (dy > 55) load(); else { l.style.transform = ''; ind.style.transform = ''; } dy = 0; };
    $('#ptr-b').addEventListener('click', load);
    // mouse and pen: pointer events
    l.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || e.target.closest('button')) return; begin(e.clientY); if (y0 !== null) l.setPointerCapture(e.pointerId); });
    l.addEventListener('pointermove', e => { if (e.pointerType !== 'touch' && y0 !== null) pull(e.clientY); });
    l.addEventListener('pointerup', e => { if (e.pointerType !== 'touch') end(); }); l.addEventListener('pointercancel', e => { if (e.pointerType !== 'touch') end(); });
    // touch: take over only a downward pull; an upward drag or a scroll already under way stays with the page
    l.addEventListener('touchstart', e => begin(e.touches[0].clientY), { passive: true });
    l.addEventListener('touchmove', e => { if (y0 === null) return; const y = e.touches[0].clientY;
      if (y > y0 && e.cancelable) { e.preventDefault(); pull(y); } else { dy = 0; end(); } }, { passive: false });
    l.addEventListener('touchend', end); l.addEventListener('touchcancel', end);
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
      createElement: tag => document.createElement(tag)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiPulltorefresh extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-pulltorefresh')) customElements.define('kui-pulltorefresh', KuiPulltorefresh);
}
