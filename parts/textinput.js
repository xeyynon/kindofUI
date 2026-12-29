// Text input, from kindofui: https://kindofui.suryapratik.dev/patterns/textinput
// SPDX-License-Identifier: MIT-0
// Use it as <kui-textinput></kui-textinput>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-txt">
    <div class="f"><label for="ti-n">Shop name</label><input id="ti-n" value="Meera and Daughters Handmade Pottery Studio, Mysuru" autocomplete="off" aria-describedby="ti-nm"><p class="m" id="ti-nm"></p></div>
    <div class="f"><label for="ti-a">Page address</label><div class="w"><span id="ti-p">shops.example/</span><input id="ti-a" value="meera" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="ti-p ti-am"></div><p class="m" id="ti-am" role="status"></p></div>
    <div class="f"><label for="ti-e">Owner email</label><input id="ti-e" type="email" value="meera@potters.example" readonly="" aria-describedby="ti-em"><p class="m" id="ti-em">Only the owner can change this.</p></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-txt :where(input, label, p) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-txt, .s-txt *, .s-txt *::before, .s-txt *::after { box-sizing: border-box; }
.s-txt { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-txt button { font: inherit; cursor: pointer; }
.s-txt { background: #fff; color: #2a2230; padding: 13px 20px; display: grid; gap: 7px; align-content: start; font-size: 13px; }
.s-txt label { display: block; font-weight: 600; margin-bottom: 4px; }
.s-txt input { width: 100%; min-width: 0; height: 36px; border: 1px solid #857c8c; border-radius: 4px; padding: 0 10px; background: #fff; color: #2a2230; font: 14px var(--body); text-overflow: ellipsis; }
.s-txt .w { display: flex; border: 1px solid #857c8c; border-radius: 4px; background: #f1eef3; }
.s-txt .w span { flex: none; padding: 0 0 0 10px; line-height: 2.42858em; font-size: 14px; color: #5d5465; }
.s-txt .w input { flex: 1; height: 34px; border: 0; border-radius: 0 3px 3px 0; margin-left: 8px; outline-offset: 0; }
.s-txt input[readonly] { background: #f1eef3; border-color: #cfc8d4; }
.s-txt input[readonly]:focus-visible { outline: 2px solid #1f4fbf; outline-offset: 1px; }
.s-txt .m { margin: 3px 0 0; min-height: 18px; font-size: 12px; line-height: 1.5em; color: #5d5465; }
.s-txt .m:empty { display: none; }
.s-txt .bad>input,.s-txt .bad .w { border-color: #b3261e; box-shadow: inset 0 0 0 1px #b3261e; }
.s-txt .bad .m { color: #b3261e; font-weight: 600; }
.s-txt .good .m { color: #1d6b43; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-txt:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-txt[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for], [aria-describedby]').forEach(el => {
    for (const name of ['id', 'for', 'aria-describedby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // text input: the address is checked after a pause, and an error shows only after people leave the field; a slow answer for older text is dropped
  (() => { const s = demo; const shop = $('#ti-n', s), addr = $('#ti-a', s), used = ['meera', 'pottery', 'shop', 'meera-pottery']; let timer, wrong = '';
    const tell = (i, t, kind) => { const f = i.closest('.f'); f.classList.toggle('bad', kind === 'bad'); f.classList.toggle('good', kind === 'good'); $('.m', f).textContent = t; if (kind === 'bad') i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid'); };
    const rule = v => !v ? 'Enter an address for your page.' : !/^[a-z0-9-]+$/.test(v) ? 'Use only small letters, numbers and hyphens.' : '';
    /* in the field, a problem is a quiet note; outside it, an error */
    const report = note => { if (!wrong) return; if (document.activeElement === addr) tell(addr, note); else tell(addr, wrong, 'bad'); };
    const answer = () => { const v = addr.value; if (used.includes(v)) { wrong = `${v} is taken. ${v}-studio is free.`; report('This address is not free yet.'); } else tell(addr, 'This address is free.', 'good'); };
    addr.addEventListener('input', () => { clearTimeout(timer); wrong = ''; tell(addr, ''); timer = setTimeout(() => { wrong = rule(addr.value); if (wrong) return report(wrong); tell(addr, 'Checking…'); timer = setTimeout(answer, 700); }, 500); });
    addr.addEventListener('blur', () => { wrong = wrong || rule(addr.value); if (!wrong) return; clearTimeout(timer); report(''); });
    shop.addEventListener('change', () => tell(shop, shop.value.trim() ? '' : 'Enter a shop name.', shop.value.trim() ? '' : 'bad'));
    shop.addEventListener('input', () => { if (shop.value.trim()) tell(shop, ''); }); answer();
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s),
      get activeElement() { return root.activeElement || document.activeElement; }
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiTextinput extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-textinput')) customElements.define('kui-textinput', KuiTextinput);
}
