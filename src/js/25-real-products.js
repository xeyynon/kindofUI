/* ---------- "Use it in a real product": one link to a public product that uses the card's pattern, and where to look there. No account, no payment.
   The list is src/data/kui-products.html. Each entry was opened and used on its date; scripts/check-products.cjs checks that the addresses still answer.
   The line follows "Seen in" and is never inside it, because search, prompts and export read the Seen in line. The grid hides it (22-catalogue.css). ---------- */
const REAL = (() => { try { return JSON.parse($('#kui-products').textContent); } catch (_) { return {}; } })();
$$('article.demo').forEach(a => { const r = REAL[a.id]; if (!r) return;
  const p = document.createElement('p'), b = document.createElement('b'), l = document.createElement('a'), s = document.createElement('span');
  p.className = 'kx-real'; b.textContent = 'Use it in a real product:'; s.className = 'kh-sr'; s.textContent = ' (opens in a new tab)';
  l.href = r.url; l.target = '_blank'; l.rel = 'noopener noreferrer'; l.append(r.product, s); p.append(b, ' ', l, '. ' + r.look); $('.seen', a).after(p); });
