#!/usr/bin/env node
// Makes the picture that an app shows for a link to a pattern page: share/<id>.jpg, 1200 x 630, with the name of the pattern and its own demo.
//   node scripts/share-pictures.cjs                  make the pictures that are missing or older than their demo
//   node scripts/share-pictures.cjs --only modal,toc make these again
//   node scripts/share-pictures.cjs --check          no browser; exit 1 if a picture is missing, older than its demo, or left over
// Run it after scripts/pattern-pages.cjs, because it opens those pages. scripts/share-pictures.json holds what each picture was made from.
// Needs Playwright with Chromium, as scripts/agent-files.cjs does: PLAYWRIGHT_DIR and CHROMIUM_PATH.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { serve, launch } = require('./keys/run.cjs');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'share'), DATA = path.join(__dirname, 'share-pictures.json');
const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'patterns.json'), 'utf8')).patterns, args = process.argv.slice(2);
const only = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',') : null, made = fs.existsSync(DATA) ? JSON.parse(fs.readFileSync(DATA, 'utf8')) : {};
/* Demos that say more after one step. The step is what a visitor would do; nothing is drawn by hand */
const press = (sel, n = 0) => async s => { await s.locator(sel).nth(n).click({ timeout: 4000 }); };
const STEP = {
  datepicker: press('button'), contextmenu: press('.mo'), splitbtn: press('.more'), disclosure: press('summary'),
};
const KIND = { styles: 'Visual style', layouts: 'Layout', navigation: 'Navigation pattern', interaction: 'UI pattern', ai: 'AI pattern', honest: 'Honest data', charts: 'Chart', laws: 'UX law', access: 'Accessibility and motion', approaches: 'Design method' };
const line = p => { const a = String(p.alsoCalled || '').replace(/\([^)]*\)/g, '').split(/[,;]/).map(x => x.trim()).filter(Boolean).slice(0, 2).join(', '); return a && a.length < 58 ? 'Also called ' + a : KIND[p.section] + ', live demo and code'; };
const hash = p => crypto.createHash('sha256').update([p.title, line(p), p.code.html, p.code.css, p.code.js, String(STEP[p.id] || '')].join('\n')).digest('hex').slice(0, 10);
const file = id => path.join(OUT, id + '.jpg'), old = P.filter(p => made[p.id] !== hash(p) || !fs.existsSync(file(p.id)));
const left = fs.existsSync(OUT) ? fs.readdirSync(OUT).filter(f => !P.some(p => p.id + '.jpg' === f)) : [];
if (args.includes('--check')) { if (old.length || left.length) { console.log(`Share pictures to make: ${old.map(p => p.id).join(', ') || 'none'}. Left over: ${left.join(', ') || 'none'}. Run node scripts/share-pictures.cjs.`); process.exit(1); } console.log(`${P.length} share pictures match their demos.`); process.exit(0); }
const mark = fs.readFileSync(path.join(ROOT, 'src/css/02-header-footer.css'), 'utf8').match(/--kui-mark:url\("([^"]+)"\)/)[1], W = 736, H = 292;

