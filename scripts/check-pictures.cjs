#!/usr/bin/env node
// Checks our pictures of real products: src/pictures/list.json and the folder pictures/.
//   node scripts/check-pictures.cjs
// It fails when a picture has no entry or no licence, when an entry has no file, and when a file is too big or has another size than the list says.
// scripts/pattern-pages.cjs runs the same check before it writes a page. No network, plain Node, no packages.
// Before you add a picture: read the licence of the code, the terms of the site and its robots.txt. Show no names, faces, posts or photos of people.
const fs = require('fs'), path = require('path');
const MAX_BYTES = 60 * 1024, MAX_WIDTH = 1200, OPEN = /^(MIT|Apache-2\.0|BSD-[23]-Clause|MPL-2\.0|ISC|A?GPL-[23]\.0( or later)?)$/, DAY = /^\d{4}-\d\d-\d\d$/, WEB = /^https:\/\/\S+$/;

/* width and height from the first bytes of a WebP file: lossy (VP8), lossless (VP8L) or extended (VP8X) */
function webpSize(b) {
  if (b.toString('latin1', 0, 4) !== 'RIFF' || b.toString('latin1', 8, 12) !== 'WEBP') return null;
  const kind = b.toString('latin1', 12, 16);
  if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (kind === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >>> 14) & 0x3fff) + 1]; }
  return kind === 'VP8X' ? [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1] : null;
}

module.exports = function checkPictures(root, ids) {
  const dir = path.join(root, 'pictures'), { products, pictures } = JSON.parse(fs.readFileSync(path.join(root, 'src', 'pictures', 'list.json'), 'utf8')), faults = [], used = new Set();
  let bytes = 0;
  for (const [id, x] of Object.entries(pictures)) {
    const bad = t => faults.push(`${id}: ${t}`), p = products[x.product], fp = path.join(dir, String(x.file));
    if (ids && !ids.includes(id)) bad('no pattern has this name');
    if (!p) bad(`no product "${x.product}", so no licence`);
    else {
      if (!OPEN.test(p.licence || '')) bad(`"${p.licence || ''}" is not on the list of open source licences`);
      if (!WEB.test(p.licenceUrl || '')) bad('no address for the licence');
      if (!DAY.test(p.licenceRead || '')) bad('no date on which the licence was read');
    }
    if (!DAY.test(x.date || '')) bad('no date');
    if (!WEB.test(x.address || '')) bad('no address of the page');
    if ((x.alt || '').length < 30) bad('the alt text is missing or too short');
    if (!x.look) bad('no caption');
    if (!/^[a-z0-9-]+\.webp$/.test(x.file || '')) { bad('the file name must be small letters and end in .webp'); continue; }
    used.add(x.file);
    if (!fs.existsSync(fp)) { bad(`no file pictures/${x.file}`); continue; }
    const b = fs.readFileSync(fp), size = webpSize(b); bytes += b.length;
    if (b.length > MAX_BYTES) bad(`${x.file} has ${b.length} bytes, more than ${MAX_BYTES}`);
    if (!size || size[0] !== x.width || size[1] !== x.height) bad(`${x.file} is ${size && size.join(' x ')}, the list says ${x.width} x ${x.height}`);
    else if (size[0] > MAX_WIDTH) bad(`${x.file} is wider than ${MAX_WIDTH} px`);
  }
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) if (!used.has(f)) faults.push(`pictures/${f} has no entry, so no licence`);
  return { products, pictures, faults, bytes };
};

if (require.main === module) {
  const root = path.join(__dirname, '..'), ids = JSON.parse(fs.readFileSync(path.join(root, 'patterns.json'), 'utf8')).patterns.map(p => p.id), r = module.exports(root, ids);
  if (r.faults.length) { console.error(`${r.faults.length} faults in the pictures:\n${r.faults.join('\n')}`); process.exit(1); }
  console.log(`${Object.keys(r.pictures).length} pictures of ${new Set(Object.values(r.pictures).map(x => x.product)).size} products, ${r.bytes} bytes. Each one has a file, a licence and a date.`);
}
