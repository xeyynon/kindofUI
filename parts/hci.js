// HCI: Human-Computer Interaction, from kindofui: https://kindofui.suryapratik.dev/patterns/hci
// SPDX-License-Identifier: MIT-0
// Use it as <kui-hci></kui-hci>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- This code shows different versions to compare. Build "After". "Before" shows the mistake: do not copy it. -->
<div class="stage s-hci" data-tabs="">
    <div class="tb" role="tablist" aria-label="HCI principles">
      <button type="button" class="on" data-tab="fb" role="tab" id="hci-t-fb" aria-controls="hci-p-fb" aria-selected="true">Feedback</button>
      <button type="button" data-tab="sg" role="tab" id="hci-t-sg" aria-controls="hci-p-sg" aria-selected="false" tabindex="-1">Signifiers</button>
      <button type="button" data-tab="cn" role="tab" id="hci-t-cn" aria-controls="hci-p-cn" aria-selected="false" tabindex="-1">Constraints</button>
      <button type="button" data-tab="mp" role="tab" id="hci-t-mp" aria-controls="hci-p-mp" aria-selected="false" tabindex="-1">Mapping</button>
    </div>
    <div class="pn" data-panel="fb" role="tabpanel" id="hci-p-fb" aria-labelledby="hci-t-fb" tabindex="0"><div class="vs2">
      <div><span class="lb2 b">Before</span><button type="button" class="pay" data-hci="silent">Pay ₹499</button><small>Tap it. Nothing changes, so you wonder if it worked and tap again. Double payment.</small></div>
      <div><span class="lb2 g">After</span><button type="button" class="pay" data-hci="pay">Pay ₹499</button><small>Tap it. It shows progress, then a clear result. People always know the system's state.</small></div>
    </div></div>
    <div class="pn" data-panel="sg" role="tabpanel" id="hci-p-sg" aria-labelledby="hci-t-sg" tabindex="0" hidden=""><div class="vs2">
      <div><span class="lb2 b">Before</span><span class="flat">Download report</span><small>Plain text. Is it a label or a link? Nothing says "tap me".</small></div>
      <div><span class="lb2 g">After</span><button type="button" class="dl" data-hci="dl">⬇︎ Download report</button><small>Shape, colour, icon and a pointer cursor signal that it is clickable.</small></div>
    </div></div>
    <div class="pn" data-panel="cn" role="tabpanel" id="hci-p-cn" aria-labelledby="hci-t-cn" tabindex="0" hidden=""><div class="vs2">
      <div><span class="lb2 b">Before</span><input class="in" value="31/02/2025" aria-label="Appointment date"><button type="button" class="pay" data-hci="book">Book</button><small class="err" hidden="">Invalid date. Start again.</small><small>Free typing lets people make mistakes, then scolds them afterwards.</small></div>
      <div><span class="lb2 g">After</span><div class="chips"><button type="button" aria-pressed="false">Tue 11 Nov</button><button type="button" aria-pressed="false">Wed 12 Nov</button><button type="button" disabled="">Thu 13 Nov · full</button></div><small>Only valid options are offered, so the error cannot happen.</small></div>
    </div></div>
    <div class="pn" data-panel="mp" role="tabpanel" id="hci-p-mp" aria-labelledby="hci-t-mp" tabindex="0" hidden=""><div class="vs2">
      <div><span class="lb2 b">Before</span><div class="bg"><i></i><i></i><i></i><i></i></div><div class="kr"><button type="button" data-k="1" aria-label="Knob 1"></button><button type="button" data-k="3" aria-label="Knob 2"></button><button type="button" data-k="0" aria-label="Knob 3"></button><button type="button" data-k="2" aria-label="Knob 4"></button></div><small>Four knobs in a row, four burners in a square. Trial and error.</small></div>
      <div><span class="lb2 g">After</span><div class="bg"><div><i></i><button type="button" aria-label="Knob front left"></button></div><div><i></i><button type="button" aria-label="Knob front right"></button></div><div><i></i><button type="button" aria-label="Knob back left"></button></div><div><i></i><button type="button" aria-label="Knob back right"></button></div></div><small>Each control sits next to what it controls. No manual needed.</small></div>
    </div></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Figtree, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-hci :where(button, input, i, small) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-hci, .s-hci *, .s-hci *::before, .s-hci *::after { box-sizing: border-box; }
