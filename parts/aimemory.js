// What the assistant remembers, from kindofui: https://kindofui.suryapratik.dev/patterns/aimemory
// SPDX-License-Identifier: MIT-0
// Use it as <kui-aimemory></kui-aimemory>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-aimm s-aic s-ai">
    <div class="hd"><b>What I remember about you</b><button type="button" class="b un" hidden="">Undo</button></div>
    <label class="use"><input type="checkbox" checked=""> Use this list in new answers</label>
    <ul></ul>
    <p class="st" role="status"></p>
    <div class="bad"><button type="button" class="fail">Make it fail: a wrong fact</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-aimm :where(button, input, label, form, p, ul, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aimm, .s-aimm *, .s-aimm *::before, .s-aimm *::after { box-sizing: border-box; }
.s-aimm { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aimm button { font: inherit; cursor: pointer; }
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
.s-aimm .hd { min-height: 30px; }
.s-aimm .use { display: flex; align-items: center; gap: 7px; min-height: 28px; }
.s-aimm .use input { width: 15px; height: 15px; margin: 0; }
.s-aimm li { display: flex; align-items: center; gap: 5px; min-height: 46px; border-top: 1px solid #e9ecf1; }
.s-aimm li>span { flex: 1; min-width: 0; line-height: 1.35; }
.s-aimm li .sm { display: block; }
.s-aimm li .b { padding: 4px 8px; }
.s-aimm li form { display: flex; gap: 5px; width: 100%; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-aimm:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // memory: each fact shows where it comes from; people edit it, delete it or stop the use of the list
  (() => { const s = demo; const ul = $('ul', s), st = $('.st', s), un = $('.un', s), use = $('.use input', s); let gone = null, now = -1;
    const F = [['You teach in a primary school', 'Lesson plan, 12 Nov'], ['You want short answers', 'Email help, 20 Nov'], ['You do not eat meat', 'Dinner ideas, 1 Dec']], good = F[2];
    const say = (t, bad) => { st.textContent = t; st.classList.toggle('err', !!bad); };
    const draw = () => { ul.textContent = ''; F.forEach((x, i) => { const li = document.createElement('li'); ul.append(li);
        if (i === now) { li.innerHTML = '<form><input aria-label="Correct this fact" autocomplete="off"><button class="b p">Save</button><button type="button" class="b">Cancel</button></form>'; const n = $('input', li); n.value = x[0]; const shut = m => { now = -1; draw(); $$('.ed', s)[i].focus({ preventScroll: true }); say(m || 'Nothing changed.'); };
          $('[type="button"]', li).addEventListener('click', () => shut());
          $('form', li).addEventListener('submit', e => { e.preventDefault(); const v = n.value.trim(); if (!v || v === x[0]) return shut(); F[i] = [v, 'Edited by you']; shut('Saved. New answers use the new fact.'); });
          n.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); shut(); } }); return; }
        li.innerHTML = '<span><span class="tx"></span><span class="sm"></span></span><button type="button" class="b ed">Edit</button><button type="button" class="b de">Delete</button>'; $('.tx', li).textContent = x[0]; $('.sm', li).textContent = x[1];
        $('.ed', li).setAttribute('aria-label', 'Edit: ' + x[0]); $('.de', li).setAttribute('aria-label', 'Delete: ' + x[0]);
        $('.ed', li).addEventListener('click', () => { now = i; draw(); $('form input', s).focus({ preventScroll: true }); });
        $('.de', li).addEventListener('click', e => { if (e.detail > 1) return; gone = [i, x]; F.splice(i, 1); now = -1; draw(); un.hidden = false; say('Deleted. New answers do not use it.'); un.focus({ preventScroll: true }); }); }); };
    un.addEventListener('click', () => { F.splice(gone[0], 0, gone[1]); un.hidden = true; draw(); say('The fact is back.'); $$('.de', s)[gone[0]].focus({ preventScroll: true }); });
    use.addEventListener('change', () => say(use.checked ? 'On. New answers use this list.' : 'Off. New answers do not use this list. Nothing was deleted.'));
    $('.fail', s).addEventListener('click', () => { un.hidden = true; now = -1; use.checked = true; F.splice(0, 9, F[0] || good, ['You are allergic to eggs', 'Cake for my son, 4 Dec']); draw(); say('The last answer left out eggs because of this fact. But the allergy is your son\'s.', true); });
    draw();
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      createElement: tag => document.createElement(tag)
    }
  ];
}

class KuiAimemory extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-aimemory')) customElements.define('kui-aimemory', KuiAimemory);
}
