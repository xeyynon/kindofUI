/* Count: how far the question that you press moves on the screen, in pixels, read before and after the press. */
const PAIR = { flip: true,
  task: 'The first answer is open. Open the answer to "Can I change my address?"',
  count: 'The page counts how far the question moves when you press it.', unit: ['pixel moved', 'pixels moved'],
  bad: 'closes the open answer when you open another one.', good: 'leaves the open answer as it is.',
  why: 'The question jumps away from your finger or pointer. You also cannot compare two answers.',
  fine: 'Each answer is one or two lines, as in the demo above, so the jump is small.',
  same: 'Start again, and leave the first answer open before you press the question.',
  run(st, bad, report) {
    const faq = [['How do I return an order?', 'You have 30 days to return an order. Open the order page and choose the items. Print the label, or show the code at the post office. We send your money back within 5 days after the parcel arrives. If an item is damaged, add a photo, and you do not have to send it back.'],
      ['How long does delivery take?', 'Delivery takes 2 to 4 working days.'], ['Can I change my address?', 'Yes, until we pack the order. Open the order page and choose Change address.'], ['Do you send gift cards?', 'Yes. We send them by email on the day that you choose.']];
    st.innerHTML = '<h3>Orders and returns</h3>' + faq.map(([q, a], i) => `<div class="kp-q"><h4><button type="button" aria-expanded="${!i}" aria-controls="kp-a${i}">${q}<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></button></h4><p id="kp-a${i}"${i ? ' hidden' : ''}>${a}</p></div>`).join('');
    const bs = [...st.querySelectorAll('button')], set = (b, v) => { b.setAttribute('aria-expanded', v); document.getElementById(b.getAttribute('aria-controls')).hidden = !v; };
    bs.forEach((b, i) => b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') !== 'true', y = b.getBoundingClientRect().top;
      if (bad && open) bs.forEach(x => set(x, false));
      set(b, open);
      if (i === 2 && open) report(Math.round(Math.abs(b.getBoundingClientRect().top - y)));
    }));
  }
};
