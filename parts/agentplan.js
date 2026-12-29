// Agent plan and progress, from kindofui: https://kindofui.suryapratik.dev/patterns/agentplan
// SPDX-License-Identifier: MIT-0
// Use it as <kui-agentplan></kui-agentplan>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-aipl s-ai">
    <div class="hd"><b>Move the team lunch to Friday</b><span class="n">0 of 4 done</span></div>
    <progress max="4" value="0" aria-label="Steps done"></progress>
    <ol><li><span>Check that the room is free</span><em>Waiting</em></li><li><span>Move the calendar event</span><em>Waiting</em></li><li><span>Message 8 guests</span><em>Waiting</em></li><li><span>Change the food order</span><em>Waiting</em></li></ol>
    <p class="st" role="status"></p>
    <div class="row"><button type="button" class="b p go">Start</button><button type="button" class="b try" hidden="">Try again</button><button type="button" class="b skip" hidden="">Skip this step</button><button type="button" class="b undo" hidden="">Undo</button></div>
    <div class="bad"><button type="button" class="fail">Make it fail: break the last step</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-aipl :where(button, p, ol, li, b, em, progress) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aipl, .s-aipl *, .s-aipl *::before, .s-aipl *::after { box-sizing: border-box; }
.s-aipl { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aipl button { font: inherit; cursor: pointer; }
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
.s-aimd,.s-aiat,.s-aist,.s-airg,.s-aifb,.s-aipl,.s-aiok,.s-ailm { background: #fff; color: #1f2430; padding: 16px 18px 0; font: 13px/1.5 var(--body); }
.s-ai .q,.s-ailm .u { justify-self: end; align-self: end; max-width: 88%; background: #eef0f4; border-radius: 12px; padding: 6px 12px; }
.s-ai .hd { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.s-aiat progress,.s-aipl progress { width: 100%; height: 5px; border: 0; border-radius: 3px; overflow: hidden; background: #dfe3ea; appearance: none; -webkit-appearance: none; }
.s-aiat progress::-webkit-progress-bar,.s-aipl progress::-webkit-progress-bar { background: #dfe3ea; }
.s-aiat progress::-webkit-progress-value,.s-aipl progress::-webkit-progress-value { background: #3557e0; }
.s-aiat progress::-moz-progress-bar,.s-aipl progress::-moz-progress-bar { background: #3557e0; }
.s-aist em,.s-aipl em { font-style: normal; font-size: 12px; }
.s-aipl { overflow-wrap: anywhere; gap: 8px; }
.s-aipl .n { font-size: 12px; color: #5b6475; white-space: nowrap; }
.s-aipl ol { margin: 0; padding: 0; list-style: none; }
.s-aipl li { display: flex; justify-content: space-between; gap: 10px; padding: 5px 0; border-bottom: 1px solid #eef0f3; }
.s-aipl em { color: #5b6475; line-height: 1.66667em; }
.s-aipl em.now { color: #1f2430; font-weight: 600; }
.s-aipl em.ok { color: #23663b; }
.s-aipl em.err { color: #b42318; font-weight: 600; }
.s-aipl .st { min-height: 20px; color: #3c4454; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-aipl:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // agent plan: the steps are visible first, then run; the last one can fail
  (() => { const s = demo; const li = $$('li', s), n = $('.n', s), bar = $('progress', s), st = $('.st', s), go = $('.go', s), tr = $('.try', s), sk = $('.skip', s), un = $('.undo', s); let k = 0, tm, bad = false, on2 = false;
    const mark = (i, t, c) => { const e = $('em', li[i]); e.textContent = t; e.className = c || ''; }, count = () => { const d = li.filter(x => $('em', x).textContent === 'Done').length; bar.value = d; n.textContent = d + ' of 4 done'; };
    const btn = (g, f, u) => { const a = document.activeElement, had = [go, tr, sk, un].includes(a); go.textContent = g || 'Start'; go.hidden = !g; tr.hidden = sk.hidden = !f; un.hidden = !u; if (had && a.hidden) [go, tr, un].find(b => !b.hidden).focus({ preventScroll: true }); };
    const step = () => { if (k > 3) { on2 = false; btn('', false, true); st.textContent = 'The lunch is on Friday.'; return; } mark(k, 'Working', 'now'); st.textContent = $('span', li[k]).textContent;
      tm = setTimeout(() => { if (bad && k === 3) { bad = on2 = false; mark(3, 'Failed', 'err'); st.textContent = 'The caterer did not answer. The food is still ordered for Thursday.'; btn('', true, true); return; } mark(k, 'Done', 'ok'); k++; count(); step(); }, 700); };
    const start = () => { on2 = true; btn('Pause'); step(); }, clear = () => { clearTimeout(tm); on2 = false; k = 0; li.forEach((x, i) => mark(i, 'Waiting')); count(); };
    go.addEventListener('click', e => { if (e.detail > 1) return; if (on2) { clearTimeout(tm); on2 = false; mark(k, 'Paused'); st.textContent = 'Paused. Nothing more happens until you continue.'; btn('Continue', false, k > 0); } else { if (go.textContent === 'Start') { bad = false; clear(); } start(); } });
    tr.addEventListener('click', start);
    sk.addEventListener('click', () => { mark(3, 'Skipped'); st.textContent = 'Skipped. Change the food order yourself.'; btn('', false, true); });
    un.addEventListener('click', () => { const told = $('em', li[2]).textContent === 'Done'; clear(); st.textContent = 'Undone. The lunch is on Thursday again.' + (told ? ' The 8 messages cannot come back.' : ''); btn('Start'); });
    $('.fail', s).addEventListener('click', () => { clear(); bad = true; start(); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      get activeElement() { return root.activeElement || document.activeElement; }
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiAgentplan extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-agentplan')) customElements.define('kui-agentplan', KuiAgentplan);
}
