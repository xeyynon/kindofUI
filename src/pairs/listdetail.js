/* Count: the distance between the old and the new place in the list, in messages, read from the scroll position before and after. */
const PAIR = { flip: true,
  task: 'Scroll down the list and open the message about the boiler service. Then press Back.',
  count: 'The page counts the messages that you must scroll past again.', unit: ['message to scroll past again', 'messages to scroll past again'],
  bad: 'starts the list from the top.', good: 'brings you back to your place in the list.',
  why: 'People often open several messages one after the other. With each Back, they must find their place again.',
  fine: 'The list is short and needs no scroll.',
  same: 'Start again, and open the message about the boiler service.',
  run(st, bad, report) {
    const mail = [['Maya Iyer', 'Photos from Sunday'], ['City Library', 'Your book is ready'], ['Arjun Nair', 'Lunch on Friday?'], ['Northline Trains', 'Your ticket to Pune'], ['Dr. Sen Dental', 'Time for a check-up'], ['Leela Das', 'Notes from the call'], ['Greenleaf Power', 'Your bill for April'], ['Ravi Kumar', 'Spare key'], ['Fern and Pot', 'Your plant is on its way'], ['School office', 'Sports day on 9 May'], ['Nina Paul', 'Book club, next title'], ['Hearth Heating', 'Boiler service on 12 May'], ['Omar Shaikh', 'Bike for sale'], ['Tax office', 'We received your form'], ['Kiran Rao', 'Weekend plans'], ['Parcel Point', 'Collect before Monday'], ['Swim club', 'New opening hours'], ['Priya Menon', 'Thank you!']], want = 11;
    let top = 0, sent = false;
    const list = (place, back) => {
      st.innerHTML = '<div class="kp-hd"><b>Inbox</b></div><ul class="kp-ml">' + mail.map(([f, s]) => `<li><button type="button"><b>${f}</b><span>${s}</span></button></li>`).join('') + '</ul>';
      const ul = st.querySelector('ul'), bs = [...st.querySelectorAll('button')]; ul.scrollTop = place;
      bs.forEach((b, i) => b.addEventListener('click', () => { top = ul.scrollTop; open(i); }));
      if (back === undefined) return;
      bs[bad ? 0 : back].focus({ preventScroll: true });
      if (back === want && !sent) { sent = true; report(Math.round(Math.abs(top - ul.scrollTop) / ul.firstChild.offsetHeight)); }
    };
    const open = i => {
      st.innerHTML = `<div class="kp-hd"><button type="button">Back</button></div><div class="kp-dt"><h3>${mail[i][1]}</h3><p class="kp-sub">${mail[i][0]}</p><p>${i === want ? 'Hello, we come on 12 May between 9 and 11 am. Please keep the space around the boiler free.' : 'Hello, thank you for your message. We will write again soon.'}</p></div>`;
      const b = st.querySelector('button'); b.addEventListener('click', () => list(bad ? 0 : top, i)); b.focus({ preventScroll: true });
    };
    list(0);
  }
};
