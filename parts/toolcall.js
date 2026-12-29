// Tool call with input and result, from kindofui: https://kindofui.suryapratik.dev/patterns/toolcall
// SPDX-License-Identifier: MIT-0
// Use it as <kui-toolcall></kui-toolcall>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-aitc s-aic s-ai">
    <p class="q">Where is my parcel?</p>
    <button type="button" class="tg" aria-expanded="false" aria-controls="tc-d"><span></span><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"></path></svg></button>
    <dl id="tc-d" hidden=""><dt>Tool</dt><dd>Parcel tracker, reads only</dd><dt>Sent</dt><dd><code>{ "parcel": "KB-2071" }</code></dd><dt>Came back</dt><dd><code class="bk"></code></dd></dl>
    <p class="tx"></p>
    <button type="button" class="b go">Ask again</button>
    <p class="vh" role="status"></p>
    <div class="bad"><button type="button" class="fail">Make it fail: the tool does not answer</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Figtree, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-aitc :where(button, p, dl, dt, dd, code) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aitc, .s-aitc *, .s-aitc *::before, .s-aitc *::after { box-sizing: border-box; }
.s-aitc { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aitc button { font: inherit; cursor: pointer; }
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
.s-aitc .tg { align-self: start; display: flex; align-items: center; gap: 6px; min-height: 28px; padding: 0; border: 0; background: none; color: #475063; font: 500 13px var(--body); text-align: left; }
.s-aitc .tg[aria-expanded="true"] svg { transform: rotate(180deg); }
.s-aitc .tg.err { color: #b42318; }
.s-aitc dl { margin: 0; padding: 9px 11px; border: 1px solid #d6dae1; border-radius: 8px; display: grid; grid-template-columns: 68px minmax(0,1fr); gap: 4px 8px; font-size: 12px; }
.s-aitc dt { color: #5b6475; }
.s-aitc dd { margin: 0; }
.s-aitc code { font: 11.5px/1.5 var(--mono); overflow-wrap: anywhere; }
.s-aitc .tx { font-size: 14px; }
.s-aitc .go { align-self: start; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-aitc:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-aitc[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-controls]').forEach(el => {
    for (const name of ['id', 'aria-controls']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // tool call: one line in the chat; it opens to what was sent and what came back; no answer means no guess
  (() => { const s = demo; const tg = $('.tg', s), dl = $('dl', s), bk = $('.bk', s), tx = $('.tx', s), go = $('.go', s), st = $('.vh', s); let tm;
    const line = (t, bad) => { $('span', tg).textContent = t; tg.classList.toggle('err', !!bad); };
    const end = bad => { line(bad ? 'Parcel tracker: no answer in 10 seconds' : 'Looked up parcel KB-2071', bad); bk.textContent = bad ? 'nothing' : '{ "place": "Nagpur", "due": "Friday" }';
      tx.textContent = bad ? 'I cannot see your parcel now, so I do not know the day. The tracker did not answer.' : 'It is in Nagpur now. It comes on Friday.'; go.textContent = bad ? 'Try again' : 'Ask again'; };
    const run = bad => { clearTimeout(tm); line('Looking up parcel KB-2071'); bk.textContent = 'waiting'; tx.textContent = ''; st.textContent = 'Looking up the parcel'; tm = setTimeout(() => { end(bad); st.textContent = tx.textContent; }, 900); };
    tg.addEventListener('click', () => { dl.hidden = !dl.hidden; tg.setAttribute('aria-expanded', !dl.hidden); });
    go.addEventListener('click', () => run(false)); $('.fail', s).addEventListener('click', () => run(true)); end(false);
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiToolcall extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-toolcall')) customElements.define('kui-toolcall', KuiToolcall);
}
