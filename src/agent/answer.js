/* the same answer as the page gives for these words: the line above the results, names without a demo, and the cards in order */
function answer(words) {
  const v = String(words).trim(), f = findCards(v), k = look(v, f), ids = [...f.rank.keys()].map(a => a.id), { row: names, rest } = rows(k), hit = k.hits;
  return { ids, head: ids.length ? headOf(hit, k.weak) : 'We may not have this.', sure: ids.length > 0 && !k.weak, names: names.map(e => ({ name: e.name, aka: e.aka, def: e.def, closest: e.to, line: lineOf(e), kind: e.kind })), also: rest.map(e => e.name), rest: restOf(rest), why: id => f.why(byId.get(id)) };
}
