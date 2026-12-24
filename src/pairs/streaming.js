/* Count: how far the page moves the text down again after you scrolled up, in pixels, read from the scroll position before and after each new line. */
const PAIR = {
  task: 'Press Ask. While the answer still grows, scroll up to step 1 and press Copy next to it.',
  count: 'The page counts how far it moves the text away from you.', unit: ['pixel moved away from you', 'pixels moved away from you'],
  bad: 'jumps to the newest line each time.', good: 'stays where you are when you scroll up.',
  why: 'People start to read before the answer is complete. Each jump takes away the line that they read.',
  fine: 'People do not read back, such as in a live log on a wall screen.',
  same: 'Start again. Scroll up while new steps still arrive.',
  src: ['Nielsen Norman Group, 10 Guidelines for Your Site’s AI Chatbots', 'https://www.nngroup.com/articles/ai-chatbots-design-guidelines/'],
  run(st, bad, report) {
    const lines = ['Turn off the tap under the sink.', 'Put a bucket below the pipe.', 'Open the two rings by hand.', 'Take the bent pipe off.', 'Wash it with hot water.', 'Look for hair and grease in the wall pipe.', 'Pull that out with a wire.', 'Check the rubber rings.', 'Put the bent pipe back.', 'Close the two rings by hand.', 'Open the tap a little.', 'Look for drops for one minute.', 'Dry the floor.', 'Empty the bucket outside.']; let i = 0, moved = 0, away = false, auto = 0, timer = 0, sent = false;
    st.innerHTML = '<p class="kp-me">How do I clear a blocked sink?</p><div class="kp-scr" tabindex="0" role="region" aria-label="Answer"><ol></ol></div><button type="button" class="kp-go">Ask</button><p role="status"></p>';
    const scr = st.querySelector('.kp-scr'), ol = st.querySelector('ol'), ask = st.querySelector('.kp-go'), say = st.querySelector('[role=status]');
    scr.addEventListener('scroll', () => { const top = scr.scrollTop; if (top < auto - 3) away = true; else if (top + scr.clientHeight >= scr.scrollHeight - 3) away = false; auto = away ? top : auto; });
    const add = () => { const was = scr.scrollTop, up = away || was < auto - 3, li = document.createElement('li'); li.innerHTML = `<span>${lines[i++]}</span>${i === 1 ? '<button type="button" aria-label="Copy step 1">Copy</button>' : ''}`; ol.append(li);
      if (i === 1) li.querySelector('button').addEventListener('click', () => { if (sent) return; sent = true; clearInterval(timer); say.textContent = 'Step 1 copied.'; report(Math.round(moved)); });
      if (bad || !up) { scr.scrollTop = scr.scrollHeight; auto = scr.scrollTop; if (up) moved += auto - was; away = false; }
      if (i === lines.length) { clearInterval(timer); say.textContent = 'The answer is complete.'; } };
    ask.addEventListener('click', () => { if (i) return; ask.setAttribute('aria-disabled', 'true'); say.textContent = 'The answer comes in.'; for (let k = 0; k < 6; k++) add(); timer = setInterval(add, 900); });
    return () => clearInterval(timer);
  }
};
