/* Count: every press of a button in the app until Orders, Returns and Account were opened in this order. */
const PAIR = { flip: true,
  task: 'Open Orders. Then open Returns. Then open Account.',
  count: 'The page counts your presses.', unit: ['press', 'presses'],
  bad: 'hides the three sections behind a menu button.', good: 'shows the three sections.',
  why: 'A hidden section costs one more press each time. People also cannot see what the app has.',
  fine: 'The links are secondary, such as legal pages or sign out.',
  same: 'Start again, and open only the three sections in the task.',
  run(st, bad, report) {
    const todo = ['Orders', 'Returns', 'Account'], text = { Home: ['Good morning, Asha', 'Your last order arrives on Thursday.'], Orders: ['Orders', 'Desk lamp. Arrives on Thursday.'], Returns: ['Returns', 'You have no open returns.'], Account: ['Account', 'Asha Rao. Member since 2021.'] };
    let n = 0, at = 0;
    st.innerHTML = `<div class="kp-app"><div class="kp-hd"><b>Lumen Home</b>${bad ? '<button type="button" class="kp-menu" aria-expanded="false" aria-controls="kp-nav">Menu</button>' : ''}</div><nav id="kp-nav" aria-label="Shop"${bad ? ' hidden' : ''}>${todo.map(t => `<button type="button" data-to="${t}">${t}</button>`).join('')}</nav><div class="kp-pg" role="status"></div></div>`;
    const nav = st.querySelector('nav'), menu = st.querySelector('.kp-menu'), open = v => { nav.hidden = !v; menu.setAttribute('aria-expanded', v); };
    const show = t => { st.querySelector('.kp-pg').innerHTML = `<h3>${text[t][0]}</h3><p class="kp-sub">${text[t][1]}</p>`; nav.querySelectorAll('button').forEach(b => { if (b.dataset.to === t) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }); };
    show('Home');
    st.firstChild.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; n++;
      if (b === menu) { open(nav.hidden); return; }
      show(b.dataset.to); if (bad) { open(false); menu.focus({ preventScroll: true }); }
      if (b.dataset.to === todo[at] && ++at === todo.length) report(n); });
  }
};
