// Hand over to a person, from kindofui: https://kindofui.suryapratik.dev/patterns/handover
// SPDX-License-Identifier: MIT-0
// Use it as <kui-handover></kui-handover>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-aiho s-aic s-ai">
    <p class="q">My card was charged twice</p>
    <p class="an">I can see both payments. I cannot send money back, but a person can.</p>
    <div class="pn"><b tabindex="-1">What the person gets</b><ul><li>Order 5521, two payments of ₹899</li><li>This chat, 2 messages</li></ul></div>
    <p class="st" role="status"></p>
    <div class="row"><button type="button" class="b p go">Talk to a person</button><button type="button" class="b ml" hidden="">Answer me by email</button><button type="button" class="b no" hidden="">Leave the line</button></div>
    <div class="bad"><button type="button" class="fail">Make it fail: nobody is free</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-aiho :where(button, p, ul, li, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aiho, .s-aiho *, .s-aiho *::before, .s-aiho *::after { box-sizing: border-box; }
.s-aiho { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aiho button { font: inherit; cursor: pointer; }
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
.s-aiho .an { font-size: 14px; }
.s-aiho .pn { padding: 9px 12px; border: 1px solid #d6dae1; border-radius: 9px; }
.s-aiho .pn li { color: #3c4454; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-aiho:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // hand over: what the person gets, the place in the line, and a way on when nobody is free
  (() => { const s = demo; const pn = $('.pn', s), an = $('.an', s), st = $('.st', s), go = $('.go', s), ml = $('.ml', s), no = $('.no', s), T = an.textContent; let tm;
    const say = (t, bad) => { st.textContent = t; st.classList.toggle('err', !!bad); };
    const show = (a, b, c) => { const f = document.activeElement; go.hidden = !a; go.textContent = a || ''; ml.hidden = !b; no.hidden = !c; if ([go, ml, no].includes(f) && f.hidden) [go, ml, no].find(x => !x.hidden).focus({ preventScroll: true }); };
    const reset = m => { clearTimeout(tm); an.textContent = T; pn.hidden = false; show('Talk to a person'); say(m || ''); };
    const wait = () => { show('', false, true); say('You are number 2 in the line. About 3 minutes.'); tm = setTimeout(() => { say('You are next.'); tm = setTimeout(() => { pn.hidden = true; show('Start again'); an.textContent = 'Meera, support team: Hello, I have your chat and the order. I send the second ₹899 back today.'; say('Meera joined. The assistant does not write now.'); }, 1100); }, 1100); };
    go.addEventListener('click', () => go.textContent === 'Talk to a person' ? wait() : reset());
    no.addEventListener('click', e => e.detail > 1 || reset('You left the line. The chat is still here.'));
    ml.addEventListener('click', () => { pn.hidden = true; show('Start again'); an.textContent = 'The support team answers by email before 10 AM tomorrow. It has your chat and the order.'; say('Your request is saved.'); });
    $('.fail', s).addEventListener('click', () => { reset(); show('', true, false); say('Nobody is free now. The team is back tomorrow at 9 AM.', true); });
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

class KuiHandover extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-handover')) customElements.define('kui-handover', KuiHandover);
}
