// Cookie banner, from kindofui: https://kindofui.suryapratik.dev/patterns/cookies
// SPDX-License-Identifier: MIT-0
// Use it as <kui-cookies></kui-cookies>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-cok">
    <div class="bn" role="region" aria-label="Cookies"><div class="ask"><b>Cookies on this site</b><p>We need one cookie for your basket. May we also count visits? The numbers show us which pages are hard to use.</p><div class="r"><button type="button" class="yes">Accept counting</button><button type="button" class="no">Reject counting</button></div></div>
      <div class="ok" hidden=""><p tabindex="-1"></p><div class="r"><button type="button" class="hide">Hide this message</button></div></div></div>
    <div class="pg"><b>Ladder Street Bakery</b><p>Rye bread, baked at 5 AM. Order by 8 PM and collect it the next morning.</p><button type="button" class="set">Cookie settings</button></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-cok :where(button, p, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-cok, .s-cok *, .s-cok *::before, .s-cok *::after { box-sizing: border-box; }
.s-cok { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-cok button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
.s-gal .cl,.s-gal .bt button,.s-cmt .fm button,.s-ied button,.s-cok button,.s-mpl .r button,.s-tlm button { border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: #1f2430; font: 600 12.5px var(--body); min-height: 32px; padding: 3px 11px; cursor: pointer; }
.s-gal .cl:hover,.s-gal .bt button:hover,.s-cmt .fm button:hover,.s-ied button:hover,.s-cok button:hover,.s-mpl .r button:hover,.s-tlm button:hover { background: #eef1f6; }
:is(.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm) :is(p,ul,ol,dl,dd) { margin: 0; padding: 0; list-style: none; }
.s-cok { display: grid; grid-template-rows: auto 1fr; }
.s-cok .bn { padding: 14px 18px; border-bottom: 1px solid #c3c9d5; background: #f1f3f6; }
.s-cok .bn b { font-size: 15px; }
.s-cok .bn p { max-width: 60ch; margin: 4px 0 10px; line-height: 1.5; }
.s-cok .r { display: flex; flex-wrap: wrap; gap: 8px; }
.s-cok .r button { flex: 0 1 auto; min-height: 36px; padding: 5px 14px; border-color: #1f2430; }
.s-cok .pg { padding: 16px 18px; display: grid; gap: 6px; align-content: start; justify-items: start; }
.s-cok .pg>b { font-size: 17px; }
.s-cok .pg p { color: #475063; line-height: 1.5; }
.s-cok .set { min-height: 28px; margin-top: 6px; padding: 0; border: 0; background: none; font-weight: 400; text-decoration: underline; text-underline-offset: 2px; }
.s-cok .set:hover { background: none; text-decoration-thickness: 2px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-cok:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // cookie banner: two equal buttons; nothing is chosen in advance, and the answer can be changed later
  (() => { const s = demo; const bn = $('.bn', s), ask = $('.ask', s), ok = $('.ok', s), p = $('p', ok), set = $('.set', s);
    const say = t => { ask.hidden = true; ok.hidden = false; p.textContent = t + ' You can change this at the end of each page, under Cookie settings.'; p.focus({ preventScroll: true }); };
    $('.yes', s).addEventListener('click', () => say('You accepted the counting of visits.')); $('.no', s).addEventListener('click', () => say('You rejected the counting of visits. We set only the cookie for the basket.'));
    $('.hide', s).addEventListener('click', () => { bn.hidden = true; set.focus(); }); set.addEventListener('click', () => { bn.hidden = ask.hidden = false; ok.hidden = true; $('.yes', s).focus(); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s)
    }
  ];
}

class KuiCookies extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-cookies')) customElements.define('kui-cookies', KuiCookies);
}
