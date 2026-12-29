// Stepper / wizard, from kindofui: https://kindofui.suryapratik.dev/patterns/stepper
// SPDX-License-Identifier: MIT-0
// Use it as <kui-stepper></kui-stepper>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-step" id="stp">
    <ol><li><i>1</i>Cart</li><li><i>2</i>Address</li><li><i>3</i>Payment</li><li><i>4</i>Done</li></ol>
    <div class="pane" id="stp-pane"></div>
    <span class="vh" id="stp-say" role="status"></span>
    <div class="acts"><button id="stp-back">Back</button><button class="pri" id="stp-next">Next</button></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-step :where(button, ol, li, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-step, .s-step *, .s-step *::before, .s-step *::after { box-sizing: border-box; }
.s-step { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-step button { font: inherit; cursor: pointer; }
.s-step { overflow-wrap: anywhere; background: #fff; color: #1f2430; padding: 22px 18px; display: grid; grid-auto-rows: max-content; gap: 22px; align-content: safe center; font-size: 12px; }
.s-step ol { list-style: none; margin: 0; padding: 0; display: flex; justify-content: space-between; position: relative; }
.s-step ol::before { content: ""; position: absolute; top: 13px; left: 12%; right: 12%; height: 2px; background: #e3e6ec; }
.s-step li { position: relative; display: grid; justify-items: center; gap: 5px; flex: 1; color: #6e6e6e; }
.s-step li i { overflow-wrap: normal; width: 28px; height: 28px; border-radius: 50%; background: #fff; border: 2px solid #d0d5de; display: grid; place-items: center; font-style: normal; font-weight: 700; font-size: 12px; }
.s-step li.done i { background: #16a34a; border-color: #16a34a; color: #fff; }
.s-step li.cur { color: #1f2430; font-weight: 600; }
.s-step li.cur i { border-color: #3557e0; color: #3557e0; }
.s-step .pane { border: 1px solid #e3e6ec; border-radius: 8px; padding: 12px; min-height: 56px; }
.s-step .acts { display: flex; justify-content: space-between; }
.s-step .acts button { border: 1px solid #cfd5de; background: #fff; border-radius: 6px; padding: 6px 14px; }
.s-step .acts button.pri { background: #3557e0; border-color: #3557e0; color: #fff; }
.s-step .acts button:disabled { opacity: .4; cursor: default; }
.s-step .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-step:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-step[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  [demo, ...demo.querySelectorAll('[id]')].forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // stepper
  const sp=['Cart: 2 items · ₹1,840','Deliver to: 14 MG Road, Pune 411001','Pay with: UPI · name@okbank','Order placed. Arriving Thursday.'];
  let si=1;const sli=$$('#stp li'),pane=$('#stp-pane'),bk=$('#stp-back'),nx=$('#stp-next');
  function rs(say){sli.forEach((l,i)=>{l.className=i<si?'done':i===si?'cur':'';if(i===si)l.setAttribute('aria-current','step');else l.removeAttribute('aria-current');l.querySelector('i').textContent=i<si?'✓':i+1});pane.textContent=sp[si];if(say)$('#stp-say').textContent=`Step ${si+1} of ${sp.length}, ${sli[si].lastChild.textContent}. ${sp[si]}`;bk.disabled=si===0;nx.textContent=si===3?'Start over':si===2?'Place order':'Next'}
  nx.addEventListener('click',e=>{if(e.detail>1)return;si=si===3?0:si+1;rs(true)});bk.addEventListener('click',e=>{if(e.detail>1)return;if(si>0){si--;rs(true);if(!si)nx.focus()}});rs();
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

class KuiStepper extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-stepper')) customElements.define('kui-stepper', KuiStepper);
}
