// Prompt box, from kindofui: https://kindofui.suryapratik.dev/patterns/promptbox
// SPDX-License-Identifier: MIT-0
// Use it as <kui-promptbox></kui-promptbox>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-pb s-ai">
    <div class="greet">Good evening, Surya</div>
    <form class="box" id="pb-f">
      <div class="att" id="pb-att"><span class="fchip">brief.pdf <button type="button" aria-label="Remove brief.pdf"><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></div>
      <textarea id="pb-t" rows="2" placeholder="Ask anything…" aria-label="Message">Summarise this brief in 5 bullet points</textarea>
      <div class="tools"><button type="button" class="ic" id="pb-a" aria-label="Attach file"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M8 3v10M3 8h10"></path></svg></button><span class="model">Fast</span><button class="send" id="pb-s" aria-label="Send"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button></div>
    </form>
    <div class="after"><small class="st" id="pb-st" role="status"></small><button type="button" class="b" id="pb-r" hidden="">Try again</button></div>
    <div class="bad"><button type="button" class="fail">Make it fail: lose the connection</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, Figtree */
/* the tag styles of your page do not change this demo */
.s-pb :where(button, textarea, form, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-pb, .s-pb *, .s-pb *::before, .s-pb *::after { box-sizing: border-box; }
.s-pb { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-pb button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-sf .sb:focus-within,.s-pb .box:focus-within { outline: 2px solid var(--ring,#3557e0); outline-offset: 2px; }
.s-pb { overflow-wrap: anywhere; background: #faf9f7; color: #1f2430; padding: 14px 20px; gap: 10px; font-size: 13px; }
.s-pb>:first-child,.s-sugg>:first-child,.s-voice>:first-child { margin-top: auto; }
.s-pb .after { margin-bottom: auto; }
.s-ai.s-pb .bad { margin: 0 -20px; }
.s-pb .greet { font: 600 20px var(--display); text-align: center; }
.s-pb .box { background: #fff; border: 1px solid #e2e0dc; border-radius: 16px; padding: 10px 12px; box-shadow: 0 4px 14px rgba(0,0,0,.05); display: grid; gap: 6px; }
.s-pb .box:focus-within { border-color: #b9b4ab; }
.s-pb .att { display: flex; gap: 6px; flex-wrap: wrap; }
.s-pb .fchip { display: inline-flex; gap: 6px; align-items: center; background: #f3f1ee; border-radius: 8px; padding: 4px 8px; font-size: 11px; }
.s-pb .fchip button { border: 0; background: none; padding: 0; color: #6e6e6e; }
.s-pb textarea { border: 0; resize: none; font: 13px/1.45 var(--body); outline: none; background: none; color: #1f2430; }
.s-pb .tools { display: flex; align-items: center; gap: 8px; }
.s-pb .ic { width: 28px; height: 28px; border-radius: 8px; border: 1px solid #e2e0dc; background: #fff; color: #1f2430; }
.s-pb .model { font-size: 11px; color: #6e6e6e; margin-left: auto; }
.s-pb .send { width: 30px; height: 30px; border-radius: 9px; border: 0; background: #1f2430; color: #fff; font-weight: 700; }
.s-pb .send:disabled { background: #d6d3ce; cursor: default; }
.s-pb .st { text-align: center; color: #15803d; min-height: 16px; }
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
.s-pb .after { display: flex; align-items: center; justify-content: center; gap: 10px; min-height: 34px; }
.s-pb .st.err { color: #b42318; text-align: left; }
.s-pb .fchip button,.s-pb .ic,.s-pb .send { display: grid; place-items: center; }
.s-pb .fchip button { width: 24px; height: 24px; margin: -4px -6px -4px -4px; }
.s-voice.s-ai { background: #161a22; gap: 10px; --ring: #9db4ff; }
.s-ai .q,.s-ailm .u { justify-self: end; align-self: end; max-width: 88%; background: #eef0f4; border-radius: 12px; padding: 6px 12px; }
.s-ai .hd { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-pb:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-pb[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  const on = (sel, ev, fn) => { const el = $(sel); if (el) el.addEventListener(ev, fn); return el; };

  /* Every AI card has one quiet "Make it fail" button. It breaks the demo in one way, and the demo offers a way back. Nothing here calls an AI: all answers are fixed text. */
  (() => { const t = $('#pb-t'), s = $('#pb-s'), st = $('#pb-st'), att = $('#pb-att'), f = $('#pb-f'), r = $('#pb-r'); if (!f) return; let lost = false;
    const x = att.innerHTML, chip = n => x.replaceAll('brief.pdf', n);
    const u = () => s.disabled = !t.value.trim(); t.addEventListener('input', () => { u(); t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 114) + 'px'; }); u();
    const say = (m, bad) => { st.textContent = m; st.classList.toggle('err', !!bad); r.hidden = !bad; };
    att.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { b.closest('.fchip').remove(); $('#pb-a').focus(); } });
    on('#pb-a', 'click', e => e.detail > 1 || att.insertAdjacentHTML('beforeend', chip('notes.txt')));
    f.addEventListener('submit', e => { e.preventDefault(); if (!t.value.trim()) return;
      if (lost) { lost = false; say('Not sent. The connection dropped. Your text and files are still here.', true); return; }
      say('Sent: "' + t.value.trim().slice(0, 40) + '"'); t.value = ''; att.innerHTML = ''; if (document.activeElement === s) t.focus(); u(); });
    t.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } });
    r.addEventListener('click', () => { f.requestSubmit(); t.focus({ preventScroll: true }); });
    $('.fail', f.parentNode).addEventListener('click', () => { if (!t.value.trim()) { t.value = 'Summarise this brief in 5 bullet points'; att.innerHTML = x; u(); } lost = true; f.requestSubmit(); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s),
      get activeElement() { return root.activeElement || document.activeElement; }
    }
  ];
}

class KuiPromptbox extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-promptbox')) customElements.define('kui-promptbox', KuiPromptbox);
}
