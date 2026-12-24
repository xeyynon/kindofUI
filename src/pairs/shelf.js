/* Count: the price that you pay minus the lowest price in the row, both read from the row on the page. */
const PAIR = {
  task: 'Buy the cheapest notebook in this row.',
  count: 'The page counts the rupees that you pay above the cheapest one.', unit: ['rupee too much', 'rupees too much'],
  bad: 'shows no sign that the row goes on.', good: 'shows a part of the next notebook and two arrow buttons.',
  why: 'The row looks complete, so people do not scroll. They choose from the first two.',
  fine: 'All items fit in the row.',
  same: 'You moved the row in version A too. Not everybody does that, because nothing asks for it.',
  run(st, bad, report) {
    const all = [['Field notes', 420], ['Dot grid', 380], ['Sketch pad', 450], ['Travel book', 390], ['School book', 140], ['Music book', 410]];
    st.innerHTML = `<div class="kp-hd"><h3>Notebooks</h3>${bad ? '' : '<span><button type="button" aria-label="Back in the row"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m10 3-5 5 5 5"/></svg></button><button type="button" aria-label="On in the row"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg></button></span>'}</div><ul class="kp-sh${bad ? '' : ' kp-peek'}">${all.map(([t, p], i) => `<li><svg viewBox="0 0 60 72" aria-hidden="true"><rect x="9" y="5" width="42" height="62" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M17 5v62" stroke="currentColor" stroke-width="1.5"/>${i % 2 ? '<path d="M26 20h16M26 27h16" stroke="currentColor" stroke-width="1.5"/>' : '<rect x="26" y="17" width="16" height="13" fill="none" stroke="currentColor" stroke-width="1.5"/>'}</svg><b>${t}</b><span class="kp-c">₹${p}</span><button type="button" aria-label="Buy ${t}, ₹${p}">Buy</button></li>`).join('')}</ul><p role="status"></p>`;
    const ul = st.querySelector('ul'), li = [...ul.children], cost = x => +x.querySelector('.kp-c').textContent.replace(/\D/g, '');
    st.querySelectorAll('.kp-hd button').forEach((b, i) => b.addEventListener('click', () => { ul.scrollLeft += (i ? 1 : -1) * li[0].offsetWidth * 2; }));
    li.forEach(x => x.querySelector('button').addEventListener('click', () => { const over = cost(x) - Math.min(...li.map(cost)); st.querySelector('[role=status]').textContent = `Bought: ${x.querySelector('b').textContent}, ₹${cost(x)}.${over ? ' The row has a cheaper one.' : ''}`; report(over); }));
  }
};
