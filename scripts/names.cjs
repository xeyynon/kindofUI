// The names that have no demo, read from src/js/25-names-list.js. Used by agent-files.cjs (p/names.md, llms.txt) and pattern-pages.cjs (names/index.html, sitemap.xml).
const fs = require('fs'), path = require('path');
const SOURCES = { b: 'Carbon', h: 'a component library', w: 'W3C', m: 'MDN', a: 'Apple', g: 'Material and Android', c: 'Microsoft', u: 'UK government', s: 'US government', n: 'Australian state governments', d: 'Canadian government', e: 'European Commission', p: 'Wikipedia' };
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
module.exports = function names(patterns) {
  const text = fs.readFileSync(path.join(__dirname, '..', 'src', 'js', '25-names-list.js'), 'utf8').replace(/\r\n/g, '\n');
  const raw = (text.match(/const NAME_LIST = `\n([\s\S]*?)`;/) || [])[1]; if (!raw) throw new Error('No NAME_LIST in src/js/25-names-list.js');
  const byId = new Map(patterns.map(p => [p.id, p])), groups = [], ids = new Set();
  /* a name that has a card of its own is not a "name with no demo"; the same rule as in 26-names-search.js */
  const keyOf = t => t.toLowerCase().replace(/['\u2019]/g, '').split(/[^a-z0-9]+/).filter(Boolean).map(w => w.length < 4 ? w : w.replace(/^axes$/, 'axis').replace(/(canvas|tus|cus|ss|x|ch|sh)es$/, '$1').replace(/zzes$/, 'z').replace(/ies?$/, 'y').replace(/([^su])s$/, '$1').replace(/menus$/, 'menu')).join('');
  const carded = new Set(patterns.flatMap(p => [p.title, ...String(p.alsoCalled || '').replace(/\([^)]*\)/g, '').split(/[,;]\s*/), ...[...String(p.alsoCalled || '').matchAll(/\(([^)]*)\)/g)].map(m => m[1])]).map(keyOf).filter(Boolean)), skipped = [];
  for (const line of raw.trim().split('\n')) {
    if (line[0] === '#') { groups.push({ name: line.slice(2), items: [], kind: /^# Parts/.test(line) ? 'part' : line === '# States' ? 'state' : '' }); continue; }
    const f = line.split('|'); if (f.length !== 6) throw new Error('Six fields expected: ' + line);
    const [name, aka, card, def, , src] = f, to = card.replace('=', ''), closest = byId.get(to), id = slug(name), g = groups[groups.length - 1];
    if (name !== 'Task list' && [name, ...(aka ? aka.split(', ') : [])].some(n => carded.has(keyOf(n)))) { skipped.push(name); continue; }
    if (!closest) throw new Error(`${name}: no card with the id ${to}`); if (ids.has(id)) throw new Error('Two names with the same address: ' + id); ids.add(id);
    if (!src || [...src].some(c => !SOURCES[c])) throw new Error(name + ': no source');
    /* a part is on its card; a state with "=" shows in the demo of its card; all the others have no demo */
    g.items.push({ id, name, aka, def, closest, line: g.kind === 'part' ? 'Part of' : card[0] === '=' ? 'The demo that shows it' : 'Closest demo', sources: [...src].map(c => SOURCES[c]).join(', ') });
  }
  return { groups, count: ids.size, skipped };
};
