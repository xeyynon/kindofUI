// Splash screen, from kindofui: https://kindofui.suryapratik.dev/patterns/splash
// SPDX-License-Identifier: MIT-0
// Use it as <kui-splash></kui-splash>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-spsh">
    <div class="ph">
      <div class="sp"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 20c6-7 12-7 18 0s12 7 18 0M6 31c6-7 12-7 18 0s12 7 18 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"></path></svg><b>Tidebook</b></div>
      <div class="ap" hidden=""><b>Malpe beach</b><p class="big">High tide 11:42</p><ul><li><span>Low</span><time>05:18</time></li><li><span>High</span><time>11:42</time></li><li><span>Low</span><time>17:55</time></li></ul></div>
    </div>
    <div class="ct"><button type="button" class="go">Start the app</button><button type="button" class="re">Come back to the app</button><p class="st" role="status">The app is closed. This is its first picture.</p><p class="nb">Scripted demo: a timer takes the place of the loading.</p></div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-spsh :where(button, p, ul, li, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-spsh, .s-spsh *, .s-spsh *::before, .s-spsh *::after { box-sizing: border-box; }
.s-spsh { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-spsh button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.s-lbd,.s-bsh,.s-ash,.s-ban,.s-pq,.s-spl,.s-spsh,.s-anc,.s-cvw,.s-onep { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
.s-lbd button,.s-bsh .op,.s-bsh .cl,.s-spl .tb button,.s-spsh button,.s-ban .f button,.s-ban .nt { border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: #1f2430; font: 600 12.5px var(--body); min-height: 32px; padding: 3px 11px; cursor: pointer; }
.s-lbd button:hover,.s-bsh .op:hover,.s-bsh .cl:hover,.s-spl .tb button:hover,.s-spsh button:hover,.s-ban .f button:hover,.s-ban .nt:hover { background: #eef1f6; }
.s-spsh { display: flex; flex-wrap: wrap; gap: 16px; justify-content: center; align-items: center; padding: 14px; background: #e9ecf1; }
.s-spsh .ph { position: relative; width: 148px; height: 262px; border: 5px solid #20242c; border-radius: 22px; background: #fff; overflow: hidden; }
.s-spsh .sp { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 8px; background: #14576b; color: #fff; overflow: auto; }
.s-spsh .sp svg { width: 52px; height: 52px; }
.s-spsh .sp b { font-size: 17px; }
.s-spsh .ap { height: 100%; padding: 18px 12px; overflow: auto; }
.s-spsh .ap .big { margin: 6px 0 12px; font-size: 19px; font-weight: 700; line-height: 1.2; color: #14576b; }
.s-spsh .ap ul { list-style: none; margin: 0; padding: 0; }
.s-spsh .ap li { display: flex; flex-wrap: wrap; justify-content: space-between; padding: 6px 0; border-top: 1px solid #e3e6ec; }
.s-spsh .ct { flex: 1 1 140px; max-width: 200px; display: grid; gap: 8px; }
.s-spsh .ct p { margin: 0; }
.s-spsh .st { min-height: 3.2em; }
.s-spsh .nb { font-size: 12px; color: #5b6475; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-spsh:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // splash screen: a cold start shows it until the data is there; an app that is still in memory does not
  (() => { const s = demo; const sp = $('.sp', s), ap = $('.ap', s), st = $('.st', s); let timer; const show = (v, t) => { sp.hidden = !v; ap.hidden = v; st.textContent = t; };
    $('.go', s).addEventListener('click', () => { clearTimeout(timer); show(true, 'The app starts and loads the tides.'); timer = setTimeout(() => show(false, 'Ready after 1.2 seconds. The splash screen goes at once.'), 1200); });
    $('.re', s).addEventListener('click', () => { clearTimeout(timer); show(false, 'Ready at once. The app was still in memory, so there is no splash screen.'); });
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

class KuiSplash extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-splash')) customElements.define('kui-splash', KuiSplash);
}
