/* Count: presses of a day on which nobody can come. The same days are taken in both versions. */
const PAIR = {
  task: 'Book the first free day from Tuesday 12 on.',
  count: 'The page counts the days that you press but cannot book.', unit: ['day that you cannot book', 'days that you cannot book'],
  bad: 'tells you that a day is taken only after you press it.', good: 'shows the taken days in the calendar.',
  why: 'People must guess, and each wrong guess costs time. Some people stop before they find a free day.',
  fine: 'Almost every day is free, and the page can offer the next free day at once.',
  same: 'Start again. In each version, begin with Tuesday 12.',
  src: ['U.S. Web Design System, Date picker', 'https://designsystem.digital.gov/components/date-picker/'],
  run(st, bad, report) {
    const taken = [5, 6, 12, 13, 14, 20, 21, 27], names = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']; let n = 0;   /* 4 is a Monday, as in May 2026 */
    st.innerHTML = `<h3>Window cleaner</h3><p class="kp-sub">Choose a day in May</p><table class="kp-cal"><thead><tr>${names.map(d => `<th scope="col" abbr="${d}">${d.slice(0, 2)}</th>`).join('')}</tr></thead><tbody>${[4, 11, 18, 25].map(w => '<tr>' + names.map((d, i) => { const k = w + i, off = !bad && taken.includes(k); return `<td><button type="button" data-d="${k}" aria-label="${d} ${k} May${off ? ', taken' : ''}"${off ? ' aria-disabled="true"' : ''}>${k}</button></td>`; }).join('') + '</tr>').join('')}</tbody></table><p role="status"></p>`;
    const say = st.querySelector('[role=status]');
    st.querySelector('tbody').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = +b.dataset.d;
      if (taken.includes(d)) { n++; say.textContent = `${d} May is taken. Choose another day.`; return; }
      if (d !== 15) { say.textContent = `${d} May is free, but it is not the first free day from Tuesday 12 on.`; return; }
      st.querySelectorAll('[aria-pressed]').forEach(x => x.removeAttribute('aria-pressed')); b.setAttribute('aria-pressed', 'true'); say.textContent = 'Booked: Friday 15 May.'; report(n); });
  }
};
