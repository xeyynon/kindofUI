/* What people can do in a demo that stands still on its card. Only the guides use it: scripts/guide-pages.cjs adds it to the code of the card.
   only: the start of the sentence "... only on this page". html(h): the code of the card with the added parts. css, js: added after the code of the card. */
const BAR = `
.bar3, .bar3 * { box-sizing: border-box; }
.bar3 { padding: 12px 16px 14px; border-top: 1px solid #dfe3ea; background: #fff; color: #1f2430; font: 13px/1.45 system-ui, sans-serif; display: grid; gap: 8px; }
.bar3 div { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.bar3 b { font-weight: 600; margin-right: 4px; }
.bar3 button { min-height: 36px; padding: 6px 12px; border: 1px solid #767d8a; border-radius: 6px; background: #fff; color: #1f2430; font: inherit; cursor: pointer; }
.bar3 button:hover { background: #f3f4f7; }
.bar3 button[aria-pressed="true"] { background: #1f2430; border-color: #1f2430; color: #fff; }
.bar3 button:focus-visible { outline: 2px solid #3557e0; outline-offset: 2px; }
.bar3 p { margin: 0; min-height: 38px; }
`;
const bar = (title, names, say, group = true) => `
<div class="bar3"><div role="group" aria-label="${title}"><b>${title}</b>${names.map((n, i) => `<button type="button"${group ? ` aria-pressed="${group !== 'none' && !i}"` : ''}>${n}</button>`).join('')}</div><p role="status">${say}</p></div>`;
/* bs: the buttons, say: the line under them, one(b): marks one button as the active one, keys(e, name): for a part that scrolls */
const USE = `
(() => {
  const all = s => [...document.querySelectorAll(s)], bs = all('.bar3 button'), say = document.querySelector('.bar3 p'), one = b => bs.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  // a part that scrolls on a phone also scrolls with the arrow keys
  const keys = (e, name) => { if (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1) { e.tabIndex = 0; e.setAttribute('role', 'region'); e.setAttribute('aria-label', name); } };`;
const swap = (h, a, b) => { if (!h.includes(a)) throw new Error('src/guides/act: the card no longer holds ' + a); return h.replace(a, b); };

