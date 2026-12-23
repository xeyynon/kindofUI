#!/usr/bin/env node
// Checks that the "Use it in a real product" links (src/data/kui-products.html) still answer.
// It asks for each address once, one at a time. It waits before each one (1.5 s, or longer if robots.txt asks for it),
// and it leaves out an address that robots.txt closes to all robots.
//   node scripts/check-products.cjs            check every address
//   node scripts/check-products.cjs tabs toc   check only these cards
// Prints one line per address:
//   ok     the address answers
//   moved  it answers at another address: update the link
//   gone   the page or the site does not exist: use the pattern again and find a new link
//   ?      no clear answer (blocked, busy, no network): open it by hand
// Exit code 1 if an address is gone. An "ok" shows only that the page answers, not that the pattern is still on it.
// Plain Node, no packages.
const fs = require('fs'), path = require('path');
const FILE = path.join(__dirname, '..', 'src', 'data', 'kui-products.html'), WAIT = 1500, TIMEOUT = 25000;
const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; link-check)' };
const all = JSON.parse(/<script[^>]*id="kui-products">([\s\S]*?)<\/script>/.exec(fs.readFileSync(FILE, 'utf8'))[1]);
const only = process.argv.slice(2), unknown = only.filter(id => !all[id]);
if (unknown.length) { console.error('No link for: ' + unknown.join(', ')); process.exit(2); }
const pause = ms => new Promise(r => setTimeout(r, ms));
const get = u => fetch(u, { headers: UA, redirect: 'follow', signal: AbortSignal.timeout(TIMEOUT) });
const drop = r => r.body ? r.body.cancel().catch(() => {}) : null;   // the status is enough, so the page itself is not downloaded
const plain = u => { const x = new URL(u); return x.host + x.pathname.replace(/\/$/, '') + x.search; };

/* the rules of robots.txt for "*": is the path open (the longest rule that fits it wins), and how many seconds to wait before a request */
function robotsFor(txt, p) {
  let here = false, last = '', best = [true, 0], delay = 0;
  for (const line of txt.split(/\r?\n/)) {
    const m = /^\s*([\w-]+)\s*:\s*([^#]*)/.exec(line); if (!m) continue;
    const k = m[1].toLowerCase(), v = m[2].trim();
    if (k === 'user-agent') { if (last !== k) here = false; if (v === '*') here = true; }
    else if (here && k === 'crawl-delay') delay = Number(v) || 0;
    else if (here && v && (k === 'allow' || k === 'disallow')) {
      const end = v.endsWith('$'), re = new RegExp('^' + (end ? v.slice(0, -1) : v).replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + (end ? '$' : ''));
      if (re.test(p) && (v.length > best[1] || (v.length === best[1] && k === 'allow'))) best = [k === 'allow', v.length];
    }
    last = k;
  }
  return { open: best[0], delay };
}

(async () => {
  const robots = {}, seen = {}, count = { ok: 0, moved: 0, gone: 0, '?': 0 };
  for (const [id, { product, url }] of Object.entries(all)) {
    if (only.length && !only.includes(id)) continue;
    const u = new URL(url), key = u.origin + u.pathname + u.search;
    if (!seen[key]) {
      try {
        if (!(u.origin in robots)) { const r = await get(u.origin + '/robots.txt').catch(() => null), t = r && r.ok ? await r.text() : ''; robots[u.origin] = /^\s*</.test(t) ? '' : t; }
        const rule = robotsFor(robots[u.origin], u.pathname + u.search);
        if (!rule.open) seen[key] = ['?', 'robots.txt closes this page to robots'];
        else {
          await pause(Math.max(WAIT, rule.delay * 1000));
          const r = await get(key); drop(r);
          seen[key] = r.status === 404 || r.status === 410 ? ['gone', 'HTTP ' + r.status] : !r.ok ? ['?', 'HTTP ' + r.status] : plain(r.url) !== plain(key) ? ['moved', 'now ' + r.url] : ['ok', ''];
        }
      } catch (e) { const c = (e.cause && e.cause.code) || e.name; seen[key] = [c === 'ENOTFOUND' ? 'gone' : '?', c === 'ENOTFOUND' ? 'the site name does not exist, or there is no network' : c]; }
    }
    const [s, note] = seen[key]; count[s]++;
    console.log([s.padEnd(5), id.padEnd(14), product, url, note].filter(Boolean).join('  '));
  }
  console.log(`\n${count.ok} ok, ${count.moved} moved, ${count.gone} gone, ${count['?']} with no clear answer`);
  process.exitCode = count.gone ? 1 : 0;
})();
