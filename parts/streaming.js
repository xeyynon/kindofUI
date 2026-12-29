// Streaming response, from kindofui: https://kindofui.suryapratik.dev/patterns/streaming
// SPDX-License-Identifier: MIT-0
// Use it as <kui-streaming></kui-streaming>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-strm s-ai">
    <div class="q">What should I pack for Ladakh in June?</div>
    <div class="a"><span id="st-t"></span><span class="crt" id="st-c"></span></div>
    <div class="ft"><small id="st-s" role="status"></small>
    <div class="ctl"><button id="st-co" type="button" hidden="">Continue</button><button id="st-go" type="button">Regenerate</button><button id="st-stop" type="button" hidden="">Stop</button><button id="st-cp" type="button">Copy</button></div></div>
    <div class="bad"><button type="button" class="fail">Make it fail: stop half way</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-strm :where(button, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-strm, .s-strm *, .s-strm *::before, .s-strm *::after { box-sizing: border-box; }
.s-strm { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-strm button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-ai.s-pb .bad { margin: 0 -20px; }
.s-strm { background: #fff; color: #1f2430; padding: 16px 18px; gap: 10px; font-size: 13px; }
.s-strm .q { align-self: end; background: #f1f3f8; border-radius: 14px 14px 4px 14px; padding: 7px 12px; max-width: 85%; }
.s-strm .a { flex-grow: 1; line-height: 1.55; }
.s-strm .crt { display: inline-block; width: 8px; height: 14px; background: #3557e0; vertical-align: -2px; margin-left: 2px; animation: blink 1s steps(2) infinite; }
.s-strm .crt.off { display: none; }
.s-strm .ctl { display: flex; gap: 6px; }
.s-strm .ctl button { border: 1px solid #e3e6ec; background: #fff; border-radius: 7px; padding: 5px 10px; font-size: 11px; color: #1f2430; }
.s-ai { height: 340px; display: flex; flex-direction: column; padding-bottom: 0; }
.s-ai>* { flex: none; }
.s-ai .bad { align-self: stretch; margin: auto -18px 0; min-height: 36px; padding: 0 16px; display: flex; align-items: center; justify-content: space-between; gap: 10px; border-top: 1px solid #e3e6ec; background: #fff; font-size: 12px; color: #5b6475; }
.s-ai .bad .fail { border: 0; background: none; padding: 4px 0; min-height: 28px; font: 500 12px var(--body); color: #3c4454; text-align: start; text-decoration: underline; text-decoration-color: #a3aab8; text-underline-offset: 3px; }
.s-ai .bad .fail:hover { text-decoration-color: currentColor; }
.s-ai .bad span { white-space: nowrap; }
.s-ai .b { min-height: 30px; padding: 4px 11px; border: 1px solid #b9c0cc; border-radius: 7px; background: #fff; color: #1f2430; font: 500 12.5px/1.3 var(--body); white-space: nowrap; }
.s-ai .b:hover { background: #f3f5f8; }
.s-ai .b.p { background: #1f2430; border-color: #1f2430; color: #fff; }
.s-ai .b.p:hover { background: #343b4b; }
.s-ai .b:disabled { color: #6b7280; background: #f3f5f8; cursor: default; }
.s-ai .row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.s-ai p { margin: 0; }
.s-ai .err { color: #b42318; }
.s-ai svg { flex: none; }
.s-ai .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (max-width:360px) {
  .s-ai { height: 390px; }
}
@media (pointer:coarse) {
  .s-ai .b,.s-ai .bad .fail { min-height: 34px; }
}
.s-strm .ft { display: flex; flex-wrap: wrap; gap: 6px 10px; align-items: center; justify-content: space-between; }
.s-strm .ft small { font-size: 12px; color: #5b6475; }
.s-strm .ft small.err { color: #b42318; }
.s-strm .ctl { margin-left: auto; }
.s-strm .ctl button { min-height: 28px; }
.s-voice.s-ai { background: #161a22; gap: 10px; --ring: #9db4ff; }
.s-ai .q,.s-ailm .u { justify-self: end; align-self: end; max-width: 88%; background: #eef0f4; border-radius: 12px; padding: 6px 12px; }
.s-ai .hd { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
@keyframes blink {
  50%{opacity:.25}
}
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-strm, .s-strm *, .s-strm *::before, .s-strm *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout, setInterval) {
document.querySelectorAll('.s-strm:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-strm[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); return el; };

  (() => { const A = 'Layers matter most. Days in Leh are often around 20 to 25°C, but nights get cold and high passes can drop below freezing. Pack a fleece, a down jacket and thermal innerwear. Add sunscreen and sunglasses, since UV is strong at 3,500 m, and carry a refillable bottle to help with the altitude.';
    const out = $('#st-t'), c = $('#st-c'), go = $('#st-go'), stop = $('#st-stop'), more = $('#st-co'), st = $('#st-s'); if (!out) return; let tm, i = 0; const w = A.split(' ');
    out.textContent = A; c.classList.add('off');
    /* the words are not a live region: a screen reader hears the start and the end, not every word */
    const fin = (m, bad) => { const f = document.activeElement; clearInterval(tm); c.classList.add('off'); stop.hidden = true; go.hidden = false; more.hidden = i >= w.length; st.textContent = m; st.classList.toggle('err', !!bad); if (f === stop) (more.hidden ? go : more).focus({ preventScroll: true }); };
    const run = (from, end) => { const f = document.activeElement; i = from; out.textContent = w.slice(0, i).join(' '); st.textContent = 'Writing the answer'; st.classList.remove('err'); c.classList.remove('off'); go.hidden = more.hidden = true; stop.hidden = false; if (f === go || f === more) stop.focus({ preventScroll: true }); clearInterval(tm);
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      tm = setInterval(() => { i = calm ? end : i + 1; out.textContent = w.slice(0, i).join(' '); if (i >= end) end < w.length ? fin('The connection dropped. This is only the first part.', true) : fin('The answer is complete.'); }, 70); };
    go.addEventListener('click', () => run(0, w.length)); more.addEventListener('click', () => run(i, w.length)); stop.addEventListener('click', e => { if (e.detail < 2) fin('You stopped the answer.'); });
    $('.fail', out.closest('.s-strm')).addEventListener('click', () => run(0, 24));
    on('#st-cp', 'click', e => { const b = e.currentTarget; try { navigator.clipboard && navigator.clipboard.writeText(out.textContent).catch(() => {}); } catch (_) {} b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1400); });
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
      querySelectorAll: s => root.querySelectorAll(s),
      get activeElement() { return root.activeElement || document.activeElement; }
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; },
    (...a) => { const id = signal.aborted ? 0 : setInterval(...a); intervals.add(id); return id; }
  ];
}

class KuiStreaming extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-streaming')) customElements.define('kui-streaming', KuiStreaming);
}
