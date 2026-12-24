/* ---------- Names with no demo, in the search. The cards keep the order of findCards (14-search-filter.js). This part adds the names list (25-names-list.js),
   ranks cards and names together by their words (BM25), and says honestly how good the answer is:
   "This is it" only for an exact name or other name, "Closest matches" for all else, "We may not have this" when little or nothing fits. ---------- */
(() => {
  const SITE = 'https://kindofui.vercel.app', el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x) n.textContent = x; return n; };
  /* ranking: start (see 14-search-filter.js) */
  const every = NAME_LIST.trim().split(/\r?\n/).filter(l => l && l[0] !== '#').map(l => { const [name, aka, to, def, say] = l.split('|'); return { name, aka: aka ? aka.split(', ') : [], to, def, say }; });
  /* one key for a name: small letters, no punctuation, singular, without "a" and "the", "colour" as "color" */
  const keyOf = t => norm(String(t).replace(/['\u2019]/g, '')).replace(/colour/g, 'color').split(/[^a-z0-9]+/).filter(w => w && w !== 'the' && w !== 'a').map(w => w.length < 4 ? w : w.replace(/(ss|x|ch|sh)es$/, '$1').replace(/ies$/, 'y').replace(/([^su])s$/, '$1').replace(/^menus$/, 'menu')).join('');
  /* ranking: end */
  const cards = $$('article.demo'), byId = new Map(cards.map(a => [a.id, a])), title = a => $('h3', a).firstChild.textContent.trim();
  /* ranking: start */
  /* a name that has a card of its own is not a "name with no demo": the entry is left out, and the card gets all its names */
  const own = new Map(); cards.forEach(a => own.set(keyOf(title(a)), a)); cards.forEach(a => akaNames(a.id).forEach(n => own.has(keyOf(n)) || own.set(keyOf(n), a)));
  const cardOf = e => { if (e.name === 'Task list') return; /* a form's list of tasks, not the card for an AI plan */ const n = [e.name, ...e.aka].find(n => own.has(keyOf(n))); return n && own.get(keyOf(n)); };
  const list = every.filter(e => !cardOf(e)), carded = every.filter(cardOf);
  const extra = new Map(CARD_NAMES.trim().split(/\r?\n/).map(l => { const [id, n] = l.split('|'); return [id, n.split(', ')]; }));
  carded.forEach(e => { const id = cardOf(e).id; extra.set(id, [...new Set([...(extra.get(id) || []), e.name, ...e.aka])]); });
  /* the names of a card: its whole title, each part of the title, "Also called", and the other names in CARD_NAMES */
  const parts = t => [t, t.replace(/\s*\(.*/, ''), ...t.replace(/[()]/g, '/').split(/\s*\/\s*|\s+(?:&|vs)\s+/)];
  const exact = new Map(), put = (n, x) => { const k = keyOf(n); if (!k) return; const s = exact.get(k) || exact.set(k, new Set()).get(k); s.add(x); };
  list.forEach(e => [e.name, ...e.aka].forEach(n => put(n, e)));
  extra.forEach((ns, id) => ns.forEach(n => byId.has(id) && put(n, byId.get(id))));
  cards.forEach(a => [...parts(title(a)), ...akaNames(a.id)].forEach(n => put(n, a)));

  /* BM25 over cards and names. A name counts three times, a sentence and the everyday phrases once. */
  let ix = null;
  const words = t => toks(t).filter(w => !FILL.has(w)).map(stem);
  function index() { if (ix) return ix; const docs = [], post = new Map(); let sum = 0;
    const add = (it, strong, plain) => { const tf = new Map(); let n = 0; const put = (t, k) => words(t).forEach(w => { tf.set(w, (tf.get(w) || 0) + k); n += k; }); put(strong, 3); put(plain, 1); const i = docs.push({ it, n }) - 1; sum += n; tf.forEach((f, w) => (post.get(w) || post.set(w, []).get(w)).push([i, f])); };
    cards.forEach(a => add(a, [title(a), ...akaNames(a.id), ...(extra.get(a.id) || [])].join(' '), IDX.get(a)[1].t + ' ' + (SAY[a.id] || '').replace(/\|/g, ' ')));
    list.forEach(e => add(e, [e.name, ...e.aka].join(' '), e.def + ' ' + e.say));
    return ix = { docs, post, avg: sum / docs.length, vocab: [...post.keys()] }; }
  function rank(v) { const { docs, post, avg, vocab } = index(), q = [...new Set(words(v))].filter(w => w.length > 1 || /\d/.test(w)), score = new Map(), cov = new Map(); let mass = 0;
    q.forEach(w => { /* the same word; if we do not know it, a longer word that it starts, or one wrong letter */
      let hit = post.has(w) ? [w] : [], k = 1;
      if (!hit.length && w.length >= 3) { hit = vocab.filter(x => x.startsWith(w)); k = .7; }
      if (!hit.length && w.length >= 5) { hit = vocab.filter(x => x.length >= 4 && near(x, w)); k = .6; }
      const best = new Map(); hit.forEach(x => post.get(x).forEach(([i, f]) => best.set(i, Math.max(best.get(i) || 0, f))));
      const idf = Math.log(1 + (docs.length - best.size + .5) / (best.size + .5)); mass += idf;
      best.forEach((f, i) => { score.set(i, (score.get(i) || 0) + k * idf * f * 2.2 / (f + 1.2 * (.25 + .75 * docs[i].n / avg))); cov.set(i, (cov.get(i) || 0) + k * idf); }); });
    return [...score].sort((a, b) => b[1] - a[1] || a[0] - b[0]).map(([i, s]) => ({ it: docs[i].it, s, cov: cov.get(i) / mass })); }

  /* what the search knows about the words v: { same: exact names, own: exact cards, names: other names worth a look, weak,
     lead: a name has most of the words and twice the score of every card, or no card fits. Only then does it stand above the cards; if not, one short line gives the names } */
  let last = null;
  function look(v, f) { if (last && last.v === v && last.f === f) return last;
    const hits = [...(exact.get(keyOf(v)) || [])], same = hits.filter(x => !x.nodeType), own = hits.filter(x => x.nodeType), r = rank(v), top = r[0];
    const card = r.find(x => x.it.nodeType), names = same.length ? [] : r.filter(x => !x.it.nodeType && x.s >= top.s * .5 && x.cov >= .3).slice(0, 3);
    return last = { v, f, same, own, names: names.map(x => x.it), lead: !own.length && !!names.length && !top.it.nodeType && (!f.found || top.cov >= .75 && (!card || top.s > card.s * 2)), weak: !hits.length && !f.sure && !(top && top.cov >= .6) }; }
  /* the card with that exact name comes first; so does the closest card of a name with no demo, which also makes sure that there is something to see */
  const plain = findCards;
  findCards = function (v, pool) { const f = plain(v, pool); if (f.named) return f; f.named = true; f.found = f.rank.size; if (pool) return f;
    const k = look(v, f), first = [...(k.own.length ? k.own : k.same.map(e => byId.get(e.to)))], order = [...f.rank.keys()];
    if (!first.length && !order.length) k.names.forEach(e => first.push(byId.get(e.to)));
    if (first.length) { const all = [...new Set([...first, ...order])]; f.rank = new Map(all.map((a, i) => [a, i + 1])); }
    return f; };
  /* the line above the results; hit: the cards and names that have exactly these words as a name */
  const both = a => a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const headOf = (hit, weak) => hit.length === 1 ? 'This is it' + (hit[0].nodeType ? ': ' + title(hit[0]) : '') : hit.length ? 'More than one thing has this name: ' + both(hit.map(x => x.nodeType ? title(x) : x.name)) : weak ? 'We may not have this. These are the closest.' : 'Closest matches';
  /* ranking: end */

  /* the page: the names stand above the cards in a block of their own, never in the grid */
  const box = el('div', 'kx-names'); box.hidden = true; fHead.after(box);
  const ask = el('div', 'kx-ask'); const askB = el('button', 'actbtn', 'Ask your AI'); askB.type = 'button'; ask.append(askB, el('span', '', 'Copies your words, short rules and the address of our names list. It sends nothing.'));
  const row = e => { const d = el('div', 'kx-name'), p = el('p', 'kx-to', 'We have no demo of this. Closest: '), b = el('button', '', title(byId.get(e.to))); b.type = 'button'; b.dataset.to = e.to; p.append(b);
    d.append(el('h3', '', e.name), el('p', '', e.def)); if (e.aka.length) d.append(el('p', 'kx-aka2', 'Also called: ' + e.aka.join(', '))); d.append(p); return d; };
  const norT = $('#nores-t');
  function paint() { const v = qi.value.trim(); box.hidden = true; ask.remove(); if (!v) return;
    if (filt === 'saved') { /* only the saved cards: no names, and no claim that is too strong */
      if (!fHead.hidden) { fHead.textContent = 'Closest matches in your saved cards'; res.textContent = res.textContent.replace(/\. (Best|Not sure\. Closest): /, '. Closest: '); } return; }
    const f = findCards(v), k = look(v, f), shown = !fHead.hidden, all = filt === 'all';
    if (!shown && !all) { if (nores.hidden) return; const n = k.same.length + k.names.length; if (n && $('#nores-all').hidden) { norT.textContent = 'Nothing in this section matches. The names list has a match.'; $('#nores-all').hidden = false; } return; }
    const names = all ? [...k.same, ...(k.lead ? k.names : [])] : [], hit = [...names.filter(e => k.same.includes(e)), ...k.own.filter(a => !a.hidden)];
    if (shown) fHead.textContent = headOf(hit, k.weak);
    if (!shown) norT.innerHTML = 'We may not have this. Try other words, ask your AI, or read <a href="/names/">the list of names</a>.';
    box.replaceChildren(...names.map(row));
    if (all && !k.lead && k.names.length && shown) { const p = el('p', 'kx-more', 'Names with no demo: '); k.names.forEach((e, i) => { const b = el('button', '', e.name); b.type = 'button'; b.dataset.q = e.name; p.append(i ? ', ' : '', b); }); box.append(p); }
    if (!hit.length) { if (shown) box.append(ask); else nores.append(ask); }
    if (names.length && shown) box.append(el('h2', 'kx-sub', k.same.length && !k.own.length ? 'Closest cards' : 'Cards with a demo'));
    box.hidden = !box.childNodes.length;
    const says = shown ? fHead.textContent + (names.length ? '. Name with no demo: ' + both(names.map(e => e.name)) : '') : norT.textContent;
    res.textContent = res.textContent.replace(/\. (Best|Not sure\. Closest): /, '. Cards: ').replace(/^([^.]*)/, '$1. ' + says.replace(/\.$/, '')); }
  const before = applyFilter; applyFilter = function () { before(); paint(); };

  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.q) { qi.value = b.dataset.q; qi.dispatchEvent(new Event('input', { bubbles: true })); qi.focus(); }
    if (b.dataset.to) { const a = byId.get(b.dataset.to); if (!CAT) { location.hash = a.id; return; }
      detail.addEventListener('close', () => setTimeout(() => { const x = $(`[data-to="${a.id}"]`, box); if (x) x.focus({ preventScroll: true }); }), { once: true }); openCard(a, 'push'); } });
  const askText = v => `I am looking for the name of a part of a user interface.\nMy words: "${v}"\n\nRead this list first: ${SITE}/p/names.md\nThen answer with these rules:\n1. Give the one name from the list that fits my words best. Say why in one sentence.\n2. Give up to two other names if they could also fit.\n3. For each name, give the link from the list to the demo, or to the closest demo.\n4. If no name in the list fits, say so. Then give the usual name if you know it, and say that it is not from the list.\n5. If my words fit many things, ask me one short question.`;
  askB.addEventListener('click', () => { const t = askText(qi.value.trim()), done = x => { askB.textContent = x; announce(x); setTimeout(() => { askB.textContent = 'Ask your AI'; }, 2500); };
    const ok = 'Copied. Paste it in your AI chat', no = 'Copy failed'; try { navigator.clipboard.writeText(t).then(() => done(ok), () => done(no)); } catch (_) { done(no); } });
  /* the word index is made when a person goes to the search field, so the first letters are not slow */
  qi.addEventListener('focus', () => setTimeout(() => { index(); finderIndex(); }), { once: true });
  if (qi.value.trim()) applyFilter();
})();
