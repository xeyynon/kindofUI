// Aqua, from kindofui: https://kindofui.suryapratik.dev/patterns/aqua
// SPDX-License-Identifier: MIT-0
// Use it as <kui-aqua></kui-aqua>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-aqua">
    <div class="win">
      <div class="tb"><i style="--c:#ff5f52"></i><i style="--c:#ffc02e"></i><i style="--c:#35c33f"></i><b>Camera</b></div>
      <div class="bd">
        <div class="ph" aria-hidden="true"><i></i><i></i><i></i></div>
        <p id="aqua-l"><b>48 photos</b> on the memory card, 212 MB</p>
        <div class="bar" role="progressbar" aria-labelledby="aqua-l" aria-valuemin="0" aria-valuemax="48" aria-valuenow="0"><i></i></div>
        <p class="say" role="status">Ready to import.</p>
        <div class="ft"><label><input type="checkbox">Delete them from the card after the import</label><button class="go">Import</button></div>
      </div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-aqua :where(button, input, label, p, b, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aqua, .s-aqua *, .s-aqua *::before, .s-aqua *::after { box-sizing: border-box; }
.s-aqua { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aqua button { font: inherit; cursor: pointer; }
.s-aqua { background: linear-gradient(160deg,#2c5fa8,#6fa3dc 60%,#a9cbee); color: #1a1a1a; font: 13px/1.4 "Lucida Grande","Lucida Sans Unicode","Lucida Sans",Verdana,sans-serif; display: flex; padding: 10px; }
.s-aqua .win { width: min(100%,350px); border-radius: 9px 9px 4px 4px; overflow: hidden; background: #ececec repeating-linear-gradient(#f6f6f6 0 2px,#ececec 2px 4px); box-shadow: 0 0 0 1px rgba(0,0,0,.28),0 14px 30px rgba(0,16,50,.5); }
.s-aqua>.win { margin: auto; }
.s-aqua .tb { display: flex; align-items: center; gap: 7px; min-height: 26px; padding: 3px 10px; background: repeating-linear-gradient(rgba(255,255,255,.35) 0 2px,transparent 2px 4px),linear-gradient(#fdfdfd,#d8d8d8); border-bottom: 1px solid #a8a8a8; }
.s-aqua .tb i { width: 13px; height: 13px; flex: none; border-radius: 50%; background: radial-gradient(70% 38% at 50% 20%,rgba(255,255,255,.95),transparent),radial-gradient(circle at 50% 95%,#fff,transparent 60%),var(--c); box-shadow: inset 0 0 2px rgba(0,0,0,.65),0 1px 0 rgba(255,255,255,.8); }
.s-aqua .tb b { flex: 1; min-width: 0; padding-right: 40px; text-align: center; font-weight: 400; }
.s-aqua .bd { padding: 14px 16px 16px; display: grid; gap: 9px; }
.s-aqua .ph { display: flex; gap: 6px; }
.s-aqua .ph i { width: 46px; height: 34px; border: 3px solid #fff; box-shadow: 0 1px 4px rgba(0,0,0,.45); background: linear-gradient(#8cc5f2 52%,#e9d6a4 53%); }
.s-aqua .ph i:nth-child(2) { background: radial-gradient(circle at 50% 72%,#ffdf6b 22%,transparent 24%),linear-gradient(#f59a57,#b9476b 70%,#4b2d57 71%); }
.s-aqua .ph i:nth-child(3) { background: linear-gradient(160deg,#cfe8ff 40%,#fff 41% 56%,#5e7f63 57%); }
.s-aqua p { margin: 0; }
.s-aqua .bar { height: 14px; border-radius: 7px; overflow: hidden; background: linear-gradient(#bdbdbd,#fafafa); box-shadow: inset 0 1px 3px rgba(0,0,0,.5); }
.s-aqua .bar i { display: block; width: 0; height: 100%; border-radius: 7px; background: linear-gradient(rgba(255,255,255,.8),rgba(255,255,255,.12) 48%,transparent 52%,rgba(255,255,255,.55)),repeating-linear-gradient(115deg,#2f7fe0 0 10px,#6db1f7 10px 20px); }
.s-aqua .say { font-size: 12px; color: #444; }
.s-aqua .ft { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
.s-aqua label { flex: 1 1 130px; display: flex; align-items: center; gap: 8px; font-size: 12px; min-height: 24px; }
.s-aqua input { flex: none; width: 16px; height: 16px; margin: 0; accent-color: #2a6fd0; }
.s-aqua button { min-width: 96px; min-height: 30px; padding: 4px 20px; border: 1px solid #2c4f8c; border-radius: 15px; font: inherit; color: #001a3d; cursor: pointer; background: radial-gradient(90% 45% at 50% 6%,rgba(255,255,255,.95),rgba(255,255,255,.35) 70%,transparent 72%),linear-gradient(#7db9f5,#58a4f0 45%,#9fdcff); box-shadow: 0 2px 4px rgba(0,30,90,.4),inset 0 -3px 6px rgba(255,255,255,.7); animation: aqpulse 1.6s ease-in-out infinite alternate; }
.s-aqua button:hover { border-color: #0a2c66; }
.s-aqua button:active { background: linear-gradient(#5b9fe8,#8fcdf9); animation: none; }
.s-aqua .busy button { background: linear-gradient(#fff,#e2e2e2 50%,#f7f7f7); border-color: #7a7a7a; color: #1a1a1a; animation: none; }
@media (prefers-reduced-motion:reduce) {
  .s-aqua button { animation: none; }
}
@keyframes aqpulse {
  to{box-shadow:0 2px 4px rgba(0,30,90,.4),inset 0 -3px 6px rgba(255,255,255,.7),0 0 0 3px rgba(150,210,255,.75)}
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setInterval) {
document.querySelectorAll('.s-aqua:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-aqua[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-labelledby]').forEach(el => {
    for (const name of ['id', 'aria-labelledby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // Aqua: the import runs, and the same button stops it
  (() => { const st = demo; const go = st.querySelector('.go'), bar = st.querySelector('.bar'), say = st.querySelector('.say'), box = st.querySelector('input'); let n = 0, timer = 0;
    const show = (text, label) => { bar.setAttribute('aria-valuenow', n); bar.firstElementChild.style.width = n / 48 * 100 + '%'; if (text) say.textContent = text; go.textContent = label; st.querySelector('.bd').classList.toggle('busy', !!timer); };
    const stop = () => { clearInterval(timer); timer = 0; };
    go.addEventListener('click', () => {
      if (timer) { stop(); return show(`Stopped after ${n} of 48 photos.`, 'Go on'); }
      if (n === 48) { n = 0; return show('Ready to import.', 'Import'); }
      timer = setInterval(() => { n++; if (n < 48) return show('', 'Stop'); stop(); show('All 48 photos are imported.' + (box.checked ? ' The card is empty.' : ' They are still on the card.'), 'Start over'); }, 60);
      show('Importing 48 photos.', 'Stop');
    });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const intervals = new Set(); signal.addEventListener('abort', () => intervals.forEach(clearInterval));
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    },
    (...a) => { const id = signal.aborted ? 0 : setInterval(...a); intervals.add(id); return id; }
  ];
}

class KuiAqua extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-aqua')) customElements.define('kui-aqua', KuiAqua);
}
