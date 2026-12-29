// Reduced motion, from kindofui: https://kindofui.suryapratik.dev/patterns/reducedmotion
// SPDX-License-Identifier: MIT-0
// Use it as <kui-reducedmotion></kui-reducedmotion>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-rm" id="rm">
    <div class="hero2"><span class="bl1"></span><span class="bl2"></span><b>Welcome back</b></div>
    <div class="tk2"><span>Sale ends Sunday · Free delivery over ₹999<i> · Sale ends Sunday · Free delivery over ₹999 ·&nbsp;</i></span></div>
    <label class="tg4" for="rm-c"><input type="checkbox" id="rm-c"> Reduce motion</label>
    <small class="cap" id="rm-cap">Full motion: floating shapes and a scrolling ticker.</small>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-rm :where(input, label, b, i, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-rm, .s-rm *, .s-rm *::before, .s-rm *::after { box-sizing: border-box; }
.s-rm { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-rm button { font: inherit; cursor: pointer; }
.s-rm { background: #fff; color: #1f2430; display: grid; grid-template-rows: 1fr auto auto auto; font-size: 12px; }
.s-rm .hero2 { position: relative; overflow: hidden; background: #eef1ff; display: grid; place-items: center; }
.s-rm .hero2 b { font: 700 20px var(--display); position: relative; }
.s-rm .bl1,.s-rm .bl2 { position: absolute; width: 70px; height: 70px; border-radius: 50%; background: #c7d2fe; animation: float 3s ease-in-out infinite; }
.s-rm .bl1 { left: 18%; top: 16%; }
.s-rm .bl2 { right: 16%; bottom: 10%; background: #fbcfe8; animation-delay: -1.5s; }
.s-rm .tk2 { overflow: hidden; white-space: nowrap; background: #1f2430; color: #fff; padding: 6px 0; font: 11px var(--mono); }
.s-rm .tk2 span { display: inline-block; animation: mq 10s linear infinite; }
.s-rm.red .bl1,.s-rm.red .bl2,.s-rm.red .tk2 span { animation: none; }
.s-rm.red .tk2 { text-align: center; white-space: normal; padding-inline: 14px; }
.s-rm .tk2 i { font-style: normal; }
.s-rm.red .tk2 i { display: none; }
@media (prefers-reduced-motion:reduce) {
  .s-rm .bl1,.s-rm .bl2,.s-rm .tk2 span { animation: none; }
  .s-rm .tk2 { text-align: center; white-space: normal; padding-inline: 14px; }
  .s-rm .tk2 i { display: none; }
}
.s-rm .tg4 { display: flex; gap: 6px; align-items: center; padding: 10px 14px 2px; font-weight: 600; }
.s-rm .cap { padding: 0 14px 12px; color: #666; }
@keyframes mq {
  to{transform:translateX(-50%)}
}
@keyframes float {
  50%{transform:translate(20px,-18px) scale(1.15)}
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-rm:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-rm[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  [demo, ...demo.querySelectorAll('[id], [for]')].forEach(el => {
    for (const name of ['id', 'for']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  /* the switch starts as the system of the person asks */
  (() => { const box = $('#rm-c'); if (!box) return; const show = () => { box.closest('.s-rm').classList.toggle('red', box.checked); $('#rm-cap').textContent = box.checked ? 'Reduced: shapes stay still and the ticker stops.' : 'Full motion: floating shapes and a scrolling ticker.'; };
    box.addEventListener('change', show); if (matchMedia('(prefers-reduced-motion:reduce)').matches) { box.checked = true; show(); } })();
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

class KuiReducedmotion extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-reducedmotion')) customElements.define('kui-reducedmotion', KuiReducedmotion);
}
