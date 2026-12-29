// One-page site, from kindofui: https://kindofui.suryapratik.dev/patterns/onepage
// SPDX-License-Identifier: MIT-0
// Use it as <kui-onepage></kui-onepage>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-onep">
    <div class="tp"><b>Kiln Street Pottery</b><nav aria-label="Parts of the page"><a href="#op-cl">Classes</a><a href="#op-pr">Prices</a><a href="#op-vi">Visit</a></nav></div>
    <div class="sc" tabindex="0" role="region" aria-label="The whole site">
      <div class="in"><b>Make your first bowl</b><p>A small studio with six wheels. No experience needed.</p></div>
      <section id="op-cl" tabindex="-1" aria-label="Classes"><b>Classes</b><p>Wheel for beginners, Tuesday 6 PM</p><p>Hand building, Thursday 6 PM</p><p>Open studio, Saturday from 10 AM</p></section>
      <section id="op-pr" tabindex="-1" aria-label="Prices"><b>Prices</b><p>One class: ₹900</p><p>Four classes: ₹3,200</p><p>Clay and firing are included.</p></section>
      <section id="op-vi" tabindex="-1" aria-label="Visit"><b>Visit</b><p>14 Kiln Street, behind the post office</p><p>Bus 21 to Market Square, then 3 minutes on foot</p></section>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-onep :where(a, p, b, nav, section) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-onep, .s-onep *, .s-onep *::before, .s-onep *::after { box-sizing: border-box; }
.s-onep { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-onep button { font: inherit; cursor: pointer; }
.s-lbd,.s-bsh,.s-ash,.s-ban,.s-pq,.s-spl,.s-spsh,.s-anc,.s-cvw,.s-onep { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
.s-onep { display: grid; grid-template-rows: auto 1fr; }
.s-onep .tp { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0 12px; padding: 4px 14px; border-bottom: 1px solid #ddd5cb; }
.s-onep nav { display: flex; flex-wrap: wrap; gap: 0 12px; }
.s-onep nav a { display: flex; align-items: center; min-height: 36px; border-bottom: 2px solid transparent; color: #4d463d; text-decoration: none; }
.s-onep nav a:hover { text-decoration: underline; }
.s-onep nav [aria-current] { border-color: #9a3d1c; color: #1f2430; font-weight: 600; }
.s-onep .sc { position: relative; height: 244px; overflow: hidden auto; }
.s-onep .sc:focus-visible { outline-offset: -3px; }
.s-onep .in { display: grid; align-content: center; min-height: 170px; padding: 20px; background: #efe5d8; }
.s-onep .in b { font: 700 24px/1.15 var(--body); }
.s-onep .sc p { margin: 7px 0 0; }
.s-onep section { min-height: 180px; padding: 20px; border-top: 1px solid #ddd5cb; outline-offset: -3px; }
.s-onep section:last-child { min-height: 244px; }
.s-onep section b { font-size: 18px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-onep:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-onep[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [href^="#"]').forEach(el => {
    for (const name of ['id', 'href']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // one-page site: a link jumps inside the page and takes the focus along; the bar marks the part that people read now
  (() => { const s = demo; const sc = $('.sc', s), links = $$('nav a', s), parts = $$('section', s), calm = matchMedia('(prefers-reduced-motion:reduce)');
    const mark = () => { const end = sc.scrollTop + sc.clientHeight > sc.scrollHeight - 2; let on = -1; parts.forEach((p, i) => { if (p.offsetTop <= sc.scrollTop + 60) on = i; }); if (end && sc.scrollTop) on = parts.length - 1; links.forEach((a, i) => i === on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
    links.forEach((a, i) => a.addEventListener('click', e => { e.preventDefault(); parts[i].focus({ preventScroll: true }); sc.scrollTo({ top: parts[i].offsetTop, behavior: calm.matches ? 'auto' : 'smooth' }); })); sc.addEventListener('scroll', mark, { passive: true });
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

class KuiOnepage extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-onepage')) customElements.define('kui-onepage', KuiOnepage);
}
