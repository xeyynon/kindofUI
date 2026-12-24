#!/usr/bin/env node
// Writes api/mcp.mjs: the online MCP server, for AI agents that take a web address. The host runs it for each request to /mcp (see vercel.json).
//   node scripts/online-mcp.cjs           write the file
//   node scripts/online-mcp.cjs --check   exit 1 if the file differs from what its parts would make
// The parts: the search and the short facts of scripts/agent-tool.cjs, the guides of scripts/guide-pages.cjs, p/decisions.md and src/agent/online.js.
// At run time the function reads p/, react/ and parts/ next to it. Keep api/ to this one file: the host makes a function of each file there.
const fs = require('fs'), path = require('path'), agentTool = require('./agent-tool.cjs'), guides = require('./guide-pages.cjs');
const ROOT = path.join(__dirname, '..'), OUT = 'api/mcp.mjs', read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n').trimEnd();

function make(data) {
  const { rows, search } = agentTool.core(data), cli = read('src/agent/cli.js'), at = cli.indexOf('function findText('), end = cli.indexOf('\n}\n', at); if (at < 0 || end < 0) throw new Error('findText is missing in src/agent/cli.js');
  const all = rows.map((r, i) => ({ ...r, group: data.patterns[i].sectionName, react: fs.existsSync(path.join(ROOT, 'react', r.id + '.tsx')) || undefined }));
  const md = read('p/decisions.md').split('\n# Two patterns compared\n')[0].split('\n## '), title = id => data.patterns.find(p => p.id === id).title;
  const choices = data.decisions.map(d => { const s = md.filter(x => x.startsWith(d.title + '\n')); if (s.length !== 1) throw new Error('p/decisions.md needs one part with the title: ' + d.title); return { id: d.id, title: d.title, text: '# ' + s[0].trim() }; });
  const cell = s => s.replace(/\|/g, '\\|'), pairs = guides.load(data.patterns).all.map(x => ({ a: x.a, b: x.b, title: x.t, text: `# ${x.t}\n\n${x.say}\n\n| | ${x.names.map(cell).join(' | ')} |\n|---|---|---|\n${x.rows.map(r => `| ${r.map(cell).join(' | ')} |`).join('\n')}\n\n`
    + [x.A, x.B].map((l, k) => `${x.heads[k]}:\n${l.map(s => '- ' + s).join('\n')}`).join('\n\n') + (x.cost ? `\n\n${x.cost.map((c, k) => `The cost of ${x.u[1 - k]} here: ${c}`).join('\n')}` : '')
    + `\n\nWhen neither fits:\n${x.or.map(([w, id]) => `- ${w}: [${title(id)}](${id}.md)`).join('\n')}\n\nBoth demos: https://kindofui.vercel.app/guides/${x.id}` + (x.sources.length ? `\n\nSources:\n${x.sources.map(s => `- ${s.publisher}, ${s.title}: "${s.quote}" ${s.link || s.url}`).join('\n')}` : '') }));
  return `/* kindofui, build ${data.build}. The online MCP server. Made by scripts/online-mcp.cjs. Do not edit this copy.

${read('LICENSE').split('\n').map(l => l ? '   ' + l : '').join('\n')} */
import { readFile } from 'node:fs/promises';
const BUILD = ${JSON.stringify(data.build)}, SITE = 'https://kindofui.vercel.app', sentence = s => /[.!?]$/.test(s) ? s : s + '.';
const DATA = [
${all.map(r => JSON.stringify(r)).join(',\n')}
];
const CHOICES = [
${choices.map(r => JSON.stringify(r)).join(',\n')}
];
const PAIRS = [
${pairs.map(r => JSON.stringify(r)).join(',\n')}
];

/* ---------- the search ---------- */
${search}

${cli.slice(at, end + 2)}

${read('src/agent/online.js')}
`;
}
module.exports = { make, OUT };

if (require.main === module) {
  const text = make(JSON.parse(fs.readFileSync(path.join(ROOT, 'patterns.json'), 'utf8'))), to = path.join(ROOT, OUT), size = Math.round(Buffer.byteLength(text) / 1024);
  if (process.argv.includes('--check')) { if (!fs.existsSync(to) || fs.readFileSync(to, 'utf8').replace(/\r\n/g, '\n') !== text) { console.error(OUT + ' is out of date. Run: node scripts/online-mcp.cjs'); process.exit(1); } console.log(`${OUT} matches its parts: ${size} KB.`); }
  else { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, text); console.log(`Wrote ${OUT}: ${size} KB.`); }
}
