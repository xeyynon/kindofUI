/* ---------- find: the same ranking as the search on the site ----------
   The two blocks above and below come from the site's own search code. In between, this file makes the index that the site makes from its cards. */
const cards = DATA.map(p => ({ id: p.id, p })), AKA_KEYS = new Map(cards.map(a => [a, akaNames(a.id).map(akaKey)]));
const IDX = new Map(cards.map(a => { const p = a.p; return [a, [[p.full || p.title, 10], [p.card || p.text + (p.more || ''), 3], [[p.goodFor, p.watchOut, p.limits].filter(Boolean).join(' '), 2], [p.seenIn ? 'Seen in: ' + p.seenIn : p.basedOn ? 'Based on: ' + p.basedOn : '', 1], [akaNames(a.id).join(', '), 10]].map(([t, w]) => { t = norm(t); return { t, w, words: t.split(/[^a-z0-9]+/).filter(Boolean) }; })]; }));
