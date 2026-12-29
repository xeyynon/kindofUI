// Semantic HTML & ARIA, from kindofui: https://kindofui.suryapratik.dev/patterns/aria
// SPDX-License-Identifier: MIT-0
// Use it as <kui-aria></kui-aria>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "Real meaning". "No meaning" shows the mistake: do not copy it. -->
<div class="stage s-aria">
    <div class="how"><button type="button" class="go">Start here</button><span>Then press Tab and Enter.</span></div>
    <div class="vs2">
      <div><span class="lb2 b">No meaning</span><div class="shoe"><span>Red running shoe</span><div class="ic"><svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h10v14l-5-4-5 4z"></path></svg></div></div><code>&lt;div class="ic"&gt;</code><dl><div><dt>Click or tap</dt><dd data-k="click">Not tried</dd></div><div><dt>Tab key</dt><dd data-k="tab">Not tried</dd></div><div><dt>Enter key</dt><dd data-k="enter">Not tried</dd></div><div><dt>Role</dt><dd data-k="role">Not tried</dd></div><div><dt>Name</dt><dd data-k="name">Not tried</dd></div></dl></div>
      <div><span class="lb2 g">Real meaning</span><div class="shoe"><span>Red running shoe</span><button type="button" class="ic" aria-label="Save the shoe" aria-pressed="false"><svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h10v14l-5-4-5 4z"></path></svg></button></div><code>&lt;button aria-label="…"&gt;</code><dl><div><dt>Click or tap</dt><dd data-k="click">Not tried</dd></div><div><dt>Tab key</dt><dd data-k="tab">Not tried</dd></div><div><dt>Enter key</dt><dd data-k="enter">Not tried</dd></div><div><dt>Role</dt><dd data-k="role">Not tried</dd></div><div><dt>Name</dt><dd data-k="name">Not tried</dd></div></dl></div>
    </div>
    <div class="end"><p role="status">Press both save buttons.</p><button type="button" class="probe">Test without keys</button></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-aria :where(button, p, dl, dt, dd, code) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-aria, .s-aria *, .s-aria *::before, .s-aria *::after { box-sizing: border-box; }
.s-aria { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-aria button { font: inherit; cursor: pointer; }
.vs2 { display: grid; grid-template-columns: 1fr 1fr; min-height: 100%; font-size: 11px; color: #1f2430; }
.vs2 > div { padding: 10px 12px; display: grid; gap: 8px; align-content: start; position: relative; min-width: 0; }
.vs2 > div:first-child { background: #fff; border-right: 1px solid #e5e7eb; }
.vs2 > div:last-child { background: #fafafa; }
.vs2 .lb2 { font: 700 10px var(--mono); letter-spacing: .06em; text-transform: uppercase; }
.vs2 .lb2.b { color: #b42318; }
.vs2 .lb2.g { color: #067647; }
.s-aria { display: flex; flex-direction: column; background: #fff; color: #1f2430; }
.s-aria .how,.s-aria .end { display: flex; align-items: center; gap: 10px; padding: 7px 12px; font-size: 12px; line-height: 1.3; }
.s-aria .how { border-bottom: 1px solid #e5e7eb; }
.s-aria .end { border-top: 1px solid #e5e7eb; }
.s-aria .end p { flex: 1; margin: 0; }
.s-aria .go,.s-aria .probe { border: 1px solid #8b93a1; background: #fff; color: #1f2430; border-radius: 6px; padding: 4px 10px; font-size: 12px; }
.s-aria .vs2 { flex: 1 0 auto; min-height: 0; }
.s-aria .vs2>div { gap: 5px; padding: 7px 12px 4px; }
.s-aria .shoe { display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 12px; font-weight: 600; line-height: 1.3; }
.s-aria .ic { flex: none; display: grid; place-items: center; width: 32px; height: 32px; padding: 0; border: 1px solid #8b93a1; border-radius: 8px; background: #fff; color: #1f2430; cursor: pointer; }
.s-aria .ic.on svg { fill: currentColor; }
.s-aria button:focus-visible { outline: 3px solid #3557e0; outline-offset: 2px; }
.s-aria code { font: 10px/1.4 var(--mono); color: #4b5563; overflow-wrap: anywhere; }
.s-aria dl { margin: 0; font-size: 11px; }
.s-aria dl div { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 8px; padding: 2px 0; border-top: 1px solid #e5e7eb; line-height: 1.4; }
.s-aria dt { flex: none; color: #4b5563; }
.s-aria dd { min-width: 0; margin: 0 0 0 auto; font-weight: 600; text-align: right; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-aria:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  /* The same save button as a div and as a button. The first three rows say what happened to your own press. Role and name are read from the code, because a page cannot hear a screen reader. */
  (() => { const box = demo;
    const both = [...box.querySelectorAll('.ic')], lists = box.querySelectorAll('dl'), say = box.querySelector('[role="status"]'); let key = '';
    const put = (i, k, v) => { lists[i].querySelector(`[data-k="${k}"]`).textContent = v; }, side = ['left', 'right'];
    const skipped = i => { put(i, 'tab', 'Goes past it'); put(i, 'enter', 'Does not get here'); };
    box.addEventListener('keydown', e => { key = e.key; }); box.addEventListener('pointerdown', () => { key = ''; });
    both.forEach((c, i) => {
      put(i, 'role', c.getAttribute('role') || (c.tagName === 'BUTTON' ? 'button' : 'none')); put(i, 'name', c.getAttribute('aria-label') || c.textContent.trim() || 'none');
      c.addEventListener('click', e => { const on = c.classList.toggle('on'), typed = !e.detail && /^(Enter| )$/.test(key); if (c.hasAttribute('aria-pressed')) c.setAttribute('aria-pressed', on);
        put(i, typed ? 'enter' : 'click', 'Works'); say.textContent = `The ${side[i]} one: ${on ? 'saved' : 'not saved'}${typed ? ', with the keyboard' : ''}.`; });
      c.addEventListener('focusin', e => { if (key !== 'Tab') return; put(i, 'tab', 'Stops here'); const from = e.relatedTarget;
        if (i && from && (from === both[0] || both[0].compareDocumentPosition(from) & Node.DOCUMENT_POSITION_PRECEDING)) { if (lists[0].querySelector('[data-k="tab"]').textContent !== 'Stops here') skipped(0); say.textContent = `The left one: ${lists[0].querySelector('[data-k="tab"]').textContent}. The right one has the focus. Now press Enter.`; } });
    });
    box.querySelector('.go').addEventListener('click', () => { say.textContent = 'Now press Tab.'; });
    /* for people with no keyboard: the page tries to put the focus on each one and looks where it is */
    box.querySelector('.probe').addEventListener('click', e => { const back = e.currentTarget; key = '';
      const took = both.map((c, i) => { c.focus({ preventScroll: true }); const yes = c.matches(':focus'); if (yes) put(i, 'tab', 'Stops here'); else skipped(i); return `${side[i]}: ${yes ? 'yes' : 'no'}`; }); back.focus({ preventScroll: true }); say.textContent = `Takes the focus? ${took.join(', ').replace('left', 'Left')}.`; });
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

class KuiAria extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-aria')) customElements.define('kui-aria', KuiAria);
}
