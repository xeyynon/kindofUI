// Suggested prompts, from kindofui: https://kindofui.suryapratik.dev/patterns/suggestions
// SPDX-License-Identifier: MIT-0
// Use it as <kui-suggestions></kui-suggestions>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-sugg s-ai">
    <b>What can I help with?</b>
    <div class="gr2"><button type="button">Write a polite reminder to a client</button><button type="button">Explain a SQL join with an example</button><button type="button">Plan 3 days in Udaipur</button><button type="button">Summarise a long PDF</button></div>
    <div class="no" hidden=""><p>I cannot book a table. I have no access to the restaurant.</p><p>I can write the message for you to send.</p><div class="row"><button type="button" class="b p">Write the message</button><button type="button" class="b">Show all ideas</button></div></div>
    <form class="inp"><input id="sg-in" placeholder="Message" aria-label="Message" autocomplete="off"><button type="submit" aria-label="Send"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button></form>
    <p class="st" role="status"></p>
    <div class="bad"><button type="button" class="fail">Make it fail: ask for too much</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, Figtree */
/* the tag styles of your page do not change this demo */
.s-sugg :where(button, input, form, p, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-sugg, .s-sugg *, .s-sugg *::before, .s-sugg *::after { box-sizing: border-box; }
.s-sugg { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-sugg button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-pb>:first-child,.s-sugg>:first-child,.s-voice>:first-child { margin-top: auto; }
.s-ai.s-pb .bad { margin: 0 -20px; }
.s-sugg { background: #fff; color: #1f2430; padding: 14px 18px; gap: 12px; font-size: 12px; }
.s-sugg > b { font: 700 18px var(--display); text-align: center; }
.s-sugg .gr2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.s-sugg .gr2 button { border: 1px solid #e3e6ec; background: #fafbfc; border-radius: 10px; padding: 10px; text-align: left; display: grid; gap: 6px; font-size: 12px; line-height: 1.35; color: #1f2430; transition: border-color .15s,transform .15s; }
.s-sugg .gr2 button:hover { border-color: #3557e0; transform: translateY(-1px); }
.s-sugg .gr2 i { font-style: normal; color: #3557e0; }
.s-sugg .inp { display: flex; align-items: center; border: 1px solid #d6dae1; border-radius: 999px; padding: 4px 4px 4px 14px; }
.s-sugg .inp input { flex: 1; min-width: 0; border: 0; outline: none; font: 13px var(--body); color: #1f2430; background: none; }
.s-sugg .inp:focus-within { box-shadow: 0 0 0 2px #3557e0; }
.s-sugg .inp span { width: 28px; height: 28px; border-radius: 50%; background: #1f2430; color: #fff; display: grid; place-items: center; flex: none; }
.s-sugg .inp.fl { border-color: #3557e0; box-shadow: 0 0 0 3px rgba(53,87,224,.15); }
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
.s-sugg .no { display: grid; gap: 8px; font-size: 13px; }
.s-sugg .no .row { margin-top: 4px; }
.s-sugg .inp button { width: 28px; height: 28px; padding: 0; border: 0; border-radius: 50%; background: #1f2430; color: #fff; display: grid; place-items: center; flex: none; }
.s-sugg .st { min-height: 18px; color: #475063; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.s-voice.s-ai { background: #161a22; gap: 10px; --ring: #9db4ff; }
.s-ai .q,.s-ailm .u { justify-self: end; align-self: end; max-width: 88%; background: #eef0f4; border-radius: 12px; padding: 6px 12px; }
.s-ai .hd { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-sugg, .s-sugg *, .s-sugg *::before, .s-sugg *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-sugg:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-sugg[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  (() => { const i = $('#sg-in'), w = $('.s-sugg .inp'); if (!i) return; const s = w.parentNode, g = $('.gr2', s), no = $('.no', s), st = $('.st', s), b = $$('.no button', s);
    const fill = t => { i.value = t; w.classList.add('fl'); i.focus({ preventScroll: true }); }, back = () => { no.hidden = true; g.hidden = false; };
    $$('.gr2 button', s).forEach(x => x.addEventListener('click', () => { fill(x.textContent.trim()); st.textContent = ''; }));
    i.addEventListener('blur', () => w.classList.remove('fl'));
    w.addEventListener('submit', e => { e.preventDefault(); if (!i.value.trim()) return; st.textContent = 'Sent: "' + i.value.trim().slice(0, 36) + '"'; i.value = ''; back(); });
    $('.fail', s).addEventListener('click', () => { i.value = ''; g.hidden = true; no.hidden = false; st.textContent = 'You asked: book a table for Friday at 8'; });
    b[0].addEventListener('click', () => { back(); fill('Write a message to book a table for Friday at 8'); st.textContent = 'Ready. Send it, or change it first.'; });
    b[1].addEventListener('click', () => { back(); st.textContent = ''; $('button', g).focus({ preventScroll: true }); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    }
  ];
}

class KuiSuggestions extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-suggestions')) customElements.define('kui-suggestions', KuiSuggestions);
}
