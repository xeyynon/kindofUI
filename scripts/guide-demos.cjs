// patterns/guide-demos.js: the demo under three guides of "Which should I use?" (src/decide/). scripts/pattern-pages.cjs writes it.
// The build stops when a reply path of one of these guides, or a choice in it, has no line in the table, no words or no scene.
const TABLE = require('../src/decide/table.js');

/* decisions: as in patterns.json. scenes: { guide: { way: function } }. Returns the faults, and the number of combinations */
function check(table, decisions, scenes) {
  const bad = []; let n = 0;
  Object.entries(table).forEach(([id, g]) => { const d = decisions.find(x => x.id === id), ends = {}, no = m => bad.push(`${id}: ${m}`); if (!d) return no('there is no such guide');
    (function walk(x, way) { if (x.question) x.answers.forEach((a, i) => walk(a.then, way + i)); else ends[way] = x; })(d.start, '');
    Object.keys(ends).forEach(w => { if (g.list.filter(r => r.way === w).length !== 1) no(`the replies ${w} need one situation`); });
    g.list.forEach(r => { const e = ends[r.way], at = `${r.way} (${r.name})`; if (!e) return no(`${at}: no replies lead there`);
      if (!r.name || !r.task) no(`${at}: a text is missing`);
      if (!scenes[id] || typeof scenes[id][r.way] !== 'function') no(`${at}: no scene`);
      if (e.use !== r.words[0] || e.other !== r.words[1]) no(`${at}: the guide now says "${e.use}" and "${e.other}". Look at the demo again, then correct words`);
      Object.keys(r.costs || {}).concat(r.best, r.other, Object.keys(r.named || {})).forEach(c => { if (!g.choices[c]) no(`${at}: no choice ${c}`); });
      Object.keys(g.choices).forEach(c => { n++; const has = [c === r.best && e.why, c === r.other && e.ifYouPickTheOther, (r.costs || {})[c]].filter(Boolean).length; if (has !== 1) no(`${at}, ${c}: ${has} texts, and it needs one`); }); }); });
  return { bad, n };
}

module.exports = (decisions, { cut, NARROW }) => {
  const js = [cut('pairs/modal.js'), cut('decide/scenes.js')].map(NARROW).join('\n'), { bad } = check(TABLE, decisions, new Function(js + '\nreturn SCENES;')());
  if (bad.length) throw new Error('src/decide:\n' + bad.join('\n'));
  const css = NARROW(['pairs/runner.css', 'pairs/modal.css', 'decide/decide.css'].map(cut).join('\n')).split('\n').filter(l => l && !/^\.(kp-(task|note|bar|res|say|acts|why)|k-page)\b|^@media \(pointer/.test(l)).join('\n');
  const table = JSON.stringify(TABLE, (k, v) => k === 'words' ? undefined : v);
  return `(() => {\nconst TABLE = ${table},\nCSS = ${JSON.stringify(css)};\n${js}\n${NARROW(cut('decide/runner.js'))}\n})();\n`;
};
module.exports.check = check; module.exports.TABLE = TABLE;
