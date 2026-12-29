// Scheduled task for the AI, from kindofui: https://kindofui.suryapratik.dev/patterns/aischedule
// SPDX-License-Identifier: MIT-0
// Use it as <kui-aischedule></kui-aischedule>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-aisc s-aic s-ai">
    <div class="hd"><b>Unpaid invoices</b><button type="button" class="b pa">Pause</button></div>
    <p class="tk">"Email me the invoices that nobody paid"</p>
    <div class="we"><label>Every <select class="dy"><option>Monday</option><option>Tuesday</option><option>Wednesday</option><option>Thursday</option><option>Friday</option></select></label><label>at <select class="hr"><option>8 AM</option><option>1 PM</option><option>6 PM</option></select></label></div>
    <p class="nx"></p>
    <ul></ul>
    <p class="st" role="status"></p>
    <div class="row"><button type="button" class="b go">Run now</button><button type="button" class="b sk" hidden="">Leave it out</button></div>
    <div class="bad"><button type="button" class="fail">Make it fail: a run did not happen</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-aisc :where(button, select, label, p, ul, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aisc, .s-aisc *, .s-aisc *::before, .s-aisc *::after { box-sizing: border-box; }
.s-aisc { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aisc button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.sk { position: relative; overflow: hidden; background: #eceef2; border-radius: 4px; }
.sk::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg,rgba(247,248,250,0) 20%,#f7f8fa 50%,rgba(247,248,250,0) 80%); animation: shim 1.3s linear infinite; }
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
.s-aisc .hd { min-height: 30px; }
.s-aisc .hd b { min-width: 0; font-size: 15px; overflow-wrap: anywhere; }
.s-aisc .tk { color: #475063; overflow-wrap: anywhere; }
.s-aisc .we { display: flex; flex-wrap: wrap; gap: 6px 10px; }
.s-aisc .nx { font-weight: 500; }
.s-aisc li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 10px; padding: 5px 0; border-top: 1px solid #e9ecf1; }
.s-aisc li:last-child { border-bottom: 1px solid #e9ecf1; }
.s-aisc li span:first-child { color: #475063; white-space: nowrap; }
.s-aisc li .err { font-weight: 600; }
@keyframes shim {
  from{transform:translateX(-100%)}to{transform:translateX(100%)}
}
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-aisc, .s-aisc *, .s-aisc *::before, .s-aisc *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-aisc:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // scheduled task: the next run, the past runs, and a run that did not happen
  (() => { const s = demo; const ul = $('ul', s), nx = $('.nx', s), dy = $('.dy', s), hr = $('.hr', s), pa = $('.pa', s), go = $('.go', s), sk = $('.sk', s), st = $('.st', s); let off = false, miss = false, tm;
    const DAY = { Monday: '5 January', Tuesday: '6 January', Wednesday: '31 December', Thursday: '1 January', Friday: '2 January' }, OLD = [['22 December, 8 AM', '5 invoices'], ['29 December, 8 AM', '3 invoices']]; let R = OLD.map(x => [...x]);
    const say = (x, bad) => { st.textContent = x; st.classList.toggle('err', !!bad); };
    const draw = () => { nx.textContent = off ? 'Paused. No next run.' : 'Next run: ' + dy.value + ', ' + DAY[dy.value] + ', ' + hr.value; pa.textContent = off ? 'Resume' : 'Pause'; go.textContent = miss ? 'Run it now' : 'Run now'; go.classList.toggle('p', miss); sk.hidden = !miss;
      ul.replaceChildren(...R.slice(-2).reverse().map(([d, x]) => { const li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span'); a.textContent = d; b.textContent = x; b.className = x === 'Did not run' ? 'err' : ''; li.append(a, b); return li; })); };
    const moved = () => { draw(); say(off ? 'Saved. The task is still paused.' : 'Saved. The next run is on ' + dy.value + ' at ' + hr.value + '.'); };
    dy.addEventListener('change', moved); hr.addEventListener('change', moved);
    pa.addEventListener('click', e => { if (e.detail > 1) return; off = !off; draw(); say(off ? 'The task waits until you resume it. Nothing was deleted.' : 'The task runs again.'); });
    go.addEventListener('click', () => { if (tm) return; say('Looking for unpaid invoices'); tm = setTimeout(() => { tm = 0; if (R[R.length - 1][0].startsWith('Today')) R.pop(); R.push(['Today, 9:20 AM', '3 invoices']); miss = false; draw(); say('Done. 3 invoices are not paid. The list is in your email.'); }, 900); });
    sk.addEventListener('click', () => { miss = false; draw(); say(off ? 'This run stays out. The task is paused.' : 'This run stays out. The next one is on ' + dy.value + '.'); go.focus({ preventScroll: true }); });
    $('.fail', s).addEventListener('click', () => { clearTimeout(tm); tm = 0; off = false; miss = true; R = OLD.map(x => [...x]); R[1][1] = 'Did not run'; draw(); say('You did not get the list on 29 December. Your daily limit was used up at 8 AM.', true); });
    draw();
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s),
      createElement: tag => document.createElement(tag)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiAischedule extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-aischedule')) customElements.define('kui-aischedule', KuiAischedule);
}
