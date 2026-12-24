/* Count: every press of a button in the mail app until the three adverts are gone. */
const PAIR = {
  task: 'Delete the three adverts.',
  count: 'The page counts your presses.', unit: ['press', 'presses'],
  bad: 'asks "Are you sure?" for each email.', good: 'deletes at once and offers Undo.',
  why: 'A question each time costs one more press. People learn to press Delete again without a look, so the question protects nothing.',
  fine: 'The action is rare and nobody can undo it, such as closing an account.',
  same: 'Start again, and delete only the three adverts in each version.',
  src: ['Apple, Human Interface Guidelines: Alerts', 'https://developer.apple.com/design/human-interface-guidelines/alerts'],
  run(st, bad, report) {
    let n = 0, sent = false, mail = [['City Library', 'Your book is ready'], ['Shoe Barn', 'Advert: sale ends today'], ['Maya Iyer', 'Photos from Sunday'], ['Trip Deals', 'Advert: flights to Goa'], ['Pan and Pot', 'Advert: new knives']];
    st.innerHTML = '<div class="kp-all"><div class="kp-box"><h3>Inbox</h3><ul class="kp-ls"></ul><p role="status"></p></div></div>';
    const all = st.firstChild, main = st.querySelector('.kp-box'), ul = st.querySelector('ul'), say = st.querySelector('[role=status]');
    const draw = at => { ul.innerHTML = mail.map(([f, s]) => `<li><div><b>${f}</b><p class="kp-sub">${s}</p></div><button type="button" aria-label="Delete the email from ${f}">Delete</button></li>`).join('');
      ul.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => bad ? ask(i) : remove(i)));
      if (at !== undefined) ul.querySelectorAll('button')[Math.min(at, mail.length - 1)].focus({ preventScroll: true }); };
    const remove = i => { const was = mail; mail = mail.filter((x, k) => k !== i); const gone = was[i][0];
      if (!mail.length) { mail = was; say.textContent = 'Keep one email for this demo.'; draw(i); return; }
      draw(i); say.textContent = `Deleted: ${gone}. `;
      if (!bad) { const u = document.createElement('button'); u.type = 'button'; u.className = 'kp-undo'; u.textContent = 'Undo'; u.addEventListener('click', () => { mail = was; draw(i); say.textContent = 'The email is back.'; }); say.append(u); }
      if (!sent && !mail.some(m => m[1].startsWith('Advert'))) { sent = true; report(n); } };
    const ask = i => {
      const d = document.createElement('div'); d.className = 'kp-ask'; d.innerHTML = '<div role="alertdialog" aria-modal="true" aria-label="Delete this email?"><h3>Delete this email?</h3><p class="kp-sub"></p><div class="kp-two"><button type="button">Cancel</button><button type="button" class="kp-go">Delete</button></div></div>';
      d.querySelector('p').textContent = `${mail[i][0]}: ${mail[i][1]}`; main.inert = true; all.append(d);
      const shut = ok => { d.remove(); main.inert = false; if (ok) remove(i); else ul.querySelectorAll('button')[i].focus({ preventScroll: true }); }, [no, yes] = d.querySelectorAll('button');
      no.addEventListener('click', () => shut(false)); yes.addEventListener('click', () => shut(true)); d.addEventListener('keydown', e => { if (e.key === 'Escape') shut(false); }); no.focus({ preventScroll: true });
    };
    all.addEventListener('click', e => { if (e.target.closest('button')) n++; }, true);   /* before the buttons act, so the last press counts too */
    draw();
  }
};
