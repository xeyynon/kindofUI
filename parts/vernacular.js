// Vernacular web, from kindofui: https://kindofui.suryapratik.dev/patterns/vernacular
// SPDX-License-Identifier: MIT-0
// Use it as <kui-vernacular></kui-vernacular>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-vern">
    <h4>Heike's Model Trains!!</h4>
    <div class="uc"><b>UNDER CONSTRUCTION</b></div>
    <table role="none"><tbody><tr>
      <td class="lk"><b>MENU</b><a href="#vernacular">My layout</a><a href="#vernacular">Photos</a> <em>NEW!</em><a href="#vernacular">Cool links</a></td>
      <td><p>My <b>N gauge trains</b>. New photos weekly!</p><hr>
        <form><label for="vern-n"><b>Sign my guestbook!</b></label><input id="vern-n" maxlength="24" placeholder="Your name"><button>Sign it</button></form>
        <ul class="gb" aria-live="polite"><li><b>Uwe</b>: Great tunnel!</li></ul></td>
    </tr></tbody></table>
    <p class="hit"><span>You are visitor</span> <span class="n">0004127</span></p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-vern :where(a, button, input, label, form, h4, p, ul, li, table, tbody, tr, td, b, em, hr) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-vern, .s-vern *, .s-vern *::before, .s-vern *::after { box-sizing: border-box; }
.s-vern { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-vern button { font: inherit; cursor: pointer; }
.s-vern { background: #000033 radial-gradient(circle at 12px 18px,#fff 1px,transparent 1.6px) 0 0/70px 64px; background-image: radial-gradient(circle at 12px 18px,#fff 1px,transparent 1.6px),radial-gradient(circle at 50px 9px,#9fb6ff 1px,transparent 1.6px),radial-gradient(circle at 35px 50px,#ffe9a0 .8px,transparent 1.4px); background-size: 70px 64px,96px 82px,58px 90px; color: #fff; font: 14px/1.35 "Times New Roman",Times,serif; padding: 10px 10px 8px; text-align: center; }
.s-vern h4 { margin: 0 0 8px; font: 700 22px/1.15 "Comic Sans MS","Comic Neue","Chalkboard SE",cursive; color: #ffff00; }
.s-vern .uc { width: min(100%,250px); margin: 0 auto 10px; padding: 7px 0; background: repeating-linear-gradient(-45deg,#ffcc00 0 12px,#111 12px 24px); }
.s-vern .uc b { display: block; padding: 2px 6px; background: #ffcc00; color: #000; font: 700 12px/1.3 Arial,Helvetica,sans-serif; letter-spacing: .06em; }
.s-vern table { width: min(100%,460px); margin: 0 auto; border: 3px outset #c0c0c0; border-collapse: separate; border-spacing: 2px; background: #c0c0c0; color: #000; text-align: left; }
.s-vern td { border: 1px inset #c0c0c0; padding: 7px 9px; vertical-align: top; background: #ffffcc; }
.s-vern .lk { width: 80px; background: #ccffff; }
.s-vern .lk b,.s-vern .lk a { display: block; }
.s-vern .lk a { color: #0000ee; margin-top: 2px; padding: 3px 0; }
.s-vern em { font: 700 11px/1 Arial,Helvetica,sans-serif; color: #c40000; background: #ffff00; padding: 1px 3px; }
.s-vern td p { margin: 0; }
.s-vern hr { height: 4px; border: 0; margin: 8px 0; background: linear-gradient(90deg,#f00,#ff0,#0c0,#0cf,#00f,#f0f); }
.s-vern form { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 6px; }
.s-vern label { flex-basis: 100%; color: #990066; }
.s-vern input { flex: 1 1 50px; min-width: 0; width: 50px; min-height: 26px; border: 2px inset #c0c0c0; background: #fff; color: #000; font: 13px "Courier New",Courier,monospace; padding: 2px 4px; }
.s-vern input::placeholder { color: #595959; opacity: 1; }
.s-vern button { min-height: 28px; padding: 2px 10px; border: 2px outset #e4e4e4; background: #c0c0c0; color: #000; font: 13px Arial,Helvetica,sans-serif; cursor: pointer; }
.s-vern button:active { border-style: inset; }
.s-vern .gb { margin: 7px 0 0; padding: 0 0 0 16px; list-style: square; }
.s-vern .hit { margin: 10px 0 0; font-size: 13px; }
.s-vern .hit span { padding: 0 4px; background: #000033; }
.s-vern .hit .n { padding: 2px 5px; border: 2px inset #888; background: #000; color: #66ff66; font: 700 14px "Courier New",Courier,monospace; letter-spacing: .18em; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-vern:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-vern[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [for]').forEach(el => {
    for (const name of ['id', 'for']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // Vernacular web: a guestbook that people can sign
  (() => { const st = demo; const field = st.querySelector('input'), book = st.querySelector('.gb');
    st.querySelector('form').addEventListener('submit', e => { e.preventDefault(); const name = field.value.trim(); if (!name) return field.focus();
      const li = document.createElement('li'), b = document.createElement('b'); b.textContent = name; li.append(b, ': I was here!'); book.prepend(li); while (book.children.length > 3) book.lastElementChild.remove(); field.value = ''; });
    st.addEventListener('click', e => { if (e.target.closest('.lk a')) e.preventDefault(); });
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

class KuiVernacular extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-vernacular')) customElements.define('kui-vernacular', KuiVernacular);
}
