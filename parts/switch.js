// Switch, from kindofui: https://kindofui.suryapratik.dev/patterns/switch
// SPDX-License-Identifier: MIT-0
// Use it as <kui-switch></kui-switch>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-swt">
    <div class="hd"><b id="sw-h">Ground floor</b><span class="n"></span></div>
    <ul aria-labelledby="sw-h">
      <li><label for="sw-1">Hall light</label><small id="sw-1d">Changes at once</small><span class="k"><b aria-hidden="true"></b><input type="checkbox" role="switch" id="sw-1" aria-describedby="sw-1d" checked=""><i></i></span></li>
      <li><label for="sw-2">Water heater</label><small id="sw-2d" role="status">Needs a second to start</small><span class="k"><b aria-hidden="true"></b><input type="checkbox" role="switch" id="sw-2" aria-describedby="sw-2d"><i></i></span></li>
      <li><label for="sw-3">Ceiling fan</label><small id="sw-3d" role="status">Weak signal</small><span class="k"><b aria-hidden="true"></b><input type="checkbox" role="switch" id="sw-3" aria-describedby="sw-3d"><i></i></span></li>
      <li><label for="sw-4">Porch camera</label><small id="sw-4d">Offline. Check its plug.</small><span class="k"><b aria-hidden="true"></b><input type="checkbox" role="switch" id="sw-4" aria-describedby="sw-4d" disabled=""><i></i></span></li>
    </ul>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-swt :where(input, label, ul, li, b, i, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-swt, .s-swt *, .s-swt *::before, .s-swt *::after { box-sizing: border-box; }
.s-swt { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-swt button { font: inherit; cursor: pointer; }
.s-swt { overflow-wrap: anywhere; background: #e9ecea; color: #1e2622; padding: 14px 16px; font-size: 14px; }
.s-swt .hd { display: flex; justify-content: space-between; align-items: baseline; padding: 0 2px 8px; }
.s-swt .hd b { font-size: 16px; }
.s-swt .n { font-size: 12px; color: #4c5852; }
.s-swt ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.s-swt li { position: relative; margin: 0; display: grid; grid-template-columns: 1fr auto; align-items: center; column-gap: 12px; min-height: 50px; padding: 6px 12px; border-radius: 8px; background: #fff; }
.s-swt label { align-self: end; font-weight: 600; line-height: 1.35715em; cursor: pointer; }
.s-swt label::after { content: ""; position: absolute; inset: 0; }
.s-swt small { grid-row: 2; align-self: start; font-size: 12px; line-height: 1.33334em; color: #4c5852; }
.s-swt .k { grid-area: 1/2/3/3; display: flex; align-items: center; gap: 8px; position: relative; }
.s-swt .k b { width: 22px; text-align: right; font-size: 12px; font-weight: 600; color: #4c5852; }
.s-swt .k input { position: absolute; right: 0; width: 44px; height: 26px; margin: 0; opacity: 0; z-index: 1; cursor: pointer; }
.s-swt .k i { position: relative; width: 44px; height: 26px; border: 2px solid #6d7a73; border-radius: 8px; background: #fff; transition: background .15s; }
.s-swt .k i::after { content: ""; position: absolute; left: 3px; top: 3px; width: 16px; height: 16px; border-radius: 4px; background: #6d7a73; transition: transform .15s; }
.s-swt input:checked+i { background: #24694a; border-color: #24694a; }
.s-swt input:checked+i::after { background: #fff; transform: translateX(18px); }
.s-swt input:focus-visible+i { outline: 2px solid #1f4fbf; outline-offset: 2px; }
.s-swt li.busy .k i { opacity: .55; }
.s-swt li.fail small { color: #a3271c; font-weight: 600; }
.s-swt li:has(:disabled) { background: #f4f6f5; }
.s-swt li:has(:disabled) label,.s-swt input:disabled { cursor: default; }
.s-swt input:disabled+i { border-color: #b3bcb7; background: none; }
.s-swt input:disabled+i::after { background: #b3bcb7; }
@media (prefers-reduced-motion:reduce) {
  .s-swt .k i,.s-swt .k i::after { transition: none; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-swt:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-swt[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-labelledby], [for], [aria-describedby]').forEach(el => {
    for (const name of ['id', 'aria-labelledby', 'for', 'aria-describedby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // switch: acts at once; a slow device shows that it works on it, a failed one goes back
  (() => { const s = demo; const sw = $$('input', s);
    const draw = () => { sw.forEach(i => { $('b', i.parentElement).textContent = i.checked ? 'On' : 'Off'; }); $('.n', s).textContent = sw.filter(i => i.checked).length + ' on'; };
    sw.forEach((i, k) => { const li = i.closest('li'), msg = $('small', li), rest = msg.textContent; let busy = false;
      i.addEventListener('change', () => { if (busy) { i.checked = !i.checked; return; } li.classList.remove('fail'); draw(); if (!k) return;
        const want = i.checked; busy = true; li.classList.add('busy'); msg.textContent = want ? 'Turning on…' : 'Turning off…';
        setTimeout(() => { busy = false; li.classList.remove('busy'); if (k === 2) { i.checked = !want; li.classList.add('fail'); msg.textContent = `No answer. The fan is still ${want ? 'off' : 'on'}.`; } else msg.textContent = want ? 'On. Hot in 15 minutes.' : rest; draw(); }, 1200); }); }); draw();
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

class KuiSwitch extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-switch')) customElements.define('kui-switch', KuiSwitch);
}
