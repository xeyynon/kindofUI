// Microinteractions, from kindofui: https://kindofui.suryapratik.dev/patterns/micro
// SPDX-License-Identifier: MIT-0
// Use it as <kui-micro></kui-micro>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-micro">
    <figure><button class="like" id="like" aria-pressed="false"><svg viewBox="0 0 24 24" role="img" aria-label="Like"><path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"></path></svg><span id="like-n">128</span></button><figcaption>Like</figcaption></figure>
    <figure><button class="tg" aria-pressed="false" aria-label="Notifications" data-toggle></button><figcaption>Toggle</figcaption></figure>
    <figure><button class="cp" id="copy">Copy link</button><span class="vh" role="status"></span><figcaption>Feedback</figcaption></figure>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-micro :where(button, figure, figcaption) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-micro, .s-micro *, .s-micro *::before, .s-micro *::after { box-sizing: border-box; }
.s-micro { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-micro button { font: inherit; cursor: pointer; }
.s-micro { background: #fff; color: #1f2430; display: flex; align-items: center; justify-content: center; gap: 26px; flex-wrap: wrap; padding: 14px; }
.s-micro .like { border: 1px solid #e5e7eb; background: #fff; border-radius: 999px; padding: 8px 16px; display: flex; gap: 8px; align-items: center; font-weight: 600; font-variant-numeric: tabular-nums; }
.s-micro .like svg { width: 20px; height: 20px; fill: none; stroke: #555; stroke-width: 2; transition: transform .2s; }
.s-micro .like.on svg { fill: #f43f5e; stroke: #f43f5e; animation: pop .35s; }
.s-micro .tg { width: 50px; height: 28px; border-radius: 14px; background: #d1d5db; border: 0; position: relative; transition: background .2s; }
.s-micro .tg::after { content: ""; position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.3); transition: left .2s; }
.s-micro .tg[aria-pressed="true"] { background: #22c55e; }
.s-micro .tg[aria-pressed="true"]::after { left: 25px; }
.s-micro .cp { border: 0; background: #111827; color: #fff; border-radius: 8px; padding: 9px 16px; min-width: 110px; transition: background .2s; }
.s-micro .cp.ok { background: #15803d; }
.s-micro figure { margin: 0; display: grid; gap: 8px; justify-items: center; font: 11px var(--mono); color: #6e6e6e; }
.s-micro .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@keyframes pop {
  40%{transform:scale(1.45)}
}
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-micro, .s-micro *, .s-micro *::before, .s-micro *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-micro:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-micro[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // generic toggles
  $$('[data-toggle]').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')));

  // like / copy
  const like=$('#like'),ln=$('#like-n');
  like.addEventListener('click',()=>{const on=!like.classList.contains('on');like.classList.toggle('on',on);like.setAttribute('aria-pressed',on);ln.textContent=128+(on?1:0)});
  const cp=$('#copy');
  cp.addEventListener('click',()=>{try{navigator.clipboard&&navigator.clipboard.writeText('https://suryapratik.vercel.app/').catch(()=>{})}catch(e){}cp.textContent='Copied ✓';cp.nextElementSibling.textContent='Link copied';cp.classList.add('ok');setTimeout(()=>{cp.textContent='Copy link';cp.nextElementSibling.textContent='';cp.classList.remove('ok')},1500)});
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

class KuiMicro extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-micro')) customElements.define('kui-micro', KuiMicro);
}
