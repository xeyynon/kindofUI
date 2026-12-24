/* Count: the distance between the place where the source opens and the place where you press the right sentence, in pixels, read from the page. */
const PAIR = { flip: true,
  task: 'Is the answer true? Open the source and press the sentence that says it.',
  count: 'The page counts how far you must scroll in the source.', unit: ['pixel to scroll', 'pixels to scroll'],
  bad: 'opens the source at the top.', good: 'opens the source at the sentence.',
  why: 'A check that takes work does not happen. People then trust the answer without a look.',
  fine: 'The source is as short as the answer.',
  same: 'Start again, and press the sentence about the number of days.',
  src: ['Nielsen Norman Group, Explainable AI in Chat Interfaces', 'https://www.nngroup.com/articles/explainable-ai/'],
  run(st, bad, report) {
    const text = ['You can send back most things that you buy from us.', 'Keep the receipt or the email with your order number.', 'Put the item in its box, with all parts.', 'We do not take back food, plants and cards with a value on them.', 'Bulbs must be new and in the closed pack.', 'Write to us first if the parcel was damaged.', 'Add two photos of the damage to your message.', 'A driver collects large lamps from your home.', 'Small parcels go to any post office.', 'You can return a lamp within 45 days after it arrives.', 'We send the money back to the card that you paid with.', 'That takes up to 5 working days.', 'You can also change the lamp for another one.', 'Shops give the money back at once.', 'These rules changed on 3 March.'], want = 9;
    st.innerHTML = '<div class="kp-ans"><p class="kp-sub">Answer from the shop assistant</p><p>You can return a lamp within 45 days. <button type="button" class="kp-src">Source: Return rules</button></p></div><div class="kp-doc"></div><p role="status"></p>';
    const doc = st.querySelector('.kp-doc'), say = st.querySelector('[role=status]');
    st.querySelector('.kp-src').addEventListener('click', () => {
      doc.innerHTML = '<h3>Return rules</h3><div class="kp-scr" tabindex="0" role="region" aria-label="Return rules">' + text.map((t, i) => `<button type="button"${!bad && i === want ? ' class="kp-hit"' : ''}>${t}</button>`).join('') + '</div>';
      const scr = doc.querySelector('.kp-scr'), bs = [...scr.children]; if (!bad) scr.scrollTop = bs[want].offsetTop - 50;
      const start = scr.scrollTop; (bad ? scr : bs[want]).focus({ preventScroll: true });
      bs.forEach((b, i) => b.addEventListener('click', () => { if (i !== want) { say.textContent = 'This sentence does not say it. Look for the number of days.'; return; } say.textContent = 'Yes, the source says the same as the answer.'; report(Math.round(Math.abs(scr.scrollTop - start))); }));
    });
  }
};
