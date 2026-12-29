// List-detail (master-detail), from kindofui: https://kindofui.suryapratik.dev/patterns/listdetail
// SPDX-License-Identifier: MIT-0
// Use it as <kui-listdetail></kui-listdetail>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-ld"><ul id="ld-list"></ul><div class="dt" id="ld-dt"></div></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-ld :where(button, h5, p, ul, li, b, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-ld, .s-ld *, .s-ld *::before, .s-ld *::after { box-sizing: border-box; }
.s-ld { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-ld button { font: inherit; cursor: pointer; }
.s-ld { overflow-wrap: anywhere; display: grid; grid-template-columns: 44% minmax(0,1fr); background: #fff; color: #1f2430; font-size: 12px; }
.s-ld ul { list-style: none; margin: 0; padding: 0; border-inline-end: 1px solid #eef0f3; overflow-y: auto; }
.s-ld li { border-bottom: 1px solid #f2f3f6; }
.s-ld li button { all: unset; display: grid; gap: 1px; padding: 9px 12px; width: 100%; box-sizing: border-box; cursor: pointer; }
.s-ld li button:focus-visible { outline: 2px solid #3557e0; outline-offset: -2px; }
.s-ld li span { color: #6e6e6e; font-size: 11px; }
.s-ld li.on { background: #eef1ff; box-shadow: inset 3px 0 #3557e0; }
.s-ld li.on:dir(rtl) { box-shadow: inset -3px 0 #3557e0; }
.s-ld .dt { padding: 14px; display: grid; gap: 6px; align-content: start; min-width: 0; }
.s-ld .dt h5 { margin: 0; font: 700 15px var(--display); }
.s-ld .dt small { color: #6e6e6e; }
.s-ld .dt p { margin: 0; color: #555; line-height: 1.5; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-ld:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-ld[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // list-detail
  (() => { const m = [
      ['Ananya Kapoor', 'Design review moved', 'Hi team, the design review is now at 4 PM in Room 3. Please bring the latest pricing page mockups.', '10:42 AM'],
      ['Rohan Shah', 'Final icons', 'Attached are the final icon exports in SVG and PNG at 1x, 2x and 3x.', '9:15 AM'],
      ['Billing', 'Your invoice for October', 'Your invoice of ₹4,720 is ready. It will be charged to the card ending 0926 on 10 Nov.', 'Yesterday'],
      ['Kavya', 'Lunch on Friday?', 'Thinking of the new South Indian place near the office. Does 1 PM work for you?', 'Mon']];
    const ul = $('#ld-list'), dt = $('#ld-dt'); if (!ul) return;
    ul.innerHTML = m.map(x => `<li><button><b>${x[0]}</b><span>${x[1]}</span></button></li>`).join('');
    const show = i => { [...ul.children].forEach((li, j) => { li.classList.toggle('on', i === j); li.firstChild.setAttribute('aria-current', i === j); }); const x = m[i];
      dt.innerHTML = `<small>${x[3]}</small><h5>${x[1]}</h5><b>${x[0]}</b><p>${x[2]}</p>`; };
    [...ul.children].forEach((li, i) => li.firstChild.addEventListener('click', () => show(i))); show(0);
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

class KuiListdetail extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-listdetail')) customElements.define('kui-listdetail', KuiListdetail);
}
