// Settings page, from kindofui: https://kindofui.suryapratik.dev/patterns/settings
// SPDX-License-Identifier: MIT-0
// Use it as <kui-settings></kui-settings>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-set">
    <h5>Notifications</h5>
    <div class="grp"><div class="rw"><span><b>Email digest</b><small>A summary every Monday</small></span><button class="sw3" aria-pressed="true" data-toggle aria-label="Email digest"></button></div><div class="rw"><span><b>Push notifications</b><small>Mentions and replies only</small></span><button class="sw3" aria-pressed="false" data-toggle aria-label="Push notifications"></button></div><div class="rw"><span><b>Language</b></span><select id="set-lang" aria-label="Language"><option>English</option><option>हिन्दी</option><option>தமிழ்</option><option>বাংলা</option></select></div></div>
    <h5 class="dz">Danger zone</h5>
    <div class="grp dz"><div class="rw"><span><b>Delete account</b><small>This can't be undone</small></span><button class="del">Delete<span class="vh"> account</span></button></div></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-set :where(button, select, h5, b, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-set, .s-set *, .s-set *::before, .s-set *::after { box-sizing: border-box; }
.s-set { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-set button { font: inherit; cursor: pointer; }
.s-set { overflow-wrap: anywhere; background: #f7f8fa; color: #1f2430; padding: 14px 16px; display: grid; gap: 6px; align-content: start; font-size: 12px; }
.s-set h5 { margin: 4px 0 0; font: 700 11px var(--body); text-transform: uppercase; letter-spacing: .08em; color: #666; }
.s-set h5.dz { color: #dc2626; }
.s-set .grp { background: #fff; border: 1px solid #e9ebf0; border-radius: 10px; }
.s-set .grp.dz { border-color: #fecaca; }
.s-set .rw { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 8px 12px; border-bottom: 1px solid #f1f2f5; }
.s-set .rw:last-child { border: 0; }
.s-set .rw span { display: grid; }
.s-set small { color: #6e6e6e; font-size: 10.5px; }
.s-set select { border: 1px solid #d6dae1; border-radius: 6px; padding: 4px 6px; font: 12px var(--body); background: #fff; color: #1f2430; }
.s-set .sw3 { width: 38px; height: 22px; border-radius: 11px; border: 0; background: #d1d5db; position: relative; padding: 0; flex: none; transition: background .2s; }
.s-set .sw3::after { content: ""; position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%; background: #fff; box-shadow: 0 1px 2px rgba(0,0,0,.3); transition: left .2s; }
.s-set .sw3[aria-pressed="true"] { background: #3557e0; }
.s-set .sw3[aria-pressed="true"]::after { left: 18px; }
.s-set .del { border: 1px solid #dc2626; background: #fff; color: #dc2626; border-radius: 6px; padding: 5px 10px; font-weight: 600; font-size: 11px; }
.s-set .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-set, .s-set *, .s-set *::before, .s-set *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-set:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-set[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // generic toggles
  $$('[data-toggle]').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')));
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

class KuiSettings extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-settings')) customElements.define('kui-settings', KuiSettings);
}
