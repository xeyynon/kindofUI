// Checks src/js/12-deeper-notes.js. scripts/build.cjs runs this before it writes the site.
// It stops on: a card id that does not exist, a link to the same card, a double line, more than 3 + 4 lines, a card with no entry, a rule number that has no name.
const fs = require('fs'), path = require('path');
module.exports = src => {
  const read = f => fs.readFileSync(path.join(src, f), 'utf8'), bad = [];
  const cards = new Set(read('order.txt').split(/\r?\n/).map(l => (/^cards\/[^/]+\/([\w-]+)\.html$/.exec(l.trim()) || [])[1]).filter(Boolean));
  const text = read('js/12-deeper-notes.js'), body = text.slice(text.indexOf('const DEEPER = {'), text.indexOf('const ruleFrom'));
  const { DEEPER, WCAG_NAME } = new Function(text.slice(0, text.indexOf('const useInstead')) + '\nreturn { DEEPER, WCAG_NAME };')();
  const ids = [...body.matchAll(/^  ([\w-]+): \{/gm)].map(m => m[1]), rules = new Map();
  ids.forEach((id, i) => { if (ids.indexOf(id) !== i) bad.push(`${id}: two entries`); });
  cards.forEach(id => { if (!DEEPER[id]) bad.push(`${id}: no entry`); });
  for (const [id, e] of Object.entries(DEEPER)) {
    const say = t => bad.push(`${id}: ${t}`), use = e.else || [], all = e.all || [];
    if (!cards.has(id)) say('no card has this id');
    if (use.length < 1 || use.length > 3) say(`${use.length} lines in "else", use 1 to 3`);
    if (all.length > 4) say(`${all.length} lines in "all", use at most 4`);
    use.forEach(([when, to], i) => {
      if (!cards.has(to)) say(`links to "${to}", and no card has this id`);
      if (to === id) say('links to itself');
      if (use.some((x, j) => j < i && (x[0] === when || x[1] === to))) say(`double line "${when}: ${to}"`);
      if (!when || /[.:]$/.test(when)) say(`the condition "${when}" is empty or ends with a dot or a colon`);
    });
    all.forEach(([rule, demo, from]) => {
      if (rules.has(rule)) say(`the same rule is on the card ${rules.get(rule)}: "${rule}"`);
      rules.set(rule, id);
      if (!/\.$/.test(rule)) say(`the rule has no full stop at the end: "${rule}"`);
      if (demo && !'ypnsc'.includes(demo)) say(`unknown answer "${demo}"`);
      if (/^\d/.test(from || '')) from.split(' ').forEach(n => { if (!WCAG_NAME[n]) say(`no name for WCAG ${n}`); });
    });
  }
  if (bad.length) { console.error('src/js/12-deeper-notes.js:\n  ' + bad.join('\n  ')); process.exit(1); }
};
