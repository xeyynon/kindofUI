/* Count: the presses of Book seat after which the page does nothing and says nothing. The phone number has one digit too few in both versions. */
const PAIR = {
  task: 'The form is filled in. Book the seat.',
  count: 'The page counts the presses of Book seat that get no answer.', unit: ['press with no answer', 'presses with no answer'],
  bad: 'makes the button grey and gives no reason.', good: 'keeps the button on and says what is missing.',
  why: 'People press again and do not know what is wrong. They must search the whole form for the mistake.',
  fine: 'The reason is next to the button, such as "Sold out".',
  same: 'Did you see the short phone number before you pressed? Start again, and press Book seat first.',
  src: ['GOV.UK Design System, Button', 'https://design-system.service.gov.uk/components/button/'],
  run(st, bad, report) {
    let n = 0;
    st.innerHTML = '<h3>Night bus to Goa</h3><p class="kp-sub">Friday, seat 12</p><label>Name <input autocomplete="off" value="Asha Rao"></label><label>Phone number <input inputmode="numeric" autocomplete="off" value="980055123" aria-describedby="kp-why1"></label><p class="kp-err" id="kp-why1"></p><button type="button" class="kp-go">Book seat</button><p role="status"></p>';
    const [name, tel] = st.querySelectorAll('input'), b = st.querySelector('button'), why = st.querySelector('.kp-err'), say = st.querySelector('[role=status]');
    const short = () => 10 - tel.value.replace(/\D/g, '').length, wrong = () => !name.value.trim() ? ['Enter your name.', name] : short() ? [`The phone number needs 10 digits. It has ${10 - short()}.`, tel] : null;
    const look = () => { if (bad) { if (wrong()) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled'); } else if (!wrong()) { why.textContent = ''; tel.removeAttribute('aria-invalid'); } };
    b.addEventListener('click', () => { const x = wrong(); if (!x) { say.textContent = 'Seat 12 is yours.'; report(n); return; }
      if (bad) { n++; return; }
      why.textContent = x[0]; if (x[1] === tel) tel.setAttribute('aria-invalid', 'true'); x[1].focus({ preventScroll: true }); });
    st.querySelectorAll('input').forEach(i => i.addEventListener('input', look)); look();
  }
};
