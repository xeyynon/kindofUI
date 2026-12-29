// Inline citations, from kindofui: https://kindofui.suryapratik.dev/patterns/citations
// SPDX-License-Identifier: MIT-0
// Use it as <kui-citations></kui-citations>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-cite s-ai">
    <small>Example answer with sources</small>
    <p>Acme's revenue grew 18% year on year<button type="button" class="cn" aria-label="Source 1">1</button>, driven <span id="ct-c">mostly</span> by subscriptions<button type="button" class="cn" aria-label="Source 2">2</button>. The team expects growth to slow next quarter<button type="button" class="cn" aria-label="Source 3">3</button>.</p>
    <div class="src" id="ct-s"></div>
    <div class="chk"><p id="ct-m" role="status"></p><button type="button" class="b" id="ct-f" hidden="">Correct the answer</button><button type="button" class="b" id="ct-u" hidden="">Undo</button></div>
    <div class="bad"><button type="button" class="fail">Make it fail: a wrong source</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Figtree, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-cite :where(button, p, b, em, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-cite, .s-cite *, .s-cite *::before, .s-cite *::after { box-sizing: border-box; }
.s-cite { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-cite button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-ai.s-pb .bad { margin: 0 -20px; }
.s-cite { overflow-wrap: anywhere; background: #fff; color: #1f2430; padding: 18px; gap: 10px; font-size: 13px; }
.s-cite small { color: #6e6e6e; font-size: 10px; text-transform: uppercase; letter-spacing: .08em; }
.s-cite p { margin: 0; line-height: 1.7; }
.s-cite .cn { border: 0; background: #eef1ff; color: #3557e0; font: 600 10px var(--mono); border-radius: 4px; padding: 1px 5px; margin-left: 3px; vertical-align: 2px; cursor: pointer; }
.s-cite .cn.on { background: #3557e0; color: #fff; }
.s-cite .src { border: 1px solid #e3e6ec; border-radius: 10px; padding: 10px 12px; display: grid; gap: 3px; box-shadow: 0 6px 16px rgba(0,0,0,.06); font-size: 12px; }
.s-cite .src span { color: #666; font-size: 11px; }
.s-cite .src em { font-style: normal; color: #3557e0; font: 11px var(--mono); overflow-wrap: anywhere; }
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
.s-cite .chk { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: space-between; font-size: 12.5px; color: #475063; }
.s-cite .chk .err { color: #b42318; }
.s-cite .wrong { text-decoration: underline wavy #b42318; text-underline-offset: 3px; }
.s-cite .cn { min-width: 24px; min-height: 20px; }
.s-voice.s-ai { background: #161a22; gap: 10px; --ring: #9db4ff; }
.s-ai .q,.s-ailm .u { justify-self: end; align-self: end; max-width: 88%; background: #eef0f4; border-radius: 12px; padding: 6px 12px; }
.s-ai .hd { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-cite:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-cite[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  (() => { const S = [['Q3 2026 results deck', 'acme-example.com/investors/q3.pdf', 'Page 4: revenue up 18% year on year.'], ['Investor call transcript', 'acme-example.com/investors/call', '"Subscriptions were about two thirds of new revenue."'], ['Letter from the CFO', 'acme-example.com/blog/cfo-letter', '"We expect growth to slow next quarter as the festive season ends."']];
    const box = $('#ct-s'), bs = $$('.s-cite .cn'), claim = $('#ct-c'), m = $('#ct-m'), fix = $('#ct-f'), undo = $('#ct-u'); if (!box) return; const good = S[1][2];
    const show = k => { bs.forEach((b, i) => { b.classList.toggle('on', i === k); b.setAttribute('aria-pressed', i === k); }); box.innerHTML = `<em>[${k + 1}] ${S[k][1]}</em><b>${S[k][0]}</b><span>${S[k][2]}</span>`; };
    bs.forEach((b, i) => { b.addEventListener('click', () => show(i)); b.addEventListener('mouseenter', () => show(i)); }); show(0);
    const set = (word, t, bad) => { claim.textContent = word; claim.classList.toggle('wrong', !!bad); m.textContent = t; m.classList.toggle('err', !!bad); fix.hidden = !bad; undo.hidden = bad || !t; };
    $('.fail', box.parentNode).addEventListener('click', () => { S[1][2] = '"Subscriptions were about a third of new revenue."'; show(1); set('mostly', 'Source 2 does not say "mostly". It says "a third".', true); });
    fix.addEventListener('click', () => { set('partly', 'Corrected to match source 2.', false); undo.focus({ preventScroll: true }); });
    undo.addEventListener('click', () => { set('mostly', 'Source 2 does not say "mostly". It says "a third".', true); fix.focus({ preventScroll: true }); });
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

class KuiCitations extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-citations')) customElements.define('kui-citations', KuiCitations);
}
