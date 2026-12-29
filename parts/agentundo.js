// Activity log with undo, from kindofui: https://kindofui.suryapratik.dev/patterns/agentundo
// SPDX-License-Identifier: MIT-0
// Use it as <kui-agentundo></kui-agentundo>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-aiun s-aic s-ai">
    <b>What the assistant did today</b>
    <ul></ul>
    <div class="er" hidden=""><p id="un-w">Asha moved the review to 4 PM after the assistant did. Undo also removes her change.</p><div class="row"><button type="button" class="b p" aria-describedby="un-w">Keep 4 PM</button><button type="button" class="b">Go back to 2 PM</button></div></div>
    <p class="st" role="status"></p>
    <div class="bad"><button type="button" class="fail">Make it fail: a person changed it too</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-aiun :where(button, p, ul, b, em) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aiun, .s-aiun *, .s-aiun *::before, .s-aiun *::after { box-sizing: border-box; }
.s-aiun { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aiun button { font: inherit; cursor: pointer; }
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
.s-aiun li { display: flex; align-items: center; gap: 8px; min-height: 44px; border-top: 1px solid #e9ecf1; }
.s-aiun li>span { flex: 1; min-width: 0; line-height: 1.35; }
.s-aiun li .sm { display: block; }
.s-aiun li.un .tx { color: #5b6475; text-decoration: line-through; }
.s-aiun li>em { font-style: normal; font-size: 12px; color: #5b6475; }
.s-aiun .er p { margin-bottom: 6px; color: #b42318; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-aiun:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-aiun[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-describedby]').forEach(el => {
    for (const name of ['id', 'aria-describedby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // activity log: Undo for each line; it stops when a person changed the same thing later
  (() => { const s = demo; const ul = $('ul', s), er = $('.er', s), st = $('.st', s);
    const L = [['Moved 14 newsletters to Archive', '9:12', 1], ['Moved the review from 2 PM to 3 PM', '9:20', 1], ['Sent the agenda to 5 people', '9:40', 0]];
    L.forEach(([t, at, can]) => { const li = document.createElement('li'); li.innerHTML = '<span><span class="tx"></span><span class="sm"></span></span>' + (can ? '<button type="button" class="b"></button>' : '<em>Cannot undo</em>'); $('.tx', li).textContent = t; $('.sm', li).textContent = at; ul.append(li); });
    const li = $$('li', ul), b = $$('li .b', s), pick = $$('.er .b', s); let both = false;
    const set = (i, un) => { li[i].classList.toggle('un', un); b[i].textContent = un ? 'Redo' : 'Undo'; b[i].setAttribute('aria-label', (un ? 'Redo: ' : 'Undo: ') + L[i][0]); };
    const ask = () => { er.hidden = false; st.textContent = ''; pick[0].focus({ preventScroll: true }); };
    b.forEach((x, i) => { set(i, false); x.addEventListener('click', e => { if (e.detail > 1) return; if (i && both) return ask(); const un = !li[i].classList.contains('un'); set(i, un); st.textContent = un ? ['Undone. The 14 newsletters are in the inbox again.', 'Undone. The review is at 2 PM again.'][i] : ['Done again. The 14 newsletters are in Archive.', 'Done again. The review is at 3 PM.'][i]; }); });
    const end = (un, t) => { both = false; er.hidden = true; set(1, un); $('.sm', li[1]).textContent = un ? '9:20' : '9:20, then Asha: 4 PM'; st.textContent = t; b[1].focus({ preventScroll: true }); };
    pick[0].addEventListener('click', () => { end(false, 'Kept. The review stays at 4 PM.'); both = true; }); pick[1].addEventListener('click', () => end(true, 'Undone. The review is at 2 PM. Asha gets a message.'));
    $('.fail', s).addEventListener('click', () => { both = true; set(1, false); $('.sm', li[1]).textContent = '9:20, then Asha: 4 PM'; ask(); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s),
      createElement: tag => document.createElement(tag)
    }
  ];
}

class KuiAgentundo extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-agentundo')) customElements.define('kui-agentundo', KuiAgentundo);
}
