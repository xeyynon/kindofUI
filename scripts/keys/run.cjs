#!/usr/bin/env node
// Presses the keys of the key contracts on the built pattern pages, which run the same code that visitors copy, and writes the lines that
// passed to src/data/kui-keys.html, with the browser and the date. The cards, the prompts, p/*.md and patterns.json show only those lines.
//   node scripts/keys/run.cjs                     press the keys and write the data file; exit 1 if a line fails (then nothing is written)
//   node scripts/keys/run.cjs --check             press the keys and compare; exit 1 if a line fails or the data file is out of date
//   node scripts/keys/run.cjs --only tabs,modal   only these patterns, for work on a demo; writes nothing
//   --base <folder>                               take the pages from another folder, for example a copy with a planted fault; writes nothing
// Run it after scripts/pattern-pages.cjs. If the data file changed, build again: build, agent-files, build, pattern-pages.
// Needs Playwright with Chromium, as scripts/agent-files.cjs does: PLAYWRIGHT_DIR and CHROMIUM_PATH.
const fs = require('fs'), path = require('path'), http = require('http'), crypto = require('crypto');
const { KINDS, APG, NA } = require('./contracts.js'), makeReader = require('./page.js'), MAP = require('./patterns.cjs');
const ROOT = path.join(__dirname, '../..'), DATA = path.join(ROOT, 'src/data/kui-keys.html');
const pw = () => { try { return require('playwright'); } catch (_) { return require(path.join(process.env.PLAYWRIGHT_DIR || path.join(process.env.APPDATA || '', 'npm/node_modules/@playwright/mcp/node_modules'), 'playwright')); } };
const codeHash = p => crypto.createHash('sha256').update(p.code.html + '\n' + p.code.css + '\n' + p.code.js).digest('hex').slice(0, 10);

/* The Playwright driver: real key presses, and page.js in the page for everything else. "block" swallows one key, to prove that a line can fail. */
function driver(page, root) {
  const ask = (name, ...args) => page.evaluate(([src, r, n, a]) => { if (!window.__keysReader) window.__keysReader = new Function('return ' + src)()(r); return window.__keysReader[n](...a); }, [makeReader.toString(), root, name, args]);
  /* a key can open another page; then the question goes to the new page */
  const call = async (...a) => { try { return await ask(...a); } catch (e) { if (!/context was destroyed|navigation/i.test(e.message)) throw e; await page.waitForLoadState(); return ask(...a); } };
  const d = { wait: ms => page.waitForTimeout(ms), press: key => page.keyboard.press(key === '*' ? 'Shift+*' : key), type: text => page.keyboard.type(text, { delay: 5 }) };
  ['find', 'active', 'state', 'contains', 'focus', 'text', 'url', 'describedBy', 'clicks'].forEach(n => { d[n] = (...a) => call(n, ...a); });
  return d;
}
/* all lines of one pattern that must be shown: [kind, line, options] */
function linesOf(id) {
  return MAP[id].flatMap(([kind, o, out = {}, plus = [], part]) => { const all = KINDS[kind].lines; Object.keys(out).concat(plus).forEach(x => { if (!all.some(l => l.id === x)) throw new Error(`${id}: the contract "${kind}" has no line "${x}"`); });
    return all.filter(l => !l.only || plus.includes(l.id)).map(l => ({ kind, l, o, part, out: out[l.id] })); });
}
/* one line, with each of its keys; returns '' when it passed, else the reason */
async function runLine(d, x, hold) {
  for (const k of x.l.letters ? [x.l.keys[0]] : x.l.keys) { try { if (hold) await hold(x.l.letters ? 'letters' : k); const r = await x.l.run(d, k, x.o); if (r === NA) return NA; } catch (e) { return `${k}: ${e.message.split('\n')[0]}`; } finally { if (hold) await hold(null); } }
  return '';
}
async function serve(base) { const TYPE = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
  const s = http.createServer((q, r) => { let f = path.join(base, decodeURIComponent(q.url.split('?')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!path.resolve(f).startsWith(path.resolve(base)) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPE[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f)); });
  await new Promise(ok => s.listen(0, '127.0.0.1', ok)); return s; }
/* fonts and statistics are not part of the test; the drag and drop demo loads its library from cdnjs, as the copied code does */
const quiet = ctx => ctx.route(u => !/^(127\.0\.0\.1|cdnjs\.cloudflare\.com)$/.test(u.hostname) || u.pathname.startsWith('/_vercel'), r => r.abort());
async function launch() { const b = await pw().chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}); return b; }