async function one(b, origin, p) {
  const c = await b.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, colorScheme: 'light', reducedMotion: 'reduce', serviceWorkers: 'block', locale: 'en-US', timezoneId: 'UTC' });
  try {
    await c.addInitScript(() => { let n = 7; Math.random = () => (n = n * 16807 % 2147483647) / 2147483647; });
    const g = await c.newPage(); await g.clock.install({ time: new Date('2026-06-10T10:00:00Z') });
    await g.goto(`${origin}/patterns/${p.id}/`); await g.evaluate(() => document.fonts.ready.then(() => 1));
    const s = g.locator('.stage').first();
    /* the demo gets the shape of the picture and at least its own natural height, in a larger area of the same shape if it needs one, so nothing is cut or pressed together.
       It stands outside the column of the page, which would clip it */
    const size = (w, h) => s.evaluate((e, [w, h]) => { if (!document.getElementById('area')) { const d = document.createElement('div'); d.id = 'area'; d.style.cssText = 'position:fixed;left:0;top:0;z-index:99999'; document.body.append(d); const at = [e, ...e.querySelectorAll('*')].filter(x => x.scrollTop || x.scrollLeft).map(x => [x, x.scrollTop, x.scrollLeft]); d.append(e); at.forEach(([x, t, l]) => { x.scrollTop = t; x.scrollLeft = l; }); e.style.cssText += ';max-width:none!important;border-radius:0!important;border:0!important;margin:0!important'; }
      document.getElementById('area').style.width = w + 'px'; e.style.setProperty('width', w + 'px', 'important'); if (h) e.style.setProperty('height', h + 'px', 'important'); else e.style.removeProperty('height'); return e.offsetHeight; }, [Math.round(w), h && Math.round(h)]);
    let k = 1, own = await size(W); while (own > H * k + 1 && k < 1.65) { k += .05; own = await size(W * k); }
    const low = own - H * k; await size(W * k, H * k);
    await g.waitForTimeout(500); if (STEP[p.id]) await STEP[p.id](s, g);
    await g.mouse.move(2, 2); await g.evaluate(() => document.activeElement && document.activeElement.blur()); await g.waitForTimeout(900);
    const shot = (await s.screenshot({ animations: 'disabled' })).toString('base64');
    await g.evaluate(([t, sub, img, mark]) => {
      document.body.innerHTML = `<div id="share" style="position:fixed;left:0;top:0;z-index:9;width:1200px;height:630px;background:#0e1015;color:#e7e9ee;box-sizing:border-box;padding:40px 48px 0;overflow:hidden">
<div style="display:flex;justify-content:space-between;gap:32px;height:118px"><div style="min-width:0"><div id="t" style="font:700 60px/1.05 'Bricolage Grotesque',system-ui,sans-serif;letter-spacing:-.02em;white-space:nowrap;height:63px;display:flex;align-items:center"></div><div id="u" style="font:400 24px/1.3 Figtree,system-ui,sans-serif;color:#9aa3b2;margin-top:8px"></div></div>
<div style="display:flex;gap:12px;align-items:center;height:63px;font:700 32px/1 'Bricolage Grotesque',system-ui,sans-serif"><i style="width:40px;height:35px;background:#e7e9ee;-webkit-mask:url('${mark}') center/contain no-repeat"></i>kindofui</div></div>
<div style="width:1104px;height:438px;border-radius:12px;margin-top:14px;overflow:hidden"><img src="data:image/png;base64,${img}" alt="" style="display:block;width:1108px;height:440px;margin:-1px 0 0 -2px"></div></div>`;
      const h = document.getElementById('t'); h.textContent = t; document.getElementById('u').textContent = sub; let z = 60; while (h.scrollWidth > 860 && z > 30) h.style.fontSize = --z + 'px';
    }, [p.title, line(p), shot, mark]);
    await g.waitForTimeout(150); await g.locator('#share').screenshot({ path: file(p.id), type: 'jpeg', quality: 80, scale: 'css' });
    return { k: +k.toFixed(1), low: Math.round(low) };
  } finally { await c.close(); }
}
(async () => {
  const todo = only ? P.filter(p => only.includes(p.id)) : old; fs.mkdirSync(OUT, { recursive: true });
  const srv = await serve(ROOT), origin = 'http://127.0.0.1:' + srv.address().port, b = await launch(), bad = []; let i = 0;
  const lane = async () => { while (i < todo.length) { const p = todo[i++]; try { const r = await one(b, origin, p); made[p.id] = hash(p); if (r.low > 2) console.log(`${p.id}: ${r.low} px do not fit`); } catch (e) { bad.push(p.id); console.log(`${p.id}: ${String(e.message).split('\n')[0]}`); } } };
  await Promise.all([lane(), lane(), lane(), lane(), lane(), lane()]); await b.close(); srv.close();
  const all = {}; P.forEach(p => { if (made[p.id]) all[p.id] = made[p.id]; }); fs.writeFileSync(DATA, JSON.stringify(all, null, 1) + '\n');
  console.log(`${todo.length - bad.length} pictures made, ${bad.length} failed. ${(fs.readdirSync(OUT).reduce((n, f) => n + fs.statSync(path.join(OUT, f)).size, 0) / 1e6).toFixed(1)} MB in share/.`); process.exit(bad.length ? 1 : 0);
})();
