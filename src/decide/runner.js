/* Draws the demo under the answer of a guide on the home page. src/js/25-guide-demos.js loads this file when one of the three guides opens.
   scripts/pattern-pages.cjs puts TABLE, CSS, the mailbox (PAIR) and SCENES before this code, and writes the file to patterns/guide-demos.js.
   which.at() gives the open guide and the replies until now. which.go(replies) answers the guide. So the guide and the demo always show the same situation. */
window.kuiGuideDemos = (box, which) => {
  const style = document.createElement('style'); style.textContent = CSS; document.head.append(style);
  box.innerHTML = '<div class="tl-quiz"><fieldset><legend></legend><div class="tl-opts gd-sit"></div></fieldset><div class="gd-try" hidden><fieldset><legend>Your choice</legend><div class="tl-opts gd-pick"></div></fieldset><p class="gd-task"></p><div class="kp-st" role="group" aria-label="Example"></div><p class="gd-say" role="status"></p><p class="gd-mark"></p><button type="button" class="tl-btn gd-again">Start again</button></div></div>';
  const $ = s => box.querySelector(s), st = $('.kp-st'), line = $('.gd-say'), sit = $('.gd-sit'), pick = $('.gd-pick'); let id = '', way = null, choice = '', H = null, say = null, wait = 0;
  const radios = (at, name, L, on) => { at.innerHTML = L.map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}"${v === on ? ' checked' : ''}><span>${t}</span></label>`).join(''); };
  const tell = () => { const t = say && say(); if (t && line.textContent !== t) line.textContent = t; }, soon = () => { cancelAnimationFrame(wait); wait = requestAnimationFrame(tell); };
  const stop = () => { if (H) H.end(); H = say = null; };
  const scene = () => { stop(); st.replaceChildren(); const T = [], all = s => [...st.querySelectorAll(s)];
    H = { n: 0, q: s => st.querySelector(s), all, after: (ms, f) => T.push(setTimeout(() => { f(); tell(); }, ms)), end: () => T.forEach(clearTimeout),
      /* in full: not cut by a box that scrolls, and not under the dialog */
      clear: L => { const over = st.querySelector('.kp-ask>div'), hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
        return L.filter(e => { const r = e.getBoundingClientRect(), s = e.closest('.gd-scroll,.gd-files'), b = s && s.getBoundingClientRect(); return r.width && (!b || r.top >= b.top - 1 && r.bottom <= b.bottom + 1) && !(over && !over.contains(e) && hit(r, over.getBoundingClientRect())); }).length; } };
    const row = TABLE[id].list.find(x => x.way === way), node = which.node(); say = SCENES[id][way](st, choice, H);
    /* the words of the guide itself, or the words of the table for a choice that the guide does not name */
    const mark = $('.gd-mark'), b = document.createElement('b'), cost = choice === row.other ? node.loss : (row.costs || {})[choice]; b.textContent = choice === row.best ? 'This fits here.' : 'What this choice costs:'; mark.replaceChildren(b, ' ' + (choice === row.best ? 'The answer above gives the reason.' : cost));
    /* the pages behind the words of the guide, when the guide has addresses: node.src, a list of { name, url } */
    if (choice === row.best || choice === row.other) (node.src || []).filter(x => /^https:/.test(x.url)).forEach((x, i) => { const a = document.createElement('a'); a.href = x.url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = x.name; mark.append(i ? ', ' : ' Read: ', a); });
    tell(); };
  /* a capture, so that the last press counts before its button acts */
  st.addEventListener('click', e => { if (H && e.target.closest('button')) H.n++; }, true); ['click', 'input', 'change', 'submit', 'keyup', 'scroll'].forEach(t => st.addEventListener(t, soon, true)); addEventListener('resize', soon);
  sit.addEventListener('change', e => { const y = sit.getBoundingClientRect().top; which.go([...e.target.value].map(Number)); draw(); 
    /* a longer answer above does not push the situations away, and the demo comes into view under them */
    const now = sit.getBoundingClientRect().top, room = now - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) - 40, low = st.getBoundingClientRect().bottom + 90 - (now - y) - innerHeight; scrollBy({ top: now - y + Math.max(0, Math.min(low, room - (now - y))), behavior: 'instant' }); });
  pick.addEventListener('change', e => { choice = which.pick = e.target.value; scene(); which.save(); });
  $('.gd-again').addEventListener('click', scene);
  function draw() { const [guide, path] = which.at(), G = TABLE[guide]; if (!G) { stop(); id = way = which.pick = ''; return; }
    if (guide !== id) { stop(); choice = !id && Object.hasOwn(G.choices, which.pick || '') ? which.pick : ''; id = guide; way = null; radios(sit, 'gd-s', G.list.map(x => [x.way, x.name]), ''); }
    const near = box.parentNode.querySelector('.tl-near'); if (near) near.firstChild.data = 'Closest pattern: ';   /* the guide says that we have no demo of this answer, and here is one */
    const now = path.join(''), row = G.list.find(x => x.way === now); sit.querySelectorAll('input').forEach(i => { i.checked = !!row && i.value === now; }); $('legend').textContent = row ? 'Try it. The situation' : 'Or start with an example'; $('.gd-try').hidden = !row;
    which.pick = row ? choice = choice || row.best : ''; if (!row) { stop(); way = null; return; } if (way === now) return;
    way = now; radios(pick, 'gd-c', Object.entries(G.choices).map(([k, t]) => [k, (row.named || {})[k] || t]), choice); $('.gd-task').textContent = row.task; scene(); }
  return draw;
};
