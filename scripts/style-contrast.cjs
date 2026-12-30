#!/usr/bin/env node
// Measures the lowest text contrast in the demo of each visual style, in a real browser, and writes it to src/data/kui-contrast.html.
//   node scripts/style-contrast.cjs                  measure all styles and write the data file
//   node scripts/style-contrast.cjs --check          measure again and compare; exit 1 if the data file is out of date
//   node scripts/style-contrast.cjs --only glass,neu only these styles; prints every text, writes nothing
//   A style with a file in src/readable/ is measured a second time with the switch "More readable" on, also at 320 px. Then no text may be under its rule.
//   node scripts/style-contrast.cjs --proof          plain colors, a gradient, a blur and a see-through text with a known answer; exit 1 if one is wrong
// Run it after scripts/pattern-pages.cjs, because it opens those pages. If the data file changed, build again.
// Needs Playwright with Chromium, as scripts/agent-files.cjs does: PLAYWRIGHT_DIR and CHROMIUM_PATH. The picture files are read by the browser itself.
//
// HOW IT MEASURES
// 1. It opens the page of the style at 1280 and at 390 px, with a light and with a dark page, four pixels for each CSS pixel. Clocks and animations stand still.
//    A demo that moves is measured at five moments of its movement. Nothing is pressed and the pointer is outside, so this is the demo at rest.
// 2. It takes four pictures of the demo: as it is, with the letters see-through, with black letters, and with white letters.
//    Black against white shows which pixels are letter. The see-through picture shows what is really behind and next to them: gradients, pictures, blur, other layers.
// 3. For each letter it takes the color that the browser really drew (so see-through text, layers and gradient text count as people see them), and the
//    pixels from 0 to 1.5 px around the shape of the letter. A shadow or a glow next to a letter counts as its background.
// 4. It works out the WCAG contrast of the letter with each of those pixels. The value of a letter is the one that a tenth of its edge has or is below:
//    one odd pixel does not count, but a letter that stands half on a light spot does. The value of a demo is its lowest letter.
//    When a text passes at another moment of the movement, the data says so ("moves").
// 5. The rule is 4.5, or 3 for large text (24 px, or 18.66 px and bold). The number is cut and not rounded up: 4.49 shows as 4.4.
//
// WHERE IT CAN BE WRONG
// - Signs with no letter and no digit (arrows, icons, drawings made of characters) are not text here. They have a rule of their own, 3 to 1.
// - Text that is cut off, covered, or out of view in a part that scrolls is not measured. Words that CSS adds (::before) are not measured.
// - Other states (hover, pressed, focus, error) are not measured, and no other width, browser, or system with other fonts.
// - Five moments can miss the worst moment of a movement.
// - Very thin letters never reach their full color. The strongest pixels of the letter are used, so the real letter can look a little weaker.
// - WCAG contrast is a formula for two colors. It does not see a busy background, small letters or thin strokes. A pass does not say that the text is easy to read.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { serve, launch } = require('./keys/run.cjs');
const ROOT = path.join(__dirname, '..'), DATA = path.join(ROOT, 'src/data/kui-contrast.html'), RE = /id="kui-contrast">([\s\S]*?)<\/script>/;
const WIDTHS = [1280, 390], SCHEMES = ['light', 'dark'], SCALE = 4, EDGE = 1.5, SHARE = .1;
const codeHash = p => crypto.createHash('sha256').update(p.code.html + '\n' + p.code.css + '\n' + p.code.js).digest('hex').slice(0, 10);

/* the extra CSS of the switch "More readable", for each style that has it, and the mark of the code that was measured with it */
const RD = path.join(ROOT, 'src/readable'), READABLE = Object.fromEntries(fs.readdirSync(RD).filter(f => f.endsWith('.css') && f !== 'switch.css').map(f => [f.slice(0, -4), fs.readFileSync(path.join(RD, f), 'utf8').replace(/\r\n/g, '\n').trimEnd()]));
const readHash = p => crypto.createHash('sha256').update(codeHash(p) + READABLE[p.id]).digest('hex').slice(0, 10);

