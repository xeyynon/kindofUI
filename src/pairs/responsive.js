/* Count: the furthest place to the right that you scroll to before you press Pay, in pixels, read from the page. */
const PAIR = {
  task: 'Find the amount for May and press Pay.',
  count: 'The page counts how far to the side you must scroll.', unit: ['pixel to the side', 'pixels to the side'],
  bad: 'keeps the width of a computer screen on a small screen.', good: 'puts the parts below each other.',
  why: 'People must scroll in two directions to read one line. They miss what is outside the screen.',
  fine: 'The content needs two directions, such as a map or a large table.',
  same: 'Start again, and look for the Pay button of the bill for May.',
  src: ['W3C, Understanding WCAG 2.2: Reflow', 'https://www.w3.org/WAI/WCAG22/Understanding/reflow.html'],
  run(st, bad, report) {
    st.innerHTML = `<div class="kp-scr${bad ? ' kp-wide' : ''}" tabindex="0" role="region" aria-label="Electricity bill"><div class="kp-in"><div class="kp-hd"><b>Greenleaf Power</b><span class="kp-sub">Flat 12, Mill Lane</span></div><div class="kp-cols"><section><h3>Your bill for May</h3><p>Period: 1 to 31 May</p><p>Meter: 20418</p></section><section><h3>What you used</h3><p>212 units</p><p>14 units less than in April</p></section><section><h3>To pay by 15 June</h3><p class="kp-sum">₹1,484</p><button type="button" class="kp-go">Pay</button></section></div></div></div><p role="status"></p>`;
    const scr = st.firstChild; let far = 0; const see = () => { far = Math.max(far, scr.scrollLeft); };
    scr.addEventListener('scroll', see);
    st.querySelector('.kp-go').addEventListener('click', () => { see(); st.querySelector('[role=status]').textContent = 'Paid: ₹1,484. This is only a demo.'; report(Math.round(far)); });
  }
};
