// Anchor selector, from kindofui: https://kindofui.suryapratik.dev/patterns/anchorpick
// SPDX-License-Identifier: MIT-0
// Use it as <kui-anchorpick></kui-anchorpick>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-anc">
    <div class="pv" data-at="8"><svg viewBox="0 0 160 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#cfd9d3" d="M0 0h160v110H0z"></path><path fill="#8fa89a" d="m0 78 38-34 30 26 34-42 58 50v32H0z"></path><path fill="#5f7d6d" d="m0 92 50-20 46 16 64-22v44H0z"></path></svg><span>Hill Farm</span></div>
    <form onsubmit="return false"><fieldset><legend>Place of the name</legend><div class="g"><label><input type="radio" name="anc" value="0" aria-label="Top left"><i></i></label><label><input type="radio" name="anc" value="1" aria-label="Top center"><i></i></label><label><input type="radio" name="anc" value="2" aria-label="Top right"><i></i></label><label><input type="radio" name="anc" value="3" aria-label="Middle left"><i></i></label><label><input type="radio" name="anc" value="4" aria-label="Center"><i></i></label><label><input type="radio" name="anc" value="5" aria-label="Middle right"><i></i></label><label><input type="radio" name="anc" value="6" aria-label="Bottom left"><i></i></label><label><input type="radio" name="anc" value="7" aria-label="Bottom center"><i></i></label><label><input type="radio" name="anc" value="8" aria-label="Bottom right" checked=""><i></i></label></div><output aria-hidden="true">Bottom right</output></fieldset></form>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-anc :where(input, label, fieldset, legend, form, i, output) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-anc, .s-anc *, .s-anc *::before, .s-anc *::after { box-sizing: border-box; }
.s-anc { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-anc button { font: inherit; cursor: pointer; }
.s-lbd,.s-bsh,.s-ash,.s-ban,.s-pq,.s-spl,.s-spsh,.s-anc,.s-cvw,.s-onep { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
.s-anc { display: flex; flex-wrap: wrap; gap: 18px; align-items: center; justify-content: center; padding: 18px; }
.s-anc .pv { position: relative; flex: 1 1 150px; max-width: 260px; aspect-ratio: 16/11; display: grid; padding: 9px; overflow: hidden; }
.s-anc .pv svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.s-anc .pv span { position: relative; max-width: 100%; padding: 3px 8px; background: #1f2430; color: #fff; font-weight: 600; overflow: auto; max-height: 100%; }
.s-anc form { min-width: 0; }
.s-anc fieldset { min-width: 0; margin: 0; padding: 0; border: 0; display: grid; gap: 8px; justify-items: start; }
.s-anc legend { padding: 0; margin-bottom: 8px; font-weight: 600; }
.s-anc .g { display: grid; grid-template-columns: repeat(3,36px); border: 1px solid #868e9c; border-radius: 6px; overflow: hidden; }
.s-anc .g label { position: relative; height: 36px; display: grid; place-items: center; }
.s-anc .g input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.s-anc .g i { width: 8px; height: 8px; border-radius: 50%; background: #868e9c; pointer-events: none; }
.s-anc .g label:hover { background: #eef1f6; }
.s-anc .g :checked+i { width: 22px; height: 22px; border-radius: 4px; background: #1d4ed8; forced-color-adjust: none; }
.s-anc .g :focus-visible+i { outline: 2px solid #1f2430; outline-offset: 3px; }
@supports (hanging-punctuation:first) {
  .s-anc .g :focus+i { outline: 2px solid #1f2430; outline-offset: 3px; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-anc:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // anchor selector: nine radio buttons in rows; the up and down arrow keys move by a row, not by one
  (() => { const s = demo; const all = $$('input', s), pv = $('.pv', s), tag = $('span', pv), out = $('output', s), side = ['start', 'center', 'end'];
    const set = i => { all[i].checked = true; pv.dataset.at = i; tag.style.placeSelf = side[Math.floor(i / 3)] + ' ' + side[i % 3]; out.textContent = all[i].ariaLabel; };
    all.forEach((r, i) => { r.addEventListener('change', () => set(i)); r.addEventListener('keydown', e => { const x = i % 3, n = { ArrowLeft: x ? i - 1 : i, ArrowRight: x < 2 ? i + 1 : i, ArrowUp: i > 2 ? i - 3 : i, ArrowDown: i < 6 ? i + 3 : i }[e.key]; if (n === undefined) return; e.preventDefault(); set(n); all[n].focus(); }); }); set(8);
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

class KuiAnchorpick extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-anchorpick')) customElements.define('kui-anchorpick', KuiAnchorpick);
}
