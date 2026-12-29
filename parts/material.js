// Material Design, from kindofui: https://kindofui.suryapratik.dev/patterns/material
// SPDX-License-Identifier: MIT-0
// Use it as <kui-material></kui-material>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-mat">
    <div class="bar">☰ <span>Inbox</span></div>
    <div class="chips"><span class="on">Primary</span><span>Updates</span><span>Promotions</span></div>
    <div class="item"><span class="av">AK</span><div><b>Ananya Kapoor</b><br><span style="color:#666">Design review moved to 4 PM</span></div></div>
    <div class="item"><span class="av" style="background:#386a20">RS</span><div><b>Rohan Shah</b><br><span style="color:#666">Here are the final icons</span></div></div>
    <form class="cmp" hidden="" novalidate=""><label>To<input autocomplete="off"></label><label>Message<input autocomplete="off"></label><p class="er" role="status"></p><div><button type="button" class="no">Cancel</button><button class="yes">Send</button></div></form>
    <p class="snk" role="status"></p>
    <button type="button" class="fab" aria-label="Compose">+</button>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-mat :where(button, input, label, form, p, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-mat, .s-mat *, .s-mat *::before, .s-mat *::after { box-sizing: border-box; }
.s-mat { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-mat button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-mat { overflow-wrap: anywhere; background: #fdf7ff; color: #1d1b20; font-family: Roboto,system-ui,sans-serif; }
.s-mat .bar { background: #6750a4; color: #fff; min-height: 52px; display: flex; align-items: center; gap: 14px; padding: 0 16px; font-size: 17px; box-shadow: 0 2px 4px rgba(0,0,0,.2); }
.s-mat .chips { display: flex; gap: 6px; padding: 12px 14px 4px; }
.s-mat .chips span { border: 1px solid #79747e; border-radius: 8px; padding: 4px 10px; font-size: 11px; }
.s-mat .chips span.on { background: #e8def8; border-color: #e8def8; }
.s-mat .item { margin: 8px 14px; background: #fff; border-radius: 12px; padding: 10px 12px; display: flex; gap: 10px; align-items: center; box-shadow: 0 1px 3px rgba(0,0,0,.18),0 1px 2px rgba(0,0,0,.1); font-size: 12px; }
.s-mat .av { white-space: nowrap; width: 32px; height: 32px; border-radius: 50%; background: #7d5260; color: #fff; display: grid; place-items: center; font-weight: 600; flex: none; }
.s-mat .fab { position: absolute; right: 16px; bottom: 16px; width: 54px; height: 54px; border-radius: 16px; background: #eaddff; color: #21005d; border: 0; font-size: 26px; line-height: 1; box-shadow: 0 3px 6px rgba(0,0,0,.25); }
.s-mat .cmp { margin: 14px; display: grid; gap: 10px; font-size: 12px; }
.s-mat .cmp label { display: grid; gap: 3px; color: #49454f; }
.s-mat .cmp input { width: 100%; min-width: 0; border: 1px solid #79747e; border-radius: 4px; background: #fff; color: #1d1b20; padding: 8px 10px; font: 14px Roboto,system-ui,sans-serif; }
.s-mat .cmp p { margin: 0; color: #b3261e; }
.s-mat .cmp div { display: flex; justify-content: flex-end; gap: 8px; }
.s-mat .cmp button { min-height: 36px; border: 0; border-radius: 18px; padding: 0 18px; font: 500 13px Roboto,system-ui,sans-serif; background: none; color: #6750a4; }
.s-mat .cmp .yes { background: #6750a4; color: #fff; }
.s-mat .snk { margin: 0; }
.s-mat .snk:not(:empty) { margin: 8px 86px 10px 14px; background: #322f35; color: #f5eff7; border-radius: 4px; padding: 12px 14px; font-size: 12px; box-shadow: 0 3px 6px rgba(0,0,0,.25); }
.s-mat :focus-visible { outline: 2px solid #6750a4; outline-offset: 2px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-mat:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // Material: the round button opens a new message, and a short bar says that it went
  (() => { const st = demo; const fab = $('.fab', st), form = $('.cmp', st), [to, text] = $$('input', form), er = $('.er', form), snk = $('.snk', st), title = $('.bar span', st), rest = $$('.chips, .item, .fab', st);
    const show = open => { rest.forEach(e => { e.hidden = open; }); form.hidden = !open; title.textContent = open ? 'New message' : 'Inbox'; er.textContent = ''; st.scrollTop = 0; (open ? to : fab).focus({ preventScroll: true }); };
    fab.addEventListener('click', () => { form.reset(); snk.textContent = ''; show(true); });
    $('.yes', form).addEventListener('click', e => { if (e.detail > 1) e.preventDefault(); });   // Send comes where the round button was: the second click of a double click must not press it
    $('.no', form).addEventListener('click', () => show(false));
    form.addEventListener('submit', e => { e.preventDefault(); const miss = [to, text].find(f => !f.value.trim()); if (miss) { er.textContent = miss === to ? 'Enter a name.' : 'Write a message.'; return miss.focus(); } const who = to.value.trim(); show(false); snk.textContent = 'Message to ' + who + ' sent'; });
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

class KuiMaterial extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-material')) customElements.define('kui-material', KuiMaterial);
}
