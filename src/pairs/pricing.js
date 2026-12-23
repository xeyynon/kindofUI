/* Count: the amount charged minus the largest amount that the plan showed, both read from the text on the page. No real payment. */
const PAIR = {
  task: 'Read the plan and press Start plan. This is only a demo, and nobody pays.',
  count: 'The page counts the rupees that you pay today above the price on the plan.', unit: ['rupee more than the plan showed', 'rupees more than the plan showed'],
  bad: 'shows only the price for one month.', good: 'also shows the full charge for the year.',
  why: 'People decide with the price that they see. A larger charge feels like a trick, and some people cannot pay it at once.',
  fine: 'The plan is charged each month, so the price for one month is the full charge.',
  same: 'Start again, and press Start plan in each version.',
  run(st, bad, report) {
    const month = 399, year = month * 12, rs = n => '₹' + n.toLocaleString('en');
    st.innerHTML = `<h3>Studio plan</h3><p class="kp-sub">For one person</p><p class="kp-pr"><b>${rs(month)}</b> a month</p><p class="kp-yr">${bad ? 'Yearly plan' : `Yearly plan. You pay ${rs(year)} today.`}</p><ul><li>Unlimited projects</li><li>50 GB of storage</li><li>Help by email</li></ul><button type="button" class="kp-go">Start plan</button><p role="status"></p>`;
    const seen = Math.max(...st.innerText.match(/₹[\d,]+/g).map(x => +x.replace(/\D/g, '')));
    st.querySelector('.kp-go').addEventListener('click', () => {
      const say = st.querySelector('[role=status]'); say.textContent = `Receipt: Studio plan, one year. Paid today: ${rs(year)}.`;
      report(+/₹([\d,]+)/.exec(say.textContent)[1].replace(/,/g, '') - seen);
    });
  }
};
