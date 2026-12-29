/* ---------- Names with no demo, in the search. The cards keep the order of findCards (14-search-filter.js). This part adds the names list (25-names-list.js),
   ranks cards and names together by their words (BM25 and the best single phrase), puts that order on the page, and says honestly how good the answer is:
   "This is it" only for an exact name or other name, "Closest matches" for all else, "We may not have this" when little or nothing fits. ---------- */
(() => {
  const SITE = 'https://kindofui.suryapratik.dev', el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x) n.textContent = x; return n; };
  /* ranking: start (see 14-search-filter.js) */
  /* kind: "part" of the card "to", "state", or nothing. seen: the demo of that card shows the state */
  let kind = ''; const every = NAME_LIST.trim().split(/\r?\n/).flatMap(l => { if (!l) return []; if (l[0] === '#') { kind = /^# Parts/.test(l) ? 'part' : /^# States$/.test(l) ? 'state' : ''; return []; }
    const [name, aka, to, def, say] = l.split('|'); return [{ name, aka: aka ? aka.split(', ') : [], to: to.replace('=', ''), seen: to[0] === '=', kind, def, say }]; });
  const lineOf = e => e.kind === 'part' ? 'Part of: ' : e.seen ? 'The demo that shows it: ' : 'We have no demo of this. Closest: ';
  /* one key for a name: small letters, no punctuation, singular, "colour" as "color". No word is left out: "N/A" is not "N" */
  const keyOf = t => norm(String(t).replace(/['\u2019]/g, '')).replace(/colour/g, 'color').split(/[^a-z0-9]+/).filter(Boolean).map(w => w.length < 4 ? w : w.replace(/^axes$/, 'axis').replace(/(canvas|tus|cus|ss|x|ch|sh)es$/, '$1').replace(/zzes$/, 'z').replace(/ies?$/, 'y').replace(/([^su])s$/, '$1').replace(/menus$/, 'menu')).join('');
  const joinOf = t => keyOf(norm(t).replace(/[^a-z0-9]+/g, ''));
  /* ranking: end */
  const cards = $$('article.demo'), byId = new Map(cards.map(a => [a.id, a])), title = a => $('h3', a).firstChild.textContent.trim();
  /* ranking: start */
  /* a name that has a card of its own is not a "name with no demo": the entry is left out, and the card gets all its names */
  const own = new Map(); cards.forEach(a => own.set(keyOf(title(a)), a)); cards.forEach(a => [...(Object.keys(AKA[a.id] || {}).length > 1 ? Object.keys(AKA[a.id]) : []), ...akaNames(a.id)].forEach(n => own.has(keyOf(n)) || own.set(keyOf(n), a)));
  const cardOf = e => { if (e.name === 'Task list') return; /* a form's list of tasks, not the card for an AI plan */ const n = [e.name, ...e.aka].find(n => own.has(keyOf(n))); return n && own.get(keyOf(n)); };
  const list = every.filter(e => !cardOf(e)), carded = every.filter(cardOf);
  const extra = new Map(CARD_NAMES.trim().split(/\r?\n/).map(l => { const [id, n] = l.split('|'); return [id, n.split(', ')]; }));
  carded.forEach(e => { const id = cardOf(e).id; extra.set(id, [...new Set([...(extra.get(id) || []), e.name, ...e.aka])]); });
  /* the names of a card: its whole title, each part of the title, "Also called", and the other names in CARD_NAMES */
  const parts = t => [t, t.replace(/\s*\(.*/, ''), ...t.replace(/[()]/g, ' / ').split(/\s+\/\s+|\s+(?:&|vs)\s+/).map(x => x.trim())];
  /* and the title without a word that only says what sort of thing it is: "Holy grail layout" is also "Holy grail", "Sortable data table" is also "Data table".
     Not when that short name already belongs to something else */
  const SORT_AFTER = /\s+(layout|grid|board|scrolling|effect|law|rule|threshold)$/i, SORT_BEFORE = /^(sortable|top|bottom)\s+/i;
  const short = t => { const s = t.replace(/\s*\(.*/, ''), b = s.replace(SORT_AFTER, '').replace(SORT_BEFORE, ''); return b !== s && b; };
  const exact = new Map(), put = (n, x) => { const k = keyOf(n); if (!k) return; const s = exact.get(k) || exact.set(k, new Set()).get(k); s.add(x); };
  list.forEach(e => [e.name, ...e.aka].forEach(n => put(n, e)));
  extra.forEach((ns, id) => ns.forEach(n => byId.has(id) && put(n, byId.get(id))));
  cards.forEach(a => [...parts(title(a)), ...akaNames(a.id)].forEach(n => put(n, a)));
  cards.forEach(a => [short(title(a)), ...Object.keys(AKA[a.id] || {}).filter(k => k.includes(' ') || norm(title(a)).startsWith(k))].forEach(n => n && !exact.has(keyOf(n)) && put(n, a)));

  MANY_NAMES.trim().split(/\r?\n/).forEach(l => { const [n, to] = l.split('|'); to.split(', ').forEach(x => put(n, byId.get(x) || list.find(e => e.name === x))); });
  /* Names as people write them in code: DatePicker, Date.Picker, date-picker, date_picker, date/picker, datepicker, <DatePicker>. The claim "This is it" needs the whole name:
     hitsOf looks for the words, then for the words without a first "a" or "the", then for all the letters together. asName gives the words that the ranking reads */
  const joined = new Map(), plainName = new Map(), known = (n, x) => [n, norm(n).replace(/ and /g, ' ')].forEach(m => { const j = joinOf(m); (joined.get(j) || joined.set(j, new Set()).get(j)).add(x); if (!plainName.has(j)) plainName.set(j, n); });
  list.forEach(e => [e.name, ...e.aka].forEach(n => known(n, e))); extra.forEach((ns, id) => byId.has(id) && ns.forEach(n => known(n, byId.get(id))));
  cards.forEach(a => [...parts(title(a)), short(title(a)), ...Object.keys(AKA[a.id] || {}), ...akaNames(a.id)].forEach(n => n && (exact.get(keyOf(n)) || new Set()).has(a) && known(n, a)));
  const uncode = v => String(v).trim().replace(/^<\/?|\s*\/?>$/g, '').replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/([A-Z])([A-Z][a-z])/g, '$1 $2').replace(/[._\/\\:-]+/g, ' ').trim();
  const hitsOf = v => { const noArticle = String(v).trim().replace(/^(a|an|the)\s+/i, ''); for (const n of [v, noArticle, uncode(v)]) { const s = exact.get(keyOf(n)); if (s) return s; } return joined.get(joinOf(noArticle)) || new Set(); };
  const asName = once(v => { const t = String(v).trim(); if (/\s/.test(t) || !/[a-z]/i.test(t)) return t; const c = uncode(t), n = plainName.get(joinOf(t)); return n && !exact.has(keyOf(c.includes(' ') ? c : '')) && joinOf(n) === joinOf(t) ? n : c || t; });

  /* One ranking for cards and names. A title or other name counts twice, a sentence and the everyday phrases once, the notes of a card a little (BM25).
     Next to that, one phrase that holds many of the words beats words spread over the entry. "pop up" and "popup" are one word, and a word of the same meaning
     (SAME_WORDS) counts as half a match. */
  let ix = null;
  /* A word that names a state or a part ("disabled", "handle") says more about the question than a general word such as "button" or "grey", so it counts UP times
     for the state or part with that word in its name. Words of the card that it belongs to, words of other names and words that many entries have do not count more.
     A part stands above its whole card only if it fits clearly better: its own score counts PART times.
     When the question has only words of the card, such as "accordian", the answer is the card: the state or part counts half. */
  const UP = 1.5, PART = .85, STATE = .9, LIMIT = .7, TYPO = .8;
  const JOIN = /\b(pop|drop|pull|roll|mouse|scroll|tool|side|check|text|tick|slide|place|key|short|pick)[\s-]+(ups?|downs?|over|bars?|tips?|box|boxes|shows?|holders?|boards?|cuts?|lists?)\b/g;
  const words = t => toks(norm(t).replace(JOIN, '$& $1$2')).filter(w => !FILL.has(w)).map(stem);
  const same = new Map(); SAME_WORDS.trim().split(/\r?\n/).forEach(l => { const g = l.split(' ').map(stem); g.forEach(w => same.set(w, new Set([...(same.get(w) || []), ...g.filter(x => x !== w)]))); });
  function index() { if (ix) return ix; const docs = [], post = new Map(); let sum = 0;
    const add = (it, strong, plain, note, say) => { const tf = new Map(), ph = new Map(); let n = 0; const put = (t, k) => words(t).forEach(w => { tf.set(w, (tf.get(w) || 0) + k); n += k; });
      strong.forEach(t => put(t, 2)); put(plain, 1); put(note, .2); say.forEach(t => put(t, 1));
      [...strong, ...say.filter(t => t[0] !== '+')].forEach((t, p) => words(t).forEach(w => (ph.get(w) || ph.set(w, new Set()).get(w)).add(p)));
      const i = docs.push({ it, n, ph }) - 1; sum += n; tf.forEach((f, w) => (post.get(w) || post.set(w, []).get(w)).push([i, f])); };
    cards.forEach(a => add(a, [title(a), ...akaNames(a.id), ...(extra.get(a.id) || [])], IDX.get(a)[1].t, IDX.get(a)[2].t, (SAY[a.id] || '').split('|')));
    list.forEach(e => add(e, [e.name, ...e.aka], e.def, '', e.say.split('; ')));
    const names = x => new Set((x.nodeType ? [title(x), ...akaNames(x.id)] : [x.name, ...x.aka]).flatMap(words)), many = new Map();
    docs.forEach(d => { if (!d.it.kind) names(d.it).forEach(w => many.set(w, (many.get(w) || 0) + 1)); });
    docs.forEach(d => { const e = d.it; if (e.kind) { const its = names(byId.get(e.to)); d.whole = its; d.key = new Set(); names(e).forEach(w => { if (!its.has(w) && (many.get(w) || 0) < 2 && (post.get(w) || []).length < 25) d.key.add(w); }); } });
    return ix = { docs, post, avg: sum / docs.length, vocab: [...post.keys()] }; }
  /* the index words that a query word can stand for: the same word, a longer word that it starts, one wrong letter if we do not know it, a word of the same meaning */
  const stands = once(w => { const { post, vocab } = index(), hit = new Map(); let typo = false; const put = (x, k) => hit.has(x) || hit.set(x, k); if (post.has(w)) put(w, 1);
    if (w.length >= 4) vocab.forEach(x => { if (x.startsWith(w) && x.length - w.length <= 4) put(x, .5); }); else if (!hit.size && w.length === 3) vocab.forEach(x => { if (x.startsWith(w)) put(x, .5); });
    if (!hit.size && w.length >= 5) vocab.forEach(x => { if (x.length >= 4 && near(x, w)) { put(x, x.length === w.length ? .45 : .6); typo = true; } });
    const has = new Set([...hit.keys()].flatMap(x => post.get(x).map(y => y[0]))).size; (same.get(w) || []).forEach(x => { if (post.has(x)) put(x, .5); }); return { hit, has, typo }; });
  function rank(v) { const { docs, post, avg } = index(), q = [...new Set(words(v))].filter(w => w.length > 1 || /\d/.test(w)), score = new Map(), cov = new Map(), phr = new Map(), num = new Map(), own = new Set(); let mass = 0, top = 0, none = false;
    /* none: the strongest word of the question is in no title, name or phrase */
    const seen = (idf, known) => { mass += idf; if (idf > top) { top = idf; none = !known; } };
    q.forEach(w => { const { hit, has, typo } = stands(w), best = new Map(); if (!hit.size) { seen(Math.log(1 + (docs.length + .5) / .5), false); return; }
      hit.forEach((k, x) => post.get(x).forEach(([i, f]) => { const s = k * f * 2.2 / (f + 1.2 * (.3 + .7 * docs[i].n / avg)), b = best.get(i); if (!b || s > b[0]) best.set(i, [s, k, x]); }));
      const m = has || best.size, idf = Math.log(1 + (docs.length - m + .5) / (m + .5)); seen(idf, [...hit.keys()].some(x => post.get(x).some(([i]) => docs[i].ph.has(x))));
      best.forEach(([s, k, x], i) => { const d = docs[i]; if (d.whole && !d.whole.has(x)) own.add(i); if (k > .5 && d.key && d.key.has(w)) s *= UP; score.set(i, (score.get(i) || 0) + idf * s); cov.set(i, (cov.get(i) || 0) + (typo ? Math.max(k, TYPO) : k) * idf); num.set(i, (num.get(i) || 0) + 1);
        const p = phr.get(i) || phr.set(i, new Map()).get(i), one = new Map(); hit.forEach((k, x) => (docs[i].ph.get(x) || []).forEach(j => one.set(j, Math.max(one.get(j) || 0, k)))); one.forEach((k, j) => p.set(j, (p.get(j) || 0) + k * idf)); }); });
    const all = [...score].map(([i, s]) => { const one = Math.max(0, ...phr.get(i).values()); return { i, it: docs[i].it, s: (s + .8 * one) * (docs[i].it.nodeType ? 1 : (docs[i].it.kind === 'part' ? PART : STATE) * (docs[i].whole && !own.has(i) ? .5 : 1)), cov: cov.get(i) / mass, one: one / mass, two: num.get(i) > 1 }; }).sort((a, b) => b.s - a.s || a.i - b.i); all.words = q.length; all.none = none; return all; }

  /* what the search knows about the words v: { same: exact names, own: exact cards, names: other names worth a look, lead: the best answer of all, if it is a name.
     Only that one stands above the cards, because the demos must stay in sight. weak: we are not sure }. The other names stay in one short line */
  let last = null;
  function look(v, f) { if (last && last.v === v && last.f === f) return last;
    const hits = [...hitsOf(v)], same = hits.filter(x => !x.nodeType), own = hits.filter(x => x.nodeType), r = rank(asName(v)), top = r[0];
    const names = same.length ? [] : r.filter((x, i) => !x.it.nodeType && (i < 3 || x.s >= top.s * .5 && x.cov >= .3)).slice(0, 3), titled = r.words < 3 && f.titled;
    /* how good the best answer is: the share of the words that it holds (a word that we do not know at all counts too), and how far it stands above the fourth answer.
       Less when the strongest word of the question is in no title, name or phrase. One word out of three or more is never enough. The limit comes from old searches,
       so the line above the results never says more than "Closest matches" */
    const fit = top ? top.cov + .5 * Math.min(1, r[3] ? top.s / r[3].s - 1 : 1) - (r.none ? .2 : 0) : 0;
    return last = { v, f, r, hits, same, own, names: names.map(x => x.it), lead: own.length || titled || !names.length || names[0] !== top ? [] : [top.it], weak: !hits.length && !(top && fit >= LIMIT && (r.words < 3 || top.two)) }; }
  /* the card with that exact name comes first; so does the closest card of an exact name with no demo, and the card of a state or part that leads, which also makes sure that there is something to see.
     Then the cards stand in the order of the one ranking. A card among its best three is always there. Only one or two words that a card has in its name keep the order of findCards */
  const plain = findCards;
  findCards = function (v, pool) { const f = plain(asName(v), pool); if (f.named) return f; f.named = true; f.found = f.rank.size; const q = words(asName(v)); f.titled = q.length > 0 && [...f.rank.keys()].slice(0, 3).some(a => { const t = words([title(a), ...akaNames(a.id)].join(' ')); return q.every(w => t.includes(w)); }); if (pool) return f;
    const k = look(v, f), first = [...(k.own.length ? k.own : [...k.same, ...k.lead.filter(e => e.kind)].map(e => byId.get(e.to)))], place = new Map(k.r.map((x, i) => [x.it, i]));
    const old = k.r.words < 3 && f.titled, best = old ? [] : k.r.filter(x => x.it.nodeType).slice(0, 3).map(x => x.it), at = a => old ? 0 : place.has(a) ? place.get(a) : 9999;
    const order = [...new Set([...best, ...[...f.rank.keys()].map((a, i) => [a, at(a), i]).sort((x, y) => x[1] - y[1] || x[2] - y[2]).map(x => x[0])])];
    if (!first.length && !order.length) k.names.forEach(e => first.push(byId.get(e.to)));
    if (first.length || order.length) f.rank = new Map([...new Set([...first, ...order])].map((a, i) => [a, i + 1]));
    return f; };
  /* the one name with a full row above the cards, and the names for the short line */
  const rows = k => { const row = k.hits.length && k.hits[0].nodeType ? [] : [...k.same, ...k.lead].slice(0, 1); return { row, rest: [...k.same, ...k.names].filter(e => !row.includes(e)) }; };
  const restOf = l => l.some(e => e.kind) ? 'Other names: ' : 'Names with no demo: ';
  /* the line above the results; hit: the cards and names that have exactly these words as a name */
  const both = a => a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const headOf = (hit, weak) => hit.length === 1 ? 'This is it' + (hit[0].nodeType ? ': ' + title(hit[0]) : '') : hit.length ? 'More than one thing has this name: ' + both(hit.map(x => x.nodeType ? title(x) : x.name)) : weak ? 'We may not have this. These are the closest.' : 'Closest matches';
  /* ranking: end */

  /* the page: the names stand above the cards in a block of their own, never in the grid */
  const box = el('div', 'kx-names'); box.hidden = true; fHead.after(box);
  const ask = el('div', 'kx-ask'); const askB = el('button', 'actbtn', 'Ask your AI'); askB.type = 'button'; ask.append(askB, el('span', '', 'Copies your words, short rules and the address of our names list. It sends nothing.'));
  const row = e => { const d = el('div', 'kx-name'), p = el('p', 'kx-to', lineOf(e)), b = el('button', '', title(byId.get(e.to))); b.type = 'button'; b.dataset.to = e.to; p.append(b);
    d.append(el('h3', '', e.name), el('p', '', e.def)); if (e.aka.length) d.append(el('p', 'kx-aka2', 'Also called: ' + e.aka.join(', '))); d.append(p); return d; };
  const norT = $('#nores-t');
  function paint() { const v = qi.value.trim(); box.hidden = true; ask.remove(); if (!v) return;
    if (filt === 'saved') { /* only the saved cards: no names, and no claim that is too strong */
      if (!fHead.hidden) { fHead.textContent = 'Closest matches in your saved cards'; res.textContent = res.textContent.replace(/\. (Best|Not sure\. Closest): /, '. Closest: '); } return; }
    const f = findCards(v), k = look(v, f), shown = !fHead.hidden, all = filt === 'all';
    if (!shown && !all) { if (nores.hidden) return; const n = k.same.length + k.names.length; if (n && $('#nores-all').hidden) { norT.textContent = 'Nothing in this section matches. The names list has a match.'; $('#nores-all').hidden = false; } return; }
    const { row: names, rest } = all ? rows(k) : { row: [], rest: [] }, hit = k.hits.filter(x => x.nodeType ? !x.hidden : all);
    if (shown) fHead.textContent = headOf(hit, k.weak);
    if (!shown) norT.innerHTML = 'We may not have this. Try other words, ask your AI, or read <a href="/names/">the list of names</a>.';
    box.replaceChildren(...names.map(row));
    const line = el('div', 'kx-line'); if (rest.length && shown) { const p = el('p', 'kx-more', names.length ? 'Also: ' : restOf(rest)); rest.forEach((e, i) => { const b = el('button', '', e.name); b.type = 'button'; b.dataset.q = e.name; p.append(i ? ', ' : '', b); }); line.append(p); }
    if (!hit.length) { if (shown) line.append(ask); else nores.append(ask); }
    if (line.childNodes.length) box.append(line);
    if (names.length && shown) box.append(el('h2', 'kx-sub', k.same.length && !k.own.length && k.same[0].kind !== 'part' && !k.same[0].seen ? 'Closest cards' : 'Cards with a demo'));
    box.hidden = !box.childNodes.length;
    const says = shown ? fHead.textContent + (names.length ? (names[0].kind ? '. Name: ' : '. Name with no demo: ') + both(names.map(e => e.name)) : '') : norT.textContent;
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