async function runPattern(ctx, origin, id) {
  const page = await ctx.newPage(), errs = []; page.on('pageerror', e => errs.push(e.message)); const out = [];
  try { await page.goto(`${origin}/patterns/${id}/`); await page.waitForTimeout(300); if (id === 'dragdrop' || id === 'kanban') await page.waitForFunction(() => window.Sortable, null, { timeout: 15000 }); const d = driver(page, '.k-demo');
    for (const x of linesOf(id)) out.push({ ...x, why: await runLine(d, x) }); } finally { await page.close(); }
  errs.forEach(e => out.push({ kind: 'page', l: { id: 'script error', keys: [], rule: 'guide' }, why: e })); return out;
}

async function main() {
  const arg = n => { const i = process.argv.indexOf(n); return i < 0 ? null : process.argv[i + 1]; }, check = process.argv.includes('--check'), only = arg('--only'), base = arg('--base') || ROOT;
  const ids = only ? only.split(',') : Object.keys(MAP), P = JSON.parse(fs.readFileSync(path.join(base, 'patterns.json'), 'utf8')).patterns, byId = Object.fromEntries(P.map(p => [p.id, p]));
  const none = ids.filter(i => !MAP[i] || !byId[i]); if (none.length) throw new Error('No such pattern: ' + none.join(', '));
  const srv = await serve(base), origin = 'http://127.0.0.1:' + srv.address().port, b = await launch(), ctx = await b.newContext({ viewport: { width: 1280, height: 900 } }); await quiet(ctx);
  const got = {}, queue = [...ids]; await Promise.all([1, 2, 3, 4].map(async () => { for (let id; (id = queue.shift());) got[id] = await runPattern(ctx, origin, id); }));
  const browser = `Chromium ${b.version().split('.')[0]} on ${{ win32: 'Windows', darwin: 'macOS', linux: 'Linux' }[process.platform] || process.platform}`; await b.close(); srv.close();
  const bad = [], left = []; let n = 0;
  for (const id of ids) for (const x of got[id]) { const w = `${id} | ${x.kind} ${x.l.id} (${x.l.rule})`;
    if (x.out) { if (x.why === '') bad.push(`${w}: it is left out ("${x.out}"), but it passes. Show it.`); else if (x.l.rule === 'guide' && x.why !== NA && !got[id].some(y => y.kind === x.kind && y.l.instead === x.l.id && y.why === '')) bad.push(`${w}: the W3C guide asks for this line, so it cannot be left out. ${x.why}`); else left.push(`${w}: ${x.out}`); }
    else if (x.why) bad.push(`${w}: ${x.why}`); else n++; }
  left.forEach(t => console.log('Not shown: ' + t)); bad.forEach(t => console.error('FAIL ' + t));
  console.log(`${ids.length} patterns, ${n} lines passed, ${bad.length} failed. ${browser}.`);
  if (bad.length) return 1;
  /* the data: the words once for each kind, and for each pattern the names of its lines and a hash of the code that was tested */
  const kinds = {}, patterns = {};
  for (const id of ids) { patterns[id] = { code: codeHash(byId[id]), lines: got[id].filter(x => !x.out).map(x => { const k = KINDS[x.kind], l = x.l; const kk = kinds[x.kind] || (kinds[x.kind] = { guide: k.at ? { name: k.name, url: APG + k.at } : null, lines: {} });
    kk.lines[l.id] = { keys: l.keys, ...(l.join ? { join: l.join } : {}), ...(l.when ? { when: l.when } : {}), result: l.result, rule: l.rule, ...(l.rule === 'own' ? {} : { source: APG + (l.at || k.at) }) }; return x.kind + '.' + l.id + (x.part ? '.' + x.part : ''); }) }; }
  if (only || base !== ROOT) return 0;
  const RE = /id="kui-keys">([\s\S]*?)<\/script>/, old = fs.existsSync(DATA) ? JSON.parse(RE.exec(fs.readFileSync(DATA, 'utf8'))[1]) : {};
  const now = JSON.stringify({ browser, kinds, patterns }), was = JSON.stringify({ browser: old.browser, kinds: old.kinds, patterns: old.patterns });   // the date alone is not a change
  if (now === was) { console.log('src/data/kui-keys.html is up to date.'); return 0; }
  if (check) { console.error('src/data/kui-keys.html is out of date. Run node scripts/keys/run.cjs, then build again.'); return 1; }
  const date = new Date(), iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  fs.writeFileSync(DATA, `<script type="application/json" id="kui-keys">${JSON.stringify({ browser, date: iso, kinds, patterns }).replace(/</g, '\\u003c')}</script>\r\n`); console.log('Wrote src/data/kui-keys.html. Build again.'); return 0;
}
module.exports = { driver, runLine, linesOf, serve, launch, quiet, codeHash, MAP };
if (require.main === module) main().then(c => process.exit(c), e => { console.error(e); process.exit(1); });
