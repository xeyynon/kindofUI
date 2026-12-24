/* Count: how many characters typing adds to the field. A paste, a drop or a code that the phone fills in adds none. */
const PAIR = {
  task: 'Press Copy code in the message. Paste the code in the field. Then press Confirm.',
  count: 'The page counts the digits that you type by hand.', unit: ['digit typed by hand', 'digits typed by hand'],
  bad: 'stops paste in the code field.', good: 'lets you paste the code.',
  why: 'People must remember the code or look back at it, and type each digit. That is hard for some people, and they make mistakes.',
  fine: 'It is not fine. W3C names blocked paste as a way to fail this rule.',
  same: 'Start again, and paste the code with Ctrl+V, or with a long press on a phone.',
  src: ['W3C, Understanding WCAG 2.2: Accessible Authentication', 'https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html'],
  run(st, bad, report) {
    let typed = 0, len = 0;
    st.innerHTML = '<div class="kp-sms"><p class="kp-sub">Message from Fern Bank</p><p>Your code is <b>482913</b></p><button type="button" class="kp-copy">Copy code</button></div><label>Code <input inputmode="numeric" autocomplete="one-time-code" maxlength="6"></label><button type="button" class="kp-go">Confirm</button><p role="status"></p>';
    const f = st.querySelector('input'), say = st.querySelector('[role=status]'), code = st.querySelector('.kp-sms b');
    st.querySelector('.kp-copy').addEventListener('click', () => {
      const old = () => { const r = document.createRange(), s = getSelection(); r.selectNodeContents(code); s.removeAllRanges(); s.addRange(r); say.textContent = document.execCommand('copy') ? 'Code copied.' : 'The code is selected. Copy it.'; };
      try { navigator.clipboard.writeText(code.textContent).then(() => { say.textContent = 'Code copied.'; }, old); } catch (_) { old(); }
    });
    if (bad) ['paste', 'drop'].forEach(n => f.addEventListener(n, e => e.preventDefault()));
    f.addEventListener('input', e => { if (!/^insert(FromPaste|FromDrop|ReplacementText)/.test(e.inputType || 'insertReplacementText')) typed += Math.max(0, f.value.length - len); len = f.value.length; });
    st.querySelector('.kp-go').addEventListener('click', () => { const ok = f.value.trim() === code.textContent; say.textContent = ok ? 'You are signed in.' : 'This code is not correct. Try again.'; if (ok) report(typed); });
  }
};
