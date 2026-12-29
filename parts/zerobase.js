// Bar chart from zero, from kindofui: https://kindofui.suryapratik.dev/patterns/zerobase
// SPDX-License-Identifier: MIT-0
// Use it as <kui-zerobase></kui-zerobase>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<!-- The demo shows one screen in two versions. Build only "Honest". "Misleading" shows the mistake: do not copy it. Leave the switch and the line below the screen out of the product. -->
<div class="stage s-hdaxis s-hon">
    <form onsubmit="return false"><div class="sw" role="radiogroup" aria-label="Version of this screen"><label><input type="radio" name="axis-v" value="misleading" checked=""><span>Misleading</span></label><label><input type="radio" name="axis-v" value="honest"><span>Honest</span></label></div></form>
    <p class="cp">Orders per month<span class="hon">Up 7% since September</span></p>
    <div class="ch"><p class="vh">The axis goes from <span class="mis">470 to 520</span><span class="hon">0 to 600</span>.</p><div class="ax" aria-hidden="true"><span><span class="mis">520</span><span class="hon">600</span></span><span><span class="mis">470</span><span class="hon">0</span></span></div><ol><li style="--v:480"><b>480</b><i></i><span>Sep</span></li><li style="--v:490"><b>490</b><i></i><span>Oct</span></li><li style="--v:500"><b>500</b><i></i><span>Nov</span></li><li style="--v:512"><b>512</b><i></i><span>Dec</span></li></ol></div>
    <p class="say" role="status"><span class="mis"><b>Wrong decision:</b> The shop hires two people, because December looks four times as big as September.</span><span class="hon"><b>Clear now:</b> December has 32 more orders than September, 512 against 480.</span></p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-hdaxis :where(input, label, form, p, ol, li, b, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-hdaxis, .s-hdaxis *, .s-hdaxis *::before, .s-hdaxis *::after { box-sizing: border-box; }
.s-hdaxis { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-hdaxis button { font: inherit; cursor: pointer; }
.s-hon { height: auto; min-height: 290px; background: #fff; color: #1f2430; padding: 11px 16px 10px; font: 13px/1.4 var(--body); display: flex; flex-direction: column; gap: 7px; }
.s-hon:has([value="misleading"]:checked) .hon { display: none; }
.s-hon:has([value="honest"]:checked) .mis { display: none; }
.s-hon form { display: contents; }
.s-hon .sw { display: flex; flex-wrap: wrap; align-self: flex-start; border: 1px solid #868e9c; border-radius: 8px; overflow: hidden; }
.s-hon .sw label { position: relative; display: flex; }
.s-hon .sw input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.s-hon .sw span { min-height: 30px; display: flex; align-items: center; padding: 0 12px; font-weight: 500; }
.s-hon .sw :checked+span { background: #1f2430; color: #fff; forced-color-adjust: none; }
.s-hon .sw :focus-visible+span { outline: 2px solid #1d4ed8; outline-offset: -4px; box-shadow: inset 0 0 0 2px #fff; }
@supports (hanging-punctuation:first) {
  .s-hon .sw :focus+span { outline: 2px solid #1d4ed8; outline-offset: -4px; box-shadow: inset 0 0 0 2px #fff; }
}
.s-hon p { margin: 0; }
.s-hon table { width: 100%; border-collapse: collapse; font-size: 13px; }
.s-hon caption,.s-hon .cp { text-align: left; font-weight: 600; font-size: 14px; padding-bottom: 3px; }
.s-hon th,.s-hon td { padding: 4px 0; border-top: 1px solid #e3e6ec; font-weight: 400; text-align: left; vertical-align: top; }
.s-hon td,.s-hon th:last-child { text-align: right; padding-left: 12px; font-variant-numeric: tabular-nums; }
.s-hon thead th { border: 0; font-size: 12px; color: #5b6475; }
.s-hon :is(caption,tbody th) { overflow-wrap: anywhere; }
.s-hon small { display: block; font-size: 12px; color: #5b6475; }
.s-hon .say { margin-top: auto; font-size: 12.5px; }
.s-hon .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.s-hdaxis { --a: 470; --b: 520; }
.s-hdaxis:has([value="honest"]:checked) { --a: 0; --b: 600; }
.s-hdaxis .cp { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 10px; }
.s-hdaxis .cp span { font-weight: 400; font-size: 13px; }
.s-hdaxis .ch { display: flex; gap: 6px; }
.s-hdaxis .ax { display: flex; flex-direction: column; justify-content: space-between; align-self: flex-end; height: 112px; margin-bottom: calc(1.4em - 6px); font-size: 12px; line-height: 1; color: #5b6475; text-align: right; }
.s-hdaxis ol { flex: 1; display: flex; justify-content: space-between; margin: 0; padding: 0; list-style: none; gap: 3px; font-size: 12px; text-align: center; }
.s-hdaxis li { flex: 0 1 21%; display: flex; flex-direction: column; justify-content: flex-end; min-height: 136px; }
.s-hdaxis li b { font-weight: 600; font-variant-numeric: tabular-nums; }
.s-hdaxis li i { height: calc((var(--v) - var(--a)) / (var(--b) - var(--a)) * 100px); background: #5b74c4; border-bottom: 1px solid #5b6475; }
`;

class KuiZerobase extends (globalThis.HTMLElement || class {}) {
  #life = null;
  connectedCallback() {
    if (this.#life) return;   // it was only moved
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), { signal } = this.#life = new AbortController();
    root.innerHTML = '<style>' + css + '</style>' + html;
  }
  disconnectedCallback() {
    queueMicrotask(() => { if (!this.isConnected && this.#life) { this.#life.abort(); this.#life = null; } });
  }
}
if (globalThis.customElements && !customElements.get('kui-zerobase')) customElements.define('kui-zerobase', KuiZerobase);
}
