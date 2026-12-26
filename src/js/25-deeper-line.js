/* ---------- "Use something else when" and "Make it work for everyone" on the open card. The words come from 12-deeper-notes.js; the grid hides them (22-catalogue.css). ---------- */
Object.keys(DEEPER).forEach(id => { const a = document.getElementById(id), m = $('.meta', a), after = $('.kx-holds', m) || $('.kx-pair', m) || $('.ua', m), box = document.createElement('div'); box.className = 'kx-deep';
  const part = (t, items) => { if (!items.length) return; const b = document.createElement('b'), u = document.createElement('ul'); b.id = 'kx-' + (box.children.length ? 'e' : 'u') + '-' + id; b.textContent = t; u.setAttribute('aria-labelledby', b.id); items.forEach(x => { const li = document.createElement('li'); li.append(...x); u.append(li); }); box.append(b, u); };
  part('Use something else when', useInstead(id).map(x => { const l = document.createElement('a'); l.href = '#' + x.pattern; l.textContent = x.title; return [x.when + ': ', l]; }));
  part('Make it work for everyone', forEveryone(id).map(x => [x])); after.after(box); });
/* in the open card a link opens the other card in the same place, like Next; Close then goes back to the grid */
if (CAT) detail.addEventListener('click', e => { const l = e.target.closest('.kx-deep a, .kx-wrong a[href^="#"]'); if (!l || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; e.preventDefault();
  const a = document.getElementById(l.getAttribute('href').slice(1)); openCard(a); const h = $('h3', a); h.tabIndex = -1; h.focus({ preventScroll: true }); });
