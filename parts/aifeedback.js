// Feedback on an answer, from kindofui: https://kindofui.suryapratik.dev/patterns/aifeedback
// SPDX-License-Identifier: MIT-0
// Use it as <kui-aifeedback></kui-aifeedback>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-aifb s-ai">
    <div class="q">When is the library open on Sunday?</div>
    <p class="tx">The library is open from 10 AM to 4 PM on Sunday.</p>
    <p class="sr">Source: library hours page, "Sunday 10 AM to 4 PM"</p>
    <div class="th"><button type="button" class="up" aria-pressed="false" aria-label="Good answer"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M7 11v9H3v-9zM7 11l4-8a2.5 2.5 0 0 1 2.5 2.5V9H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7"></path></svg></button><button type="button" class="dn" aria-pressed="false" aria-label="Bad answer"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M7 13V4H3v9zM7 13l4 8a2.5 2.5 0 0 0 2.5-2.5V15H19a2 2 0 0 0 2-2.3l-1.2-7A2 2 0 0 0 17.8 4H7"></path></svg></button></div>
    <div class="why" role="group" aria-label="What was wrong? You can skip this" hidden=""><p>What was wrong? You can skip this.</p><div class="row"><button type="button" class="b">Wrong fact</button><button type="button" class="b">Not my question</button><button type="button" class="b skip">Skip</button></div></div>
    <p class="st" role="status"></p>
    <div class="row er" hidden=""><button type="button" class="b p fix">Check the answer again</button></div>
    <div class="bad"><button type="button" class="fail">Make it fail: a wrong answer</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-aifb :where(button, p) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aifb, .s-aifb *, .s-aifb *::before, .s-aifb *::after { box-sizing: border-box; }
.s-aifb { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aifb button { font: inherit; cursor: pointer; }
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
.s-aifb { gap: 8px; }
.s-aifb .tx { font-size: 14px; }
.s-aifb .sr { font-size: 12px; color: #5b6475; }
.s-aifb .th { display: flex; gap: 4px; margin-left: -6px; }
.s-aifb .th button { width: 32px; height: 30px; display: grid; place-items: center; border: 0; border-radius: 7px; background: none; color: #4f586a; }
.s-aifb .th button:hover { background: #eef1f6; }
.s-aifb .th button[aria-pressed="true"] { background: #1f2430; color: #fff; }
.s-aifb .why { display: grid; gap: 6px; }
.s-aifb .why .skip { border-color: transparent; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-aifb:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // feedback: a vote, an optional reason, and an honest word on what the report does
  (() => { const s = demo; const tx = $('.tx', s), up = $('.up', s), dn = $('.dn', s), why = $('.why', s), st = $('.st', s), er = $('.er', s), T = tx.textContent; let wrong = false;
    const vote = v => { up.setAttribute('aria-pressed', v === 1); dn.setAttribute('aria-pressed', v === -1); why.hidden = v !== -1; er.hidden = true; }, on1 = b => b.getAttribute('aria-pressed') === 'true';
    up.addEventListener('click', () => { const v = on1(up); vote(v ? 0 : 1); st.textContent = v ? 'Your vote is gone.' : 'Thank you. Your vote is saved.'; });
    dn.addEventListener('click', () => { const v = on1(dn); vote(v ? 0 : -1); st.textContent = v ? 'Your vote is gone.' : ''; });
    $$('.why button', s).forEach(b => b.addEventListener('click', () => { why.hidden = true; er.hidden = false; st.textContent = (b.classList.contains('skip') ? 'Vote sent with no reason.' : 'Report sent: ' + b.textContent.toLowerCase() + '.') + ' It does not change this answer.'; $('.fix', s).focus({ preventScroll: true }); }));
    $('.fix', s).addEventListener('click', () => { vote(0); tx.textContent = T; st.textContent = wrong ? 'Corrected. It matches the hours page now.' : 'Checked again. The answer matches the hours page.'; wrong = false; dn.focus({ preventScroll: true }); });
    $('.fail', s).addEventListener('click', () => { vote(0); wrong = true; tx.textContent = 'The library is open from 10 AM to 10 PM on Sunday.'; st.textContent = 'The answer and its source do not agree. Report it with the thumb down.'; });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s)
    }
  ];
}

class KuiAifeedback extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-aifeedback')) customElements.define('kui-aifeedback', KuiAifeedback);
}
