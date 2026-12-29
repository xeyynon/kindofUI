// Breadcrumbs, from kindofui: https://kindofui.suryapratik.dev/patterns/crumbs
// SPDX-License-Identifier: MIT-0
// Use it as <kui-crumbs></kui-crumbs>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-crumb">
    <nav aria-label="Breadcrumb"><ol><li><a href="#crumbs">Home</a></li><li><a href="#crumbs">Electronics</a></li><li><a href="#crumbs">Laptops</a></li><li><span aria-current="page">ThinkPad X1 Carbon</span></li></ol></nav>
    <h5>ThinkPad X1 Carbon</h5>
    <div class="chev"><span>Account</span><span>Settings</span><span class="on">Privacy</span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Bricolage Grotesque */
/* the tag styles of your page do not change this demo */
.s-crumb :where(a, h5, ol, li, nav) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-crumb, .s-crumb *, .s-crumb *::before, .s-crumb *::after { box-sizing: border-box; }
.s-crumb { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-crumb button { font: inherit; cursor: pointer; }
.s-crumb { background: #fff; color: #1f2430; padding: 22px; display: grid; grid-template-columns: minmax(0,1fr); gap: 22px; align-content: safe center; font-size: 13px; }
.s-crumb nav { color: #666; }
.s-crumb ol,.s-crumb li { display: flex; gap: 6px; align-items: center; min-width: 0; margin: 0; padding: 0; list-style: none; }
.s-crumb ol { flex-wrap: wrap; }
.s-crumb li:not(:last-child)::after { content: "/"; content: "/" / ""; }
.s-crumb nav a,.s-crumb nav span { min-width: 0; overflow-wrap: anywhere; }
.s-crumb nav a { color: #3557e0; text-decoration: none; }
.s-crumb nav a:hover { text-decoration: underline; }
.s-crumb .chev { display: flex; flex-wrap: wrap; }
.s-crumb .chev span { background: #e8ecf4; padding: 6px 14px; padding-inline-start: 18px; clip-path: polygon(0 0,calc(100% - 10px) 0,100% 50%,calc(100% - 10px) 100%,0 100%,var(--cut,10px) 50%); margin-inline-end: -6px; font-size: 12px; }
.s-crumb .chev span:first-child { --cut: 0px; padding-inline-start: 12px; }
.s-crumb .chev span:dir(rtl) { clip-path: polygon(10px 0,100% 0,calc(100% - var(--cut,10px)) 50%,100% 100%,10px 100%,0 50%); }
.s-crumb .chev span.on { background: #3557e0; color: #fff; }
.s-crumb h5 { margin: 0; font: 700 20px var(--display); }
`;

class KuiCrumbs extends (globalThis.HTMLElement || class {}) {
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
  }
  disconnectedCallback() {
    queueMicrotask(() => { if (!this.isConnected && this.#life) { this.#life.abort(); this.#life = null; } });
  }
}
if (globalThis.customElements && !customElements.get('kui-crumbs')) customElements.define('kui-crumbs', KuiCrumbs);
}
