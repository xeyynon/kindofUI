/* Count: the buttons that say Saved when every request has failed, minus the recipes that were really saved (none, because each request fails). */
const PAIR = {
  task: 'The connection is down, but the app does not know it yet. Save all three recipes.',
  count: 'The page counts the recipes that look saved but are not.', unit: ['recipe looks saved but is not', 'recipes look saved but are not'],
  bad: 'says nothing when a save fails.', good: 'changes the button back and says that the save failed.',
  why: 'People trust the word Saved and leave. Later the recipe is not there.',
  fine: 'It is not fine. If a save can fail, the app must say so.',
  same: 'Start again, and press Save on each of the three recipes.',
  run(st, bad, report) {
    const names = [['Lemon rice', '20 minutes'], ['Tomato dal', '35 minutes'], ['Carrot salad', '10 minutes']], pressed = new Set(), wait = new Map(), really = 0;   /* no recipe is really saved, because every save fails */
    st.innerHTML = '<h3>Quick dinners</h3><ul class="kp-ls">' + names.map(([n, t]) => `<li><div><b>${n}</b><p class="kp-sub" data-m>${t}</p></div><button type="button" aria-pressed="false" aria-label="Save ${n}">Save</button></li>`).join('') + '</ul><p role="status"></p>';
    const bs = [...st.querySelectorAll('button')], look = (b, v) => { b.setAttribute('aria-pressed', v); b.textContent = v ? 'Saved' : 'Save'; b.setAttribute('aria-label', (v ? 'Saved: ' : 'Save ') + names[bs.indexOf(b)][0]); };
    bs.forEach((b, i) => b.addEventListener('click', () => {
      if (b.getAttribute('aria-pressed') === 'true') return;
      const line = b.parentElement.querySelector('[data-m]'); pressed.add(i); look(b, true); line.textContent = names[i][1];
      wait.set(i, setTimeout(() => { wait.delete(i);
        if (!bad) { look(b, false); line.textContent = 'Not saved. Try again.'; st.querySelector('[role=status]').textContent = 'No connection.'; }
        if (pressed.size === 3 && !wait.size) report(bs.filter(x => x.textContent === 'Saved').length - really);
      }, 700));
    }));
    return () => wait.forEach(clearTimeout);
  }
};
