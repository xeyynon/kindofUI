// How sure the AI is, from kindofui: https://kindofui.suryapratik.dev/patterns/aisure
// SPDX-License-Identifier: MIT-0
// Use it as <kui-aisure></kui-aisure>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-aisu s-aic s-ai">
    <b>From the photo of your receipt</b>
    <form>
      <label for="su-s">Shop</label><input id="su-s" value="Anand Stores" autocomplete="off" aria-describedby="su-s1"><span id="su-s1">Sure</span>
      <label for="su-d">Date</label><input id="su-d" value="14 Nov" autocomplete="off" aria-describedby="su-d1"><span id="su-d1">Sure</span>
      <label for="su-t">Total</label><input id="su-t" autocomplete="off" aria-describedby="su-t1 su-w"><span id="su-t1"></span>
      <p class="wy" id="su-w"></p>
      <div class="row"><button type="button" class="b yes">The total is right</button><button class="b p">Save</button></div>
    </form>
    <p class="st" role="status"></p>
    <div class="bad"><button type="button" class="fail">Make it fail: a value it cannot read</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-aisu :where(button, input, label, form, p, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aisu, .s-aisu *, .s-aisu *::before, .s-aisu *::after { box-sizing: border-box; }
.s-aisu { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aisu button { font: inherit; cursor: pointer; }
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
.s-aisu form { display: grid; grid-template-columns: 40px minmax(0,1fr) auto; gap: 7px 9px; align-items: center; }
.s-aisu form span { font-size: 12px; color: #23663b; }
.s-aisu form span.ck { color: #8a4b00; font-weight: 600; }
.s-aisu form span.err { font-weight: 600; color: #b42318; }
.s-aisu input.ck { border-color: #8a4b00; }
.s-aisu input.err { border-color: #b42318; color: #1f2430; }
.s-aisu .wy { grid-column: 2/-1; min-height: 38px; font-size: 12px; color: #475063; }
.s-aisu .row { grid-column: 1/-1; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-aisu:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-aisu[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for], [aria-describedby]').forEach(el => {
    for (const name of ['id', 'for', 'aria-describedby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // how sure: a word and a next step for each value; Save goes to the value that nobody checked
  (() => { const s = demo; const n = $('#su-t', s), w = $('#su-t1', s), wy = $('.wy', s), yes = $('.yes', s), st = $('.st', s); let ok = false;
    const say = (t, bad) => { st.textContent = t; st.classList.toggle('err', !!bad); };
    const mark = (t, c, why) => { w.textContent = t; w.className = n.className = c; wy.textContent = why; yes.hidden = c !== 'ck'; ok = !c; };
    const seen = () => mark('Checked by you', '', '');
    const ask = () => { n.value = '₹1,640'; mark('Check this', 'ck', 'The 6 is faint. It can be an 8. Compare it with the paper.'); };
    n.addEventListener('input', () => { if (/\d/.test(n.value)) seen(); else mark('Cannot read', 'err', 'Type the total from the paper.'); });
    yes.addEventListener('click', () => { seen(); say('Thank you. You can save now.'); $('.p', s).focus({ preventScroll: true }); });
    $('form', s).addEventListener('submit', e => { e.preventDefault(); if (ok) say('Saved. The total is ' + n.value.trim() + '.'); else { say(n.value ? 'Not saved. Check the total first.' : 'Not saved. Type the total first.', true); n.focus({ preventScroll: true }); } });
    $('.fail', s).addEventListener('click', () => { n.value = ''; mark('Cannot read', 'err', 'The paper is folded over the total. Type it from the paper.'); say('One value is missing. The AI did not guess it.', true); });
    ask();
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

class KuiAisure extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-aisure')) customElements.define('kui-aisure', KuiAisure);
}
