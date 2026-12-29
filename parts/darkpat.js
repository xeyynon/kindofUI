// Dark patterns, from kindofui: https://kindofui.suryapratik.dev/patterns/darkpat
// SPDX-License-Identifier: MIT-0
// Use it as <kui-darkpat></kui-darkpat>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows tricks to avoid, each with a label. Do not build them. -->
<div class="stage s-dark-p">
    <div class="timer"><span>Offer ends in<span class="flag">FAKE URGENCY</span></span><span id="dp-t">04:59</span></div>
    <div class="row"><span>Flight DEL → BOM</span><b>₹5,480</b></div>
    <label class="chk" for="dp-ins"><input type="checkbox" id="dp-ins" checked=""> Add travel insurance ₹499<span class="flag">PRE-CHECKED</span></label>
    <div class="row"><span>Convenience fee<span class="flag">HIDDEN COST</span></span><b>₹349</b></div>
    <button class="pay">Pay ₹6,328</button>
    <span class="shame">No thanks, I don't care about my safety<span class="flag">CONFIRMSHAMING</span></span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-dark-p :where(button, input, label, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-dark-p, .s-dark-p *, .s-dark-p *::before, .s-dark-p *::after { box-sizing: border-box; }
.s-dark-p { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-dark-p button { font: inherit; cursor: pointer; }
.s-dark-p { background: #fff; color: #1f2430; padding: 14px 16px; display: grid; gap: 8px; align-content: start; font-size: 12px; }
.s-dark-p .timer { background: #fef2f2; color: #b91c1c; border-radius: 6px; padding: 6px 10px; font-weight: 700; display: flex; justify-content: space-between; font-variant-numeric: tabular-nums; }
.s-dark-p .row { display: flex; justify-content: space-between; border-bottom: 1px solid #f0f1f4; padding: 5px 0; }
.s-dark-p .chk { display: flex; gap: 6px; align-items: center; }
.s-dark-p .pay { background: #15803d; color: #fff; border: 0; border-radius: 8px; padding: 9px; font-weight: 700; font-size: 13px; }
.s-dark-p .shame { text-align: center; font-size: 10px; color: #9ca3af; text-decoration: underline; }
.s-dark-p .flag { font: 700 9px var(--mono); color: #fff; background: #dc2626; border-radius: 3px; padding: 1px 5px; margin-left: 6px; vertical-align: middle; letter-spacing: .04em; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setInterval) {
document.querySelectorAll('.s-dark-p:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-dark-p[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for]').forEach(el => {
    for (const name of ['id', 'for']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // fake countdown
  let s=299;const dt=$('#dp-t');setInterval(()=>{s=s<=0?299:s-1;dt.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')},1000);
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

class KuiDarkpat extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-darkpat')) customElements.define('kui-darkpat', KuiDarkpat);
}
