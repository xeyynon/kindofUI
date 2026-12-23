/* ---------- Sources: which words of others back which sentence of ours (src/data/kui-sources.html) ----------
   One row holds: kind, field (description, goodFor or watchOut), backs (our words), quote (their exact words), by, title, url, found (the last date
   when scripts/check-sources.cjs found the quote). Optional: disagrees (the source is against our sentence), note (a limit of the source),
   byHand (the script cannot open the page, so a person checked it, and why). A card with no row shows no source line.
   A row of kind "opinion" has no quote. An origin says who made or named a style; it is no proof that the advice works, and the text says so. */
const SRC = (() => { try { return JSON.parse(document.getElementById('kui-sources').textContent).cards; } catch (_) { return {}; } })();
const SRC_KIND = { standard: 'Standard', guide: 'Platform guide', study: 'Study', expert: 'Expert advice', origin: 'Origin', opinion: 'Opinion' };
const SRC_NONE = 'Our opinion. We found no study.', SRC_ORIGIN = 'The source tells where this comes from. The advice is our opinion.';
const srcDate = d => { const [y, m, day] = d.split('-'); return +day + ' ' + MON(y + '-' + m); };
/* The link jumps to the longest part of the quote with no quote marks in it, because browsers compare those marks in different ways.
   Pages that a script draws, and addresses that send you on, cannot jump. */
const srcJumps = s => !s.byHand && !/^https:\/\/(developer\.apple\.com|github\.com|doi\.org)\//.test(s.url);
const srcLink = s => { if (!srcJumps(s)) return s.url; const part = s.quote.split(/\S*['"\u2018\u2019\u201c\u201d]\S*/).map(x => x.trim().replace(/[.,;:]$/, '')).sort((a, b) => b.length - a.length)[0]; return s.url.replace(/#.*$/, '') + '#:~:text=' + encodeURIComponent(part).replace(/-/g, '%2D'); };
const srcRows = id => (SRC[id] || []).filter(s => s.kind !== 'opinion');
/* what holds for the whole card: one plain sentence, or nothing */
const srcNote = id => { const r = srcRows(id); return !SRC[id] ? '' : !r.length ? SRC_NONE : r.every(s => s.kind === 'origin') ? SRC_ORIGIN : r.some(s => s.disagrees) ? (r.some(s => !s.disagrees) ? 'The sources do not agree.' : 'This source does not agree with us.') : ''; };
const srcFound = (s, many) => (s.byHand ? 'Read by a person on ' : many ? 'Quotes found on ' : 'Quote found on ') + srcDate(s.found);
const SRC_BACKS = { watchOut: 'It backs this warning: ', goodFor: 'It backs this use: ' };
const srcBacks = (s, open, shut) => s.backs ? (s.disagrees ? 'It disagrees with: ' : SRC_BACKS[s.field] || 'It backs: ') + open + s.backs.replace(/\.$/, '') + shut + '. ' : '';   /* an origin can stand without a sentence of ours */
/* for prompts */
const sourceText = id => [...srcRows(id).map(s => `${SRC_KIND[s.kind]}, ${s.by}, "${s.title}": "${s.quote}"${/[.!?]$/.test(s.quote) ? '' : '.'} ${srcBacks(s, '"', '"')}${s.note ? s.note + ' ' : ''}${s.url} (${srcFound(s).replace(/^./, c => c.toLowerCase())})`), srcNote(id)].filter(Boolean).join(' ');
const sourceData = id => srcRows(id).length ? srcRows(id).map(s => ({ kind: s.kind, publisher: s.by, title: s.title, quote: s.quote, field: s.field || null, backs: s.backs || null, disagrees: !!s.disagrees, note: s.note || null, url: s.url, link: srcLink(s), found: s.found, checkedByHand: s.byHand || null })) : SRC[id] ? [{ kind: 'opinion' }] : [];
/* the quiet line on the card; the quotes open under it */
function sourceBox(id) {
  if (!SRC[id]) return null;
  const box = document.createElement('div'), p = document.createElement('p'), rows = srcRows(id), note = srcNote(id), b = document.createElement('b'); box.className = 'kx-src';
  b.textContent = rows.length > 1 ? 'Sources:' : 'Source:'; p.append(b, ' ');
  const link = (s, text) => { const a = document.createElement('a'); a.href = srcLink(s); a.target = '_blank'; a.rel = 'noopener'; a.textContent = text; return a; };
  rows.forEach((s, i) => p.append(i ? '; ' + SRC_KIND[s.kind].toLowerCase() : SRC_KIND[s.kind], ', ', link(s, s.by)));
  if (rows.length) p.append('. ' + srcFound(rows.reduce((x, s) => s.found < x.found ? s : x), rows.length > 1) + '. ');
  p.append(note); box.append(p);
  if (rows.length) { const d = document.createElement('details'), m = document.createElement('summary'); m.textContent = rows.length > 1 ? 'Read the quotes' : 'Read the quote'; d.append(m);
    rows.forEach(s => { const q = document.createElement('blockquote'), t = document.createElement('p'); q.textContent = '\u201c' + s.quote + '\u201d'; t.append(link(s, s.title), '. ' + (srcBacks(s, '\u201c', '\u201d') + (s.note || '')).trim()); d.append(q, t); }); box.append(d); }
  return box;
}

