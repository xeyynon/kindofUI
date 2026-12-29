// Textarea, from kindofui: https://kindofui.suryapratik.dev/patterns/textarea
// SPDX-License-Identifier: MIT-0
// Use it as <kui-textarea></kui-textarea>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-txa">
    <form novalidate="">
      <div class="it"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M11 5h10l5 12H6z" fill="#d9a441"></path><path d="M15 17h2v8h-2zM10 25h12v2H10z" fill="#5c4a2e"></path></svg><span>Table lamp, brass<small>Order 20418</small></span></div>
      <label for="tx-w">What is wrong with it?</label>
      <textarea id="tx-w" rows="3" aria-describedby="tx-c tx-e">The lamp came on Tuesday. The shade has a crack near the base.</textarea>
      <div class="cn"><p class="er" id="tx-e" role="alert"></p><p class="ct" id="tx-c"></p></div>
      <p class="sr" role="status"></p>
      <button>Send report</button>
    </form>
    <div class="done" hidden=""><b tabindex="-1">Report sent</b><blockquote></blockquote><button type="button">Change it</button></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-txa :where(button, textarea, label, form, p, blockquote, b, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-txa, .s-txa *, .s-txa *::before, .s-txa *::after { box-sizing: border-box; }
.s-txa { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-txa button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-txa { overflow-wrap: anywhere; background: #f6f3ee; color: #2b261d; padding: 14px 18px; font-size: 13px; }
.s-txa .it { display: flex; align-items: center; gap: 10px; padding-bottom: 10px; margin-bottom: 10px; border-bottom: 1px solid #ded7ca; }
.s-txa .it svg { width: 36px; height: 36px; border-radius: 5px; background: #fff; }
.s-txa .it small { display: block; color: #675d4b; font-size: 12px; }
.s-txa label { display: block; font-weight: 700; margin-bottom: 5px; }
.s-txa textarea { display: block; width: 100%; min-height: 68px; max-height: 110px; resize: none; border: 1px solid #887c66; border-radius: 6px; padding: 7px 10px; background: #fff; color: #2b261d; font: 14px/20px var(--body); }
.s-txa .bad textarea { border-color: #a8321c; box-shadow: inset 0 0 0 1px #a8321c; }
.s-txa .cn { display: flex; justify-content: space-between; gap: 10px; margin: 4px 0 8px; font-size: 12px; line-height: 1.5em; }
.s-txa .cn p { margin: 0; }
.s-txa .er { color: #a8321c; font-weight: 600; }
.s-txa .ct { margin-left: auto!important; text-align: right; color: #675d4b; font-variant-numeric: tabular-nums; }
.s-txa .bad .er:empty+.ct { color: #a8321c; }
.s-txa button { min-height: 34px; padding: 5px 14px; border: 0; border-radius: 6px; background: #2b261d; color: #fff; font: 600 13px/1.53847em var(--body); }
.s-txa .done button { border: 1px solid #887c66; background: #fff; color: #2b261d; }
.s-txa .done b { font-size: 15px; border-radius: 3px; }
.s-txa blockquote { margin: 10px 0 14px; max-height: 176px; overflow: auto; white-space: pre-wrap; overflow-wrap: anywhere; font-size: 14px; line-height: 1.42858em; }
.s-txa .sr,.s-file .sr,.s-bdg .sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (hover:hover) {
  .s-txa button:hover { background: #4a4233; }
  .s-txa .done button:hover { background: #efeae1; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout, ResizeObserver) {
document.querySelectorAll('.s-txa:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-txa[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for], [aria-describedby]').forEach(el => {
    for (const name of ['id', 'for', 'aria-describedby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // textarea: grows with the text up to a limit; text over the count stays, with a clear message
  (() => { const s = demo; const f = $('form', s), t = $('textarea', s), er = $('.er', s), ct = $('.ct', s), say = $('.sr', s), go = $('button', f), done = $('.done', s), MAX = 140; let timer;
    const left = () => { const n = MAX - t.value.length, w = Math.abs(n) === 1 ? 'character' : 'characters'; return n < 0 ? `${-n} ${w} too many` : `${n} ${w} left`; };
    const grow = () => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; };
    const draw = () => { grow(); ct.textContent = left(); f.classList.toggle('bad', t.value.length > MAX); er.textContent = ''; t.removeAttribute('aria-invalid'); };
    t.addEventListener('input', () => { draw(); clearTimeout(timer); timer = setTimeout(() => { say.textContent = left(); }, 1000); });   // a screen reader hears the count after a pause, not on each key
    f.addEventListener('submit', e => { e.preventDefault(); if (go.ariaBusy === 'true') return; const n = t.value.length, bad = !t.value.trim() ? 'Enter what is wrong.' : n > MAX ? 'Make the text shorter.' : '';
      er.textContent = bad; if (bad) { f.classList.add('bad'); t.setAttribute('aria-invalid', 'true'); return t.focus(); }
      go.ariaBusy = 'true'; go.textContent = 'Sending…'; setTimeout(() => { go.ariaBusy = null; go.textContent = 'Send report'; $('blockquote', s).textContent = t.value.trim(); f.hidden = true; done.hidden = false; $('b', done).focus(); }, 1000); });
    $('button', done).addEventListener('click', () => { done.hidden = true; f.hidden = false; grow(); t.focus(); });
    draw(); new ResizeObserver(() => { if (t.offsetWidth) grow(); }).observe(s);
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  const watchers = new Set(); signal.addEventListener('abort', () => watchers.forEach(w => w.disconnect()));
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; },
    function (run, options) { const w = new ResizeObserver(run, options); watchers.add(w); return w; }
  ];
}

class KuiTextarea extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-textarea')) customElements.define('kui-textarea', KuiTextarea);
}