/* in the page: one box for each letter that people can see, with its word group and its rule */
function letters(root) {
  const st = document.querySelector(root), out = [], S = st.getBoundingClientRect(), w = document.createTreeWalker(st, NodeFilter.SHOW_TEXT); let run = 0;
  const box = e => { const all = []; for (let a = e; a && st.contains(a); a = a.parentElement) { const s = getComputedStyle(a); if (a === st || /auto|scroll|hidden|clip/.test(s.overflowX + s.overflowY)) all.push(a.getBoundingClientRect()); } return all; };
  for (let n; (n = w.nextNode());) {
    const e = n.parentElement; if (!/[\p{L}\p{N}]/u.test(n.data) || e.closest('style,script,title,option') || !e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) || e.closest('button:disabled,[aria-disabled=true]')) continue;
    /* the name of a text is the words of its smallest box of its own */
    let own = e; while (own !== st && /^inline$/.test(getComputedStyle(own).display) && own.parentElement !== st) own = own.parentElement;
    const words = (own.innerText || own.textContent || n.data).split('\n').map(x => x.trim()).filter(Boolean), mine = n.data.trim().replace(/\s+/g, ' '), text = words.find(x => x.includes(mine)) || mine;
    const s = getComputedStyle(e), size = parseFloat(s.fontSize), large = size >= 24 || size >= 18.66 && +s.fontWeight >= 700, cut = box(e), r = document.createRange(); run++;
    for (let i = 0; i < n.data.length; i++) { if (!/[\p{L}\p{N}]/u.test(n.data[i])) continue; r.setStart(n, i); r.setEnd(n, i + 1);
      for (const b of r.getClientRects()) { const x = Math.max(b.left, ...cut.map(c => c.left)), y = Math.max(b.top, ...cut.map(c => c.top)), X = Math.min(b.right, ...cut.map(c => c.right)), Y = Math.min(b.bottom, ...cut.map(c => c.bottom));
        if (X - x > b.width * .6 && Y - y > b.height * .6) out.push({ run, text, ch: n.data[i], large, x: x - S.left, y: y - S.top, w: X - x, h: Y - y }); } }
  }
  /* a field shows its value as text, but the page has no box for each letter of it */
  st.querySelectorAll('input:not([type=range],[type=checkbox],[type=radio],[type=hidden]),textarea,select').forEach(e => { const b = e.getBoundingClientRect(), s = getComputedStyle(e), t = e.value || e.placeholder; if (!t || !b.width) return; const p = parseFloat(s.fontSize); run++;
    out.push({ run, text: t.slice(0, 60), ch: '', large: p >= 24, x: b.left - S.left + parseFloat(s.paddingLeft) + 2, y: b.top - S.top + 3, w: b.width - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight) - 4, h: b.height - 6 }); });
  return out;
}
/* in an empty page: the four pictures and the boxes in, one number for each letter out */
async function weigh([shots, boxes, k, edge, share]) {
  const px = []; let W, H; for (const s of shots) { const im = await createImageBitmap(await (await fetch('data:image/png;base64,' + s)).blob()); W = im.width; H = im.height; const c = new OffscreenCanvas(W, H).getContext('2d', { willReadFrequently: true }); c.drawImage(im, 0, 0); px.push(c.getImageData(0, 0, W, H).data); }
  const [now, none, black, white] = px, lin = Array.from({ length: 256 }, (_, v) => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4), L = (d, i) => .2126 * lin[d[i]] + .7152 * lin[d[i + 1]] + .0722 * lin[d[i + 2]];
  const R = Math.round(edge * k), cover = i => Math.max(Math.abs(white[i] - black[i]), Math.abs(white[i + 1] - black[i + 1]), Math.abs(white[i + 2] - black[i + 2]));
  return boxes.map(b => {
    const x0 = Math.max(0, Math.floor(b.x * k) - R), y0 = Math.max(0, Math.floor(b.y * k)), x1 = Math.min(W, Math.ceil((b.x + b.w) * k) + R), y1 = Math.min(H, Math.ceil((b.y + b.h) * k)), w = x1 - x0, h = y1 - y0; if (w < 2 || h < 2) return null;
    const m = new Float32Array(w * h); let top = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = cover(((y + y0) * W + x + x0) * 4); m[y * w + x] = v; if (v > top) top = v; }
    if (top < 13) return null;   // covered, or fully see-through: nobody sees this letter
    const ink = []; for (let i = 0; i < m.length; i++) if (m[i] >= top * .97) ink.push(L(now, ((Math.floor(i / w) + y0) * W + i % w + x0) * 4)); ink.sort((a, b) => a - b); const t = ink[ink.length >> 1];
    /* the edge: no letter here, and a letter pixel within R */
    const near = new Uint8Array(w * h); for (let i = 0; i < m.length; i++) if (m[i] > top * .5) { const cx = i % w, cy = Math.floor(i / w); for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { const x = cx + dx, y = cy + dy; if (x >= 0 && y >= 0 && x < w && y < h && dx * dx + dy * dy <= R * R) near[y * w + x] = 1; } }
    const all = []; for (let i = 0; i < m.length; i++) if (near[i] && m[i] < top * .04) { const g = L(none, ((Math.floor(i / w) + y0) * W + i % w + x0) * 4); all.push((Math.max(g, t) + .05) / (Math.min(g, t) + .05)); }
    return all.length < 8 ? null : all.sort((a, b) => a - b)[Math.floor(all.length * share)];
  });
}
const FILL = c => `*{transition:none!important;caret-color:transparent!important}.K,.K *,.K *::placeholder{-webkit-text-fill-color:${c}!important;text-decoration-color:transparent!important}.K svg text,.K svg tspan{fill:${c}!important;stroke:none!important}${c === 'transparent' ? '.K .K-clip{background-image:none!important}' : ''}`;

