// Frutiger Aero, from kindofui: https://kindofui.suryapratik.dev/patterns/frutiger
// SPDX-License-Identifier: MIT-0
// Use it as <kui-frutiger></kui-frutiger>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-fru">
    <svg class="land" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 62C70 22 150 26 230 54s120 22 170 2v64H0z" fill="#8fd14b"></path><path d="M0 88c90-34 190-24 260-4s100 12 140 0v36H0z" fill="#4aa52a"></path><path d="M0 88c90-34 190-24 260-4s100 12 140 0" fill="none" stroke="#d6f5a0" stroke-width="2"></path></svg>
    <i class="bk" style="left:6%;top:12%;width:64px"></i><i class="bk" style="left:16%;top:42%;width:30px"></i><i class="bk" style="right:5%;top:8%;width:44px"></i><i class="bk" style="right:13%;top:36%;width:76px"></i>
    <div class="pan">
      <div class="top"><span>Hillside House</span><span>Today</span></div>
      <p class="now" role="status"><b>12.4 kWh</b><span>Sun power made. Enough for 14 loads of washing.</span></p>
      <div class="gem" role="group" aria-label="Show">
        <button aria-pressed="true" data-v="12.4 kWh" data-t="Sun power made. Enough for 14 loads of washing." style="--a:#ffd23c;--b:#f08a00"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"></circle><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"></path></svg>Sun</button>
        <button aria-pressed="false" data-v="86 liters" data-t="Rain water used. That is 40 liters less than yesterday." style="--a:#5fd0ff;--b:#0070c8"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"></path><path d="M9 14.5a3 3 0 0 0 2.5 3"></path></svg>Water</button>
        <button aria-pressed="false" data-v="21 °C" data-t="Air in the living room. A window is open." style="--a:#a6e84f;--b:#3a9a12"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19C5 9 11 5 20 4c0 9-4 15-12 14"></path><path d="M4 21c2-5 5-8 10-11"></path></svg>Air</button>
      </div>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-fru :where(button, p, b, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-fru, .s-fru *, .s-fru *::before, .s-fru *::after { box-sizing: border-box; }
.s-fru { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-fru button { font: inherit; cursor: pointer; }
.s-fru { background: #d5f3ff radial-gradient(120% 90% at 50% 0,#0f7fd0,#54b9f0 45%,#d5f3ff 85%); color: #0b3a55; font: 13px/1.4 "Segoe UI",Frutiger,"Myriad Pro",system-ui,sans-serif; display: grid; place-items: center; padding: 14px; }
.s-fru .land { position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: 42%; }
.s-fru .bk { position: absolute; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle at 35% 30%,rgba(255,255,255,.75),rgba(255,255,255,.12) 60%,rgba(255,255,255,.4)); }
.s-fru .pan { position: relative; width: min(100%,320px); border-radius: 16px; padding: 12px 16px 16px; background: linear-gradient(rgba(255,255,255,.96),rgba(233,247,255,.84) 48%,rgba(205,236,252,.84) 50%,rgba(240,251,255,.92)); border: 1px solid #fff; box-shadow: 0 0 0 1px rgba(0,80,130,.35),0 14px 28px rgba(0,50,90,.35); display: grid; gap: 10px; }
.s-fru .top { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 12px; font-size: 12px; }
.s-fru .now { margin: 0; display: grid; gap: 2px; min-height: 74px; align-content: start; }
.s-fru .now b { font: 300 32px/1.1 "Segoe UI",Frutiger,"Myriad Pro",system-ui,sans-serif; color: #00507f; }
.s-fru .gem { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 8px; }
.s-fru button { position: relative; min-height: 62px; padding: 6px 4px; border: 1px solid rgba(0,60,100,.45); border-radius: 12px; background: linear-gradient(#fff,#e3f3fb 50%,#c5e4f4 51%,#eefaff); color: #0b3a55; font: inherit; font-weight: 600; display: grid; justify-items: center; align-content: center; gap: 4px; cursor: pointer; }
.s-fru button svg { width: 30px; height: 30px; padding: 5px; border-radius: 50%; fill: none; stroke: #fff; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; background: radial-gradient(90% 55% at 50% 12%,rgba(255,255,255,.95),rgba(255,255,255,.15) 70%,transparent 72%),radial-gradient(circle at 50% 110%,var(--a) 20%,var(--b)); box-shadow: 0 1px 3px rgba(0,40,70,.5); }
.s-fru button:hover { background: linear-gradient(#fff,#f1faff 50%,#d9f0fb 51%,#fff); }
.s-fru button[aria-pressed="true"] { border-color: #0b5f93; background: linear-gradient(#c9ecff,#a4dcfa 50%,#86cdf4 51%,#c4f0ff); box-shadow: inset 0 1px 4px rgba(0,60,110,.45); }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-fru:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // Frutiger Aero: the buttons change the reading
  (() => { const st = demo; const bs = [...st.querySelectorAll('.gem button')], [big, line] = st.querySelector('.now').children;
    bs.forEach(b => b.addEventListener('click', () => { bs.forEach(x => x.setAttribute('aria-pressed', String(x === b))); big.textContent = b.dataset.v; line.textContent = b.dataset.t; }));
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

class KuiFrutiger extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-frutiger')) customElements.define('kui-frutiger', KuiFrutiger);
}
