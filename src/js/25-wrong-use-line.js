/* ---------- "When not to use it" on the open card. The words come from 12-wrong-use.js; the grid hides them (23-wrong-use.css) ---------- */
Object.keys(WRONG_USE).forEach(id => { const a = document.getElementById(id), box = document.createElement('div'), b = document.createElement('b'), u = document.createElement('ul'); box.className = 'kx-wrong'; b.id = 'kx-w-' + id; b.textContent = 'When not to use it'; u.setAttribute('aria-labelledby', b.id);
  wrongUse(id).forEach(x => { const li = document.createElement('li'), s = document.createElement('strong'), to = document.createElement('a'); s.textContent = (x.part ? x.part + ': ' : '') + x.when + '.'; to.href = '#' + x.pattern; to.textContent = x.title; li.append(s, ' ' + x.goesWrong + ' Use instead: ', to, '.');
    /* the page of the pattern shows it. A copy of this page on a disk has no such page */
    if (/^http/.test(location.protocol)) { const see = document.createElement('a'); see.href = x.seeIt; see.textContent = 'See it happen'; see.setAttribute('aria-label', 'See it happen: ' + x.when); li.append(' ', see); } u.append(li); });
  box.append(b, u); $('.kx-deep', a).before(box); });
