/* Count: every press of a button in the app until the new note is open. */
const PAIR = {
  task: 'You know this app already. Open a new note.',
  count: 'The page counts your presses until the note opens.', unit: ['press', 'presses'],
  bad: 'makes you see the whole tour first.', good: 'has a Skip button on the tour.',
  why: 'People open an app to do something. A tour that they cannot leave stands between them and their work.',
  fine: 'It is one short step, and people cannot use the app safely without it.',
  same: 'In version B, press Skip on the first step.',
  src: ['Apple, Human Interface Guidelines: Onboarding', 'https://developer.apple.com/design/human-interface-guidelines/onboarding'],
  run(st, bad, report) {
    const tips = ['Welcome to Fern Notes.', 'Find a note with Search.', 'Put notes in folders.', 'Share a note with your team.', 'Your notes are on all your devices.']; let i = 0, n = 0;
    st.innerHTML = '<div class="kp-app" inert><div class="kp-hd"><b>Fern Notes</b><button type="button" class="kp-go">New note</button></div><ul class="kp-ls"><li>Shopping for Sunday</li><li>Questions for the dentist</li><li>Names for the cat</li></ul></div><div class="kp-ask"><div role="dialog" aria-label="Tour"><p class="kp-sub"></p><p class="kp-tx" aria-live="polite"></p><div class="kp-two">' + (bad ? '' : '<button type="button" class="kp-sk">Skip</button>') + '<button type="button" class="kp-go">Next</button></div></div></div>';
    const app = st.querySelector('.kp-app'), dlg = st.querySelector('.kp-ask'), next = dlg.querySelector('.kp-go'), skip = dlg.querySelector('.kp-sk'), add = app.querySelector('button');
    const show = () => { dlg.querySelector('.kp-sub').textContent = `Step ${i + 1} of ${tips.length}`; dlg.querySelector('.kp-tx').textContent = tips[i]; next.textContent = i === tips.length - 1 ? 'Done' : 'Next'; }, end = () => { dlg.remove(); app.inert = false; add.focus({ preventScroll: true }); };
    next.addEventListener('click', () => { n++; if (++i === tips.length) end(); else show(); });
    if (skip) skip.addEventListener('click', () => { n++; end(); });
    add.addEventListener('click', () => { n++; st.innerHTML = '<h3>New note</h3><label>Your note<textarea rows="4"></textarea></label>'; st.querySelector('textarea').focus({ preventScroll: true }); report(n); });
    /* the tour is open from the start, so it holds the focus only after people start to use it. Else nobody could pass this part of the page with Tab */
    const box = dlg.firstChild; dlg.addEventListener('click', () => { if (dlg.isConnected) box.setAttribute('aria-modal', 'true'); });
    dlg.addEventListener('keydown', e => { if (e.key === 'Escape' && skip) { e.preventDefault(); n++; end(); } const f = [skip, next].filter(Boolean);
      if (e.key === 'Tab' && box.ariaModal && document.activeElement === f[e.shiftKey ? 0 : f.length - 1]) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } });
    show();
  }
};
