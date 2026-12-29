// Skeleton loading, from kindofui: https://kindofui.suryapratik.dev/patterns/skeleton
// SPDX-License-Identifier: MIT-0
// Use it as <kui-skeleton></kui-skeleton>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-skel">
    <div class="col"><span class="lbl">Loading</span>
      <div class="post"><div class="row"><span class="sk av"></span><span class="sk" style="height:8px;width:60%"></span></div><span class="sk ph"></span><span class="sk" style="height:8px;width:80%"></span></div>
      <div class="post"><div class="row"><span class="sk av"></span><span class="sk" style="height:8px;width:50%"></span></div><span class="sk ph"></span></div>
    </div>
    <div class="col" id="skel-r"></div>
    <button class="rp" id="skel-btn">Reload</button>
    <span class="vh" role="status"></span>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-skel :where(button, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-skel, .s-skel *, .s-skel *::before, .s-skel *::after { box-sizing: border-box; }
.s-skel { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-skel button { font: inherit; cursor: pointer; }
.s-skel { overflow-wrap: anywhere; background: #fff; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; padding: 14px; font-size: 11px; color: #1f2430; }
.s-skel .col { display: grid; gap: 8px; align-content: start; }
.s-skel .lbl { font: 10px var(--mono); color: #6e6e6e; text-transform: uppercase; }
.s-skel .post { border: 1px solid #eef0f3; border-radius: 8px; padding: 8px; display: grid; gap: 6px; }
.s-skel .row { display: flex; gap: 6px; align-items: center; }
.sk { position: relative; overflow: hidden; background: #eceef2; border-radius: 4px; }
.sk::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg,rgba(247,248,250,0) 20%,#f7f8fa 50%,rgba(247,248,250,0) 80%); animation: shim 1.3s linear infinite; }
.s-skel .av { width: 24px; height: 24px; border-radius: 50%; flex: none; }
.s-skel .ph { height: 44px; border-radius: 6px; }
.s-skel .rp { position: absolute; right: 12px; bottom: 10px; border: 1px solid #d6dae1; background: #fff; border-radius: 6px; padding: 4px 10px; font-size: 11px; }
.s-skel .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@media (prefers-reduced-motion:reduce) {
  .s-skel .sk::after { animation: none; }
}
@keyframes shim {
  from{transform:translateX(-100%)}to{transform:translateX(100%)}
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-skel:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-skel[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // skeleton
  const sr=$('#skel-r');
  const loaded=`<span class="lbl">Loaded</span>
    <div class="post"><div class="row"><span class="av" style="background:#f59e0b;border-radius:50%;width:24px;height:24px"></span><b>Aditi Rao</b></div><span class="ph" style="background:linear-gradient(135deg,#60a5fa,#a78bfa)"></span><span>Sunset at Marine Drive</span></div>
    <div class="post"><div class="row"><span class="av" style="background:#10b981;border-radius:50%;width:24px;height:24px"></span><b>Kabir Sen</b></div><span class="ph" style="background:linear-gradient(135deg,#fbbf24,#f87171)"></span></div>`;
  const skel=$('.s-skel .col').innerHTML.replace('Loading','Loading…');
  sr.innerHTML=loaded;
  const skSay=$('.s-skel [role=status]');let skT;
  $('#skel-btn').addEventListener('click',()=>{sr.innerHTML=skel;skSay.textContent='Loading';clearTimeout(skT);skT=setTimeout(()=>{sr.innerHTML=loaded;skSay.textContent='2 posts loaded'},1500)});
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

class KuiSkeleton extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-skeleton')) customElements.define('kui-skeleton', KuiSkeleton);
}
