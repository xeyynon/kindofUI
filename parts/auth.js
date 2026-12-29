// Login & OTP verification, from kindofui: https://kindofui.suryapratik.dev/patterns/auth
// SPDX-License-Identifier: MIT-0
// Use it as <kui-auth></kui-auth>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-auth">
    <b>Verify it's you</b><span class="sub">We sent a 6-digit code to +91 98•••• 4210</span>
    <div class="otp" id="otp" role="group" aria-label="6-digit code"><input id="otp1" inputmode="numeric" maxlength="1" aria-label="Digit 1" value="4" autocomplete="one-time-code"><input id="otp2" inputmode="numeric" maxlength="1" aria-label="Digit 2" value="8"><input id="otp3" inputmode="numeric" maxlength="1" aria-label="Digit 3"><input id="otp4" inputmode="numeric" maxlength="1" aria-label="Digit 4"><input id="otp5" inputmode="numeric" maxlength="1" aria-label="Digit 5"><input id="otp6" inputmode="numeric" maxlength="1" aria-label="Digit 6"></div>
    <span class="st" id="otp-s" role="status">Resend code in 0:24</span>
    <div class="or">or</div>
    <button class="alt">Use a passkey instead</button><button class="alt">Email me a sign-in link</button>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --display: "Bricolage Grotesque",system-ui,sans-serif; --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): Bricolage Grotesque, JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-auth :where(button, input, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-auth, .s-auth *, .s-auth *::before, .s-auth *::after { box-sizing: border-box; }
.s-auth { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-auth button { font: inherit; cursor: pointer; }
.s-auth { overflow-wrap: anywhere; background: #fff; color: #1f2430; padding: 16px 20px; display: grid; gap: 8px; align-content: safe center; justify-items: center; text-align: center; font-size: 12px; }
.s-auth > b { font: 700 17px var(--display); }
.s-auth .sub { color: #666; }
.s-auth .otp { display: flex; gap: 6px; margin: 2px 0; }
.s-auth .otp input { width: 36px; height: 42px; text-align: center; font: 600 18px var(--mono); border: 1.5px solid #cfd5dd; border-radius: 8px; color: #1f2430; padding: 0; }
.s-auth .otp input:focus { border-color: #3557e0; }
.s-auth .otp.ok input { border-color: #16a34a; background: #f0fdf4; }
.s-auth .st { color: #6e6e6e; font-size: 11px; }
.s-auth .st.ok { color: #15803d; font-weight: 600; }
.s-auth .or { width: 100%; max-width: 260px; display: flex; align-items: center; gap: 8px; color: #6e6e6e; font-size: 10px; }
.s-auth .or::before,.s-auth .or::after { content: ""; flex: 1; height: 1px; background: #eee; }
.s-auth .alt { width: 100%; max-width: 260px; border: 1px solid #d6dae1; background: #fff; border-radius: 8px; padding: 8px; font-weight: 600; color: #1f2430; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-auth:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-auth[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // OTP
  (() => { const ins = $$('#otp input'), s = $('#otp-s'), w = $('#otp'); if (!w) return;
    const chk = () => { const v = ins.map(i => i.value).join(''); const ok = v.length === 6; w.classList.toggle('ok', ok); s.classList.toggle('ok', ok); s.textContent = ok ? 'Code verified ✓' : 'Resend code in 0:24'; };
    ins.forEach((i, k) => {
      i.addEventListener('input', () => { i.value = i.value.replace(/\D/g, '').slice(-1); if (i.value && ins[k + 1]) ins[k + 1].focus(); chk(); });
      i.addEventListener('keydown', e => { if (e.key === 'Backspace' && !i.value && ins[k - 1]) ins[k - 1].focus(); });
      i.addEventListener('paste', e => { e.preventDefault(); const d = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6); d.split('').forEach((c, j) => { if (ins[k + j]) ins[k + j].value = c; }); ins[Math.min(5, k + d.length)].focus(); chk(); });
    });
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

class KuiAuth extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-auth')) customElements.define('kui-auth', KuiAuth);
}
