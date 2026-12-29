// Hamburger menu, from kindofui: https://kindofui.suryapratik.dev/patterns/hamburger
// SPDX-License-Identifier: MIT-0
// Use it as <kui-hamburger></kui-hamburger>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-ham center">
    <div class="phone open" id="ham">
      <div class="top"><button type="button" class="hb" aria-label="Menu" aria-expanded="true" aria-controls="ham-nav"><i></i><i></i><i></i></button><b>Readr</b><span style="width:28px"></span></div>
      <div class="cnt wf" style="background:#fff"><div class="ln"></div><div class="ln" style="width:80%"></div><div style="height:60px;background:#e5e7eb;border-radius:6px"></div><div class="ln"></div><div class="ln" style="width:60%"></div></div>
      <nav class="drawer" id="ham-nav" aria-label="Site"><a href="#hamburger" aria-current="page">Home</a><a href="#hamburger">Saved</a><a href="#hamburger">Topics</a><a href="#hamburger">Settings</a><a href="#hamburger" style="opacity:.75">Sign out</a></nav>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-ham :where(a, button, b, i, nav) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-ham, .s-ham *, .s-ham *::before, .s-ham *::after { box-sizing: border-box; }
.s-ham { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-ham button { font: inherit; cursor: pointer; }
.center { display: grid; place-items: center; }
.phone { width: 172px; height: 262px; border-radius: 26px; border: 6px solid #1b1d22; background: #fff; position: relative; overflow: hidden; color: #1b1d22; font-size: 11px; }
.wf { background: #f3f4f7; color: #2b3040; }
.ln { height: 6px; border-radius: 3px; background: #d6dbe4; }
.s-ham { background: #e9ecf1; }
.s-ham .top { display: flex; align-items: center; justify-content: space-between; padding: 10px; border-bottom: 1px solid #eee; }
.s-ham .hb { width: 28px; height: 28px; border: 0; background: none; display: grid; gap: 4px; align-content: center; padding: 4px; }
.s-ham .hb i { display: block; height: 2px; background: #1b1d22; border-radius: 2px; transition: .25s; }
.s-ham .phone.open .hb i:nth-child(1) { transform: translateY(6px) rotate(45deg); }
.s-ham .phone.open .hb i:nth-child(2) { opacity: 0; }
.s-ham .phone.open .hb i:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }
.s-ham .drawer { position: absolute; top: 49px; inset-inline-start: 0; bottom: 0; overflow-y: auto; width: 78%; background: #1b1d22; color: #fff; padding: 14px; display: grid; align-content: start; gap: 12px; font-size: 13px; transform: translateX(-100%); visibility: hidden; transition: transform .3s,visibility .3s; }
.s-ham .drawer:dir(rtl) { transform: translateX(100%); }
.s-ham .phone.open .drawer { transform: none; visibility: visible; }
.s-ham .drawer a { color: inherit; text-decoration: none; }
.s-ham .drawer { --ring: #fff; }
.s-ham .drawer a[aria-current] { font-weight: 700; }
.s-ham .drawer a:hover { text-decoration: underline; }
.s-ham .cnt { padding: 10px; display: grid; gap: 7px; }
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-ham, .s-ham *, .s-ham *::before, .s-ham *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-ham:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-ham[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-controls]').forEach(el => {
    for (const name of ['id', 'aria-controls']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // hamburger
  const ham=$('#ham'),hb=$('.hb',ham);
  const hamOpen=(o,back)=>{ham.classList.toggle('open',o);hb.setAttribute('aria-expanded',o);if(back)hb.focus()};
  hb.addEventListener('click',()=>hamOpen(!ham.classList.contains('open')));
  ham.addEventListener('keydown',e=>{if(e.key==='Escape'&&ham.classList.contains('open')){e.preventDefault();e.stopPropagation();hamOpen(false,true)}});
  $$('.drawer a',ham).forEach((a,i,all)=>a.addEventListener('click',e=>{e.preventDefault();all.forEach(x=>x.removeAttribute('aria-current'));a.setAttribute('aria-current','page');hamOpen(false,true)}));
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

class KuiHamburger extends (globalThis.HTMLElement || class {}) {
  #life = null;
  connectedCallback() {
    if (this.#life) return;   // it was only moved
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), { signal } = this.#life = new AbortController();
    root.innerHTML = '<style>' + css + '</style>' + html;
    // A link such as href="#part" stays inside this copy. It does not change the address of your page.
    root.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      e.preventDefault(); const to = root.getElementById(a.getAttribute('href').slice(1)); if (to) { to.scrollIntoView({ block: 'nearest' }); to.focus({ preventScroll: true }); }
    }, { signal });
    start(...own(root, signal));
  }
  disconnectedCallback() {
    queueMicrotask(() => { if (!this.isConnected && this.#life) { this.#life.abort(); this.#life = null; } });
  }
}
if (globalThis.customElements && !customElements.get('kui-hamburger')) customElements.define('kui-hamburger', KuiHamburger);
}
