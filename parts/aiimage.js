// Change one part of a picture, from kindofui: https://kindofui.suryapratik.dev/patterns/aiimage
// SPDX-License-Identifier: MIT-0
// Use it as <kui-aiimage></kui-aiimage>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows. -->
<div class="stage s-aiim s-aic s-ai">
    <div class="im">
      <svg class="ps" viewBox="0 0 150 200" role="img" aria-label="Poster"><rect class="sky" width="150" height="128" fill="#cfe3ea"></rect><circle class="sun" cx="112" cy="34" r="13" fill="#f4d58a"></circle><path d="M0 128h150v72H0z" fill="#2f6f86"></path><path d="M0 140q19-7 37 0t38 0 37 0 38 0v8H0z" fill="#26596c"></path><path d="M36 122h72l-12 18H48z" fill="#7a4a2b"></path><path d="M71 40h3v82h-3z" fill="#5d3820"></path><path class="sail" d="M77 44l34 70H77z" fill="#fbf7ee"></path><path d="M68 58v56H44z" fill="#e9e1cf"></path><text x="75" y="168" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">Boat day</text><text class="dt" x="75" y="186" text-anchor="middle" font-size="12" fill="#fff">14 June, 10 AM</text><rect class="mk" fill="none" stroke="#1f2430" stroke-width="1.5" stroke-dasharray="4 3"></rect></svg>
      <div class="ct">
        <div class="pt" role="group" aria-label="Part to change"><button type="button" class="b" aria-pressed="true">Sail</button><button type="button" class="b" aria-pressed="false">Sky</button><button type="button" class="b" aria-pressed="false">Date</button></div>
        <label for="im-i">What must change?</label><input id="im-i" autocomplete="off" readonly="">
        <button type="button" class="b p go">Change this part</button>
        <button type="button" class="b un" hidden="">Undo</button>
        <p class="st" role="status"></p>
        <div class="er" hidden=""><button type="button" class="b p fx">Put the date back</button><button type="button" class="b bk">Go back</button></div>
      </div>
    </div>
    <div class="bad"><button type="button" class="fail">Make it fail: the date changes too</button><span>Scripted demo</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-aiim :where(button, input, label, p) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aiim, .s-aiim *, .s-aiim *::before, .s-aiim *::after { box-sizing: border-box; }
.s-aiim { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aiim button { font: inherit; cursor: pointer; }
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
.s-aiim .im { display: grid; grid-template-columns: minmax(88px,190px) minmax(148px,1fr); gap: 14px; align-items: start; }
.s-aiim .ps { display: block; width: 100%; height: auto; border-radius: 4px; }
.s-aiim .ps text { font-family: var(--body); }
.s-aiim .ct { display: grid; grid-template-columns: minmax(0,1fr); gap: 8px; justify-items: start; }
.s-aiim .b { white-space: normal; text-align: left; }
.s-aiim .pt { display: flex; flex-wrap: wrap; gap: 6px; }
.s-aiim .pt [aria-pressed="true"] { background: #1f2430; border-color: #1f2430; color: #fff; }
.s-aiim .er { display: flex; flex-wrap: wrap; gap: 6px; }
@media (max-width:360px) {
  .s-aiim .im { grid-template-columns: 88px minmax(0,1fr); gap: 12px; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-aiim:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-aiim[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for]').forEach(el => {
    for (const name of ['id', 'for']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // change one part of a picture: only the marked part changes; a change next to it is named and repaired
  (() => { const s = demo; const p = $$('.pt button', s), f = $('#im-i', s), go = $('.go', s), un = $('.un', s), er = $('.er', s), st = $('.st', s), svg = $('.ps', s), mk = $('.mk', s); let k = 0, now = { sail: 0, sky: 0, date: 0 }, old = null;
    const ASK = ['Make the sail red', 'Make it evening', 'Write 15 June'], KEY = ['sail', 'sky', 'date'], BOX = [[74, 40, 41, 78], [2, 2, 146, 124], [20, 173, 110, 19]], DATE = ['14 June, 10 AM', '15 June, 10 AM', '11 June, 10 AM'], DID = ['The sail is red now. The rest is the same.', 'It is evening now. The rest is the same.', 'The date is 15 June now. The rest is the same.'];
    const say = (x, bad) => { st.textContent = x; st.classList.toggle('err', !!bad); };
    const draw = () => { $('.sail', svg).setAttribute('fill', now.sail ? '#c8402f' : '#fbf7ee'); $('.sky', svg).setAttribute('fill', now.sky ? '#e8a87c' : '#cfe3ea'); $('.sun', svg).setAttribute('fill', now.sky ? '#fbe3b0' : '#f4d58a'); $('.sun', svg).setAttribute('cy', now.sky ? 108 : 34); $('.dt', svg).textContent = DATE[now.date];
      svg.setAttribute('aria-label', 'Poster "Boat day", ' + DATE[now.date] + '. A boat with a ' + (now.sail ? 'red' : 'white') + ' sail, ' + (now.sky ? 'an evening' : 'a blue') + ' sky.'); ['x', 'y', 'width', 'height'].forEach((a, i) => mk.setAttribute(a, BOX[k][i])); p.forEach((b, i) => b.setAttribute('aria-pressed', i === k)); f.value = ASK[k]; };
    const mode = bad => { er.hidden = !bad; go.hidden = bad; un.hidden = bad || !old; };
    p.forEach((b, i) => b.addEventListener('click', () => { k = i; draw(); if (er.hidden) say(''); }));
    go.addEventListener('click', e => { if (e.detail > 1) return; if (now[KEY[k]]) return say('This part is changed already. Click Undo, or choose another part.'); old = { ...now }; now[KEY[k]] = 1; draw(); mode(false); say(DID[k]); });
    un.addEventListener('click', () => { now = old; old = null; draw(); mode(false); say('The old picture is back.'); go.focus({ preventScroll: true }); });
    $('.fx', s).addEventListener('click', () => { now.date = old.date; draw(); mode(false); say('The date is right again. The sail is still red.'); go.focus({ preventScroll: true }); });
    $('.bk', s).addEventListener('click', () => { now = old; old = null; draw(); mode(false); say('The old picture is back.'); go.focus({ preventScroll: true }); });
    $('.fail', s).addEventListener('click', () => { k = 0; now = { sail: 0, sky: 0, date: 0 }; old = { ...now }; now.sail = 1; now.date = 2; draw(); mode(true); say('The date changed too. It was 14 June, and now it says 11 June.', true); });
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

class KuiAiimage extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-aiimage')) customElements.define('kui-aiimage', KuiAiimage);
}
