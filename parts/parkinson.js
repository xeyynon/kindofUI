// Parkinson's law, from kindofui: https://kindofui.suryapratik.dev/patterns/parkinson
// SPDX-License-Identifier: MIT-0
// Use it as <kui-parkinson></kui-parkinson>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-pkn">
    <div class="hd"><b>Team update</b><div class="sw" role="group" aria-label="Time limit"><button type="button" data-k="20" aria-pressed="true">20 s</button><button type="button" data-k="60" aria-pressed="false">60 s</button></div></div>
    <p class="qn"></p>
    <form><input id="pn-in" type="text" aria-label="Your update" autocomplete="off" disabled=""><button type="submit">Start</button></form>
    <p class="tm">Time left: <span>20 s</span></p>
    <dl><div><dt>20 second limit</dt><dd class="r-20">Not tried</dd></div><div><dt>60 second limit</dt><dd class="r-60">Not tried</dd></div></dl>
    <p class="st" role="status">Write one line with each limit.</p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-pkn :where(button, input, form, p, dl, dt, dd, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-pkn, .s-pkn *, .s-pkn *::before, .s-pkn *::after { box-sizing: border-box; }
.s-pkn { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-pkn button { font: inherit; cursor: pointer; }
.s-pkn { background: #fff; color: #1f2430; padding: 10px 16px; font: 13px/1.4 var(--body); display: grid; grid-template-columns: minmax(0,1fr); gap: 8px; align-content: start; }
.s-pkn p { margin: 0; }
.s-pkn { grid-auto-rows: max-content; }
.s-pkn .hd { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; min-height: 32px; }
.s-pkn .hd b { flex: 1 1 3.4em; }
.s-pkn .sw { display: flex; flex: none; border: 1px solid #868e9c; border-radius: 8px; overflow: hidden; }
.s-pkn .sw button { min-height: 30px; border: 0; background: #fff; color: #1f2430; padding: 0 7px; font: 500 12px var(--body); cursor: pointer; }
.s-pkn .sw button + button { border-left: 1px solid #868e9c; }
.s-pkn .sw button[aria-pressed="true"] { background: #1f2430; color: #fff; }
.s-pkn .sw button:focus-visible { outline: 2px solid #1d4ed8; outline-offset: -4px; box-shadow: inset 0 0 0 2px #fff; }
.s-pkn dl { margin: 0; border-top: 1px solid #e3e6ec; }
.s-pkn dl div { display: flex; justify-content: space-between; gap: 10px; padding: 4px 0; border-bottom: 1px solid #e3e6ec; }
.s-pkn dt { color: #475063; }
.s-pkn dd { margin: 0; font-weight: 600; text-align: right; font-variant-numeric: tabular-nums; }
.s-pkn .st { color: #475063; }
.s-pkn .qn { font-weight: 600; min-height: 36px; }
.s-pkn form { display: flex; gap: 8px; }
.s-pkn form input { flex: 1; min-width: 0; height: 38px; border: 1px solid #868e9c; border-radius: 8px; background: #fff; color: #1f2430; padding: 0 10px; font: 13px var(--body); }
.s-pkn form input:disabled { background: #f3f5f8; }
.s-pkn form input:focus { outline: 2px solid #1d4ed8; outline-offset: 1px; }
.s-pkn form button { flex: none; min-height: 38px; border: 0; border-radius: 8px; background: #1d4ed8; color: #fff; padding: 0 16px; font: 600 13px var(--body); cursor: pointer; }
.s-pkn form button:hover { background: #1e40af; }
.s-pkn .tm { color: #475063; font-variant-numeric: tabular-nums; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setInterval) {
document.querySelectorAll('.s-pkn:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-pkn[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // Parkinson's law: the same small job with a short and a long limit; the limit never cuts the visitor off
  (() => { const s = demo; const tabs = $$('.sw button', s), form = $('form', s), inp = $('input', s), btn = $('form button', s), qn = $('.qn', s), left = $('.tm span', s), st = $('.st', s), used = {}; let v = '20', t0 = 0, tick = 0;
    const JOB = { 20: 'Tell the team: the Friday call moves to 10:30.', 60: 'Tell the team: the new office opens on Monday.' };
    const reset = k => { clearInterval(tick); tick = 0; v = k; tabs.forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); qn.textContent = JOB[k]; inp.value = ''; inp.disabled = true; btn.textContent = 'Start'; left.textContent = k + ' s'; };
    tabs.forEach(b => b.addEventListener('click', () => { reset(b.dataset.k); st.textContent = 'Write one line with this limit.'; }));
    form.addEventListener('submit', e => { e.preventDefault(); if (!tick) { inp.disabled = false; inp.focus({ preventScroll: true }); btn.textContent = 'Send'; st.textContent = ''; t0 = performance.now(); let over = false;
        tick = setInterval(() => { const l = Math.ceil(+v - (performance.now() - t0) / 1000); left.textContent = Math.max(0, l) + ' s'; if (l <= 0 && !over) { over = true; st.textContent = 'Time is up. You can still send it.'; } }, 250); return; }
      if (!inp.value.trim()) { st.textContent = 'Write a line first.'; inp.focus({ preventScroll: true }); return; }
      used[v] = Math.round((performance.now() - t0) / 1000); $('.r-' + v, s).textContent = used[v] + ' s used'; const a = used[20], z = used[60], two = a !== undefined && z !== undefined; reset(v);
      st.textContent = two ? (z - a > 1 ? 'You used ' + (z - a) + ' s more with the long limit.' : a - z > 1 ? 'You were faster with the long limit.' : 'You used about the same time.') + ' One try is not a test.' : 'Sent. Now try the other limit.'; btn.focus({ preventScroll: true }); });
    reset('20');
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const intervals = new Set(); signal.addEventListener('abort', () => intervals.forEach(clearInterval));
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    },
    (...a) => { const id = signal.aborted ? 0 : setInterval(...a); intervals.add(id); return id; }
  ];
}

class KuiParkinson extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-parkinson')) customElements.define('kui-parkinson', KuiParkinson);
}
