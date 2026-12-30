#!/usr/bin/env node
// Builds ui-style-atlas.html from the pieces in src/, in the order listed in src/order.txt (DEC-021).
// The site is still served as one file: Code and prompt reads the page's own inline script, so it must stay one document.
//   node scripts/build.cjs          write ui-style-atlas.html
//   node scripts/build.cjs --check  exit 1 if ui-style-atlas.html differs from what src/ would build
// Plain Node, no packages. Pieces keep CRLF line endings; edit the pieces, never the built file.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SRC = path.join(ROOT, 'src'), OUT = path.join(ROOT, 'ui-style-atlas.html');
const order = fs.readFileSync(path.join(SRC, 'order.txt'), 'utf8').split(/\r?\n/).map(s => s.trim()).filter(s => s && !s.startsWith('#'));
const listed = new Set(order);
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.relative(SRC, path.join(d, e.name)).split(path.sep).join('/')]);
const stray = walk(SRC).filter(f => f !== 'order.txt' && !listed.has(f) && !/^(pairs|agent|pictures|react|guides|break|widths|wrong|decide|called|readable)\//.test(f));   // pairs/ and pictures/ are only for scripts/pattern-pages.cjs, agent/ only for scripts/agent-tool.cjs, react/ only for scripts/react.cjs, guides/ only for scripts/guide-pages.cjs, break/, widths/, wrong/ and decide/ only for scripts/pattern-pages.cjs
const missing = order.filter(f => !fs.existsSync(path.join(SRC, f)));
const dup = order.filter((f, i) => order.indexOf(f) !== i);
if (missing.length || stray.length || dup.length) {
  if (missing.length) console.error('Listed in src/order.txt but missing: ' + missing.join(', '));
  if (stray.length) console.error('In src/ but not listed in src/order.txt: ' + stray.join(', '));
  if (dup.length) console.error('Listed twice: ' + dup.join(', '));
  process.exit(1);
}
require('./check-deeper.cjs')(SRC);
const parts = order.map(f => fs.readFileSync(path.join(SRC, f)));
const bare = order.filter((f, i) => /(^|[^\r])\n/.test(parts[i].toString('latin1')));
if (bare.length) { console.error('Pieces with LF line endings (use CRLF): ' + bare.join(', ')); process.exit(1); }
const built = Buffer.concat(parts);
/* the build number in the header is typed text: it must be the newest build of the What's new list */
const page = built.toString('utf8'), newest = (/id="kui-builds">\[\{"n": ?(\d+)/.exec(page) || [])[1], typed = page.slice(page.indexOf('id="kh-build"')).split('</button>')[0].match(/\d{4}/g) || [];
if (!newest || !typed.length || typed.some(n => n !== newest)) { console.error(`The header shows build ${typed.join(', ') || '?'}, but the newest build in src/data/kui-builds.html is ${newest}. Correct src/page-top.html.`); process.exit(1); }
if (process.argv.includes('--check')) {
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT) : Buffer.alloc(0);
  if (!cur.equals(built)) { console.error('ui-style-atlas.html is out of date with src/. Run: node scripts/build.cjs'); process.exit(1); }
  console.log(`ui-style-atlas.html matches src/: ${order.length} pieces, ${built.length} bytes.`);
} else {
  fs.writeFileSync(OUT, built);
  console.log(`Wrote ui-style-atlas.html from ${order.length} pieces, ${built.length} bytes.`);
}
