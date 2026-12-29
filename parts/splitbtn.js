// Split button, from kindofui: https://kindofui.suryapratik.dev/patterns/splitbtn
// SPDX-License-Identifier: MIT-0
// Use it as <kui-splitbtn></kui-splitbtn>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-sbtn">
    <label for="sp-msg">Reply to Kavya</label>
    <textarea id="sp-msg" rows="3">Friday at 1 PM works for me. See you there.</textarea>
    <div class="row"><div class="sb"><button type="button" class="go">Send</button><button type="button" class="more" aria-haspopup="menu" aria-expanded="false" aria-label="More ways to send"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg></button>
      <div class="mn" role="menu" aria-label="More ways to send" hidden=""><button type="button" role="menuitem" tabindex="-1">Send tomorrow at 8 AM</button><button type="button" role="menuitem" tabindex="-1">Send and archive</button><button type="button" role="menuitem" tabindex="-1">Save as draft</button></div></div>
      <span class="st" role="status"></span></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-sbtn :where(button, textarea, label) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-sbtn, .s-sbtn *, .s-sbtn *::before, .s-sbtn *::after { box-sizing: border-box; }
.s-sbtn { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-sbtn button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-sbtn { background: #fff; color: #1f2430; padding: 18px; display: grid; gap: 8px; align-content: start; font-size: 13px; }
.s-sbtn label { font-weight: 600; }
.s-sbtn textarea { width: 100%; height: 92px; resize: none; border: 1px solid #868e9c; border-radius: 8px; padding: 9px 11px; font: 13px/1.5 var(--body); color: #1f2430; background: #fff; }
.s-sbtn .row { display: flex; align-items: center; gap: 12px; }
.s-sbtn .sb { position: relative; display: flex; flex: none; }
.s-sbtn .go,.s-sbtn .more { height: 36px; border: 0; background: #1d4ed8; color: #fff; font: 600 13px var(--body); cursor: pointer; }
.s-sbtn .go { padding: 0 18px; border-radius: 8px 0 0 8px; }
.s-sbtn .more { width: 34px; border-left: 1px solid #fff; border-radius: 0 8px 8px 0; display: grid; place-items: center; }
.s-sbtn .go:hover,.s-sbtn .more:hover { background: #1e40af; }
.s-sbtn .more svg { width: 16px; height: 16px; }
.s-sbtn .mn { position: absolute; left: 0; top: calc(100% + 4px); z-index: 2; width: 190px; background: #fff; border: 1px solid #d6dae1; border-radius: 8px; padding: 4px; box-shadow: 0 8px 20px rgba(16,24,40,.14); }
.s-sbtn .mn button { display: block; width: 100%; border: 0; background: none; text-align: left; padding: 6px 10px; border-radius: 5px; font: 13px var(--body); color: #1f2430; cursor: pointer; }
.s-sbtn .mn button:hover,.s-sbtn .mn button:focus { background: #eef1f6; }
.s-sbtn .st { color: #475063; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-sbtn:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-sbtn[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for]').forEach(el => {
    for (const name of ['id', 'for']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // split button: the main part acts at once, the arrow opens a menu (arrow keys, Home, End, Escape)
  (() => { const s = demo; const more = $('.more', s), mn = $('.mn', s), st = $('.st', s), it = $$('.mn button', s);
    const open = (v, back) => { mn.hidden = !v; more.setAttribute('aria-expanded', v); if (v) it[0].focus(); else if (back) more.focus(); };
    const done = { 'Send tomorrow at 8 AM': 'Sends tomorrow at 8 AM.', 'Send and archive': 'Sent and archived.', 'Save as draft': 'Saved as a draft.' };
    $('.go', s).addEventListener('click', () => { open(false); st.textContent = 'Sent.'; });
    more.addEventListener('click', () => open(mn.hidden));
    more.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); open(true); } });
    it.forEach(b => b.addEventListener('click', () => { st.textContent = done[b.textContent]; open(false, true); }));
    mn.addEventListener('keydown', e => { const i = it.indexOf(document.activeElement), n = { ArrowDown: (i + 1) % it.length, ArrowUp: (i + it.length - 1) % it.length, Home: 0, End: it.length - 1 }[e.key];
      if (n !== undefined) { e.preventDefault(); it[n].focus(); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); open(false, true); } else if (e.key === 'Tab') open(false); });
    s.addEventListener('focusout', e => { if (!mn.hidden && e.relatedTarget && !$('.sb', s).contains(e.relatedTarget)) open(false); });
    s.addEventListener('click', e => { if (!e.target.closest('.sb')) open(false); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s),
      get activeElement() { return root.activeElement || document.activeElement; }
    }
  ];
}

class KuiSplitbtn extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-splitbtn')) customElements.define('kui-splitbtn', KuiSplitbtn);
}
