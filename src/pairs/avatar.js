/* Count: the people who get the job by mistake before Ravi Menon gets it. */
const PAIR = {
  task: 'Give the job to Ravi Menon.',
  count: 'The page counts the wrong people who get the job.', unit: ['wrong person got the job', 'wrong people got the job'],
  bad: 'shows only the initials.', good: 'shows the name under the initials.',
  why: 'Many people have the same initials. A wrong press sends work or a private message to the wrong person.',
  fine: 'The name is next to it, or the group is small and nobody has the same initials.',
  same: 'Did you find Ravi at once? In version A, that was luck.',
  run(st, bad, report) {
    const team = ['Rohan Malik', 'Asha Kumar', 'Riya Mehta', 'Sara Das', 'Ravi Menon', 'Omar Shaikh']; let n = 0;
    st.innerHTML = `<h3>Repair the front door</h3><p class="kp-sub">Who does this job?</p><div class="kp-av" role="group" aria-label="Who does this job?">${team.map(t => `<button type="button" aria-pressed="false"><span class="kp-c">${t.split(' ').map(w => w[0]).join('')}</span>${bad ? '' : `<span>${t}</span>`}</button>`).join('')}</div><p role="status"></p>`;
    const bs = [...st.querySelectorAll('button')], say = st.querySelector('[role=status]');
    bs.forEach((b, i) => b.addEventListener('click', () => { if (b.getAttribute('aria-pressed') === 'true') return; bs.forEach(x => x.setAttribute('aria-pressed', x === b));
      if (team[i] === 'Ravi Menon') { say.textContent = 'Ravi Menon has the job.'; report(n); } else { n++; say.textContent = `${team[i]} has the job now. Give it to Ravi Menon.`; } }));
  }
};
