/* Count: the characters that a failed send takes out of the field. The text is written in advance, so typing speed and method do not matter. */
const PAIR = {
  task: 'The repair report is already written. Press Send. The first try fails.',
  count: 'The page counts the characters that you must write again.', unit: ['character to write again', 'characters to write again'],
  bad: 'clears the text when the send fails.', good: 'keeps the text.',
  why: 'The failure is not the fault of the person. It must not cost them their work.',
  fine: 'The field holds a secret, such as a password or the security code of a card.',
  same: 'Start again, and leave the text in the field before you press Send.',
  run(st, bad, report) {
    let tries = 0;
    st.innerHTML = '<h3>Report a repair</h3><p class="kp-sub">Flat 12, Mill Lane</p><label for="kp-msg">What is the problem?</label><textarea id="kp-msg" rows="4"></textarea><button type="button" class="kp-go">Send</button><p role="alert"></p>';
    const t = st.querySelector('textarea'), say = st.querySelector('[role=alert]');
    t.value = 'The kitchen tap drips all night. I closed the valve under the sink, but it still leaks. I am home on Tuesday after 3 pm.';
    st.querySelector('.kp-go').addEventListener('click', () => {
      const had = t.value.length;
      if (!had) { say.textContent = 'Write the problem first.'; return; }
      if (tries++) { say.textContent = 'Report sent.'; return; }
      if (bad) t.value = '';
      say.textContent = 'The report was not sent. Check your connection and try again.';
      report(had - t.value.length);
    });
  }
};
