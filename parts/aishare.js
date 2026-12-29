// Share a chat with a link, from kindofui: https://kindofui.suryapratik.dev/patterns/aishare
// SPDX-License-Identifier: MIT-0
// Use it as <kui-aishare></kui-aishare>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-aish s-aic s-ai">
    <b>Share this chat</b>
    <ol><li>Write a note for the next tenant</li><li>Sure. What must the note say?</li><li>My phone number is 555 0134</li></ol>
    <p class="wh">It shows these 3 messages, but not your name, file or new messages.</p>
    <div class="lk" hidden=""><input readonly="" aria-label="Link to this chat" value="https://chat.example/s/7f2k"><button type="button" class="b cp">Copy</button></div>
    <p class="st" role="status"></p>
    <div class="row"><button type="button" class="b p go">Create a link</button><button type="button" class="b cut" hidden="">Leave out message 3</button></div>
    <div class="bad"><button type="button" class="fail">Make it fail: a phone number</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-aish :where(button, input, p, ol, li, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aish, .s-aish *, .s-aish *::before, .s-aish *::after { box-sizing: border-box; }
.s-aish { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aish button { font: inherit; cursor: pointer; }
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
.s-aish ol { margin: 0; padding: 0; list-style: none; border: 1px solid #d6dae1; border-radius: 8px; }
.s-aish li { padding: 1px 10px; overflow-wrap: anywhere; }
.s-aish li+li { border-top: 1px solid #e9ecf1; }
.s-aish li.hit { color: #b42318; }
.s-aish li.out { color: #5b6475; text-decoration: line-through; }
.s-aish .wh { color: #475063; }
.s-aish .lk { display: flex; gap: 6px; }
.s-aish .lk input { flex: 1; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-aish:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // share a chat: what the link shows, before it exists; a private detail is named and can stay out
  (() => { const s = demo; const li = $$('li', s), wh = $('.wh', s), lk = $('.lk', s), f = $('.lk input', s), st = $('.st', s), go = $('.go', s), cut = $('.cut', s); let on = false, less = false;
    const say = (x, bad) => { st.textContent = x; st.classList.toggle('err', !!bad); };
    const draw = warn => { lk.hidden = !on; go.textContent = on ? 'Turn it off' : 'Create a link'; go.classList.toggle('p', !on); cut.hidden = !warn; cut.classList.toggle('p', !!warn); li[2].className = warn ? 'hit' : less ? 'out' : ''; wh.textContent = 'It shows ' + (less ? 'messages 1 and 2' : 'these 3 messages') + ', but not your name, file or new messages.'; };
    go.addEventListener('click', e => { if (e.detail > 1) return; on = !on; if (!on) less = false; draw(); say(on ? 'Anyone with the link can read these messages.' : 'The link is off. A person who copied the text still has it.'); });
    $('.cp', s).addEventListener('click', () => { const hand = () => { f.focus({ preventScroll: true }); f.select(); say('The browser did not copy it. The link is selected, so you can copy it.'); }; if (!navigator.clipboard) return hand(); navigator.clipboard.writeText(f.value).then(() => say('Link copied.'), hand); });
    cut.addEventListener('click', () => { less = true; draw(); say('The link shows 2 messages now. A person who opened it before can still have the number.'); go.focus({ preventScroll: true }); });
    $('.fail', s).addEventListener('click', () => { on = true; less = false; draw(true); say('Message 3 has your phone number. Anyone with the link can read it.', true); });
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

class KuiAishare extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-aishare')) customElements.define('kui-aishare', KuiAishare);
}
