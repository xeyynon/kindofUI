// Background task that reports back, from kindofui: https://kindofui.suryapratik.dev/patterns/aibackground
// SPDX-License-Identifier: MIT-0
// Use it as <kui-aibackground></kui-aibackground>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-aibg s-aic s-ai">
    <div class="jb"><span><b>Compare 6 washing machines</b><span class="sm jl">Not started</span></span><button type="button" class="b p go">Start</button></div>
    <div class="ask" hidden=""><button type="button" class="b p fi">Finish with 4</button><button type="button" class="b re">Try the 2 again</button></div>
    <div class="lg"><p class="q">What goes with lentil soup?</p><p class="an">Flatbread, a lemon and a small salad.</p></div>
    <div class="rp" hidden=""><b class="t" tabindex="-1">6 washing machines</b><p class="an"></p></div>
    <button type="button" class="b nx">And for dessert?</button>
    <p class="vh" role="status"></p>
    <div class="bad"><button type="button" class="fail">Make it fail: it needs an answer</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-aibg :where(button, p, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aibg, .s-aibg *, .s-aibg *::before, .s-aibg *::after { box-sizing: border-box; }
.s-aibg { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aibg button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-ai.s-pb .bad { margin: 0 -20px; }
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
.s-voice.s-ai { background: #161a22; gap: 10px; --ring: #9db4ff; }
.s-ai .q,.s-ailm .u { justify-self: end; align-self: end; max-width: 88%; background: #eef0f4; border-radius: 12px; padding: 6px 12px; }
.s-ai .hd { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.s-aic { background: #fff; color: #1f2430; padding: 16px 18px 0; font: 13px/1.5 var(--body); gap: 8px; }
.s-aic .st { min-height: 20px; color: #3c4454; }
.s-aic .st.err { color: #b42318; }
.s-aic .sm { font-size: 12px; color: #5b6475; }
.s-aic ul { list-style: none; margin: 0; padding: 0; }
.s-aic input:not([type="checkbox"]),.s-aic textarea { width: 100%; height: 32px; min-width: 0; border: 1px solid #868e9c; border-radius: 7px; padding: 0 10px; font: 13px var(--body); color: #1f2430; background: #fff; }
.s-aic input[readonly]:focus-visible { outline: 2px solid #3557e0; outline-offset: 1px; }
.s-aibg { gap: 10px; }
.s-aibg .jb { display: flex; align-items: center; gap: 10px; padding: 0 0 10px; border-bottom: 1px solid #d6dae1; }
.s-aibg .jb>span { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.s-aibg .jl { display: block; }
.s-aibg .jl.err { color: #b42318; }
.s-aibg .ask { display: flex; flex-wrap: wrap; gap: 6px; }
.s-aibg .lg,.s-aibg .rp { display: grid; grid-template-columns: minmax(0,1fr); gap: 10px; }
.s-aibg .q { overflow-wrap: anywhere; }
.s-aibg .an { font-size: 14px; overflow-wrap: anywhere; }
.s-aibg .rp .t { font-size: 15px; }
.s-aibg .nx { align-self: end; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-aibg:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // background task: one line with the state, while the chat goes on; the question comes to the person
  (() => { const s = demo; const jl = $('.jl', s), go = $('.go', s), ask = $('.ask', s), fi = $('.fi', s), lg = $('.lg', s), rp = $('.rp', s), nx = $('.nx', s), st = $('.vh', s); let k = 0, now = 'new', all = true, bad = false, tm, c = 0;
    const C = [['And for dessert?', 'Baked apples. They need 40 minutes in the oven.'], ['Can I make it today?', 'Yes. The soup tastes better on the next day.'], ['What goes with lentil soup?', 'Flatbread, a lemon and a small salad.']];
    const line = (x, err) => { jl.textContent = x; jl.classList.toggle('err', !!err); }, chat = v => { lg.hidden = !v; nx.hidden = !v; rp.hidden = v; };
    const label = () => { go.hidden = now === 'ask'; go.textContent = { new: 'Start', run: 'Stop', done: rp.hidden ? 'Open' : 'Back to the chat' }[now] || 'Start'; go.classList.toggle('p', now === 'new' || (now === 'done' && rp.hidden)); ask.hidden = now !== 'ask'; };
    const end = () => { now = 'done'; line(all ? 'Report ready: 6 machines' : 'Report ready: 4 of 6 machines'); label(); st.textContent = 'The report on washing machines is ready.'; };
    const step = () => { if (bad && k === 4) { now = 'ask'; bad = false; line('Stopped at 4 of 6. Two shops did not open. What now?', true); label(); st.textContent = jl.textContent; return; } if (k === 6) return end(); k++; line('Reading shop ' + k + ' of 6'); tm = setTimeout(step, 700); };
    const run = from => { clearTimeout(tm); k = from; now = 'run'; chat(true); label(); step(); };
    go.addEventListener('click', e => { if (e.detail > 1) return;
      if (now === 'new') { all = true; st.textContent = 'The task has started. You can go on with the chat.'; run(0); }
      else if (now === 'run') { clearTimeout(tm); now = 'new'; line('Stopped. Nothing was saved.'); label(); st.textContent = jl.textContent; }
      else if (rp.hidden) { chat(false); $('.an', rp).textContent = all ? 'Machine B costs the least in 5 years: ₹31,400 with power and water. Machine E is cheaper to buy, but it uses more water.' : 'Machine B costs the least of the 4 that I could read: ₹31,400 in 5 years. Machines C and F are not in this report.'; $('.rp .t', s).textContent = all ? '6 washing machines' : '4 of 6 washing machines'; label(); $('.rp .t', s).focus({ preventScroll: true }); }
      else { chat(true); label(); } });
    fi.addEventListener('click', () => { all = false; end(); go.focus({ preventScroll: true }); });
    $('.re', s).addEventListener('click', () => { all = true; st.textContent = 'The task goes on.'; run(4); go.focus({ preventScroll: true }); });
    nx.addEventListener('click', () => { $('.q', lg).textContent = C[c][0]; $('.an', lg).textContent = st.textContent = C[c][1]; c = (c + 1) % C.length; nx.textContent = C[c][0]; });
    $('.fail', s).addEventListener('click', () => { bad = true; run(2); });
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

class KuiAibackground extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-aibackground')) customElements.define('kui-aibackground', KuiAibackground);
}
