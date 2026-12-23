/* Count: the characters of the message that are gone after a visit to the other tab. The text is written in advance. */
const PAIR = { flip: true,
  task: 'Your message is already written. Open the Order tab to read the delivery date. Then go back to the Message tab.',
  count: 'The page counts the characters that you lost.', unit: ['character lost', 'characters lost'],
  bad: 'draws each tab again, so the text goes away.', good: 'keeps what you wrote in the tab.',
  why: 'People open another tab to look something up. They expect to find their work when they come back.',
  fine: 'The tab has nothing to fill in, such as a tab with only text.',
  same: 'Start again, and leave the text in the field before you open the other tab.',
  run(st, bad, report) {
    const names = ['Message', 'Order'], text = 'Hello, my order has two lamps. Can you send them to my office? I am at home only on Friday.';
    st.innerHTML = `<h3>Help with your order</h3><div class="kp-tabs" role="tablist" aria-label="Help with your order">${names.map((t, i) => `<button type="button" role="tab" id="kp-t${i}" aria-controls="kp-p${i}">${t}</button>`).join('')}</div>${names.map((t, i) => `<div role="tabpanel" id="kp-p${i}" aria-labelledby="kp-t${i}"></div>`).join('')}`;
    const tabs = [...st.querySelectorAll('[role=tab]')], panels = [...st.querySelectorAll('[role=tabpanel]')]; let had = 0, away = false;
    const fill = i => { panels[i].innerHTML = i ? '<p>Two desk lamps, black</p><p>Delivery date: Thursday, 14 May</p><p class="kp-sub">Order 20418</p>' : '<label for="kp-msg">Your message</label><textarea id="kp-msg" rows="4"></textarea><button type="button" class="kp-go">Send</button>'; };
    const field = () => st.querySelector('#kp-msg');
    const show = i => {
      if (i && !away) { had = field().value.length; away = true; }
      tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.tabIndex = k === i ? 0 : -1; panels[k].hidden = k !== i; });
      if (bad) fill(i);
      if (!i && away) { away = false; if (had) report(Math.max(0, had - field().value.length)); }
    };
    fill(0); fill(1); show(0); field().value = text;
    tabs.forEach((t, i) => { t.addEventListener('click', () => { if (t.getAttribute('aria-selected') !== 'true') show(i); });
      t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); show(1 - i); tabs[1 - i].focus(); } }); });
  }
};
