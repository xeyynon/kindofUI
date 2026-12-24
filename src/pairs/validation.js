/* Count: one for each letter that arrives while an error is on the screen, before the form is accepted. */
const PAIR = { flip: true,
  task: 'Type this practice address: asha@example.com. Then press Continue.',
  count: 'The page counts the letters that you type with an error on the screen.', unit: ['letter typed with an error on the screen', 'letters typed with an error on the screen'],
  bad: 'checks the address with each letter that you type.', good: 'waits until you leave the field.',
  why: 'The form says that you are wrong before you are done. People stop, look and doubt an answer that is correct.',
  fine: 'The message helps while people type, such as the number of letters that are left, or a rule that is now met.',
  same: 'Start again, and type the address one letter at a time in each version.',
  src: ['A List Apart, Inline Validation in Web Forms (a test from 2009 with 22 people)', 'https://alistapart.com/article/inline-validation-in-web-forms/'],
  run(st, bad, report) {
    let n = 0, len = 0;
    st.innerHTML = '<h3>Get your ticket</h3><p class="kp-sub">We send it by email.</p><label>Email <input type="text" inputmode="email" autocomplete="off" autocapitalize="none" spellcheck="false"></label><p class="kp-err" role="alert"></p><button type="button" class="kp-go">Continue</button><p role="status"></p>';
    const f = st.querySelector('input'), err = st.querySelector('.kp-err'), good = () => /^\S+@\S+\.[a-z]{2,}$/i.test(f.value.trim());
    const check = () => { const t = good() ? '' : 'Enter an email address, such as name@site.com'; if (err.textContent !== t) err.textContent = t; f.toggleAttribute('data-err', !!t); f.setAttribute('aria-invalid', !!t); };
    f.addEventListener('input', () => { const more = f.value.length > len; len = f.value.length; if (bad || (err.textContent && good())) check(); if (more && err.textContent) n++; });
    if (!bad) f.addEventListener('blur', () => { if (f.value) check(); });
    st.querySelector('.kp-go').addEventListener('click', () => { check(); if (!good()) { f.focus(); return; } st.querySelector('[role=status]').textContent = 'Your ticket is on its way.'; report(n); });
  }
};