module.exports = {
  cards: { only: 'The sort buttons are', html: h => h + bar('Sort by', ['Our order', 'Price', 'Rating'], 'All the cards have the same size, so people can compare them.'), css: BAR, js: USE + `
  keys(document.querySelector('.wf'), 'Places to stay');
  const grid = document.querySelector('.s-cards'), cs = all('.s-cards .cd'), num = (c, s) => +c.querySelector(s).textContent.replace(/[^0-9.]/g, '');
  const by = [() => 0, (a, b) => num(a, '.pr') - num(b, '.pr'), (a, b) => num(b, '.tx span') - num(a, '.tx span')];
  const words = ['All the cards have the same size, so people can compare them.', 'The cheapest place is first. Read from left to right.', 'The best rating is first. Read from left to right.'];
  bs.forEach((b, i) => b.addEventListener('click', () => { one(b); [...cs].sort(by[i]).forEach(c => grid.append(c)); say.textContent = words[i]; }));
})();` },
  masonry: { only: 'The button "Show the order" is', html: h => h + bar('Order', ['Show the order'], 'Which picture comes second? Look, then press the button.', 'none'), css: BAR + `
.s-mason .w div { position: relative; }
.s-mason .w div[data-n]::after { content: attr(data-n); position: absolute; left: 6px; top: 6px; min-width: 24px; padding: 2px 6px; border-radius: 4px; background: #1f2430; color: #fff; font: 600 12px/1.5 system-ui, sans-serif; text-align: center; }
`, js: USE + `
  const ps = all('.s-mason .w div'), b = bs[0];
  b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); ps.forEach((p, i) => on ? p.setAttribute('data-n', i + 1) : p.removeAttribute('data-n'));
    say.textContent = on ? 'The order goes down each column, not from left to right. People do not see which picture is next.' : 'Which picture comes second? Look, then press the button.'; });
})();` },
  bento: { only: 'The buttons for the main tile are', html: h => h + bar('Main tile', ['Camera', 'Battery', 'Chip'], 'The largest tile holds the main message.'), css: BAR, js: USE + `
  const ts = all('.s-bento > div'), at = ['1 / 1 / 3 / 3', '1 / 3 / 2 / 4', '1 / 4 / 2 / 5', '2 / 3 / 3 / 5', '3 / 1 / 4 / 2', '3 / 2 / 4 / 4', '3 / 4 / 4 / 5'], names = ['camera', 'battery', 'chip'];
  bs.forEach((b, i) => b.addEventListener('click', () => { one(b); ts.forEach((t, k) => { t.style.gridArea = at[k === 0 ? i : k === i ? 0 : k]; t.style.fontSize = ''; const g = t.querySelector('big'); if (g) g.style.fontSize = k < 3 && i ? (k === i ? '30px' : '13px') : ''; });
    say.textContent = 'Now the page is about the ' + names[i] + '. The size says what is important.'; }));
})();` },
  crumbs: { only: 'The pages behind the breadcrumbs are', html: h => swap(h, '<div class="chev">', '<ul class="lv" aria-label="On this page" hidden></ul>\n    <div class="chev">'), css: `
.s-crumb .lv { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
.s-crumb .lv[hidden] { display: none; }
.s-crumb .lv button { min-height: 36px; padding: 6px 12px; border: 1px solid #767d8a; border-radius: 6px; background: #fff; color: #1f2430; font-size: 13px; }
.s-crumb .lv button:hover { background: #f3f4f7; }
.s-crumb nav span:focus { outline: none; }
.s-crumb :focus-visible { outline: 2px solid #3557e0; outline-offset: 2px; }
`, js: `
(() => {
  const nav = document.querySelector('.s-crumb nav'), h = document.querySelector('.s-crumb h5'), list = document.querySelector('.s-crumb .lv');
  const inside = { Home: ['Electronics', 'Kitchen'], Electronics: ['Laptops', 'Headphones'], Laptops: ['ThinkPad X1 Carbon', 'ThinkPad T14'], Kitchen: ['Kettles', 'Pans'] };
  let way = ['Home', 'Electronics', 'Laptops', 'ThinkPad X1 Carbon'];
  function draw() {
    nav.replaceChildren(...way.flatMap((w, i) => { const last = i === way.length - 1, e = document.createElement(last ? 'span' : 'a'); e.textContent = w; if (last) { e.setAttribute('aria-current', 'page'); e.setAttribute('tabindex', '-1'); } else e.setAttribute('href', '#level'); return i ? ['/', e] : [e]; }));
    const next = inside[way[way.length - 1]] || []; h.textContent = way[way.length - 1]; list.hidden = !next.length;
    list.replaceChildren(...next.map(n => { const l = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.textContent = n; b.addEventListener('click', () => go([...way, n])); l.append(b); return l; }));
  }
  const go = w => { way = w; draw(); nav.lastElementChild.focus({ preventScroll: true }); };
  nav.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); go(way.slice(0, [...nav.querySelectorAll('a')].indexOf(a) + 1)); });
})();` },
  ia: { only: 'The buttons that find a page are', html: h => h + bar('Find a page', ['Returns', 'Wishlist', 'Kids'], 'Press a page to see the way to it.', 'none'), css: BAR + `
.s-ia .way { outline: 2px solid #3557e0; outline-offset: 2px; }
.s-ia .lf.way { background: #dbe4ff; font-weight: 600; }
`, js: USE + `
  bs.forEach(b => b.addEventListener('click', () => { one(b); all('.s-ia .way').forEach(x => x.classList.remove('way')); const leaf = all('.s-ia .lf').find(x => x.textContent === b.textContent), top = leaf.parentNode.querySelector('.nd');
    [document.querySelector('.s-ia .r'), top, leaf].forEach(x => x.classList.add('way')); say.textContent = 'Home, then ' + top.textContent + ', then ' + leaf.textContent + '. The plan gives this page one place.'; }));
})();` },
  atomic: { only: 'The buttons that change the atom are', html: h => h + bar('Change the atom', ['Blue', 'Green', 'Black'], 'The same button is in the atom, the molecule and the organism.'), css: BAR, js: USE + `
  keys(document.querySelector('.s-atom'), 'From the atom to the page');
  const colors = ['#3557e0', '#15803d', '#1f2430'], round = ['4px', '10px', '0'], bar = all('.s-atom figure')[4].querySelector('.fr div');
  bs.forEach((b, i) => b.addEventListener('click', () => { one(b); const btn = all('.s-atom .btn'); btn.forEach(x => { x.style.background = colors[i]; x.style.borderRadius = round[i]; }); bar.style.background = colors[i];
    say.textContent = 'You changed one atom. It changed in ' + btn.length + ' parts, and the page has the new color.'; }));
})();` },
  designsystem: { only: 'The rules of the buttons are', html: h => h + `\n<div class="bar3"><p role="status">Press one of the four buttons to read its rule.</p></div>`, css: BAR + `
.s-ds .btns button[aria-pressed="true"] { outline: 2px solid #1f2430; outline-offset: 2px; }
`, js: USE + `
  const rules = ['Primary: for the main action. Use it one time on each screen.', 'Secondary: for the other actions next to the main one.', 'Ghost: for actions that people need rarely, such as Cancel.', 'Danger: for an action that deletes something. Ask before it runs.'], four = all('.s-ds .btns button');
  four.forEach((b, i) => { b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => { four.forEach(x => x.setAttribute('aria-pressed', String(x === b))); say.textContent = rules[i]; }); });
})();` },
  persona: { only: 'The questions about Riya are', html: h => h + bar('Ask about Riya', ['A weekly PDF?', 'One list of deadlines?', 'A form with 5 steps?'], 'Press an idea. The persona gives the answer.', 'none'), css: BAR + `
.s-pers .why3 { background: #fff3bf; }
`, js: USE + `
  const li = all('.s-pers li'), at = [li[2], li[0], document.querySelector('.s-pers em')], words = ['No. Riya has too many apps and files for one task.', 'Yes. This is her first goal.', 'No. She stops after two taps.'];
  bs.forEach((b, i) => b.addEventListener('click', () => { one(b); at.forEach((x, k) => x.classList.toggle('why3', k === i)); say.textContent = words[i] + ' The line with a color says it.'; }));
})();` },
  journey: { only: 'The buttons for the stages are', html: h => h + bar('Look at a stage', ['Discover', 'Sign up', 'First use', 'Pay', 'Renew'], 'Press a stage to read what happens there.', 'none'), css: BAR + `
.s-jm .g5 > .here3, .s-jm .dt2.here3 { outline: 2px solid #1f2430; outline-offset: 1px; }
`, js: USE + `
  keys(document.querySelector('.s-jm'), 'The journey, stage by stage');
  const g = [...document.querySelector('.s-jm .g5').children], feel = all('.s-jm .dt2'), rows = [0, 6, 14, 20].map(i => g.slice(i + 1, i + 6)), heads = rows[0];
  bs.forEach((b, i) => b.addEventListener('click', () => { one(b); rows.forEach(r => r.forEach((x, k) => x.classList.toggle('here3', k === i && x.textContent.trim() !== ''))); feel.forEach((x, k) => x.classList.toggle('here3', k === i));
    const t = k => rows[k][i].textContent, pain = t(2), idea = t(3); say.textContent = heads[i].textContent + ': the person ' + t(1).charAt(0).toLowerCase() + t(1).slice(1) + ' and feels ' + feel[i].textContent.toLowerCase() + '.' + (pain ? ' Problem: ' + pain.toLowerCase() + '. Idea: ' + idea.toLowerCase() + '.' : ' No problem here.'); }));
})();` },
  timeline: { only: 'The two buttons are', html: h => h + bar('Order', ['Newest first', 'The parcel arrives'], 'Each event has its time. People cannot move the parcel, they can only look.', false), css: BAR, js: USE + `
  const ol = document.querySelector('.s-tl ol'), last = ol.lastElementChild, cur = document.querySelector('.s-tl .cur'); bs[0].setAttribute('aria-pressed', 'false');
  bs[0].addEventListener('click', () => { const on = bs[0].getAttribute('aria-pressed') !== 'true'; bs[0].setAttribute('aria-pressed', String(on)); [...ol.children].reverse().forEach(l => ol.append(l)); say.textContent = on ? 'The last event is on top. This is good for a long list.' : 'The first event is on top.'; });
  bs[1].addEventListener('click', () => { const here = last.className === 'done'; last.className = here ? '' : 'done'; cur.className = here ? 'cur' : 'done'; last.querySelector('span').textContent = here ? 'Expected by 7 PM' : 'Today, 4:48 PM'; bs[1].textContent = here ? 'The parcel arrives' : 'Go back in time';
    say.textContent = here ? 'The parcel is on its way again.' : 'The system added a time. Nobody pressed "Next" in the timeline.'; });
})();` },
  sidebar: { only: 'The other channels are', html: h => swap(h.replace(/<span( class="on")?>([^<]*)<\/span>(?=[^]*<div class="mn">)/g, (m, on, t) => `<button type="button"${on || ''}>${t}</button>`), '<div class="mn">', '<div class="mn" role="region" aria-label="Messages">'), css: `
.s-side .sb button { border: 0; background: none; color: inherit; font: inherit; text-align: left; padding: 3px 6px; border-radius: 4px; }
.s-side .sb button:hover { background: rgba(255,255,255,.12); }
.s-side .sb button.on { background: #1164a3; color: #fff; }
.s-side .sb button:focus-visible { outline: 2px solid #fff; }
`, js: `
(() => {
  const bs = [...document.querySelectorAll('.s-side .sb button')], mn = document.querySelector('.s-side .mn'), head = mn.querySelector('b'), msgs = [...mn.querySelectorAll('.msg')], own = msgs.map(m => m.lastElementChild.lastChild.textContent);
  const text = { Threads: ['I answered in the thread', 'Thank you, that helps'], Mentions: ['Can you look at this today?', 'You are on the list for Monday'], '# general': ['The office is closed on Friday', 'Lunch is at 1 PM'], '# design': own, '# launch': ['The date is 14 March', 'The page is ready for review'], Kavya: ['Do you have five minutes?', 'I sent you the file'], Dev: ['The build is done', 'I will be back at 3 PM'] };
  const mark = b => bs.forEach(x => { x.className = x === b ? 'on' : ''; if (x === b) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); }); mark(bs.find(b => b.className === 'on'));
  bs.forEach(b => b.addEventListener('click', () => { mark(b); head.textContent = b.textContent; msgs.forEach((m, i) => { m.lastElementChild.lastChild.textContent = text[b.textContent][i]; }); }));
})();` },
  empty: { only: 'The things that happen after a click are', html: h => h, css: `
.s-empty .ms { margin: 0; padding: 0; width: 100%; list-style: none; text-align: left; }
.s-empty .ms li { padding: 8px 0; border-bottom: 1px solid #eef0f3; }
.s-empty .pj { position: absolute; left: 18px; right: 18px; top: 72px; margin: 0; padding: 10px; border: 1px solid #dfe3ea; border-radius: 6px; background: #fff; }
.s-empty :focus-visible { outline: 2px solid #1f2430; outline-offset: 2px; }
`, js: `
(() => {
  const e = document.querySelector('.s-empty .e'), svg = e.querySelector('svg'), b = e.querySelector('b'), text = e.querySelector('span'), go = e.querySelector('button'), was = [b.textContent, text.textContent, go.textContent], ms = document.createElement('ul');
  ms.className = 'ms'; ['Asha: Where is my order?', 'Ravi: Thank you for the quick help'].forEach(t => { const l = document.createElement('li'); l.textContent = t; ms.append(l); });
  let full = false; go.addEventListener('click', () => { full = !full; b.textContent = full ? '2 messages' : was[0]; text.textContent = full ? 'The space has content now, so the help text is gone.' : was[1]; go.textContent = full ? 'Make it empty again' : was[2]; if (full) { svg.remove(); go.before(ms); } else { ms.remove(); e.prepend(svg); } });
  const o = document.querySelector('.s-empty .o'), make = o.querySelector('.tgt'), tip = o.querySelector('.tip'), dots = [...o.querySelectorAll('.dots i')], next = tip.querySelector('button'), pj = document.createElement('p'); let k = 0, n = 0; pj.className = 'pj';
  const steps = [['Create your first project', 'Projects keep tasks, files and people together.'], ['Add a task', 'A task has one owner and one date.'], ['Ask your team to join', 'They see the same project.']];
  const close = () => { tip.hidden = true; tip.style.display = 'none'; make.style.boxShadow = 'none'; };
  next.addEventListener('click', () => { if (++k === 3) { close(); make.focus(); return; } dots.forEach((d, i) => { d.className = i === k ? 'on' : ''; }); tip.querySelector('b').textContent = steps[k][0]; tip.querySelector('b + span').textContent = steps[k][1]; next.textContent = k === 2 ? 'Done' : 'Next'; });
  make.addEventListener('click', () => { close(); n++; pj.textContent = 'Project ' + n + (n > 1 ? ' and ' + (n - 1) + ' more' : '') + '. No tasks yet.'; o.append(pj); });
})();` },
  errors: { only: 'The things that happen after a click are', html: h => h, css: `
.s-err .fb2.ok3 > svg { display: none; }
.s-err :focus-visible { outline: 2px solid #0969da; outline-offset: 2px; }
`, js: `
(() => {
  const nf = document.querySelector('.s-err .nf'), [big, line, home] = nf.children, box = document.querySelector('.s-err .fb2'), b = box.querySelector('b'), text = box.querySelector('span'), [again, upi] = box.querySelectorAll('.lk'), card = document.querySelector('.s-err input'), msg = document.querySelector('.s-err .m'), was = text.textContent;
  let lost = true, paid = false, tries = 1;
  home.addEventListener('click', () => { lost = !lost; big.textContent = lost ? '404' : 'Home'; line.textContent = lost ? 'This page could not be found.' : 'You are on the home page now.'; home.textContent = lost ? 'Back to home' : 'Open the lost page again'; });
  again.addEventListener('click', () => { tries++; text.textContent = 'Your bank declined it again (' + tries + ' times). Use another way to pay.'; });
  upi.addEventListener('click', () => { paid = !paid; box.classList.toggle('ok3', paid); b.textContent = paid ? 'Paid with UPI' : 'Card declined'; text.textContent = paid ? 'We sent the receipt to your email.' : was; again.hidden = paid; again.style.display = paid ? 'none' : ''; upi.textContent = paid ? 'Show the error again' : 'Use UPI'; tries = 1; });
  card.addEventListener('input', () => { const ok = card.value.replace(/\\D/g, '').length === 16; card.setAttribute('aria-invalid', String(!ok)); msg.style.visibility = ok ? 'hidden' : ''; card.style.borderColor = ok ? '#767d8a' : ''; card.style.boxShadow = ok ? 'none' : ''; });
})();` }
};
