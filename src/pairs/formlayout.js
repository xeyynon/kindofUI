/* Count: the fields of the bill address that you type in. A tick fills them in and costs none. */
const PAIR = { flip: true,
  task: 'The bill goes to the same address as the parcel. Fill in the rest of the form and press Continue.',
  count: 'The page counts the fields that you type again.', unit: ['field typed again', 'fields typed again'],
  bad: 'asks for the same address two times.', good: 'has one tick for "Same address".',
  why: 'The page knows the address already. To type it again takes time, and people make new mistakes in it.',
  fine: 'The second answer must be typed for safety, such as a new password.',
  same: 'In version A, use the tick for the same address.',
  src: ['W3C, Understanding WCAG 2.2: Redundant Entry', 'https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html'],
  run(st, bad, report) {
    const was = { Street: '12 Mill Lane', City: 'Pune', Postcode: '411004' }, names = Object.keys(was), typed = new Set();
    st.innerHTML = `<h3>Send the parcel to</h3><p class="kp-ad">${Object.values(was).join(', ')}</p><h3>Send the bill to</h3>${bad ? '' : '<label class="kp-tick"><input type="checkbox"><span>Same address</span></label>'}<div class="kp-fs">${names.map(k => `<label>${k}<input data-k="${k}" autocomplete="off"></label>`).join('')}</div><button type="button" class="kp-go">Continue</button><p role="status"></p>`;
    const fs = [...st.querySelectorAll('[data-k]')], tick = st.querySelector('[type=checkbox]'), say = st.querySelector('[role=status]');
    fs.forEach(f => f.addEventListener('input', () => { if (f.value) typed.add(f.dataset.k); }));
    if (tick) tick.addEventListener('change', () => { st.querySelector('.kp-fs').hidden = tick.checked; fs.forEach(f => { f.value = tick.checked ? was[f.dataset.k] : ''; }); });
    st.querySelector('.kp-go').addEventListener('click', () => { const no = fs.find(f => !f.value.trim()); if (no) { say.textContent = `Enter the ${no.dataset.k.toLowerCase()} for the bill.`; no.focus(); return; }
      const off = fs.find(f => f.value.trim().toLowerCase() !== was[f.dataset.k].toLowerCase()); if (off) { say.textContent = `The ${off.dataset.k.toLowerCase()} is not the same as for the parcel.`; off.focus(); return; }
      say.textContent = 'Both addresses are saved.'; report(typed.size); });
  }
};
