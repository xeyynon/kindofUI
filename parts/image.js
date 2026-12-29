// Image, from kindofui: https://kindofui.suryapratik.dev/patterns/image
// SPDX-License-Identifier: MIT-0
// Use it as <kui-image></kui-image>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-imge">
    <figure><div class="pic"><img width="320" height="160" alt="Two large fishing nets hang from wooden poles over a calm sea." src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 160'%3E%3Cpath fill='%23f0dcc0' d='M0 0h320v92H0z'/%3E%3Ccircle cx='236' cy='70' r='15' fill='%23e39a5b'/%3E%3Cpath fill='%235f8a94' d='M0 92h320v68H0z'/%3E%3Cpath fill='%237ea3a9' d='M206 100h62v3h-62zM214 110h46v3h-46zM224 120h28v3h-28z'/%3E%3Cg fill='none' stroke='%233b2c22' stroke-width='3'%3E%3Cpath d='M40 140 92 30M136 140 92 30M92 30 24 58M92 30l72 26M176 132l34-84M242 132l-32-84M210 48l-44 18M210 48l50 18'/%3E%3Cpath stroke-width='1' d='M24 58q34 62 70 30t70-32M44 74q50 26 100 0M166 66q24 44 46 22t48-22M180 78q34 18 66 0'/%3E%3C/g%3E%3Cpath fill='%233b2c22' d='M20 140h136v5H20zM166 132h86v4h-86z'/%3E%3C/svg%3E"><div class="no" hidden=""><b>The picture did not load</b><span></span></div></div>
      <figcaption>Fort Kochi, just before sunset</figcaption></figure>
    <p class="al"><b>Alt text</b><span></span></p>
    <button type="button">Break the picture</button><span class="st" role="status"></span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-imge :where(button, p, b, figure, figcaption) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-imge, .s-imge *, .s-imge *::before, .s-imge *::after { box-sizing: border-box; }
.s-imge { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-imge button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-imge { overflow-wrap: anywhere; background: #fff; color: #21262b; padding: 12px 16px; font-size: 13px; }
.s-imge figure { margin: 0; }
.s-imge .pic { position: relative; height: 150px; background: #e4e8ea; overflow: hidden; }
.s-imge img { display: block; width: 100%; height: 100%; object-fit: cover; }
.s-imge .wait img,.s-imge .gone img { visibility: hidden; }
.s-imge .no { position: absolute; inset: 0; padding: 14px 18px; display: grid; gap: 4px; align-content: center; line-height: 1.38462em; }
.s-imge figcaption { padding: 5px 0 8px; color: #525b63; font-size: 12.5px; line-height: 1.36em; border-bottom: 1px solid #dde1e4; }
.s-imge .al { display: grid; grid-template-columns: 62px 1fr; margin: 7px 0 8px; font-size: 12.5px; line-height: 1.28em; }
.s-imge button { min-height: 30px; padding: 4px 12px; border: 1px solid #76808a; border-radius: 6px; background: #fff; color: #21262b; font: 600 12.5px/1.6em var(--body); }
.s-imge .st { margin-left: 10px; font-size: 12px; }
@media (hover:hover) {
  .s-imge button:hover { background: #edf0f2; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-imge:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // image: when the picture does not load, its place stays and the alt text is shown there
  (() => { const s = demo; const img = $('img', s), bx = $('.pic', s), no = $('.no', s), b = $('button', s), st = $('.st', s), good = img.src; $('.al span', s).textContent = $('.no span', s).textContent = img.alt;
    img.addEventListener('error', () => { bx.className = 'pic gone'; no.hidden = false; b.textContent = 'Load it again'; st.textContent = ''; });
    b.addEventListener('click', () => { if (no.hidden) { img.src = 'data:image/png;base64,AAAA'; return; } if (bx.classList.contains('wait')) return; bx.className = 'pic wait'; st.textContent = 'Loading…'; setTimeout(() => { img.src = good; no.hidden = true; bx.className = 'pic'; b.textContent = 'Break the picture'; st.textContent = ''; }, 900); });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiImage extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-image')) customElements.define('kui-image', KuiImage);
}
