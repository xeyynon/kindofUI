/* Count: the boxes that are ticked when the order goes out. The task asks for none of them. */
const PAIR = {
  task: 'Order the book. You want no emails, letters or calls.',
  count: 'The page counts the things that you agree to but do not want.', unit: ['thing agreed to that you did not want', 'things agreed to that you did not want'],
  bad: 'ticks the boxes in advance.', good: 'leaves the boxes empty.',
  why: 'People who press Order did not choose this. In the EU, a box that is ticked in advance is not consent.',
  fine: 'The box is not a consent or an extra, and it saves work for nearly everybody, such as "Send the receipt by email".',
  same: 'You saw the ticks and removed them. That is work that people did not ask for.',
  src: ['GDPR, recital 32', 'https://gdpr-info.eu/recitals/no-32/'],
  run(st, bad, report) {
    const ask = ['Send me offers by email', 'Partner shops can write to me', 'Call me about new books'];
    st.innerHTML = `<h3>Your order</h3><p class="kp-line"><span>The Salt Road, paperback</span><b>₹450</b></p>${ask.map(t => `<label class="kp-tick"><input type="checkbox"${bad ? ' checked' : ''}><span>${t}</span></label>`).join('')}<button type="button" class="kp-go">Order</button><p role="status"></p>`;
    st.querySelector('.kp-go').addEventListener('click', () => { const yes = [...st.querySelectorAll('input:checked')].map(i => i.parentElement.textContent);
      st.querySelector('[role=status]').textContent = 'Ordered. ' + (yes.length ? `You also agreed to this: ${yes.join('. ')}.` : 'You agreed to nothing else.'); report(yes.length); });
  }
};
