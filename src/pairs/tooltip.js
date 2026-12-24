/* Count: the info boxes that you open before you choose the right delivery. */
const PAIR = { flip: true,
  task: 'Choose the cheapest delivery that arrives by Friday.',
  count: 'The page counts the info boxes that you open first.', unit: ['info box opened', 'info boxes opened'],
  bad: 'puts the delivery day in an info box.', good: 'shows the delivery day in the list.',
  why: 'People need the day to choose. With info boxes they open each one and must remember what it said.',
  fine: 'The box holds an extra detail, such as what a rare word means.',
  same: 'Did you guess in version B? Start again, and find out the delivery day first.',
  src: ['Nielsen Norman Group, Tooltip Guidelines', 'https://www.nngroup.com/articles/tooltip-guidelines/'],
  run(st, bad, report) {
    const all = [['Saver', 0, 'Arrives on Tuesday next week'], ['Post', 40, 'Arrives on Saturday'], ['Courier', 90, 'Arrives on Friday'], ['Express', 150, 'Arrives on Thursday']]; let n = 0;
    st.innerHTML = '<h3>Delivery</h3><p class="kp-sub">Today is Wednesday.</p><ul class="kp-ls">' + all.map(([t, p, d]) => `<li><div class="kp-row"><div><b>${t}</b><p class="kp-sub">${p ? '₹' + p : 'Free'}${bad ? '' : `<br>${d}`}</p></div>${bad ? `<button type="button" class="kp-inf" aria-expanded="false" aria-label="About ${t}"><svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M10 9.2v4.3M10 6.5v.1"/></svg></button>` : ''}<button type="button" class="kp-ch" aria-label="Choose ${t}">Choose</button></div>${bad ? `<p class="kp-tip" hidden>${d}</p>` : ''}</li>`).join('') + '</ul><p role="status"></p>';
    const infos = [...st.querySelectorAll('.kp-inf')], shut = () => infos.forEach(b => { b.setAttribute('aria-expanded', 'false'); b.closest('li').querySelector('.kp-tip').hidden = true; });
    infos.forEach(b => b.addEventListener('click', () => { const open = b.getAttribute('aria-expanded') === 'false'; shut(); if (open) { n++; b.setAttribute('aria-expanded', 'true'); b.closest('li').querySelector('.kp-tip').hidden = false; } }));
    st.addEventListener('keydown', shutKey); function shutKey(e) { if (e.key === 'Escape') shut(); }
    st.querySelectorAll('.kp-ch').forEach((b, i) => b.addEventListener('click', () => { const say = st.querySelector('[role=status]');
      if (i === 2) { shut(); say.textContent = 'Courier chosen. Your parcel arrives on Friday.'; report(n); } else say.textContent = i === 3 ? 'Express arrives in time, but a cheaper one does too.' : `${all[i][0]} arrives after Friday. Choose again.`; }));
    return () => st.removeEventListener('keydown', shutKey);
  }
};
