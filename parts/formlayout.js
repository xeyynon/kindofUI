// Form layout, from kindofui: https://kindofui.suryapratik.dev/patterns/formlayout
// SPDX-License-Identifier: MIT-0
// Use it as <kui-formlayout></kui-formlayout>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-fml">
    <form novalidate="">
      <div class="sc" tabindex="0" role="region" aria-label="Address form">
        <fieldset><legend>Where to deliver</legend>
          <div class="f"><label for="fl-a">Street and house number</label><input id="fl-a" value="14 Lake View Road" autocomplete="address-line1"><p id="fl-ae"></p></div>
          <div class="two"><div class="f"><label for="fl-p">PIN code</label><input id="fl-p" inputmode="numeric" value="5600" size="6" autocomplete="postal-code"><p id="fl-pe"></p></div><div class="f"><label for="fl-t">Town or city</label><input id="fl-t" value="Bengaluru" autocomplete="address-level2"><p id="fl-te"></p></div></div>
        </fieldset>
        <fieldset><legend>Who receives it</legend>
          <div class="f"><label for="fl-n">Full name</label><input id="fl-n" autocomplete="name"><p id="fl-ne"></p></div>
          <div class="f"><label for="fl-o">Note for the driver (optional)</label><input id="fl-o" autocomplete="off"></div>
        </fieldset>
      </div>
      <div class="ft"><button>Save address</button><span class="st" role="status"></span></div>
    </form>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-fml :where(button, input, label, fieldset, legend, form, p) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-fml, .s-fml *, .s-fml *::before, .s-fml *::after { box-sizing: border-box; }
.s-fml { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-fml button { font: inherit; cursor: pointer; }
.s-fml { background: #fff; color: #23262b; font-size: 13px; }
.s-fml form { height: 100%; display: grid; grid-template-rows: 1fr auto; }
.s-fml .sc { min-height: 0; overflow-y: auto; padding: 12px 20px 14px; }
.s-fml .sc:focus-visible { outline-offset: -3px; }
.s-fml fieldset { border: 0; margin: 0; padding: 0; min-width: 0; }
.s-fml fieldset+fieldset { margin-top: 20px; }
.s-fml legend { padding: 0; margin-bottom: 8px; font-weight: 700; font-size: 15px; }
.s-fml .f { margin-bottom: 10px; min-width: 0; }
.s-fml .two { display: flex; gap: 12px; }
.s-fml .two .f:last-child { flex: 1; }
.s-fml label { display: block; margin-bottom: 3px; font-weight: 600; }
.s-fml input { width: 100%; height: 34px; border: 1px solid #7b8088; border-radius: 5px; padding: 0 9px; background: #fff; color: #23262b; font: 14px var(--body); }
.s-fml .two .f:first-child { width: 92px; flex: none; }
.s-fml .f p { margin: 3px 0 0; color: #b3261e; font-size: 12px; font-weight: 600; line-height: 1.33334em; }
.s-fml .f p:empty { display: none; }
.s-fml [aria-invalid="true"] { border-color: #b3261e; box-shadow: inset 0 0 0 1px #b3261e; }
.s-fml .ft { display: flex; align-items: center; gap: 12px; padding: 9px 20px; border-top: 1px solid #dcdfe4; }
.s-fml button { flex: none; min-height: 36px; padding: 5px 16px; border: 0; border-radius: 5px; background: #23262b; color: #fff; font: 600 13px/1.53847em var(--body); }
.s-fml .st { font-size: 12px; line-height: 1.33334em; }
@media (hover:hover) {
  .s-fml button:hover { background: #464b54; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-fml:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-fml[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for]').forEach(el => {
    for (const name of ['id', 'for']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // form layout: on Save each wrong field says how to fix it, and the first one gets the focus
  (() => { const s = demo; const st = $('.st', s), go = $('button', s), CHECK = [['a', v => v ? '' : 'Enter the street and house number.'], ['p', v => /^\d{6}$/.test(v.replace(/\s/g, '')) ? '' : 'Enter 6 digits.'], ['t', v => v ? '' : 'Enter the town or city.'], ['n', v => v ? '' : 'Enter the full name.']];
    const look = ([k, test]) => { const i = $('#fl-' + k, s), t = test(i.value.trim()), p = $(`#fl-${k}e`, s); p.textContent = t; if (t) { i.setAttribute('aria-invalid', 'true'); i.setAttribute('aria-describedby', p.id); } else { i.removeAttribute('aria-invalid'); i.removeAttribute('aria-describedby'); } return t ? i : null; };
    CHECK.forEach(c => { const i = $('#fl-' + c[0], s); i.addEventListener('input', () => { st.textContent = ''; if (i.hasAttribute('aria-invalid')) look(c); }); });
    $('form', s).addEventListener('submit', e => { e.preventDefault(); if (go.ariaBusy === 'true') return; const bad = CHECK.map(look).filter(Boolean);
      if (bad.length) { st.textContent = bad.length === 1 ? '1 answer to fix' : bad.length + ' answers to fix'; const sc = $('.sc', s); bad[0].focus({ preventScroll: true }); sc.scrollTop += bad[0].closest('.f').getBoundingClientRect().top - sc.getBoundingClientRect().top - 12; return; }
      go.ariaBusy = 'true'; st.textContent = 'Saving…'; setTimeout(() => { go.ariaBusy = null; st.textContent = 'Address saved.'; }, 900); });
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

class KuiFormlayout extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-formlayout')) customElements.define('kui-formlayout', KuiFormlayout);
}
