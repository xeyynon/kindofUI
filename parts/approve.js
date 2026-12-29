// Approve before the AI acts, from kindofui: https://kindofui.suryapratik.dev/patterns/approve
// SPDX-License-Identifier: MIT-0
// Use it as <kui-approve></kui-approve>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-aiok s-ai">
    <p class="rq">You asked: tell the customers with late orders.</p>
    <div class="pn" role="group" aria-labelledby="ok-h">
      <p class="t" id="ok-h" tabindex="-1">Send this email?</p>
      <dl><dt>Email</dt><dd>Your order is 2 days late</dd><dt><label for="ok-l">To</label></dt><dd><select id="ok-l"><option value="214">Late orders, 214 customers</option><option value="3,920">All customers, 3,920 people</option></select></dd><dt>Undo</dt><dd>Not possible. You cannot call back an email after it goes out.</dd></dl>
      <div class="row"><button type="button" class="b no">Do not send</button><button type="button" class="b p yes">Send to 214 customers</button></div>
    </div>
    <p class="st" role="status"></p>
    <button type="button" class="b rs" hidden="">Start again</button>
    <div class="bad"><button type="button" class="fail">Make it fail: the wrong list</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-aiok :where(button, select, label, p, dl, dt, dd) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aiok, .s-aiok *, .s-aiok *::before, .s-aiok *::after { box-sizing: border-box; }
.s-aiok { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aiok button { font: inherit; cursor: pointer; }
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
.s-aiok { gap: 9px; overflow-wrap: anywhere; }
.s-aiok .rq { color: #475063; }
.s-aiok .pn { border: 1px solid #c9ced8; border-radius: 10px; padding: 11px 13px; display: grid; grid-template-columns: minmax(0,1fr); gap: 8px; }
.s-aiok .t { font-weight: 600; font-size: 15px; }
.s-aiok dl { margin: 0; display: grid; grid-template-columns: minmax(42px,max-content) minmax(0,1fr); gap: 5px 10px; align-items: baseline; }
.s-aiok dt { color: #5b6475; }
.s-aiok dd { margin: 0; }
.s-aiok select { width: 100%; height: 30px; border: 1px solid #868e9c; border-radius: 6px; padding: 0 6px; font: 13px var(--body); color: #1f2430; background: #fff; }
.s-aiok .st { min-height: 20px; color: #3c4454; }
.s-aiok .st.err { color: #b42318; }
.s-aiok .rs { align-self: start; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-aiok:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-aiok[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-labelledby], [for]').forEach(el => {
    for (const name of ['id', 'aria-labelledby', 'for']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // approve: the panel names the action and who gets it; the button follows the list
  (() => { const s = demo; const pn = $('.pn', s), t = $('.t', s), l = $('select', s), yes = $('.yes', s), st = $('.st', s), rs = $('.rs', s);
    const sync = () => { yes.textContent = 'Send to ' + l.value + (l.value === '214' ? ' customers' : ' people'); }, show = () => { pn.hidden = false; rs.hidden = true; st.classList.remove('err'); sync(); t.focus({ preventScroll: true }); };
    const done = m => { pn.hidden = true; rs.hidden = false; st.classList.remove('err'); st.textContent = m; rs.focus({ preventScroll: true }); };
    l.addEventListener('change', () => { sync(); st.classList.remove('err'); st.textContent = l.value === '214' ? 'The list is right now: late orders only.' : 'This list has every customer, not only late orders.'; if (l.value !== '214') st.classList.add('err'); });
    yes.addEventListener('click', () => done('Sent to ' + l.value + (l.value === '214' ? ' customers with late orders.' : ' people. You cannot call it back.')));
    $('.no', s).addEventListener('click', () => done('Nothing was sent.'));
    rs.addEventListener('click', () => { l.value = '214'; st.textContent = ''; show(); });
    $('.fail', s).addEventListener('click', () => { l.value = '3,920'; show(); st.textContent = 'Check the list. The AI chose every customer.'; st.classList.add('err'); });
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

class KuiApprove extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-approve')) customElements.define('kui-approve', KuiApprove);
}
