/* Count: the switches that show another value on the screen than the app has kept, read at the moment when you press Back. */
const PAIR = {
  task: 'Turn off News by email and turn on Weekly report. Then press Back.',
  count: 'The page counts the changes that you lose.', unit: ['change lost', 'changes lost'],
  bad: 'keeps your changes only after you press Save at the end of the page.', good: 'keeps each change at once and says so.',
  why: 'A switch looks as if it acts at once. People leave, and later the old setting is back.',
  fine: 'The changes belong together, such as a new address, and the page keeps Save in sight or warns before you leave.',
  same: 'Did you find the Save button? Then you lost nothing. Many people do not scroll to it.',
  run(st, bad, report) {
    const kept = { 'News by email': true, 'Order updates': true, 'Weekly report': false, 'Sounds': true, 'Show my name in reviews': false, 'Remember my searches': true, 'Low data mode': false }, start = { ...kept }; let now, ever = false;
    const page = () => { now = { ...kept };
      st.innerHTML = '<div class="kp-hd"><button type="button">Back</button><b>Settings</b></div><div class="kp-scr" tabindex="0" role="region" aria-label="Settings"><ul class="kp-ls">' + Object.keys(now).map(k => `<li><button type="button" role="switch" aria-checked="${now[k]}"><span>${k}</span><i aria-hidden="true"></i></button></li>`).join('') + `</ul>${bad ? '<button type="button" class="kp-go">Save</button>' : ''}</div><p role="status"></p>`;
      const say = st.querySelector('[role=status]'), keep = () => { Object.assign(kept, now); say.textContent = 'Saved.'; };
      st.querySelectorAll('[role=switch]').forEach(b => b.addEventListener('click', () => { const k = b.textContent, v = !now[k]; now[k] = v; ever = true; b.setAttribute('aria-checked', v); if (!bad) keep(); else say.textContent = ''; }));
      if (bad) st.querySelector('.kp-go').addEventListener('click', keep);
      st.querySelector('.kp-hd button').addEventListener('click', () => { const lost = [...st.querySelectorAll('[role=switch]')].filter(b => (b.getAttribute('aria-checked') === 'true') !== kept[b.textContent]).length;
        if (!ever || (now['News by email'] === start['News by email'] && now['Weekly report'] === start['Weekly report'])) { say.textContent = 'Change the two settings first.'; return; }
        home(); report(lost); }); };
    const home = () => { st.innerHTML = `<h3>Your account</h3><p class="kp-sub">Asha Rao</p><dl class="kp-sum">${['News by email', 'Weekly report'].map(k => `<div><dt>${k}</dt><dd>${kept[k] ? 'On' : 'Off'}</dd></div>`).join('')}</dl><button type="button" class="kp-ch">Settings</button>`; const b = st.querySelector('button'); b.addEventListener('click', page); b.focus({ preventScroll: true }); };
    page();
  }
};
