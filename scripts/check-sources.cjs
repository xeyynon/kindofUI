#!/usr/bin/env node
// Checks the quotes in src/data/kui-sources.html: fetches each address, looks for the exact words, prints found, changed or blocked.
//   node scripts/check-sources.cjs                 check every quote, then the control run
//   node scripts/check-sources.cjs --only tabs,fab check only these cards
//   node scripts/check-sources.cjs --write         also write today's date on each quote that was found
//   node scripts/check-sources.cjs --cache <dir>   keep each page in <dir> and use a kept page again (for repeated runs while you edit)
//   node scripts/check-sources.cjs --guides       check the quotes of the comparison pages (src/guides/*.js), not those of the cards
// found: the page holds the words. changed: the page opened, but the words are not there. blocked: the page did not open, or robots.txt says no.
// Control run: the same pages, with one word changed in each quote. It must find 0. If it finds one, the search is too loose.
// Polite: robots.txt first, one request at a time for each host, a pause between two requests to one host (60 s for nngroup.com), a plain user agent.
// A found quote proves that the words are there. It does not prove that the advice is true, or that the quote backs our sentence: a person must read it.
// Plain Node 20 or newer, no packages.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const FILE = path.join(__dirname, '..', 'src', 'data', 'kui-sources.html');
const BOT = 'quote-check', UA = `Mozilla/5.0 (compatible; ${BOT}/1.0)`;
const PAUSE = { 'www.nngroup.com': 60000 }, PAUSE_DEFAULT = 3000, TIMEOUT = 30000;
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- read a page as plain text ---------- */
const NAMED = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", rsquo: "'", lsquo: "'", ldquo: '"', rdquo: '"', ndash: '-', mdash: '-', hellip: '...', eacute: 'é', uuml: 'ü', ouml: 'ö', auml: 'ä', shy: '' };
const decode = s => s.replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(+d)).replace(/&([a-z]+);/gi, (m, n) => NAMED[n.toLowerCase()] ?? m);
/* same letters, one kind of quote mark, dash and space; case does not count */
const plain = s => s.replace(/[\u2018\u2019\u201b\u2032]/g, "'").replace(/[\u201c\u201d\u2033]/g, '"').replace(/[\u2010-\u2015\u2212]/g, '-').replace(/\u2026/g, '...').replace(/[\u00ad\u200b-\u200d\u2060\ufeff]/g, '').replace(/[\s\u00a0]+/g, ' ').trim();
const norm = s => plain(s).toLowerCase();
const INLINE = 'a|abbr|acronym|b|bdi|bdo|big|cite|code|dfn|em|font|i|ins|kbd|mark|q|s|small|span|strong|sub|sup|tt|u|var|wbr';
function htmlText(h) {
  h = h.replace(/<!--[\s\S]*?-->/g, ' ').replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1\s*>/gi, ' ');
  return decode(h.replace(new RegExp(`</?(?:${INLINE})(?=[\\s>/])[^>]*>`, 'gi'), '').replace(/<[^>]+>/g, ' '));
}
/* Apple's guidelines are drawn by a script; the words come from the page's own data file */
function appleText(j) {
  const d = JSON.parse(j), refs = d.references || {}, one = n => n.text ?? (n.type === 'reference' ? (refs[n.identifier] || {}).title || '' : (n.inlineContent || []).map(one).join('')), out = [];
  const walk = n => { if (Array.isArray(n)) return n.forEach(walk); if (!n || typeof n !== 'object') return; if (Array.isArray(n.inlineContent)) { out.push(n.inlineContent.map(one).join('')); return; } if (typeof n.text === 'string') out.push(n.text); Object.entries(n).forEach(([k, v]) => { if (k !== 'references') walk(v); }); };
  if (Array.isArray(d.abstract)) out.push(d.abstract.map(one).join('')); walk(d.primaryContentSections); walk(d.sections); return out.join('\n');
}
/* a study's summary, from the open index OpenAlex: a list of words with their places */
function abstractText(j) { const w = [], x = JSON.parse(j).abstract_inverted_index || {}; for (const k in x) x[k].forEach(i => { w[i] = k; }); return w.join(' '); }
const mdText = t => decode(t.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*`]/g, '').replace(/<[^>]+>/g, ' '));

/* the address that holds the words, and how to read it */
function place(u) {
  const apple = u.match(/^https:\/\/developer\.apple\.com\/design\/([^#?]+)/), doi = u.match(/^https:\/\/doi\.org\/(.+)$/), gh = u.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/blob\/(.+\.md)$/);
  if (apple) return { from: 'https://developer.apple.com/tutorials/data/design/' + apple[1].replace(/\/$/, '') + '.json', read: appleText };
  if (doi) return { from: 'https://api.openalex.org/works/doi:' + doi[1] + '?select=abstract_inverted_index', read: abstractText };
  if (gh) return { from: `https://raw.githubusercontent.com/${gh[1]}/${gh[2]}`, read: mdText };
  return { from: u.replace(/#.*$/, ''), read: htmlText };
}

/* ---------- polite fetch ---------- */
const robots = {}, queue = {}, last = {}, gap = {};
const raw = async u => fetch(u, { redirect: 'manual', signal: AbortSignal.timeout(TIMEOUT), headers: { 'user-agent': UA, 'accept-language': 'en', accept: 'text/html,application/json,text/plain;q=0.9,*/*;q=0.5' } });
/* one request at a time for each host, with a pause after the last one */
function slow(host, job) {
  const run = async () => { const wait = (last[host] || 0) + Math.max(PAUSE[host] ?? PAUSE_DEFAULT, gap[host] || 0) - Date.now(); if (wait > 0) await sleep(wait); try { return await job(); } finally { last[host] = Date.now(); } };
  const p = (queue[host] || Promise.resolve()).then(run, run); queue[host] = p.catch(() => {}); return p;
}
function parseRobots(t) {
  const groups = []; let g = null, open = false;
  for (const line of t.split(/\r?\n/)) { const m = line.replace(/#.*/, '').match(/^\s*([\w-]+)\s*:\s*(.*?)\s*$/); if (!m) continue; const k = m[1].toLowerCase(), v = m[2];
    if (k === 'user-agent') { if (!open) groups.push(g = { who: [], rules: [], delay: 0 }); open = true; g.who.push(v.toLowerCase()); } else if (g) { open = false; if ((k === 'allow' || k === 'disallow') && v) g.rules.push([k === 'allow', v]); if (k === 'crawl-delay') g.delay = +v * 1000 || 0; } }
  const mine = groups.filter(x => x.who.some(w => w !== '*' && BOT.includes(w))), use = mine.length ? mine : groups.filter(x => x.who.includes('*'));
  return { rules: use.flatMap(x => x.rules), delay: Math.max(0, ...use.map(x => x.delay)) };
}
async function allowed(u) {
  const { origin, host, pathname, search } = new URL(u);
  robots[origin] ??= slow(host, async () => { let r = await raw(origin + '/robots.txt'); for (let i = 0; i < 5 && r.status >= 300 && r.status < 400; i++) r = await raw(new URL(r.headers.get('location'), r.url || origin).href);
    if (r.status >= 500) throw new Error('robots.txt answers ' + r.status); return r.ok ? parseRobots(await r.text()) : { rules: [], delay: 0 }; });
  const { rules, delay } = await robots[origin]; gap[host] = delay; if (host in last && PAUSE[host] === undefined && !delay) last[host] = Math.min(last[host], Date.now() - PAUSE_DEFAULT + 1000);
  let best = [true, '']; for (const [ok, p] of rules) { const re = new RegExp('^' + p.replace(/[.+?^{}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\?\$$/, '$')); if (re.test(pathname + search) && (p.length > best[1].length || (p.length === best[1].length && ok))) best = [ok, p]; }
  return best[0];
}
async function page(u, cache) {
  const f = cache && path.join(cache, crypto.createHash('sha1').update(u).digest('hex') + '.txt');
  if (f && fs.existsSync(f)) return { status: 200, body: fs.readFileSync(f, 'utf8') };
  let at = u;
  for (let hop = 0; hop < 6; hop++) {
    if (!await allowed(at)) return { status: 0, why: 'robots.txt does not allow it' };
    const r = await slow(new URL(at).host, () => raw(at).then(async r => ({ status: r.status, to: r.headers.get('location'), type: r.headers.get('content-type') || '', body: await r.text() })));
    if (r.status >= 300 && r.status < 400 && r.to) { at = new URL(r.to, at).href; continue; }
    if (r.status !== 200) return { status: r.status, why: 'the site answers ' + r.status };
    if (/pdf|image|octet/.test(r.type)) return { status: 0, why: 'not a text page (' + r.type + ')' };
    if (f) { fs.mkdirSync(cache, { recursive: true }); fs.writeFileSync(f, r.body); }
    return { status: 200, body: r.body };
  }
  return { status: 0, why: 'too many redirects' };
}
async function words(u, cache) { const p = place(u); let r; for (let i = 0; i < 2; i++) { try { r = await page(p.from, cache); if (r.status < 500) break; } catch (e) { r = { status: 0, why: (e.cause && e.cause.code) || e.message }; delete robots[new URL(p.from).origin]; } } if (r.status !== 200) return { why: r.why }; try { return { text: plain(p.read(r.body)) }; } catch (e) { return { why: 'could not read the page: ' + e.message }; } }

/* ---------- the data file: one card on each line ---------- */
const load = () => JSON.parse(fs.readFileSync(FILE, 'utf8').replace(/^[\s\S]*?<script[^>]*>/, '').replace(/<\/script>\s*$/, ''));
const save = d => fs.writeFileSync(FILE, `<script type="application/json" id="kui-sources">{"cards":{\r\n${Object.entries(d.cards).map(([id, r]) => JSON.stringify(id) + ':' + JSON.stringify(r).replace(/</g, '\\u003c')).join(',\r\n')}\r\n}}</script>\r\n`);
/* one word in the middle becomes a word that no page has */
const spoil = q => { const w = q.split(' '); w[w.length >> 1] = 'zqxv'; return w.join(' '); };

module.exports = { words, place, load, save, norm, plain, FILE };
if (require.main === module) (async () => {
  const arg = n => { const i = process.argv.indexOf(n); return i < 0 ? '' : process.argv[i + 1]; }, only = arg('--only').split(',').filter(Boolean), cache = arg('--cache'), today = new Date().toISOString().slice(0, 10);
  const guides = process.argv.includes('--guides'), DIR = path.join(__dirname, '..', 'src', 'guides'), data = load(), rows = guides ? fs.readdirSync(DIR).filter(f => f.endsWith('.js')).flatMap(f => require(path.join(DIR, f)).items).filter(x => x.facts && (!only.length || only.includes(x.a) || only.includes(x.b))).flatMap(x => x.facts.map(q => ({ id: x.a + '+' + x.b, s: { url: q[4], quote: q[5] } }))) : Object.entries(data.cards).filter(([id]) => !only.length || only.includes(id)).flatMap(([id, r]) => r.filter(s => s.kind !== 'opinion').map(s => ({ id, s })));
  const auto = rows.filter(r => !r.s.byHand), pages = {}, n = { found: 0, changed: 0, blocked: 0 }; let control = 0, tried = 0;
  auto.forEach(({ s }) => { pages[s.url] ??= words(s.url, cache); });
  console.log(`${auto.length} quotes on ${Object.keys(pages).length} pages. nngroup.com pages take one minute each.`);
  await Promise.all(auto.map(async ({ id, s }) => { const p = await pages[s.url], r = p.why ? 'blocked' : norm(p.text).includes(norm(s.quote)) ? 'found' : 'changed'; n[r]++;
    if (!p.why) { tried++; if (norm(p.text).includes(norm(spoil(s.quote)))) { control++; console.log('CONTROL FOUND', id, s.quote); } }
    if (r === 'found') s.found = today; console.log(r.padEnd(8), id.padEnd(16), s.url + (p.why ? '  (' + p.why + ')' : '')); }));
  rows.filter(r => r.s.byHand).forEach(({ id, s }) => console.log('by hand ', id.padEnd(16), s.url + '  (' + s.byHand + ')'));
  if (process.argv.includes('--write') && !guides) save(data);
  const op = Object.values(data.cards).filter(r => r.every(s => s.kind === 'opinion')).length;
  console.log(`\n${n.found} found, ${n.changed} changed, ${n.blocked} blocked, ${rows.length - auto.length} checked by hand. Cards marked as our opinion: ${op}.\nControl run, one word changed in each quote: ${control} of ${tried} found (must be 0).`);
  process.exit(n.changed || control ? 1 : 0);
})();
