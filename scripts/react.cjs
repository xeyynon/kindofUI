// React components with TypeScript, one per card that has one. Used by scripts/parts.cjs, which writes the files.
//   src/react/<id>.tsx          the component, written by hand. It uses only React.
//   src/react/<id>.example.tsx  how to use it, with the content of the card. The key test presses its keys.
//   src/react/<id>.css          only what differs from the card (can be missing). A rule with the same selector as a rule of the card
//                               changes only the properties that it names; "padding: drop" takes a property away.
//                               "@root { .row: gone; .b1: same; }" is for a component that is one element: a leading .row goes from the selectors, and .b1 stands on
//                               the component itself (".kui-button.b1" and not ".kui-button .b1").
//                               A tag works too: with "button: same;" the rule is for "button.kui-neobrutal".
//                               "h4: as .ti;" gives the look of the card's h4 to the class .ti, so a title can have the right heading level.
// The rest of the CSS comes from the card itself, so a colour or a size that changes on the card also changes here.
// src/react/checked.json holds a hash of the card's HTML and JavaScript for each component. When a card changes, the build stops
// until the component was compared with the card and its keys were pressed again:  node scripts/react.cjs --checked <id>
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), DIR = path.join(ROOT, 'src/react'), SITE = 'https://kindofui.suryapratik.dev', LIST = path.join(DIR, 'checked.json');
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8').replace(/\r\n/g, '\n').trimEnd() + '\n';
const ids = () => fs.readdirSync(DIR).filter(f => /^[a-z0-9]+\.tsx$/.test(f)).map(f => f.slice(0, -4)).sort();
/* the lines that start each copy are the same for every card, so only the card's own part of the script counts */
const body = js => (js || '').replace(/^document\.querySelectorAll[\s\S]*?\n  const \$ = .*\n\n/, '');
const hash = p => crypto.createHash('sha256').update(p.code.html + '\n' + body(p.code.js)).digest('hex').slice(0, 10);
const checked = () => fs.existsSync(LIST) ? JSON.parse(fs.readFileSync(LIST, 'utf8')) : {};