/* the text of one demo as the page shows it now: all letters with their contrast */
async function measure(page, lab, root) {
  const found = []; const n = await page.evaluate(() => { const a = document.getAnimations(); a.forEach(x => x.pause()); return a.length; });
  for (let m = 0; m < (n ? 5 : 1); m++) {
    if (n) await page.evaluate(m => document.getAnimations().forEach(x => { const t = x.effect.getComputedTiming(), turns = t.direction === 'alternate' ? 2 : 1; x.currentTime = Math.max(0, t.delay) + t.duration * turns * (m + .5) / 5 * (isFinite(t.duration) ? 1 : 0); }), m);
    const boxes = await page.evaluate(letters, root), st = page.locator(root).first(), shots = [];
    for (const c of [null, 'transparent', '#000', '#fff']) { await page.evaluate(([c, css, root]) => { let s = document.getElementById('K-s'); if (!s) { s = document.createElement('style'); s.id = 'K-s'; document.head.append(s); } const st = document.querySelector(root); st.classList.add('K'); st.querySelectorAll('*').forEach(e => { if (/text/.test(getComputedStyle(e).webkitBackgroundClip)) e.classList.add('K-clip'); }); s.textContent = c ? css : '*{transition:none!important;caret-color:transparent!important}'; }, [c, c && FILL(c), root]);
      shots.push((await st.screenshot({ scale: 'device', animations: 'allow' })).toString('base64')); }
    await page.evaluate(() => document.getElementById('K-s').remove());
    (await lab.evaluate(weigh, [shots, boxes, SCALE, EDGE, SHARE])).forEach((v, i) => { if (v !== null) found.push({ ...boxes[i], v, m }); });
  }
  return found;
}
/* the lowest letter of each text; then the lowest text of the demo, and the texts that are under their rule */
function sum(found) {
  const by = new Map(), at = new Map(); for (const f of found) { const k = f.text + f.large, o = by.get(k); if (!o || f.v < o.v) by.set(k, f); const t = at.get(k) || at.set(k, {}).get(k); t[f.m] = Math.min(f.v, t[f.m] ?? 99); }
  return [...by.entries()].map(([k, f]) => ({ best: Math.max(...Object.values(at.get(k))), text: f.text, ratio: Math.floor(f.v * 10 + 1e-6) / 10, rule: f.large ? 3 : 4.5, ok: f.v >= (f.large ? 3 : 4.5) - 1e-3, v: f.v, ch: f.ch })).sort((a, b) => a.v - b.v);
}
async function newPage(b, width, colorScheme) {
  const c = await b.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: SCALE, colorScheme, serviceWorkers: 'block', bypassCSP: true });
  await c.route(u => !['127.0.0.1', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(u.hostname) || u.pathname.startsWith('/_vercel'), r => r.abort()); return c;
}

