/* Count: the time from each press of Next to the moment when the page can take the next press, added up over four presses. */
const PAIR = { flip: true,
  task: 'Go to step 5 of the recipe. Press Next as fast as you like.',
  count: 'The page counts the time that you wait for the movement.', unit: ['millisecond of waiting', 'milliseconds of waiting'],
  bad: 'takes 900 milliseconds for each change of page.', good: 'takes 200 milliseconds.',
  why: 'The movement looks good one time. With each press it is a delay, and people wait for the page and not for data.',
  fine: 'People see it one time, such as the first screen of a game.',
  same: 'Start again, and go to step 5 in each version.',
  src: ['Nielsen Norman Group, Executing UX Animations: Duration', 'https://www.nngroup.com/articles/animation-duration/'],
  run(st, bad, report) {
    const steps = ['Wash the rice until the water is clear.', 'Put the rice and the water in a pot.', 'Boil it with the lid on.', 'Turn the heat down and wait ten minutes.', 'Take the pot off the heat. Dinner is ready.'], ms = bad ? 900 : 200; let at = 0, all = 0, timer = 0;
    st.innerHTML = '<h3>Plain rice</h3><p class="kp-sub">Five steps</p><div class="kp-win"></div><button type="button" class="kp-go">Next</button>';
    const win = st.querySelector('.kp-win'), b = st.querySelector('button'), page = i => { const d = document.createElement('div'); d.className = 'kp-pg'; d.style.animationDuration = ms + 'ms'; d.innerHTML = `<p class="kp-sub">Step ${i + 1} of 5</p><p>${steps[i]}</p>`; return d; };
    win.append(page(0));
    b.addEventListener('click', () => { if (timer || at === 4) return; const t = performance.now(), old = win.firstChild, now = page(++at); old.classList.add('kp-out'); old.setAttribute('aria-hidden', 'true'); now.classList.add('kp-in'); win.append(now); b.setAttribute('aria-disabled', 'true');
      timer = setTimeout(() => { timer = 0; old.remove(); now.classList.remove('kp-in'); all += performance.now() - t; if (at === 4) { b.textContent = 'Last step'; report(Math.round(all)); } else b.removeAttribute('aria-disabled'); }, ms); });
    return () => clearTimeout(timer);
  }
};