/* ---------- the CSS ---------- */
function rules(css) {
  const out = []; let i = 0; const s = css.replace(/\/\*(?! fonts)[\s\S]*?\*\//g, '');
  while (i < s.length) {
    if (/\s/.test(s[i])) { i++; continue; }
    if (s.startsWith('/*', i)) { const e = s.indexOf('*/', i) + 2; out.push({ note: s.slice(i, e) }); i = e; continue; }
    const o = s.indexOf('{', i); if (o < 0) break; let d = 1, e = o + 1; while (d && e < s.length) { if (s[e] === '{') d++; if (s[e] === '}') d--; e++; }
    const head = s.slice(i, o).trim(), body = s.slice(o + 1, e - 1).trim(); i = e;
    out.push(/^@(media|supports|container)/.test(head) ? { head, rules: rules(body) } : { head, body: body.replace(/\s+/g, ' ') });
  }
  return out;
}
const parts = sel => { const out = []; let d = 0, c = ''; for (const x of sel) { if (x === '(' || x === '[') d++; if (x === ')' || x === ']') d--; if (x === ',' && !d) { out.push(c.trim()); c = ''; } else c += x; } return out.concat(c.trim()); };
const decls = b => { const out = []; let d = 0, c = ''; for (const x of b) { if (x === '(') d++; if (x === ')') d--; if (x === ';' && !d) { if (c.trim()) out.push(c.trim()); c = ''; } else c += x; } return c.trim() ? out.concat(c.trim()) : out; };

function styles(p, tsx, use) {
  const root = '.kui-' + p.id, own = (p.code.html.match(/class="stage ([^"]*)"/) || [])[1].split(' ').find(c => /^s-/.test(c));
  const extra = fs.existsSync(path.join(DIR, p.id + '.css')) ? rules(read(p.id + '.css')) : [], at0 = extra.findIndex(x => x.head === '@root'), roots = at0 < 0 ? [] : decls(extra.splice(at0, 1)[0].body), swap = roots.map(d => /^([a-z]\w*):\s*as (\.[\w-]+)$/.exec(d)).filter(Boolean), place = roots.filter(d => !/:\s*as /.test(d)).map(d => [d.slice(0, d.lastIndexOf(':')).trim(), /gone$/.test(d)]);
  const lift = s => { for (let i = 0; i < 5; i++) { if (!s.startsWith(root + ' ')) return s; const rest = s.slice(root.length + 1), k = place.find(([n]) => rest.startsWith(n) && !/^[\w-]/.test(rest.slice(n.length))); if (!k) return s; if (!k[1] && /^[a-z]/.test(k[0])) return k[0] + root + rest.slice(k[0].length); s = root + (k[1] ? rest.slice(k[0].length) : rest); } return s; };
  /* a rule stays when the component or its example has every class and tag that its selector names */
  const code = (tsx + use).replace(/\/\*[\s\S]*?\*\//g, ''), has = n => new RegExp(`(?<![\\w-])${n}(?![\\w-])`).test(code.replace(/\/\/.*$/gm, ''));
  const used = sel => { const s = sel.replace(/:not\([^)]*\)/g, ''), base = s.replace(/\[[^\]]*\]/g, ''); return [...base.matchAll(/\.([\w-]+)/g)].every(m => '.' + m[1] === root || has(m[1])) && [...base.replace(/::?[\w-]+(\([^)]*\))?/g, '').replace(/\.[\w-]+/g, '').matchAll(/(?<![\w-])([a-z][a-z0-9]*)/g)].every(m => new RegExp(`<${m[1]}[\\s>/]`).test(code)); };
  const names = [...p.code.css.matchAll(/@keyframes\s+([\w-]+)/g)].map(m => m[1]);
  const anim = b => names.reduce((t, n) => t.replace(new RegExp(`(animation(?:-name)?:[^;]*?)(?<![\\w-])${n}(?![\\w-])`, 'g'), `$1kui-${p.id}-${n}`), b);
  const inside = s => { s = s.replace(new RegExp('\\.' + own + '(?![\\w-])', 'g'), root); for (const [, tag, name] of swap) s = s.replace(new RegExp(`(?<![\\w.-])${tag}(?![\\w-])`, 'g'), name); return s === ':root' ? root : s.startsWith(root) ? lift(s) : lift(`${root} ${s}`); };
  const map = list => list.map(r => {
    if (r.note) return r; if (r.rules) { const l = map(r.rules); return l.length ? { head: r.head, rules: l } : null; }
    const k = /^@keyframes\s+([\w-]+)/.exec(r.head); if (k) return { head: `@keyframes kui-${p.id}-${k[1]}`, body: r.body, frames: true };
    const sel = parts(r.head).map(inside).filter(used); if (!sel.length) return null; const head = sel.join(', ');
    let d = decls(anim(r.body)); if (head === root) d = d.filter(x => !/^height: (340|390)px$/.test(x)); if (d.includes('height: 290px')) d = d.filter(x => !/^(height: 290px|overflow: hidden auto|border-bottom: 1px solid transparent)$/.test(x));   // the size of the box on the card
    return d.length ? { head, body: d.join('; ') + ';' } : null;
  }).filter(Boolean);
  /* one rule for the component itself, then the card's rules with the changes of the component */
  /* the rule that undoes the tag styles of a page is only for copied code: in an app it would also undo the classes that you add */
  let list = map(rules(p.code.css).filter(r => !/ :where\([\w, ]+\)$/.test(r.head || ''))); const split = b => decls(b).map(d => [d.slice(0, d.indexOf(':')).trim(), d]);
  const merge = (a, b) => { const m = new Map(split(a)); split(b).forEach(([k, d]) => { m.delete(k); if (!/:\s*drop$/.test(d)) m.set(k, d); }); return m.size ? [...m.values()].join('; ') + ';' : ''; };
  const home = list.filter(r => r.head === root), first = { head: root, body: home.reduce((t, r) => merge(t, r.body), '') }, at = list.indexOf(home[0]); list = list.filter(r => r.head !== root); list.splice(at < 0 ? 0 : at, 0, first);
  for (const x of extra) { const same = x.body !== undefined && x.head[0] !== '@' && list.find(r => r.head === x.head); if (same) same.body = merge(same.body, x.body); else list.push(x.body === undefined || x.head[0] === '@' ? x : { head: x.head, body: decls(x.body).join('; ') + ';' }); }
  list = list.filter(r => r.body !== '');
  const text = JSON.stringify(list.filter(r => !r.frames)); list = list.filter(r => !r.frames || text.includes(r.head.replace('@keyframes ', '')));
  const w = (r, t = '') => r.note ? t + r.note : r.rules ? `${t}${r.head} {\n${r.rules.map(x => w(x, t + '  ')).join('\n')}\n${t}}` : `${t}${r.head} { ${r.body} }`;
  return `/* ${p.title}, from kindofui: ${SITE}/patterns/${p.id}\n   SPDX-License-Identifier: MIT-0 */\n${list.map(r => w(r)).join('\n')}\n`;
}

