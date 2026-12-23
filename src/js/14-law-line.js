/* The "Does it hold?" line on the UX law cards, under Good for and Watch out. The words come from 12-law-evidence.js. */
Object.keys(HOLDS).forEach(id => { const a = document.getElementById(id), m = a && a.querySelector('.meta .ua'); if (!m) return; const h = holdsFor(id), p = document.createElement('p'), add = (tag, t) => { const e = document.createElement(tag); e.textContent = t; p.append(e); return e; };
  p.className = 'kx-holds'; add('b', 'Does it hold?'); p.append(' '); add('b', h.verdict + '.'); p.append(' ' + h.study + ' '); if (!(UA[id] || [])[2]) { add('b', 'Limit:'); p.append(' ' + h.limit + ' '); }
  const l = add('a', h.doi.replace('https://', '')); l.href = h.doi; l.rel = 'noopener'; m.after(p); });
