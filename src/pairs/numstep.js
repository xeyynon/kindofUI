/* Count: one for each press of a button and one for each change in the field. The start year is fixed, 22 steps away, so today's date does not matter.
   The slowest normal way to type is 8 changes (delete four, type four). */
const PAIR = { flip: true,
  task: 'Set the year of birth to 1978.',
  count: 'The page counts your presses.', unit: ['press', 'presses'],
  bad: 'has only the two buttons.', good: 'also lets you type in the number.',
  why: 'A button costs one press for each step. A field costs one press for each digit, so the distance does not matter.',
  fine: 'The answer is always a few steps from the start, such as the number of guests.',
  same: 'Did you use the buttons in both versions? In version A, you can also type the year.',
  run(st, bad, report) {
    let v = 2000, n = 0;
    st.innerHTML = `<h3>Your details</h3><p class="kp-sub">Application for a rail card</p><div class="kp-lab" id="kp-yl">Year of birth</div><div class="kp-num" role="group" aria-labelledby="kp-yl"><button type="button" aria-label="One year earlier">&minus;</button>${bad ? '<output class="kp-y">2000</output>' : '<input class="kp-y" inputmode="numeric" autocomplete="off" value="2000" aria-labelledby="kp-yl">'}<button type="button" aria-label="One year later">+</button></div>`;
    const y = st.querySelector('.kp-y'), test = () => { if (v === 1978) report(n); };
    st.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => { n++; v += i ? 1 : -1; y.value = v; test(); }));
    if (!bad) y.addEventListener('input', () => { n++; if (/^\d{4}$/.test(y.value)) { v = +y.value; test(); } });
  }
};
