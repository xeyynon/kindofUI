// Suggested changes in the text, from kindofui: https://kindofui.suryapratik.dev/patterns/suggestedit
// SPDX-License-Identifier: MIT-0
// Use it as <kui-suggestedit></kui-suggestedit>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-aise s-aic s-ai">
    <b>Note to parents</b>
    <p class="tx"></p>
    <p class="now" role="status"></p>
    <div class="row"><button type="button" class="b p ye">Accept</button><button type="button" class="b no">Reject</button><button type="button" class="b al">Accept all</button><button type="button" class="b un">Undo</button></div>
    <div class="bad"><button type="button" class="fail">Make it fail: it changes a fact</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-aise :where(button, p, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aise, .s-aise *, .s-aise *::before, .s-aise *::after { box-sizing: border-box; }
.s-aise { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aise button { font: inherit; cursor: pointer; }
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
.s-aise .tx { font-size: 14px; line-height: 1.75; }
.s-aise del { color: #5b6475; }
.s-aise ins { text-underline-offset: 3px; font-weight: 600; }
.s-aise .cur { background: #e6e9f0; }
.s-aise .now { min-height: 40px; color: #3c4454; }
.s-aise .now.err { color: #b42318; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-aise:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // suggested changes: one choice at a time; a changed fact gets a warning and stays out of Accept all
  (() => { const s = demo; const tx = $('.tx', s), now = $('.now', s), ye = $('.ye', s), no = $('.no', s), al = $('.al', s), un = $('.un', s); let P, H;
    const W = [['Children are required to bring', 'Please bring', 'Simpler words'], ['a lunch and also some water', 'lunch and water', 'Shorter'], ['in the event that', 'if', 'Simpler words']], FACT = ['8:30', '9:30', 'This changes a fact'];
    const T = f => ['The bus leaves at ', f ? FACT : '8:30', ' on Friday. ', W[0], ' ', W[1], '. Call the office ', W[2], ' your child is ill.'];
    const open = () => P.filter(x => Array.isArray(x) && x[3] === undefined);
    const draw = () => { const o = open(), all = P.filter(Array.isArray), c = o[0], i = all.indexOf(c); tx.textContent = '';
      P.forEach(x => { if (!Array.isArray(x)) return tx.append(x); if (x[3] !== undefined) return tx.append(x[x[3]]); const d = document.createElement('del'), n = document.createElement('ins'); d.textContent = x[0]; n.textContent = x[1]; d.className = n.className = x === c ? 'cur' : ''; tx.append(d, ' ', n); });
      now.classList.toggle('err', !!c && c[2] === FACT[2]); const kept = all.filter(x => x[3] === 1).length;
      now.textContent = c ? 'Change ' + (i + 1) + ' of ' + all.length + ': ' + c[2] + '. Replace "' + c[0] + '" with "' + c[1] + '".' : 'All changes are done: ' + kept + ' accepted, ' + (all.length - kept) + ' rejected.';
      const a = document.activeElement; ye.hidden = no.hidden = !c; al.hidden = o.filter(x => x[2] !== FACT[2]).length < 2; un.hidden = !H.length; if ([ye, no, al, un].includes(a) && a.hidden) (c ? ye : un).focus({ preventScroll: true }); };
    const set = (L, v) => { H.push(L); L.forEach(x => { x[3] = v; }); draw(); }, start = f => { P = T(f).map(x => Array.isArray(x) ? x.slice() : x); H = []; draw(); };
    /* e.detail is 2 on the second press of a double click: it must not answer the next change too */
    ye.addEventListener('click', e => e.detail > 1 || set(open().slice(0, 1), 1)); no.addEventListener('click', e => e.detail > 1 || set(open().slice(0, 1), 0)); al.addEventListener('click', () => set(open().filter(x => x[2] !== FACT[2]), 1));
    un.addEventListener('click', () => { H.pop().forEach(x => { x.length = 3; }); draw(); });
    $('.fail', s).addEventListener('click', () => start(true)); start(false);
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      get activeElement() { return root.activeElement || document.activeElement; },
      createElement: tag => document.createElement(tag)
    }
  ];
}

class KuiSuggestedit extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-suggestedit')) customElements.define('kui-suggestedit', KuiSuggestedit);
}
