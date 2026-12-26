/* Opens the site without a network. The network always goes first, so a new build wins at once; the saved page is only for a failed request.
   It reads and keeps pages of this site, and the scripts of the "Break it" button and of the three widths. An error page, a file of another site and /_vercel/ are never kept.
   To turn it off for all visitors, see sw-off.js. */
const PAGES = 'kui-pages', HOME = new URL('/', location).href, TOOLS = ['break-it', 'widths', 'guide-demos'].map(n => new URL(`/patterns/${n}.js`, location).href);   /* the scripts that a page loads: the "Break it" button, "At three widths" and the demo of a guide */
/* one name for each page: /patterns/x, /patterns/x/ and /patterns/x?a=1 are the same page. src/js/28-offline.js uses the same names */
const nameOf = url => { const u = new URL(url), p = u.pathname.replace(/\/(index|ui-style-atlas)\.html$/, '/'); return u.origin + (p.length > 1 ? p.replace(/\/$/, '') : p); };
const good = r => r.status === 200 && r.type === 'basic' && !r.redirected && /^text\/html/.test(r.headers.get('content-type'));

self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil((async () => { try { const r = await fetch(HOME); if (good(r)) await (await caches.open(PAGES)).put(HOME, r); await Promise.all(TOOLS.map(tool)); } catch (_) { /* no room or no network: the page works without the copy */ } })()); });
self.addEventListener('activate', e => e.waitUntil((async () => { try { await self.registration.navigationPreload.enable(); } catch (_) { /* older browser */ } })()));
self.addEventListener('fetch', e => { const r = e.request, u = new URL(r.url);
  if (r.method === 'GET' && r.mode === 'navigate' && u.origin === location.origin && !u.pathname.startsWith('/_vercel/')) e.respondWith(answer(e));
  else if (r.method === 'GET' && TOOLS.includes(u.href)) e.respondWith(tool(u.href)); });

/* from the network, and the kept copy when that fails */
async function tool(url) { const c = await caches.open(PAGES);
  try { const r = await fetch(url); if (r.status === 200 && /javascript/.test(r.headers.get('content-type'))) await c.put(url, r.clone()).catch(() => {}); return r; } catch (err) { const old = await c.match(url, { ignoreVary: true }); if (old) return old; throw err; } }

async function answer(e) {
  let r = null;
  try { r = await e.preloadResponse; } catch (_) { /* ask again below */ }
  try { r = r || await fetch(e.request); } catch (err) { const old = await saved(e.request.url).catch(() => null); if (old) return old; throw err; }
  try { if (good(r)) { const copy = r.clone(); e.waitUntil(caches.open(PAGES).then(c => c.put(nameOf(e.request.url), copy)).catch(() => {})); } } catch (_) { /* the page goes out in any case */ }
  return r;
}
async function saved(url) {
  const c = await caches.open(PAGES), page = await c.match(nameOf(url), { ignoreVary: true }); if (page) return page;
  /* a pattern page that was never opened: the home page has the same demo */
  const id = /^\/patterns\/([\w-]+)$/.exec(new URL(nameOf(url)).pathname); return id && await c.match(HOME, { ignoreVary: true }) ? Response.redirect('/#' + id[1]) : null;
}
