/* ---------- what the buttons of the visual styles do. Nothing is sent and nothing is saved ---------- */
// Brutalism: every link opens a page in the same place
(() => { const st = $('.s-bru'); if (!st) return; const pg = $('.pg', st), index = [...pg.childNodes], tabs = $$('a', st).filter(a => !pg.contains(a));
  const TEXT = { about: ['Files of a small office, 2026.', 'No cookies. No scripts to load. No design.'], contact: ['Write to archive@example.com.', 'We read mail on Fridays.'], report: ['report_q3.txt, first lines:', 'Q3 REPORT. Visitors: 1204. Files added: 17. Files lost: 0.'], notes: ['notes.txt, first lines:', '1. Buy paper. 2. Scan the old maps. 3. Fix the clock.'], photos: ['photos/ holds 3 files:', 'roof.jpg, stairs.jpg, cat.jpg'] };
  st.addEventListener('click', e => { const a = e.target.closest('a[data-page]'); if (!a) return; e.preventDefault(); const p = a.dataset.page;
    pg.replaceChildren(...(p === 'index' ? index : TEXT[p].map(t => { const x = document.createElement('p'); x.textContent = t; return x; })));
    tabs.forEach(t => { if (t.dataset.page === p) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current'); }); pg.setAttribute('role', 'region'); pg.setAttribute('aria-label', a.textContent); pg.focus({ preventScroll: true }); });
})();
// Minimalism: the link opens an empty page to write on
(() => { const st = $('.s-min'); if (!st) return; const ed = $('.ed', st), area = $('textarea', ed), n = $('.n', ed), link = $('a', st), line = $('p[role=status]', st), rest = [...st.children].filter(e => e !== ed && !e.hidden), first = line.textContent;
  const words = () => (area.value.match(/\S+/g) || []).length, count = () => words() + (words() === 1 ? ' word' : ' words'), show = open => { rest.forEach(e => { e.hidden = open; }); ed.hidden = !open; };
  area.addEventListener('input', () => { n.textContent = count(); });
  link.addEventListener('click', e => { e.preventDefault(); show(true); area.focus({ preventScroll: true }); });
  $('button', ed).addEventListener('click', () => { show(false); line.textContent = words() ? 'Your note has ' + count() + '.' : first; link.textContent = words() ? 'Keep writing →' : 'Start writing →'; link.focus({ preventScroll: true }); });
})();
// Gen Z: the button slaps one more sticker on the page, and takes it off again
(() => { const st = $('.s-genz'); if (!st) return; const b = $('.cta', st), got = $('.got', st);
  b.addEventListener('click', () => { const on = !got.textContent; got.textContent = on ? 'it’s in the bag!!' : ''; b.textContent = on ? 'PUT IT BACK' : 'SHOP THE DROP'; });
})();
// Material: the round button opens a new message, and a short bar says that it went
(() => { const st = $('.s-mat'); if (!st) return; const fab = $('.fab', st), form = $('.cmp', st), [to, text] = $$('input', form), er = $('.er', form), snk = $('.snk', st), title = $('.bar span', st), rest = $$('.chips, .item, .fab', st);
  const show = open => { rest.forEach(e => { e.hidden = open; }); form.hidden = !open; title.textContent = open ? 'New message' : 'Inbox'; er.textContent = ''; st.scrollTop = 0; (open ? to : fab).focus({ preventScroll: true }); };
  fab.addEventListener('click', () => { form.reset(); snk.textContent = ''; show(true); });
  $('.yes', form).addEventListener('click', e => { if (e.detail > 1) e.preventDefault(); });   // Send comes where the round button was: the second click of a double click must not press it
  $('.no', form).addEventListener('click', () => show(false));
  form.addEventListener('submit', e => { e.preventDefault(); const miss = [to, text].find(f => !f.value.trim()); if (miss) { er.textContent = miss === to ? 'Enter a name.' : 'Write a message.'; return miss.focus(); } const who = to.value.trim(); show(false); snk.textContent = 'Message to ' + who + ' sent'; });
})();
// Neo-brutalism: one button names a shop, the other shows the price
(() => { const st = $('.s-nb'); if (!st) return; const form = $('form', st), name = $('input', form), say = $('.say', st), sell = $('.sell', st), price = $('.alt', st);
  const open = on => { form.hidden = !on; sell.setAttribute('aria-expanded', on); };
  sell.addEventListener('click', () => { say.textContent = ''; price.textContent = 'See pricing'; open(form.hidden); if (!form.hidden) name.focus({ preventScroll: true }); });
  price.addEventListener('click', () => { const on = price.textContent === 'See pricing'; open(false); say.textContent = on ? 'Free to open. We keep 5% of each sale.' : ''; price.textContent = on ? 'Hide pricing' : 'See pricing'; });
  form.addEventListener('submit', e => { e.preventDefault(); const n = name.value.trim(); if (!n) { say.textContent = 'Give your shop a name.'; return name.focus({ preventScroll: true }); } open(false); say.textContent = n + ' is open. It has nothing to sell yet.'; form.reset(); sell.focus({ preventScroll: true }); });
})();
// Dark UI: the player changes the track, stops and goes on; there is no sound
(() => { const st = $('.s-dark'); if (!st) return; const play = $('.play', st), [back, , next] = $$('.ctl button', st), bar = $('.prog i', st), [at, end] = $$('.time span', st), rows = $$('.list span', st), say = $('.vh', st);
  const LIST = [['Midnight Drive', 198], ['Neon Rain', 176], ['Slow Tide', 242]], clock = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); let i = 0, s = 84, on = true, timer = 0;
  const draw = () => { at.textContent = clock(s); end.textContent = clock(LIST[i][1]); bar.style.width = s / LIST[i][1] * 100 + '%'; };
  const run = () => { clearInterval(timer); if (on) timer = setInterval(() => { if (!st.isConnected) return clearInterval(timer); if (++s > LIST[i][1]) return go(1); draw(); }, 1000); };
  const go = step => { i = (i + step + 3) % 3; s = 0; $('.t', st).textContent = LIST[i][0]; rows.forEach((r, k) => { const [n, l] = LIST[(i + k + 1) % 3], b = document.createElement('b'); b.textContent = clock(l); r.replaceChildren((k ? '' : 'Up next: ') + n + ' ', b); }); say.textContent = LIST[i][0]; draw(); run(); };
  play.addEventListener('click', () => { on = !on; play.textContent = on ? '❚❚' : '▶︎'; play.setAttribute('aria-label', on ? 'Pause' : 'Play'); say.textContent = on ? 'Playing' : 'Paused at ' + clock(s); run(); });
  next.addEventListener('click', () => go(1)); back.addEventListener('click', () => go(s > 3 ? 0 : -1));   // like most players: first to the start of the track, then to the one before
})();
// Aurora: the button asks for the repository, and the line says what comes next
(() => { const st = $('.s-aur'); if (!st) return; const go = $('.go', st), form = $('form', st), repo = $('input', form), line = $('p', st), first = line.textContent;
  go.addEventListener('click', () => { form.reset(); form.hidden = false; go.hidden = true; line.textContent = first; repo.focus({ preventScroll: true }); });
  form.addEventListener('submit', e => { e.preventDefault(); const r = repo.value.trim(); if (!/^[\w.-]+\/[\w.-]+$/.test(r)) { line.textContent = 'Write it as owner/name, for example acme/shop.'; return repo.focus({ preventScroll: true }); } form.hidden = true; go.hidden = false; go.textContent = 'Use another one'; line.textContent = r + ' is connected. Push to deploy it.'; go.focus({ preventScroll: true }); });
})();
// Retro: Cancel stops the copy, and the same button starts it again
(() => { const st = $('.s-retro'); if (!st) return; const pb = $('.pb', st), b = $('.btns button', st), say = $('.bd > span:last-of-type', st), title = $('.ti', st), FULL = 22; let timer = 0, going = true; say.setAttribute('role', 'status');
  const fill = n => { while (pb.children.length > n) pb.lastElementChild.remove(); while (pb.children.length < n) pb.append(document.createElement('i')); if (pb.hasAttribute('aria-valuenow')) pb.setAttribute('aria-valuenow', Math.round(n / FULL * 100)); };
  const stop = (name, text) => { clearInterval(timer); going = false; title.textContent = name; say.textContent = text; b.textContent = 'Copy again'; };
  b.addEventListener('click', () => { if (going) { fill(0); return stop('Copy stopped', 'You stopped the copy.'); }
    going = true; fill(0); title.textContent = 'Copying files…'; say.textContent = 'Copying'; b.textContent = 'Cancel'; timer = setInterval(() => { if (!st.isConnected) return clearInterval(timer); fill(pb.children.length + 1); if (pb.children.length >= FULL) stop('Copy complete', 'All files are on A:\\'); }, 250); });
})();
// Illustration: the person in the drawing posts the letter
(() => { const st = $('.s-illus'); if (!st) return; const b = $('button', st), line = $('p', st), pic = $('svg', st), first = line.textContent;
  b.addEventListener('click', () => { const sent = pic.classList.toggle('sent'); line.textContent = sent ? 'Your first letter is in the box.' : first; b.textContent = sent ? 'Take it back' : 'Try it free'; });
})();
// Neon: ENTER starts the road, EXIT stops it
(() => { const st = $('.s-neon'); if (!st) return; const b = $('button', st), say = $('.say', st);
  b.addEventListener('click', () => { const on = st.classList.toggle('in2'); b.textContent = on ? 'EXIT' : 'ENTER'; say.textContent = on ? 'The sun is down. The road is open.' : ''; });
})();
// Pixel art: the menu loads the saved game, starts a new one, or hides the coins
(() => { const st = $('.s-pix'); if (!st) return; const menu = $('.menu', st), [a, b, c] = $$('.pb', menu), hearts = $$('.ht', st), row = hearts[0].parentElement, coins = row.nextElementSibling, title = $('.ttl', st), say = $('.vh', st); let options = false, last = a;
  const names = () => { const L = options ? [coins.style.visibility ? 'SHOW COINS' : 'HIDE COINS', 'BACK'] : ['CONTINUE', 'NEW GAME', 'OPTIONS'], on = options ? a : last; [a, b, c].forEach((x, i) => { x.hidden = !L[i]; x.classList.toggle('on', x === on); x.textContent = (x === on ? '▶︎ ' : '') + (L[i] || ''); }); };
  const load = (world, lives, n) => { title.textContent = 'WORLD ' + world; hearts.forEach((h, i) => h.classList.toggle('e', i >= lives)); if (row.hasAttribute('aria-label')) row.setAttribute('aria-label', lives + ' of 3 lives'); coins.textContent = '◉ ×' + n; say.textContent = 'World ' + world + ', ' + lives + ' lives, ' + +n + ' coins'; };
  a.addEventListener('click', () => { if (options) { coins.style.visibility = coins.style.visibility ? '' : 'hidden'; say.textContent = coins.style.visibility ? 'Coins hidden' : 'Coins shown'; } else { last = a; load('1-2', 2, '042'); } names(); });
  b.addEventListener('click', () => { if (options) options = false; else { last = b; load('1-1', 3, '000'); } names(); });
  c.addEventListener('click', () => { options = true; names(); a.focus({ preventScroll: true }); });
})();
// Art Deco: choose a time, and the card keeps it
(() => { const st = $('.s-deco'); if (!st) return; const go = $('.go', st), tm = $('.tm', st), say = $('.say', st);
  go.addEventListener('click', () => { tm.hidden = false; go.hidden = true; say.textContent = 'CHOOSE A TIME FOR TONIGHT'; $('button', tm).focus({ preventScroll: true }); });
  $$('button', tm).forEach(b => b.addEventListener('click', () => { tm.hidden = true; go.hidden = false; go.textContent = 'CHANGE THE TIME'; say.textContent = 'YOUR TABLE IS AT ' + b.textContent; go.focus({ preventScroll: true }); }));
})();
// Monochrome: the bag
(() => { const st = $('.s-mono'); if (!st) return; const b = $('button', st), say = $('.say', st);
  b.addEventListener('click', () => { const on = !say.textContent; say.textContent = on ? 'One pair is in your bag.' : ''; b.textContent = on ? 'Remove' : 'Add to bag'; });
})();
