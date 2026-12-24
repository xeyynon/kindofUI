/* Count: the difference between the price in the filter and 1,350 when you press Show rooms. */
const PAIR = { flip: true,
  task: 'Set the highest price to ₹1,350. Then press Show rooms.',
  count: 'The page counts how far your price is from ₹1,350.', unit: ['rupee away', 'rupees away'],
  bad: 'has only a slider.', good: 'also has a field for the exact price.',
  why: 'One pixel of the slider is many rupees. An exact value needs luck or many small moves.',
  fine: 'An exact value does not matter, such as the volume of music.',
  same: 'Did you reach the exact price with the slider? It can take many small moves, or the arrow keys.',
  src: ['U.S. Web Design System, Range slider', 'https://designsystem.digital.gov/components/range-slider/'],
  run(st, bad, report) {
    const rs = n => '₹' + n.toLocaleString('en'); let v = 5000;
    st.innerHTML = `<h3>Rooms in Kochi</h3><p class="kp-sub">Price for one night</p><div class="kp-pr"><span>Highest price</span>${bad ? '<output></output>' : '<span class="kp-f"><span aria-hidden="true">₹</span><input class="kp-n" inputmode="numeric" autocomplete="off" aria-label="Highest price in rupees"></span>'}</div><input type="range" min="0" max="10000" step="10" aria-label="Highest price"><div class="kp-ends"><span>₹0</span><span>₹10,000</span></div><button type="button" class="kp-go">Show rooms</button><p role="status"></p>`;
    const s = st.querySelector('[type=range]'), out = st.querySelector('output'), f = st.querySelector('.kp-n');
    const look = from => { if (s !== from) s.value = v; s.setAttribute('aria-valuetext', rs(v)); if (out) out.textContent = rs(v); if (f && f !== from) f.value = v; };
    s.addEventListener('input', () => { v = +s.value; look(s); });
    if (f) f.addEventListener('input', () => { v = Math.min(10000, +f.value.replace(/\D/g, '') || 0); look(f); });
    st.querySelector('.kp-go').addEventListener('click', () => { look(); st.querySelector('[role=status]').textContent = `Rooms up to ${rs(v)}.`; report(Math.abs(v - 1350)); });
    look();
  }
};
