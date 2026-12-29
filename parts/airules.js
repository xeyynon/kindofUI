// Custom instructions, from kindofui: https://kindofui.suryapratik.dev/patterns/airules
// SPDX-License-Identifier: MIT-0
// Use it as <kui-airules></kui-airules>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-airu s-aic s-ai">
    <label for="ru-t">Your instructions for every chat</label>
    <textarea id="ru-t">Give short answers. Use grams and Celsius.</textarea>
    <div class="hd"><button type="button" class="b sv">Save</button><label class="use"><input type="checkbox" checked=""> Use them</label></div>
    <p class="q">How do I bake a potato?</p>
    <p class="an"></p>
    <p class="by" role="status"></p>
    <div class="row" hidden=""><button type="button" class="b p mi">Use my rule here</button><button type="button" class="b ke">Keep the project rule</button></div>
    <div class="bad"><button type="button" class="fail">Make it fail: two rules do not agree</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-airu :where(button, input, textarea, label, p) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-airu, .s-airu *, .s-airu *::before, .s-airu *::after { box-sizing: border-box; }
.s-airu { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-airu button { font: inherit; cursor: pointer; }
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
.s-airu { gap: 7px; }
.s-airu>label { font-weight: 600; }
.s-airu .use { display: flex; align-items: center; gap: 6px; min-height: 28px; white-space: nowrap; }
.s-airu .use input { width: 15px; height: 15px; margin: 0; }
.s-airu textarea { height: 46px; padding: 4px 10px; resize: none; line-height: 1.4; }
.s-airu .q { overflow-wrap: anywhere; }
.s-airu .an { font-size: 14px; line-height: 1.4; overflow-wrap: anywhere; }
.s-airu .by { font-size: 12px; color: #5b6475; }
.s-airu .by.err { font-size: 13px; color: #b42318; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-airu:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-airu[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for]').forEach(el => {
    for (const name of ['id', 'for']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // custom instructions: the answer follows the saved text; two rules that do not agree are named
  (() => { const s = demo; const f = $('textarea', s), use = $('.use input', s), an = $('.an', s), by = $('.by', s), row = $('.row', s), sv = $('.sv', s); let text = f.value, clash = false, mine = false;
    const say = (x, bad) => { by.textContent = x; by.classList.toggle('err', !!bad); };
    const answer = (short, gram) => { const heat = gram ? '200 °C' : '400 °F', size = gram ? '250 gram' : '9 ounce'; an.textContent = short ? 'Bake it at ' + heat + ' for 50 minutes.' : 'Heat the oven to ' + heat + '. Wash and prick a ' + size + ' potato. Bake it for 50 minutes.'; };
    const draw = m => { const u = use.checked, a = u && /\bshort/i.test(text), g = u && /gram|celsius/i.test(text); row.hidden = !clash; answer(clash ? false : a, clash || g);
      say(clash ? 'The project rule won. It says "explain each step", but you say "short answers".' : m || (!u ? 'Written without your instructions.' : text.trim() ? 'Written with your instructions.' : 'You have no instructions.'), clash); };
    sv.addEventListener('click', () => { text = f.value; clash = false; draw(use.checked ? 'Saved. This answer uses the new text.' : 'Saved. The switch is off, so this answer does not use the text.'); });
    use.addEventListener('change', () => { clash = false; draw(use.checked ? '' : 'Off. This answer does not use your instructions. The text is still here.'); });
    $('.mi', s).addEventListener('click', () => { clash = false; draw('Your rule is used in this chat. The project rule stays for other chats.'); sv.focus({ preventScroll: true }); });
    $('.ke', s).addEventListener('click', () => { clash = false; draw(); answer(false, true); say('The project rule stays. Your rules are used outside this project.'); sv.focus({ preventScroll: true }); });
    $('.fail', s).addEventListener('click', () => { f.value = text = 'Give short answers. Use grams and Celsius.'; use.checked = true; clash = true; draw(); });
    draw();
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

class KuiAirules extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-airules')) customElements.define('kui-airules', KuiAirules);
}
