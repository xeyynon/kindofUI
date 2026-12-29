// Timeline, from kindofui: https://kindofui.suryapratik.dev/patterns/timeline
// SPDX-License-Identifier: MIT-0
// Use it as <kui-timeline></kui-timeline>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-tl"><ol><li class="done"><b><span class="vh">Done: </span>Order placed</b><span>Mon 3 Nov, 10:14 AM</span></li><li class="done"><b><span class="vh">Done: </span>Packed at warehouse</b><span>Mon 3 Nov, 6:40 PM</span></li><li class="done"><b><span class="vh">Done: </span>Shipped</b><span>Tue 4 Nov, 9:05 AM · Tracking 7731 0042</span></li><li class="cur" aria-current="step"><b><span class="vh">Now: </span>Out for delivery</b><span>Today, 8:12 AM</span></li><li><b>Delivered</b><span>Expected by 7 PM</span></li></ol></div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-tl :where(ol, li, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-tl, .s-tl *, .s-tl *::before, .s-tl *::after { box-sizing: border-box; }
.s-tl { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-tl button { font: inherit; cursor: pointer; }
.s-tl { overflow-wrap: anywhere; background: #fff; color: #1f2430; padding: 16px 20px; font-size: 12px; }
.s-tl ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; position: relative; }
.s-tl ol::before { content: ""; position: absolute; inset-inline-start: 7px; top: 6px; bottom: 6px; width: 2px; background: #e3e6ec; }
.s-tl li { position: relative; padding-inline-start: 28px; display: grid; gap: 1px; color: #6b7280; }
.s-tl li::before { content: ""; position: absolute; inset-inline-start: 0; top: 2px; width: 16px; height: 16px; border-radius: 50%; background: #fff; border: 2px solid #d0d5de; box-sizing: border-box; }
.s-tl li.done,.s-tl li.cur { color: #1f2430; }
.s-tl li.done::before { background: #16a34a; border-color: #16a34a; }
.s-tl li.cur::before { border-color: #3557e0; box-shadow: 0 0 0 4px rgba(53,87,224,.2); }
.s-tl li span { font-size: 11px; color: #6e6e6e; }
.s-tl .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
`;

class KuiTimeline extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-timeline')) customElements.define('kui-timeline', KuiTimeline);
}
