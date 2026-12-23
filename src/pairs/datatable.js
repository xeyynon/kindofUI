/* Count: the rows that are not where the real order of the numbers puts them, read from the table after the first sort by Orders. */
const PAIR = {
  task: 'Press Orders to put the largest number first.',
  count: 'The page counts the rows in the wrong place.', unit: ['row in the wrong place', 'rows in the wrong place'],
  bad: 'sorts the numbers as text, so 9 comes before 57.', good: 'sorts them as numbers.',
  why: 'People read the first row as the best one. Here the top city has 9 orders.',
  fine: 'The column holds text, such as names or codes.',
  same: 'Start again, and press the Orders heading in each version.',
  run(st, bad, report) {
    const rows = [['Chennai', 1204], ['Indore', 57], ['Kochi', 480], ['Mumbai', 2350], ['Pune', 113], ['Surat', 9]], show = n => n.toLocaleString('en');
    st.innerHTML = '<h3>Sales by city</h3><p class="kp-sub">Last 30 days</p><table class="kp-tb"><thead><tr><th scope="col">City</th><th scope="col"><button type="button">Orders<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 3v10M4 9l4 4 4-4"/></svg></button></th></tr></thead><tbody></tbody></table>';
    const body = st.querySelector('tbody'), fill = r => { body.innerHTML = r.map(([c, n]) => `<tr><td>${c}</td><td>${show(n)}</td></tr>`).join(''); };
    fill(rows);
    st.querySelector('button').addEventListener('click', e => {
      const text = (a, b) => show(a[1]) < show(b[1]) ? 1 : -1, number = (a, b) => b[1] - a[1];
      fill([...rows].sort(bad ? text : number)); e.currentTarget.closest('th').setAttribute('aria-sort', 'descending');
      const real = rows.map(r => r[1]).sort((a, b) => b - a).map(show);
      report([...body.rows].filter((r, i) => r.cells[1].textContent !== real[i]).length);
    });
  }
};
