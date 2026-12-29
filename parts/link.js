// Link, from kindofui: https://kindofui.suryapratik.dev/patterns/link
// SPDX-License-Identifier: MIT-0
// Use it as <kui-link></kui-link>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-lnk">
    <div class="pg" tabindex="0" role="region" aria-label="Refund help">
      <b class="t">Your train was cancelled</b>
      <p>You get the full fare back. Read <a href="#lk-r" class="in">how long a refund takes</a> before you write to us.</p>
      <p>To ask by post, print the <a download="refund-form.txt" href="data:text/plain,Refund%20form%0AName%3A%0ATicket%20number%3A%0ADate%20of%20travel%3A">refund form (TXT, 1&nbsp;KB)</a>.</p>
      <p>Why our links have clear names: <a href="https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html" target="_blank" rel="noopener">W3C on link purpose (opens in a new tab)</a>.</p>
      <p class="act">Changes something, so it is a button: <button type="button">Cancel my ticket</button> <span role="status"></span></p>
      <p id="lk-r" tabindex="-1" class="end"><b>How long a refund takes</b>Cards take 5 to 7 days. UPI takes 1 day.</p>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-lnk :where(a, button, p, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-lnk, .s-lnk *, .s-lnk *::before, .s-lnk *::after { box-sizing: border-box; }
.s-lnk { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-lnk button { font: inherit; cursor: pointer; }
.s-lnk { background: #fff; color: #22252b; font-size: 14px; line-height: 1.5; }
.s-lnk .pg { height: 100%; overflow-y: auto; padding: 14px 20px; }
.s-lnk .pg:focus-visible { outline-offset: -3px; }
.s-lnk .t { font-size: 17px; }
.s-lnk p { margin: 7px 0 0; }
.s-lnk a { color: #1a4fb4; text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; border-radius: 2px; overflow-wrap: anywhere; }
.s-lnk a:visited { color: #6a2c91; }
.s-lnk .act { margin-top: 12px; padding-top: 10px; border-top: 1px solid #dcdfe5; }
.s-lnk button { margin-top: 4px; min-height: 32px; padding: 4px 12px; border: 1px solid #7d838e; border-radius: 6px; background: #fff; color: #22252b; font: 600 13px/1.53847em var(--body); }
.s-lnk .end { margin-top: 44px; border-radius: 3px; }
.s-lnk .end b { display: block; }
@media (hover:hover) {
  .s-lnk a:hover { text-decoration-thickness: 2px; }
  .s-lnk button:hover { background: #f0f2f5; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-lnk:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-lnk[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [href^="#"]').forEach(el => {
    for (const name of ['id', 'href']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // link: a jump inside the page moves the focus too, so the next Tab starts from there
  (() => { const s = demo; const pg = $('.pg', s), end = $('.end', s);
    $('.in', s).addEventListener('click', e => { e.preventDefault(); pg.scrollTop = pg.scrollHeight; end.focus({ preventScroll: true }); });
    const b = $('button', s), st = $('.act span', s); b.addEventListener('click', () => { const off = b.textContent === 'Cancel my ticket'; b.textContent = off ? 'Undo' : 'Cancel my ticket'; st.textContent = off ? 'Ticket cancelled.' : ''; });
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

class KuiLink extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-link')) customElements.define('kui-link', KuiLink);
}
