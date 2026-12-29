// Comments thread, from kindofui: https://kindofui.suryapratik.dev/patterns/comments
// SPDX-License-Identifier: MIT-0
// Use it as <kui-comments></kui-comments>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-cmt">
    <b class="hd">Comments on “Bus stop moves to Mill Lane”</b>
    <ul class="th">
      <li><i aria-hidden="true">GP</i><div><b>Greta Paulsen</b> <time>2 hours ago</time><p>The new stop has no bench. My father cannot stand for ten minutes.</p><button type="button" class="re" aria-expanded="false">Reply</button>
        <ul><li><i aria-hidden="true">SO</i><div><b>Samuel Okoro, city council</b> <time>1 hour ago</time><p>Thank you. The bench comes in week 9.</p></div></li></ul></div></li>
      <li><i aria-hidden="true">NB</i><div><b>Nadia Benali</b> <time>40 minutes ago</time><p>Does line 4 stop there too?</p><button type="button" class="re" aria-expanded="false">Reply</button><ul></ul></div></li>
    </ul>
    <p class="st" id="cmt-s" role="status"></p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-cmt :where(button, textarea, label, p, ul, li, b, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-cmt, .s-cmt *, .s-cmt *::before, .s-cmt *::after { box-sizing: border-box; }
.s-cmt { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-cmt button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
.s-gal .cl,.s-gal .bt button,.s-cmt .fm button,.s-ied button,.s-cok button,.s-mpl .r button,.s-tlm button { border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: #1f2430; font: 600 12.5px var(--body); min-height: 32px; padding: 3px 11px; cursor: pointer; }
.s-gal .cl:hover,.s-gal .bt button:hover,.s-cmt .fm button:hover,.s-ied button:hover,.s-cok button:hover,.s-mpl .r button:hover,.s-tlm button:hover { background: #eef1f6; }
:is(.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm) :is(p,ul,ol,dl,dd) { margin: 0; padding: 0; list-style: none; }
:is(.s-ctx,.s-cmt,.s-ied,.s-gal) .hd { display: block; font-size: 15px; }
.s-cmt { padding: 16px; }
.s-cmt li { display: flex; gap: 9px; margin-top: 12px; }
.s-cmt li>div { flex: 1; min-width: 0; }
.s-cmt li>i { flex: none; white-space: nowrap; width: 30px; height: 30px; display: grid; place-items: center; border-radius: 50%; background: #dfe4ec; font: 600 11px var(--body); }
.s-cmt time { font-size: 12px; color: #5b6475; }
.s-cmt li p { margin-top: 2px; line-height: 1.45; }
.s-cmt .re { min-height: 28px; margin-left: -4px; padding: 0 4px; border: 0; background: none; color: #1d4ed8; font: 600 12.5px var(--body); cursor: pointer; }
.s-cmt .re:hover { text-decoration: underline; }
.s-cmt li li { margin-top: 6px; }
.s-cmt .fm { display: grid; gap: 6px; margin-top: 4px; }
.s-cmt .fm label { display: grid; gap: 6px; }
.s-cmt .fm textarea { width: 100%; height: 4.4em; padding: 7px 9px; resize: vertical; border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: #1f2430; font: 13px/1.45 var(--body); }
.s-cmt .fm div { display: flex; flex-wrap: wrap; gap: 8px; }
.s-cmt .fm .go { border-color: #1d4ed8; background: #1d4ed8; color: #fff; }
.s-cmt .fm .go:hover { background: #1e40af; }
.s-cmt .st { margin-top: 10px; color: #475063; }
.s-cmt .fm [aria-invalid] { border-color: #b42318; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-cmt:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-cmt[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // comments thread: one field to answer at a time, right below the comment; unsent words stay when it closes
  (() => { const s = demo; const st = $('.st', s);
    const shut = b => { const f = b.nextElementSibling; if (f.matches('.fm')) f.hidden = true; b.setAttribute('aria-expanded', 'false'); };
    $$('.re', s).forEach(b => { const who = $('b', b.parentNode).textContent.split(',')[0]; b.setAttribute('aria-label', 'Reply to ' + who); b.addEventListener('click', () => { const was = b.ariaExpanded === 'true'; $$('.re', s).forEach(shut); if (was) return; let f = b.nextElementSibling;
      if (!f.matches('.fm')) { f = document.createElement('form'); f.className = 'fm'; f.noValidate = true; f.innerHTML = `<label><span></span><textarea></textarea></label><div><button class="go">Send</button><button type="button" class="no">Cancel</button></div>`; $('span', f).textContent = 'Your answer to ' + who; b.after(f); const t = $('textarea', f), end = () => { shut(b); b.focus(); };
        $('.no', f).addEventListener('click', end); t.addEventListener('input', () => { t.removeAttribute('aria-invalid'); t.removeAttribute('aria-describedby'); }); f.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); end(); } });
        f.addEventListener('submit', e => { e.preventDefault(); const x = t.value.trim(); if (!x) { t.setAttribute('aria-invalid', 'true'); t.setAttribute('aria-describedby', st.id); st.textContent = 'Write something first.'; return t.focus(); } const li = document.createElement('li'); li.innerHTML = '<i aria-hidden="true">You</i><div><b>You</b> <time>now</time><p></p></div>'; $('p', li).textContent = x; $('ul', b.parentNode).append(li); t.value = ''; end(); st.textContent = 'Your answer is under the comment.'; }); }
      f.hidden = false; b.setAttribute('aria-expanded', 'true'); st.textContent = ''; $('textarea', f).focus(); }); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s),
      createElement: tag => document.createElement(tag)
    }
  ];
}

class KuiComments extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-comments')) customElements.define('kui-comments', KuiComments);
}
