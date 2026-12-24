/* Count: the changes of the slide that a timer makes, not you, until you add the right dish. The timer starts when you open the menu. */
const PAIR = { flip: true,
  task: 'Press Open the menu. Find the dish with no milk and press Add this dish.',
  count: 'The page counts how often the dish changes without a press from you.', unit: ['change that you did not ask for', 'changes that you did not ask for'],
  bad: 'goes to the next dish by itself, every 3 seconds.', good: 'waits until you press Next.',
  why: 'The text goes away while people read it. Slow readers never get to the end, and a press can hit the wrong dish.',
  fine: 'The pictures have no text or button, and people can stop the movement.',
  same: 'Were you faster than the timer? Start again, and read the full text of each dish.',
  src: ['W3C, Understanding WCAG 2.2: Pause, Stop, Hide', 'https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html'],
  run(st, bad, report) {
    const all = [['Tomato soup', 'Tomatoes, onion, basil, garlic, cream and black pepper. With toast.'], ['Palak paneer', 'Spinach, paneer, ginger, green chilli and cumin. With two rotis.'], ['Masala oats', 'Oats, peas, carrot, curry leaves, yoghurt and lime. With a side salad.'], ['Lemon rice', 'Rice, peanuts, lemon, turmeric and mustard seeds. With a papad.'], ['Mushroom pasta', 'Pasta, mushrooms, butter, parsley and garlic. With bread.']]; let at = 0, n = 0, timer = 0;
    st.innerHTML = '<h3>Lunch today</h3><p class="kp-sub">Five dishes, ₹180 each</p><button type="button" class="kp-go">Open the menu</button>';
    st.querySelector('button').addEventListener('click', () => {
      st.innerHTML = `<h3>Lunch today</h3><p class="kp-sub">Five dishes, ₹180 each</p><div class="kp-sl" role="group" aria-label="Dish" aria-live="${bad ? 'off' : 'polite'}"></div><div class="kp-nv"><button type="button">Previous</button><button type="button">Next</button></div><button type="button" class="kp-go">Add this dish</button><p role="status"></p>`;
      const [prev, next, add] = st.querySelectorAll('button'), sl = st.querySelector('.kp-sl'), go = d => { at = (at + d + all.length) % all.length; sl.innerHTML = `<p class="kp-sub">${at + 1} of ${all.length}</p><h4>${all[at][0]}</h4><p>${all[at][1]}</p>`; };
      go(0); next.focus({ preventScroll: true }); prev.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1));
      if (bad) timer = setInterval(() => { n++; go(1); }, 3000);
      add.addEventListener('click', () => { const ok = at === 3, say = st.querySelector('[role=status]'); say.textContent = ok ? 'Lemon rice is in your order.' : `${all[at][0]} has milk in it. Choose another dish.`; if (ok) { clearInterval(timer); report(n); } });
    });
    return () => clearInterval(timer);
  }
};
