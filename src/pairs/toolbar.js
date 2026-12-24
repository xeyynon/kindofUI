/* Count: every press of a tool that is not the next one in the task. */
const PAIR = { flip: true,
  task: 'Archive the message. Then mark it as unread. Then remind yourself of it later.',
  count: 'The page counts the presses of a wrong tool.', unit: ['wrong tool pressed', 'wrong tools pressed'],
  bad: 'shows only pictures.', good: 'shows a name under each picture.',
  why: 'Few pictures mean the same to everybody. People guess, and a wrong guess can do something that they did not want.',
  fine: 'The pictures are known to nearly everybody, such as bold and italic, or the same people use the tools every day.',
  same: 'Did you know the pictures already? Many people do not.',
  run(st, bad, report) {
    const P = { 'Archive': '<path d="M3 4h14v4H3zM4.5 8v8.5h11V8M8 11h4"/>', 'Report': '<path d="M6.8 2.5h6.4l4.3 4.3v6.4l-4.3 4.3H6.8l-4.3-4.3V6.8zM10 6v4.7M10 13.6v.1"/>', 'Remind me': '<circle cx="10" cy="10" r="7.5"/><path d="M10 5.5V10l3 2"/>', 'Move': '<path d="M2.5 4.5h5l2 2.5h8v9h-15zM8 11.5h5M11 9.5l2 2-2 2"/>', 'Unread': '<path d="M2.5 5h15v10.5h-15zM2.5 5.5 10 11l7.5-5.5"/>', 'Label': '<path d="M3 3.5h7l7 7-6.5 6.5L3 9.5zM6.5 7v.1"/>' };
    const todo = ['Archive', 'Unread', 'Remind me'], did = { 'Archive': 'Archived.', 'Unread': 'Marked as unread.', 'Remind me': 'You get a reminder tomorrow.', 'Report': 'Reported as spam.', 'Move': 'Moved to another folder.', 'Label': 'Label added.' }; let at = 0, n = 0;
    st.innerHTML = `<div class="kp-tl" role="group" aria-label="Message">${Object.keys(P).map(t => `<button type="button" data-t="${t}" aria-label="${t}"><svg viewBox="0 0 20 20" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${P[t]}</svg>${bad ? '' : `<span>${t}</span>`}</button>`).join('')}</div><h3>Boiler service on 12 May</h3><p class="kp-sub">Hearth Heating</p><p>Hello, we come on 12 May between 9 and 11 am. Please keep the space around the boiler free.</p><p role="status"></p>`;
    st.querySelector('.kp-tl').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || at === 3) return; const t = b.dataset.t, ok = t === todo[at], say = st.querySelector('[role=status]');
      if (ok) at++; else n++;
      say.textContent = did[t] + (ok ? at === 3 ? ' All three are done.' : ` ${at} of 3 done.` : ' That was not the next task, so we changed it back.'); if (at === 3) report(n); });
  }
};