async function proof(b, lab) {
  const c = await newPage(b, 1280, 'light'), p = await c.newPage(), bad = [], t = (name, html, want, tol = .06) => cases.push([name, html, want, tol]), cases = [];
  const S = 'width:300px;padding:20px;font:16px Arial;';
  t('black on white', `<div class="stage" style="${S}background:#fff;color:#000">Plain words</div>`, 21);
  t('#777 on white', `<div class="stage" style="${S}background:#fff;color:#777">Plain words</div>`, 4.48);
  t('see-through black, half, on white', `<div class="stage" style="${S}background:#fff;color:rgba(0,0,0,.5)">Plain words</div>`, 3.95, .1);
  t('the same with opacity', `<div class="stage" style="${S}background:#fff;color:#000"><p style="opacity:.5">Plain words</p></div>`, 3.95, .15);
  t('one bad letter over a grey block', `<div class="stage" style="${S}background:linear-gradient(90deg,#777 0 40px,#fff 40px);color:#000">Plain words</div>`, 4.69);
  t('white on a white part of a gradient', `<div class="stage" style="${S}background:linear-gradient(90deg,#000 0 60px,#fff 60px);color:#fff">Plain words that go on</div>`, 1);
  t('a layer over the text', `<div class="stage" style="${S}background:#fff;color:#000;position:relative">Plain words<i style="position:absolute;inset:0;background:rgba(255,255,255,.5)"></i></div>`, 3.95, .1);
  t('blur: black and white stripes become grey', `<div class="stage" style="${S}background:repeating-linear-gradient(90deg,#000 0 2px,#fff 2px 4px);color:#fff"><p style="margin:0;padding:30px;backdrop-filter:blur(12px)">Plain words</p></div>`, 3.95, .25);
  t('letters filled with a gradient', `<div class="stage" style="${S}background:#fff"><p style="background:linear-gradient(#777,#777);-webkit-background-clip:text;color:transparent">Plain words</p></div>`, 4.48);
  t('text in a drawing', `<div class="stage" style="${S}background:#fff"><svg width="200" height="40"><text x="5" y="25" fill="#777">Plain words</text></svg></div>`, 4.48);
  for (const [name, html, want, tol] of cases) { await p.setContent('<!doctype html><body>' + html); const r = sum(await measure(p, lab, '.stage'))[0], ok = r && Math.abs(r.v - want) <= tol; if (!ok) bad.push(name); console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: expected ${want}, got ${r ? r.v.toFixed(2) : 'nothing'}`); }
  await c.close(); return bad.length;
}

async function main() {
  const arg = n => { const i = process.argv.indexOf(n); return i < 0 ? null : process.argv[i + 1]; }, only = arg('--only'), check = process.argv.includes('--check');
  const b = await launch(), lab = await (await b.newContext()).newPage();
  if (process.argv.includes('--proof')) { const n = await proof(b, lab); await b.close(); return n ? 1 : 0; }
  const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'patterns.json'), 'utf8')).patterns.filter(p => p.section === 'styles'), mine = only ? P.filter(p => only.split(',').includes(p.id)) : P, srv = await serve(ROOT), origin = 'http://127.0.0.1:' + srv.address().port, got = {}, on = {}, font = [];
  for (const w of [...WIDTHS, 320]) for (const s of SCHEMES) { const c = await newPage(b, w, s);
    for (const p of mine) { if (!WIDTHS.includes(w) && !READABLE[p.id]) continue; const page = await c.newPage(); await page.clock.install(); await page.goto(`${origin}/patterns/${p.id}/`); await page.clock.runFor(1500); await page.evaluate(() => document.fonts.ready); if (!await page.evaluate(() => [...document.fonts].some(f => f.status === 'loaded')) && !font.includes(p.id)) font.push(p.id);
      const say = (r, t = '') => { if (only) sum(r).forEach(x => console.log(`${p.id}${t} ${w} ${s} ${x.v.toFixed(2)} (${x.rule})${x.ok ? '' : ' UNDER'} "${x.text}" at "${x.ch}"`)); };
      if (WIDTHS.includes(w)) { const r = await measure(page, lab, '.k-demo .stage'); (got[p.id] = got[p.id] || []).push(...r); say(r); }
      if (READABLE[p.id]) { await page.getByRole('switch', { name: 'More readable' }).check(); await page.mouse.move(0, 0); const r = await measure(page, lab, '.k-demo .stage'); (on[p.id] = on[p.id] || []).push(...r); say(r, ' more readable'); }
      await page.close(); }
    await c.close(); }
  const browser = `Chromium ${b.version().split('.')[0]} on ${{ win32: 'Windows', darwin: 'macOS', linux: 'Linux' }[process.platform] || process.platform}`; await b.close(); srv.close();
  if (font.length) console.log('No web font came for: ' + font.join(', ') + '. The numbers can differ a little.');
  const cards = {}, none = [];
  for (const p of mine) { const all = sum(got[p.id]); if (!all.length) { none.push(p.id); continue; } const low = all[0]; cards[p.id] = { code: codeHash(p), low: low.ratio, rule: low.rule, text: low.text, under: all.filter(x => !x.ok).map(x => ({ text: x.text, ratio: x.ratio, rule: x.rule, ...(x.best >= x.rule ? { moves: true } : {}) })) };
    console.log(`${p.id}: ${low.ratio} (rule ${low.rule})${cards[p.id].under.length ? ' UNDER: ' + cards[p.id].under.map(x => `"${x.text}" ${x.ratio}/${x.rule}${x.moves ? ' moves' : ''}`).join(', ') : ''}`); }
  const weak = mine.filter(p => { if (!READABLE[p.id]) return false; const all = sum(on[p.id] || []), r = all[0]; if (!r) return true; if (cards[p.id]) cards[p.id].readable = { code: readHash(p), low: r.ratio, rule: r.rule }; console.log(`${p.id}, more readable: ${r.ratio} (rule ${r.rule})`); return all.some(x => !x.ok); }).map(p => p.id);
  if (weak.length) { console.error('With "More readable" on, a text is under its rule in: ' + weak.join(', ')); return 1; }
  if (none.length) { console.error('No text was measured in: ' + none.join(', ')); return 1; }
  console.log(`${mine.length} styles, ${mine.filter(p => !cards[p.id].under.length).length} at or over the rule. ${browser}.`); if (only) return 0;
  const old = fs.existsSync(DATA) ? JSON.parse(RE.exec(fs.readFileSync(DATA, 'utf8'))[1]) : {};
  if (JSON.stringify([browser, cards]) === JSON.stringify([old.browser, old.cards])) { console.log('src/data/kui-contrast.html is up to date.'); return 0; }
  if (check) { console.error('src/data/kui-contrast.html is out of date. Run node scripts/style-contrast.cjs, then build again.'); return 1; }
  const d = new Date(), date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  fs.writeFileSync(DATA, `<script type="application/json" id="kui-contrast">${JSON.stringify({ browser, date, widths: WIDTHS, cards }).replace(/</g, '\\u003c')}</script>\r\n`); console.log('Wrote src/data/kui-contrast.html. Build again.'); return 0;
}
module.exports = { codeHash, RE, READABLE, readHash, measure, sum, newPage };
if (require.main === module) main().then(c => process.exit(c), e => { console.error(e); process.exit(1); });
