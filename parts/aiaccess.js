// Connect an app to the AI, from kindofui: https://kindofui.suryapratik.dev/patterns/aiaccess
// SPDX-License-Identifier: MIT-0
// Use it as <kui-aiaccess></kui-aiaccess>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-aiac s-aic s-ai">
    <b class="t" tabindex="-1">Connect your calendar?</b>
    <p class="wy">The AI needs it to answer "When am I free on Thursday?"</p>
    <div class="ls">
      <label><span>See your events</span><select><option>Always allow</option><option>Ask each time</option><option>Never</option></select></label>
      <label><span>Add and move events</span><select><option>Always allow</option><option selected="">Ask each time</option><option>Never</option></select></label>
      <label><span>Delete events</span><select><option>Always allow</option><option>Ask each time</option><option selected="">Never</option></select></label>
    </div>
    <p class="st" role="status"></p>
    <div class="row"><button type="button" class="b p go">Connect</button><button type="button" class="b no">Not now</button></div>
    <div class="bad"><button type="button" class="fail">Make it fail: a part is blocked</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-aiac :where(button, select, label, p, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aiac, .s-aiac *, .s-aiac *::before, .s-aiac *::after { box-sizing: border-box; }
.s-aiac { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aiac button { font: inherit; cursor: pointer; }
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
.s-aiac select,.s-aisc select { height: 30px; border: 1px solid #868e9c; border-radius: 6px; padding: 0 6px; font: 13px var(--body); color: #1f2430; background: #fff; }
.s-aiac select:disabled { opacity: 1; color: #5b6475; background: #f3f5f8; border-color: #c9ced8; }
.s-aiac .t { font-size: 15px; }
.s-aiac .wy { color: #475063; }
.s-aiac .ls { border-bottom: 1px solid #e9ecf1; }
.s-aiac .ls label { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 38px; border-top: 1px solid #e9ecf1; }
.s-aiac .ls span { min-width: 0; overflow-wrap: anywhere; }
.s-aiac select { width: 138px; flex: none; }
.s-aiac .st { min-height: 39px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-aiac:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // connect an app: each right has its own choice; the other app can allow less than the person does
  (() => { const s = demo; const t = $('.t', s), wy = $('.wy', s), l = $$('select', s), st = $('.st', s), go = $('.go', s), no = $('.no', s); let on = false, cut = false;
    const DO = ['see your events', 'add or move events', 'delete events'], say = (x, bad) => { st.textContent = x; st.classList.toggle('err', !!bad); };
    const label = () => { t.textContent = on ? 'Your calendar is connected' : 'Connect your calendar?'; go.textContent = cut ? 'Use it to read only' : on ? 'Disconnect' : 'Connect'; go.classList.toggle('p', cut || !on); no.hidden = on && !cut; no.textContent = cut ? 'Disconnect' : 'Not now'; };
    const answer = () => l[0].value === 'Never' ? 'Connected. But the AI cannot see your events, so it cannot answer.' : l[0].value === 'Always allow' ? 'You are free on Thursday from 2 PM to 5 PM.' : 'Connected. The AI asks you before it looks at your events.';
    const block = v => l.slice(1).forEach(x => { x.disabled = v; x.options[2].textContent = v ? 'Blocked' : 'Never'; if (v) x.selectedIndex = 2; });
    const off = m => { on = cut = false; block(false); l.forEach((x, i) => { x.selectedIndex = i; }); label(); say(m); go.focus({ preventScroll: true }); };
    l.forEach((x, i) => x.addEventListener('change', () => { if (!on) return say(''); say(x.value === 'Never' ? 'Saved. The AI cannot ' + DO[i] + ' now.' : x.value === 'Always allow' ? 'Saved. The AI can ' + DO[i] + ' and does not ask first.' : 'Saved. The AI asks before it can ' + DO[i] + '.'); }));
    go.addEventListener('click', e => { if (e.detail > 1) return; if (cut) { cut = false; label(); say('The AI only reads. ' + answer()); return; } if (on) return off('Disconnected. The AI cannot open your calendar now.'); on = true; label(); say(answer()); });
    no.addEventListener('click', () => cut ? off('Disconnected. The AI cannot open your calendar now.') : say('Not connected. The AI cannot tell you when you are free. You can still ask other things.'));
    $('.fail', s).addEventListener('click', () => { l[0].selectedIndex = 0; on = cut = true; block(true); label(); say('Your company lets the AI see events, but not change them.', true); });
    label();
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

class KuiAiaccess extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-aiaccess')) customElements.define('kui-aiaccess', KuiAiaccess);
}
