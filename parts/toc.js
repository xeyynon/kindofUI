// Table of contents (scroll spy), from kindofui: https://kindofui.suryapratik.dev/patterns/toc
// SPDX-License-Identifier: MIT-0
// Use it as <kui-toc></kui-toc>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-toc">
    <nav class="tc" id="toc-nav" aria-label="On this page"><b>On this page</b><button class="on" data-t="toc1" aria-current="true">Install</button><button data-t="toc2" aria-current="false">Configure</button><button data-t="toc3" aria-current="false">Deploy</button><button data-t="toc4" aria-current="false">Troubleshoot</button></nav>
    <div class="ct" id="toc-ct" tabindex="0" role="region" aria-label="Article">
      <h5><span id="toc1" tabindex="-1">Install</span></h5><p>Run <code>npm install brewkit</code> in your project folder. Node 20 or later is required. The installer adds a <code>brewkit.config.js</code> file with sensible defaults, so most projects work straight away.</p>
      <h5><span id="toc2" tabindex="-1">Configure</span></h5><p>Open the config file and set your API key and region. Most teams only change the region and the output folder. Every option is listed in the reference, with its default value and an example.</p>
      <h5><span id="toc3" tabindex="-1">Deploy</span></h5><p>Run <code>brewkit deploy</code> to build and upload your site. The first deploy takes about a minute. Later deploys only upload files that changed, so they usually finish in a few seconds.</p>
      <h5><span id="toc4" tabindex="-1">Troubleshoot</span></h5><p>If a deploy fails, run <code>brewkit doctor</code>. It checks your Node version, API key and network, and prints the fix for each problem it finds.</p>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-toc :where(button, h5, p, code, b, nav) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-toc, .s-toc *, .s-toc *::before, .s-toc *::after { box-sizing: border-box; }
.s-toc { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-toc button { font: inherit; cursor: pointer; }
.s-toc { display: grid; grid-template-columns: minmax(118px,min-content) minmax(0,1fr); background: #fff; color: #1f2430; font-size: 12px; }
.s-toc .tc { padding: 14px 10px; display: grid; grid-auto-rows: max-content; align-content: start; gap: 2px; border-inline-end: 1px solid #eef0f3; }
.s-toc .tc b { font-size: 10px; text-transform: uppercase; letter-spacing: .08em; color: #6e6e6e; margin-bottom: 6px; }
.s-toc .tc button { border: 0; background: none; text-align: start; padding: 4px 8px; border-inline-start: 2px solid #e3e6ec; color: #666; font-size: 12px; }
.s-toc .tc button.on { border-color: #3557e0; color: #3557e0; font-weight: 600; }
.s-toc .ct { overflow-y: auto; padding: 14px 14px 160px; position: relative; min-width: 0; }
.s-toc .ct:focus-visible { outline: 2px solid #3557e0; outline-offset: -6px; }
.s-toc h5 { margin: 0 0 6px; font: 700 15px var(--display); }
.s-toc h5 span { display: block; }
.s-toc .ct p { margin: 0 0 18px; color: #555; line-height: 1.55; }
.s-toc code { font: 11px var(--mono); background: #f3f4f7; padding: 1px 4px; border-radius: 3px; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-toc:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-toc[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // table of contents + scroll spy
  (() => { const ct = $('#toc-ct'); if (!ct) return; const bs = $$('#toc-nav button'); const hs = bs.map(b => $('#' + b.dataset.t));
    bs.forEach((b, i) => b.addEventListener('click', () => { ct.scrollTo({ top: hs[i].offsetTop - 14, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); hs[i].focus({ preventScroll: true }); }));
    ct.addEventListener('scroll', () => { let k = 0; hs.forEach((h, i) => { if (h.offsetTop - 30 <= ct.scrollTop) k = i; }); if (ct.scrollTop > 0 && ct.scrollTop + ct.clientHeight >= ct.scrollHeight - 1) k = hs.length - 1; bs.forEach((b, i) => { b.classList.toggle('on', i === k); b.setAttribute('aria-current', i === k); }); }, { passive: true });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    }
  ];
}

class KuiToc extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-toc')) customElements.define('kui-toc', KuiToc);
}
