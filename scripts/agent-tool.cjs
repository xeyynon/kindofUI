#!/usr/bin/env node
// Writes skills/kindofui/scripts/kindofui.cjs: one file for an AI agent or a person with a terminal. It finds a pattern, gets its facts and code,
// and presses the keys of a page. It needs Node 20 or newer and no package.
//   node scripts/agent-tool.cjs           write the file
//   node scripts/agent-tool.cjs --check   exit 1 if the file differs from what its parts would make
// The parts: the ranking code of src/js/14-search-filter.js and src/js/26-names-search.js (between the "ranking" comments), src/js/12-everyday-words.js,
// src/js/25-names-list.js, patterns.json, the cards in
// ui-style-atlas.html (the search reads their full text), scripts/keys/contracts.js, scripts/keys/page.js, src/agent/ and LICENSE.
// scripts/agent-files.cjs calls make() too, so the usual build order is enough. Plain Node, no packages.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = 'skills/kindofui/scripts/kindofui.cjs', read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n').trimEnd();

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
const plain = h => h.replace(/<[^>]*>/g, '').replace(/&(#x?[\da-f]+|\w+);/gi, (m, e) => { if (e[0] === '#') return String.fromCodePoint(/x/i.test(e[1]) ? parseInt(e.slice(2), 16) : +e.slice(1)); if (!ENT[e]) throw new Error('Unknown character name in a card: ' + m); return ENT[e]; });
/* the title and the text of a card as the search reads them: with the small label after the title and the hint to click */
function cardText(page, id) { const a = page.search(new RegExp(`<article[^>]*\\sid="${id}"`)), m = page.indexOf('<div class="meta"', a), z = page.slice(m, page.indexOf('</article>', m)), h = /<h3[^>]*>([\s\S]*?)<\/h3>/.exec(z), p = /<p>([\s\S]*?)<\/p>/.exec(z); if (a < 0 || m < 0 || !h || !p) throw new Error('Card not found: ' + id); return { title: plain(h[1]), text: plain(p[1]) }; }
const keyLines = k => k && k.lines.map(l => `${l.part ? l.part + ', ' : ''}${l.keys.join(` ${l.join} `)}${l.when ? ' ' + l.when : ''}: ${l.result}`);

/* what src/agent/keys.js needs next to the contracts, shared with scripts/online-mcp.cjs: the "do not" notes of the patterns that it names, word for word, and the kinds that each demo has */
function keyNotes(data, kinds) {
  const uses = require('./keys/patterns.cjs'), byId = new Map(data.patterns.map(p => [p.id, p])), help = new Function(read('src/agent/keys.js').split('\nconst keyRules = ')[0] + '\nreturn KEY_HELP;')(), notes = {};
  for (const [k, h] of Object.entries(help)) { if (!kinds[k]) continue; const wrong = h.of.filter(id => !byId.has(id) || !(uses[id] || []).some(x => x[0] === k)); if (wrong.length) throw new Error(`src/agent/keys.js: these patterns do not have the kind "${k}": ${wrong.join(', ')}`);
    const id = h.notes ?? h.of[0], p = byId.get(id); if (!id) continue; if (!p || !(uses[id] || []).some(x => x[0] === k)) throw new Error(`src/agent/keys.js: the notes of "${k}" must come from a pattern that has this kind, not from: ${id}`);
    notes[id] = { not: p.forEveryone.map(t => /^(?:.*?[.!?] )?Do not .*?[.!?](?= |$)/.exec(t)).filter(Boolean).map(m => m[0]), use: p.useInstead.map(x => [x.when, x.pattern]) }; }
  return `const KEY_NOTES = ${JSON.stringify(notes)};\nconst KEY_USES = ${JSON.stringify(Object.fromEntries(Object.entries(uses).filter(([id]) => byId.has(id)).map(([id, l]) => [id, [...new Set(l.map(x => x[0]))]])))};`;
}

/* the facts and the search, shared with scripts/online-mcp.cjs */
function core(data) {
  const page = read('ui-style-atlas.html'), code = ['14-search-filter.js', '26-names-search.js'].flatMap(f => read('src/js/' + f).split('/* ranking: start').slice(1).map(x => { x = x.slice(x.indexOf('*/') + 2); const i = x.indexOf('/* ranking: end */'); if (i < 0) throw new Error('A "ranking: end" comment is missing in ' + f); return x.slice(0, i).trim(); }));
  if (code.length !== 4) throw new Error('The search must have four parts between "ranking" comments, two in 14-search-filter.js and two in 26-names-search.js');
  const rows = data.patterns.map(p => { const c = cardText(page, p.id), starts = c.text.trim().startsWith(p.description);
    return { id: p.id, title: p.title, full: c.title === p.title ? undefined : c.title, text: p.description, more: starts ? c.text.trim().slice(p.description.length) || undefined : undefined, card: starts ? undefined : c.text, goodFor: p.goodFor || undefined, watchOut: p.watchOut || undefined, limits: p.limits || undefined, alsoCalled: p.alsoCalled || undefined, seenIn: p.seenIn || undefined, basedOn: p.basedOn || undefined, keys: keyLines(p.keys) || undefined }; });
  const part = f => read('src/agent/' + f);
  return { rows, part, search: `const finder = (() => {
${read('src/js/12-everyday-words.js')}
${code[0]}
${part('search.js')}
${code[1]}
${read('src/js/25-names-list.js')}
${code[2]}
${code[3]}
${part('answer.js')}
return answer;
})();` };
}

function make(data) {
  const { rows, part, search } = core(data), own = f => `(() => { const module = { exports: {} };\n${read(f)}\nreturn module.exports; })()`;
  return `#!/usr/bin/env node
/* kindofui, build ${data.build}. One file, Node 20 or newer, no packages. https://kindofui.suryapratik.dev

   What it does
     find    finds a UI pattern from plain words, with the same ranking as the search on the site
     get     reads the facts and the code of one pattern from the site
     keys    says which keys a control needs, for your own code
     check   opens your page in the Chrome, Edge or Chromium of this computer, presses the keys of its controls, and walks the page with Tab
     mcp     gives find, get and check to an AI agent as an MCP server on stdin and stdout
   What it does not do
     It sends nothing about you or your page. Its only request goes to kindofui.suryapratik.dev/p/<id>.md, and only for "get".
     Microsoft Edge connects to Microsoft by itself when it starts, and this tool cannot turn that off. It uses Edge only when it finds no Chrome or Chromium.
     It does not use your browser profile. It makes an empty one in the temp folder and removes it at the end.
     It opens only files and addresses on this computer, unless you type --allow-remote.
     A key check is not a full accessibility test. It does not cover screen readers, touch, contrast or other browsers.

   Made by scripts/agent-tool.cjs in https://github.com/xeyynon/kindofUI. Do not edit this copy.

${read('LICENSE').split('\n').map(l => l ? '   ' + l : '').join('\n')} */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), net = require('net'), zlib = require('zlib'), { spawn, spawnSync } = require('child_process'), { fileURLToPath, pathToFileURL } = require('url');
const BUILD = ${JSON.stringify(data.build)};
const DATA = [
${rows.map(r => JSON.stringify(r)).join(',\n')}
];

/* ---------- the search ---------- */
${search}

/* ---------- the key contracts: scripts/keys/contracts.js and scripts/keys/page.js, unchanged ---------- */
const { KINDS, APG, NA } = ${own('scripts/keys/contracts.js')};
const makeReader = ${own('scripts/keys/page.js')};

${keyNotes(data, require('./keys/contracts.js').KINDS)}

${['parts.js', 'browser.js', 'whole-page.js', 'check.js', 'keys.js', 'mcp.js', 'cli.js'].map(part).join('\n\n')}
`;
}
module.exports = { make, core, keyNotes, OUT };

if (require.main === module) {
  const text = make(JSON.parse(fs.readFileSync(path.join(ROOT, 'patterns.json'), 'utf8'))), to = path.join(ROOT, OUT), size = Math.round(Buffer.byteLength(text) / 1024);
  if (process.argv.includes('--check')) { if (!fs.existsSync(to) || fs.readFileSync(to, 'utf8').replace(/\r\n/g, '\n') !== text) { console.error(OUT + ' is out of date. Run: node scripts/agent-tool.cjs'); process.exit(1); } console.log(`${OUT} matches its parts: ${size} KB.`); }
  else { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, text); console.log(`Wrote ${OUT}: ${size} KB.`); }
}
