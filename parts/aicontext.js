// Attachments and context, from kindofui: https://kindofui.suryapratik.dev/patterns/aicontext
// SPDX-License-Identifier: MIT-0
// Use it as <kui-aicontext></kui-aicontext>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-aiat s-ai">
    <div class="hd"><b>Used for this answer</b><button type="button" class="b add">Add a file</button></div>
    <ul></ul>
    <div class="sp"><progress max="100" aria-label="Space used"></progress><span></span></div>
    <p class="st" role="status"></p>
    <div class="row er" hidden=""><button type="button" class="b p read">Read it as a picture</button><button type="button" class="b drop">Remove it</button></div>
    <div class="bad"><button type="button" class="fail">Make it fail: a file it cannot read</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-aiat :where(button, input, label, p, ul, b, progress) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aiat, .s-aiat *, .s-aiat *::before, .s-aiat *::after { box-sizing: border-box; }
.s-aiat { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aiat button { font: inherit; cursor: pointer; }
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
.s-aiat { gap: 8px; }
.s-aiat ul { list-style: none; margin: 0; padding: 0; }
.s-aiat li { display: flex; align-items: center; gap: 6px; min-height: 34px; border-top: 1px solid #e9ecf1; }
.s-aiat label { flex: 1; min-width: 0; display: grid; grid-template-columns: 18px minmax(0,1fr) auto; gap: 6px; align-items: center; min-height: 34px; }
.s-aiat input { width: 15px; height: 15px; margin: 0; }
.s-aiat label b { font-weight: 500; overflow-wrap: anywhere; }
.s-aiat label span { font-size: 12px; color: #5b6475; white-space: nowrap; }
.s-aiat label span.err { color: #b42318; }
.s-aiat .x { width: 28px; height: 28px; display: grid; place-items: center; border: 0; border-radius: 6px; background: none; color: #4f586a; }
.s-aiat .x:hover { background: #eef1f6; }
.s-aiat .sp { display: grid; grid-template-columns: 1fr auto; gap: 10px; align-items: center; font-size: 12px; color: #5b6475; }
.s-aiat progress,.s-aipl progress { width: 100%; height: 5px; border: 0; border-radius: 3px; overflow: hidden; background: #dfe3ea; appearance: none; -webkit-appearance: none; }
.s-aiat progress::-webkit-progress-bar,.s-aipl progress::-webkit-progress-bar { background: #dfe3ea; }
.s-aiat progress::-webkit-progress-value,.s-aipl progress::-webkit-progress-value { background: #3557e0; }
.s-aiat progress::-moz-progress-bar,.s-aipl progress::-moz-progress-bar { background: #3557e0; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-aiat:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // attachments and context: what the answer uses, how much space it takes, and a file that cannot be read
  (() => { const s = demo; const ul = $('ul', s), st = $('.st', s), bar = $('progress', s), sp = $('.sp span', s), add = $('.add', s), er = $('.er', s);
    const L = [['Quote from Mehta.pdf', '4 pages', 12], ['Price list 2026.xlsx', '2 sheets', 18], ['This chat', '12 messages', 8]].map(([n, d, p]) => ({ n, d, p, on: true }));
    const draw = () => { ul.textContent = ''; L.forEach((f, i) => { const li = document.createElement('li');
        li.innerHTML = '<label><input type="checkbox"><b></b><span></span></label><button type="button" class="x"><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"/></svg></button>';
        const c = $('input', li); c.checked = f.on; c.disabled = !!f.bad; $('b', li).textContent = f.n; $('span', li).textContent = f.d; $('span', li).classList.toggle('err', !!f.bad); $('.x', li).setAttribute('aria-label', 'Remove ' + f.n);
        c.addEventListener('change', () => { f.on = c.checked; sum(); });
        $('.x', li).addEventListener('click', e => { if (e.detail > 1) return; L.splice(i, 1); draw(); sum(f.n + ' removed.'); add.focus({ preventScroll: true }); });
        ul.append(li); }); er.hidden = !L.some(f => f.bad); };
    const mend = keep => { const k = L.findIndex(f => f.bad), f = L[k]; if (keep) Object.assign(f, { bad: false, on: true, d: '1 page', p: 9 }); else L.splice(k, 1); draw(); sum(keep ? 'The AI read it as a picture. The answer uses it now.' : f.n + ' removed.'); add.focus({ preventScroll: true }); };
    $('.read', s).addEventListener('click', () => mend(true)); $('.drop', s).addEventListener('click', () => mend(false));
    const sum = t => { const u = L.filter(f => f.on), p = u.reduce((a, f) => a + f.p, 0); bar.value = p; sp.textContent = p + '% of the space'; st.classList.remove('err'); st.textContent = t || (u.length ? 'The answer uses ' + u.length + (u.length > 1 ? ' sources.' : ' source.') : 'The answer uses no sources.'); add.disabled = L.length > 4; };
    add.addEventListener('click', e => { if (e.detail > 1) return; const n = L.some(f => f.n === 'Site notes.txt') ? 'Floor plan.pdf' : 'Site notes.txt'; if (L.some(f => f.n === n)) return; L.push({ n, d: '1 page', p: 5, on: true }); draw(); sum(n + ' added.'); });
    $('.fail', s).addEventListener('click', () => { const k = L.findIndex(f => f.n === 'Signed scan.pdf'); if (k >= 0) L.splice(k, 1); if (L.length > 3) L.length = 3; L.push({ n: 'Signed scan.pdf', d: 'No text found', p: 0, on: false, bad: true }); draw(); sum('The answer does not use Signed scan.pdf.'); st.classList.add('err'); });
    draw(); sum();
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

class KuiAicontext extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-aicontext')) customElements.define('kui-aicontext', KuiAicontext);
}