.s-hci { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-hci button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-hci { background: #fff; color: #1f2430; display: flex; flex-direction: column; font-size: 11px; }
.s-hci .tb { display: flex; gap: 2px; padding: 6px 6px 0; border-bottom: 1px solid #e5e7eb; flex: none; overflow-x: auto; }
.s-hci .tb button { border: 0; background: none; padding: 6px 8px; font: 600 11px var(--body); color: #6b7280; border-bottom: 2px solid transparent; white-space: nowrap; cursor: pointer; }
.s-hci .tb button.on { color: #1f2430; border-bottom-color: #3557e0; }
.s-hci .pn { flex: 1; min-height: 0; }
.s-hci .pn:not([hidden]) { display: grid; }
.s-hci .pn:focus-visible { position: relative; outline: 2px solid #3557e0; outline-offset: -4px; }
.s-hci .pn:focus-visible::after { content: ""; position: absolute; inset: 2px; border: 2px solid #3557e0; pointer-events: none; }
.s-hci .tb button:focus-visible { outline: 2px solid #3557e0; outline-offset: -2px; }
.s-hci .vs2 { height: auto; }
.s-hci small { color: #666; line-height: 1.35; font-size: 10.5px; }
.s-hci .pay { justify-self: start; border: 0; border-radius: 8px; background: #3557e0; color: #fff; padding: 8px 12px; font: 600 12px var(--body); cursor: pointer; }
.s-hci .pay[aria-disabled] { opacity: .85; cursor: default; }
.s-hci .sp { display: inline-block; width: 10px; height: 10px; border: 2px solid #fff; border-top-color: transparent; border-radius: 50%; animation: spin .7s linear infinite; vertical-align: -1px; margin-right: 6px; }
.s-hci .flat { color: #444; font-size: 12px; }
.s-hci .dl { justify-self: start; border: 1px solid #c7d0f5; background: #eef1ff; color: #2a45c7; border-radius: 8px; padding: 7px 10px; font: 600 12px var(--body); cursor: pointer; }
.s-hci .dl:hover { background: #dfe5ff; }
.s-hci .in { width: 100%; border: 1px solid #cfd4dc; border-radius: 6px; padding: 6px 8px; font: 12px var(--mono); color: #1f2430; background: #fff; }
.s-hci .err { color: #dc2626; }
.s-hci .chips { display: grid; gap: 5px; }
.s-hci .chips button { border: 1px solid #cfd4dc; background: #fff; border-radius: 6px; padding: 6px 8px; font: 600 11px var(--body); color: #1f2430; text-align: left; cursor: pointer; }
.s-hci .chips button[aria-pressed="true"] { border-color: #16a34a; background: #e8f7ec; color: #166534; }
.s-hci .chips button:disabled { color: #9aa0aa; background: #f3f4f7; cursor: not-allowed; }
.s-hci .bg { display: grid; grid-template-columns: repeat(2,28px); gap: 8px; justify-content: center; }
.s-hci .bg > div { display: grid; gap: 5px; justify-items: center; }
.s-hci .bg i { width: 28px; height: 28px; border-radius: 50%; background: #d6dae1; transition: background .2s,box-shadow .2s; }
.s-hci .bg i.hot { background: #ef4444; box-shadow: 0 0 8px #f87171; }
.s-hci .kr { display: flex; gap: 4px; justify-content: center; }
.s-hci .kr button,.s-hci .bg button { width: 20px; height: 20px; border-radius: 50%; border: 2px solid #6b7280; background: #fff; cursor: pointer; padding: 0; }
.s-hci .kr button.hot,.s-hci .bg button.hot { background: #6b7280; }
.vs2 { display: grid; grid-template-columns: 1fr 1fr; min-height: 100%; font-size: 11px; color: #1f2430; }
.vs2 > div { padding: 10px 12px; display: grid; gap: 8px; align-content: start; position: relative; min-width: 0; }
.vs2 > div:first-child { background: #fff; border-right: 1px solid #e5e7eb; }
.vs2 > div:last-child { background: #fafafa; }
.vs2 .lb2 { font: 700 10px var(--mono); letter-spacing: .06em; text-transform: uppercase; }
.vs2 .lb2.b { color: #b42318; }
.vs2 .lb2.g { color: #067647; }
@keyframes spin {
  to{transform:rotate(1turn)}
}
/* people who ask for less motion get none */
@media (prefers-reduced-motion:reduce) {
  .s-hci, .s-hci *, .s-hci *::before, .s-hci *::after { animation: none !important; transition: none !important; }
}
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-hci:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-hci[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-controls], [aria-labelledby]').forEach(el => {
    for (const name of ['id', 'aria-controls', 'aria-labelledby']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  /* generic tabs: a click shows the panel. A group whose markup has role="tablist" also gets the W3C APG keyboard:
     one Tab stop on the selected tab, Left and Right Arrow wrap, Home and End, and a tab opens its panel as soon as it gets focus */
  [demo, ...$$('[data-tabs]')].forEach(g=>{
    const tabs=$$('[data-tab]',g),aria=!!$('[role=tablist]',g);
    const pick=(b,focus)=>{
      tabs.forEach(x=>{const on=x===b;x.classList.toggle('on',on);if(aria){x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1}else for(const a of['aria-pressed','aria-current'])if(x.hasAttribute(a))x.setAttribute(a,on)});
      $$('[data-panel]',g).forEach(p=>p.hidden=p.dataset.panel!==b.dataset.tab);
      if(focus)b.focus();
    };
    tabs.forEach(b=>b.addEventListener('click',()=>pick(b)));
    if(aria)g.addEventListener('keydown',e=>{
      const i=tabs.indexOf(e.target),n=tabs.length;if(i<0)return;
      const d=getComputedStyle(g).direction==='rtl'?n-1:1,j={ArrowRight:(i+d)%n,ArrowLeft:(i+n-d)%n,Home:0,End:n-1}[e.key];
      if(j===undefined)return;e.preventDefault();pick(tabs[j],true);
    });
  });

  /* ---------- HCI: before / after ---------- */
  (() => { const st = demo; const busy = new WeakSet();
    st.addEventListener('click', e => { const t = e.target.closest('button'); if (!t || t.disabled) return;
      const k = t.dataset.hci;
      if (k === 'pay' && !busy.has(t)) { busy.add(t); const o = t.textContent; t.setAttribute('aria-disabled', 'true'); t.innerHTML = '<span class="sp"></span>Paying…';
        setTimeout(() => { t.textContent = '✓ Paid ₹499'; }, 900); setTimeout(() => { t.textContent = o; t.removeAttribute('aria-disabled'); busy.delete(t); }, 2400); }
      else if (k === 'dl' && !busy.has(t)) { busy.add(t); const o = t.textContent; t.textContent = '✓ Saved to Downloads'; setTimeout(() => { t.textContent = o; busy.delete(t); }, 1500); }
      else if (k === 'book') { const er = t.parentElement.querySelector('.err'); er.hidden = false; setTimeout(() => { er.hidden = true; }, 2200); }
      else if (t.closest('.chips')) { const on = t.getAttribute('aria-pressed') !== 'true'; $$('.chips button', t.parentElement).forEach(b => b.setAttribute('aria-pressed', 'false')); t.setAttribute('aria-pressed', on); }
      else if (t.closest('.kr')) { const bg = t.parentElement.previousElementSibling; const b = bg.children[+t.dataset.k]; if (b) { b.classList.toggle('hot'); t.classList.toggle('hot'); } }
      else if (t.closest('.bg')) { t.parentElement.querySelector('i').classList.toggle('hot'); t.classList.toggle('hot'); } });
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

class KuiHci extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-hci')) customElements.define('kui-hci', KuiHci);
}