/* ---------- the files ---------- */
const target = (id, end) => `src/kindofui/react/${id}.${end}`;
function build(P) {
  const files = {}, items = [], ok = checked(), stale = [];
  for (const id of ids()) {
    const p = P.find(x => x.id === id); if (!p) throw new Error(`src/react/${id}.tsx has no pattern`);
    if (ok[id] !== hash(p)) stale.push(id);
    const src = read(id + '.tsx'), use = read(id + '.example.tsx'); if (/\bany\b(?=[\s;,)>[\]|])/.test(src.replace(/\/\/.*$|\/\*[\s\S]*?\*\/|'[^'\n]*'|>[^<{]*</gm, ''))) throw new Error(`src/react/${id}.tsx: no "any"`);
    for (const m of src.matchAll(/from '([^']+)'|import '([^']+)'/g)) if (!['react', `./${id}.css`].includes(m[1] || m[2])) throw new Error(`src/react/${id}.tsx: a component uses only React, and this one imports ${m[1] || m[2]}`);
    const tsx = `// ${p.title}, from kindofui: ${SITE}/patterns/${id}\n// SPDX-License-Identifier: MIT-0\n${src}`, css = styles(p, src, use);
    Object.assign(files, { [`react/${id}.tsx`]: tsx, [`react/${id}.example.tsx`]: use, [`react/${id}.css`]: css });
    items.push({ name: 'react-' + id, type: 'registry:item', title: p.title + ' for React', description: p.description, categories: [p.section], files: [['tsx', tsx], ['css', css]].map(([e, content]) => ({ path: `react/${id}.${e}`, type: 'registry:file', target: '~/' + target(id, e), content })), docs: `React 19 and TypeScript. Import from ./kindofui/react/${id}. Help: ${SITE}/patterns/${id}` });
  }
  return { files, items, stale };
}
module.exports = { build, ids, hash };

if (require.main === module) {
  const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'patterns.json'), 'utf8')).patterns, arg = process.argv.slice(2);
  if (arg[0] !== '--checked') { console.error('Use: node scripts/react.cjs --checked <id> [<id>]   after you compared the component with its card and pressed its keys'); process.exit(1); }
  const now = checked(); for (const id of arg.slice(1)) { if (!ids().includes(id)) throw new Error('No component: ' + id); now[id] = hash(P.find(p => p.id === id)); }
  fs.writeFileSync(LIST, JSON.stringify(Object.fromEntries(Object.entries(now).sort()), null, 1).replace(/\n/g, '\r\n') + '\r\n'); console.log(`${Object.keys(now).length} components in src/react/checked.json.`);
}
