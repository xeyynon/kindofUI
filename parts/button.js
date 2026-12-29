// Button, from kindofui: https://kindofui.suryapratik.dev/patterns/button
// SPDX-License-Identifier: MIT-0
// Use it as <kui-button></kui-button>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-btns">
    <label for="bt-n">Event name</label>
    <input id="bt-n" autocomplete="off">
    <div class="row"><button type="button" class="b1" aria-disabled="true" aria-describedby="bt-w">Publish</button><button type="button" class="b2">Save draft</button><button type="button" class="b3">Delete</button></div>
    <p class="why" id="bt-w" role="status">Add a name to publish.</p>
    <ul class="spec" aria-label="How the main button looks in each state">
      <li><i class="x">Publish</i>Rest</li><li><i class="x hov">Publish</i>Hover</li><li><i class="x foc">Publish</i>Focus</li>
      <li><i class="x dwn">Publish</i>Pressed</li><li><i class="x bsy">Publishing</i>Busy</li><li><i class="x off">Publish</i>Not ready</li>
    </ul>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-btns :where(button, input, label, p, ul, li, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-btns, .s-btns *, .s-btns *::before, .s-btns *::after { box-sizing: border-box; }
.s-btns { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-btns button { font: inherit; cursor: pointer; }
.s-btns { background: #f7f8f7; color: #1c2723; padding: 14px 18px; font-size: 13px; }
.s-btns label { display: block; font-weight: 600; margin-bottom: 4px; }
.s-btns input { display: block; width: 100%; height: 34px; border: 1px solid #7b8782; border-radius: 6px; padding: 0 10px; background: #fff; color: #1c2723; font: 14px var(--body); }
.s-btns .row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.s-btns .row button,.s-btns .x { min-height: 34px; padding: 6px 14px; border: 1px solid transparent; border-radius: 6px; font: 600 13px/1.53847em var(--body); text-align: center; }
.s-btns .b1,.s-btns .x { background: #17594a; color: #fff; }
.s-btns .row .b2 { background: #fff; border-color: #7b8782; color: #1c2723; }
.s-btns .row .b3 { background: none; color: #a3271c; padding-inline: 8px; }
.s-btns .b1[aria-disabled="true"],.s-btns .x.off { background: #dfe4e1; color: #55625c; cursor: default; }
.s-btns .b1:not([aria-disabled="true"]):active,.s-btns .x.dwn { background: #0a3027; }
.s-btns .b2:active { background: #dfe4e1; }
.s-btns [aria-busy="true"]::before,.s-btns .bsy::before { content: ""; display: inline-block; width: 12px; height: 12px; margin: 0 6px 0 0; border: 2px solid; border-right-color: transparent; border-radius: 50%; vertical-align: -2px; animation: btn-spin .8s linear infinite; }
.s-btns .why { margin: 6px 0 0; min-height: 19px; color: #4b5853; font-size: 12px; }
.s-btns .spec { list-style: none; margin: 8px 0 0; padding: 10px 0 0; border-top: 1px solid #d5dbd8; display: grid; grid-template-columns: repeat(auto-fit,minmax(max(4.6em,(100% - 16px)/3),1fr)); gap: 7px 8px; }
.s-btns .spec li { margin: 0; font-size: 11px; line-height: 1.36364em; color: #4b5853; text-align: center; }
.s-btns .x { display: block; min-height: 26px; margin-bottom: 2px; padding: 3px 4px; font-style: normal; font-size: 12px; line-height: 1.5em; white-space: nowrap; }
.s-btns .x.hov { background: #0f4438; }
.s-btns .x.foc { outline: 2px solid #1f4fbf; outline-offset: 2px; }
@media (hover:hover) {
  .s-btns .b1:not([aria-disabled="true"],:active):hover { background: #0f4438; }
  .s-btns .b2:not(:active):hover { background: #eceeed; }
  .s-btns .b3:hover { text-decoration: underline; }
}
@media (prefers-reduced-motion:reduce) {
  .s-btns [aria-busy="true"]::before,.s-btns .bsy::before { animation-duration: 4s; }
}
@keyframes btn-spin {
  to{transform:rotate(1turn)}
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-btns:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-btns[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for], [aria-describedby]').forEach(el => {
    for (const name of ['id', 'for', 'aria-describedby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // button: a button that is not ready stays reachable and says why; a busy one ignores a second press
  (() => { const s = demo; const name = $('input', s), pub = $('.b1', s), save = $('.b2', s), del = $('.b3', s), why = $('.why', s); let kept = '';
    const ready = () => { const ok = !!name.value.trim(); pub.setAttribute('aria-disabled', !ok); why.textContent = ok ? '' : 'Add a name to publish.'; };
    const run = (b, now, then, done) => { if (b.ariaBusy === 'true') return; const was = b.textContent; b.ariaBusy = 'true'; b.textContent = now; why.textContent = ''; setTimeout(() => { b.ariaBusy = null; b.textContent = then || was; why.textContent = done; }, 1300); };
    name.addEventListener('input', () => { if (pub.ariaBusy !== 'true') pub.textContent = 'Publish'; del.textContent = 'Delete'; ready(); });
    pub.addEventListener('click', () => { if (pub.getAttribute('aria-disabled') === 'true') return name.focus(); run(pub, 'Publishing', 'Publish again', 'The event is public.'); });
    save.addEventListener('click', () => run(save, 'Saving', '', 'Draft saved. Only you can see it.'));
    del.addEventListener('click', () => { if (del.textContent === 'Delete') { kept = name.value; name.value = ''; ready(); del.textContent = 'Undo delete'; why.textContent = 'Draft deleted.'; } else { name.value = kept; del.textContent = 'Delete'; ready(); why.textContent = 'The draft is back.'; } });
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

class KuiButton extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-button')) customElements.define('kui-button', KuiButton);
}
