/* Count: the uploads that the form refuses before one photo goes through. Both versions have the same photos and the same limits. */
const PAIR = {
  task: 'Add one photo of yourself to the library card.',
  count: 'The page counts the uploads that fail.', unit: ['upload that failed', 'uploads that failed'],
  bad: 'tells you the limits only after the upload.', good: 'tells you the limits before you choose.',
  why: 'People wait for the upload and then learn that the file is wrong. On a slow connection, each try costs minutes.',
  fine: 'It is not fine. If the form can refuse a file, it must say first what it takes.',
  same: 'Did you choose the small JPG first by chance? Start again, and choose the photo that you like.',
  src: ['U.S. Web Design System, File input', 'https://designsystem.digital.gov/components/file-input/'],
  run(st, bad, report) {
    const files = [['On the beach', 'HEIC', 3.1], ['At the office', 'PNG', 6.4], ['Passport scan', 'PDF', 0.8], ['In the garden', 'JPG', 1.6]]; let n = 0, busy = 0;
    st.innerHTML = `<h3>Photo for your library card</h3><p class="kp-sub">${bad ? 'Choose a photo from your phone.' : 'Choose a photo from your phone. JPG or PNG, not larger than 2 MB.'}</p><ul class="kp-ls">${files.map(([t, k, m]) => `<li><button type="button"><b>${t}</b><span class="kp-sub">${k}, ${m} MB</span></button></li>`).join('')}</ul><p role="status"></p>`;
    const say = st.querySelector('[role=status]');
    st.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => { if (busy) return; const [t, k, m] = files[i]; say.textContent = `Uploading ${t}…`;
      busy = setTimeout(() => { busy = 0; const no = !/JPG|PNG/.test(k) ? 'The photo must be a JPG or PNG.' : m > 2 ? 'The photo must not be larger than 2 MB.' : ''; if (no) { n++; say.textContent = `Not uploaded. ${no}`; return; } say.textContent = `${t} is now on your card.`; report(n); }, 1200); }));
    return () => clearTimeout(busy);
  }
};
