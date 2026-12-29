#!/usr/bin/env node
// Writes each pattern as one custom element, for React, Vue or any page:
//   parts/<id>.js       the element <kui-<id>>, one file with its HTML, CSS and JavaScript
//   r/<id>.json         the install file for the same element, in the registry-item format
//   react/<id>.tsx, .css, .example.tsx and r/react-<id>.json: the React component of a card that has one (scripts/react.cjs)
//   r/registry.json     the list of all install files
// Everything comes from patterns.json (made by scripts/agent-files.cjs), so an element runs the same code that visitors copy.
//   node scripts/parts.cjs          write the files
//   node scripts/parts.cjs --check  exit 1 if any file differs from what patterns.json would produce
// Plain Node, no packages.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SITE = 'https://kindofui.suryapratik.dev', FORMAT = 'https://ui.shadcn.com/schema/';
const TEXT = require('./framework-text.cjs'), react = require('./react.cjs');

/* The copied script stays as it is. It gets its own "document" and its own timers as parameters, so it sees only its copy and stops with it.
   Only the names that a script uses go into its file. */
const DOC = {
  querySelector: 'querySelector: s => root.querySelector(s)',
  querySelectorAll: 'querySelectorAll: s => root.querySelectorAll(s)',
  getElementById: 'getElementById: id => root.getElementById(id)',
  elementFromPoint: 'elementFromPoint: (x, y) => root.elementFromPoint(x, y)',
  activeElement: 'get activeElement() { return root.activeElement || document.activeElement; }',
  createElement: 'createElement: tag => document.createElement(tag)',
  body: 'body: document.body',
  head: 'head: document.head',
  addEventListener: 'addEventListener: (type, run, options) => document.addEventListener(type, run, { ...(options === true ? { capture: true } : options), signal })',
  removeEventListener: 'removeEventListener: (type, run, options) => document.removeEventListener(type, run, options)'
};
const stopAll = (name, clear) => `  const ${name} = new Set(); signal.addEventListener('abort', () => ${name}.forEach(${clear}));`;
const timer = (set, clear) => ({ use: stopAll(set, clear), made: n => `(...a) => { const id = signal.aborted ? 0 : ${n}(...a); ${set}.add(id); return id; }` });
const watcher = { use: stopAll('watchers', 'w => w.disconnect()'), made: n => `function (run, options) { const w = new ${n}(run, options); watchers.add(w); return w; }` };
const TOOLS = {
  setTimeout: timer('timeouts', 'clearTimeout'), setInterval: timer('intervals', 'clearInterval'), requestAnimationFrame: timer('frames', 'cancelAnimationFrame'),
  ResizeObserver: watcher, IntersectionObserver: watcher, MutationObserver: watcher,
  getSelection: { use: `  // Browsers do not agree on how to read a selection inside an element
  const selection = () => {
    if (root.getSelection) return root.getSelection();
    const all = getSelection(); if (!all.getComposedRanges || (all.anchorNode && root.contains(all.anchorNode))) return all;
    const r = all.getComposedRanges({ shadowRoots: [root] })[0] || all.getComposedRanges(root)[0], range = document.createRange(); if (!r) return all;
    range.setStart(r.startContainer, r.startOffset); range.setEnd(r.endContainer, r.endOffset);
    return { rangeCount: 1, anchorNode: r.startContainer, focusNode: r.endContainer, getRangeAt: () => range, removeAllRanges: () => all.removeAllRanges() };
  };`, made: () => 'selection' }
};
/* Names that reach past the copy and that no pattern uses today. The build stops, so that a new pattern cannot leak in silence. */
const UNKNOWN = /(?<![\w$.-])(?:window\.\w+|location\.\w+|history\.\w+|localStorage|sessionStorage|addEventListener\(|requestIdleCallback|scrollTo\(|scrollBy\(|customElements)/;

const tick = s => s.replace(/\r\n/g, '\n').replace(/\s+$/, '').replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
const bare = js => js.replace(/\/\*[\s\S]*?\*\/|(^|\s)\/\/.*$/gm, '$1');

function element(p) {
  const tag = TEXT.tag(p.id), js = (p.code.js || '').replace(/\r\n/g, '\n').trimEnd(), code = bare(js), css = p.code.css.replace(/:root(?![\w-])/g, ':host');
  if (!/^[a-z][a-z0-9-]*$/.test(p.id)) throw new Error(`${p.id}: not a valid tag name`);
  if (/<\/style/i.test(css)) throw new Error(`${p.id}: the CSS closes its own style tag`);
  const far = UNKNOWN.exec(code); if (far) throw new Error(`${p.id}: the script uses ${far[0]}, which can reach past its own copy. Add it to scripts/parts.cjs.`);
  const members = new Set([...code.matchAll(/\bdocument\.(\w+)/g)].map(m => m[1])); if (/\br = document\)/.test(code)) members.add('querySelector').add('querySelectorAll');
  for (const m of members) if (!DOC[m]) throw new Error(`${p.id}: the script uses document.${m}. Add it to scripts/parts.cjs.`);
  const tools = Object.keys(TOOLS).filter(t => new RegExp(`(?<![\\w$.'])${t}\\(`).test(code));
  const doc = Object.keys(DOC).filter(m => members.has(m)), uses = [...new Set(tools.map(t => TOOLS[t].use))], links = /href="#/.test(p.code.html);
  const cls = 'Kui' + p.id.replace(/(^|-)(\w)/g, (m, a, c) => c.toUpperCase());
  return `// ${p.title}, from kindofui: ${SITE}/patterns/${p.id}
// SPDX-License-Identifier: MIT-0
// Use it as <${tag}></${tag}>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = \`
${tick(p.code.html)}
\`;

const css = \`
:host { display: block; }
:host([hidden]) { display: none; }
${tick(css)}
\`;
${js ? `
// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(${['document', ...tools].join(', ')}) {
${js}
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
${uses.length ? uses.join('\n') + '\n' : ''}  return [
    {
      ${doc.map(m => DOC[m]).join(',\n      ')}
    }${tools.map(t => ',\n    ' + TOOLS[t].made(t)).join('')}
  ];
}
` : ''}
class ${cls} extends (globalThis.HTMLElement || class {}) {
  #life = null;
  connectedCallback() {
    if (this.#life) return;   // it was only moved
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), { signal } = this.#life = new AbortController();
    root.innerHTML = '<style>' + css + '</style>' + html;
${links ? `    // A link such as href="#part" stays inside this copy. It does not change the address of your page.
    root.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return;
      e.preventDefault(); const to = root.getElementById(a.getAttribute('href').slice(1)); if (to) { to.scrollIntoView({ block: 'nearest' }); to.focus({ preventScroll: true }); }
    }, { signal });
` : ''}${js ? '    start(...own(root, signal));\n' : ''}  }
  disconnectedCallback() {
    queueMicrotask(() => { if (!this.isConnected && this.#life) { this.#life.abort(); this.#life = null; } });
  }
}
if (globalThis.customElements && !customElements.get('${tag}')) customElements.define('${tag}', ${cls});
}
`;
}

const about = p => ({ name: p.id, type: 'registry:item', title: p.title, description: p.description });
const file = p => ({ path: `parts/${p.id}.js`, type: 'registry:file', target: '~/' + TEXT.target(p.id) });

function build() {
  const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'patterns.json'), 'utf8')).patterns, files = {}, json = o => JSON.stringify(o, null, 1) + '\n';
  for (const p of P) {
    const js = files[`parts/${p.id}.js`] = element(p);
    files[`r/${p.id}.json`] = json({ $schema: FORMAT + 'registry-item.json', ...about(p), categories: [p.section], files: [{ ...file(p), content: js }], docs: `Import ${TEXT.target(p.id)}, then use <${TEXT.tag(p.id)}>. Help: ${SITE}/patterns/${p.id}` });
  }
  const own = react.build(P); Object.assign(files, own.files);
  for (const i of own.items) files[`r/${i.name}.json`] = json({ $schema: FORMAT + 'registry-item.json', ...i });
  if (TEXT.native.join() !== react.ids().join()) throw new Error(`"native" in src/js/13-framework-code.js does not match the files in src/react/: ${react.ids().join(' ')}`);
  files['r/registry.json'] = json({ $schema: FORMAT + 'registry.json', name: 'kindofui', homepage: SITE, items: P.map(p => ({ ...about(p), categories: [p.section], files: [file(p)] })).concat(own.items.map(({ docs, ...i }) => ({ ...i, files: i.files.map(({ content, ...f }) => f) }))) });
  return { files, count: P.length, components: own.items.length, unchecked: own.stale };
}
/* the demos on the site keep their glass, also for a person whose computer asks for less transparency. The code that people copy has the solid version */
const onSite = css => css.replace(/@media \(prefers-reduced-transparency:[^{]*\{[\s\S]*?\n\}\n?/g, '');
/* a title in a demo is a heading in the code that people copy, but not on the pages of this site: it would stand in the wrong place in their list of headings */
const noHeads = code => code.replace(/<h([1-6])\b(?![^>]*\brole=)/g, '<h$1 role="none"');
module.exports = { build, element, onSite, noHeads };

if (require.main === module) {
  const { files, count, components, unchecked } = build(), at = f => path.join(ROOT, f), bytes = d => Object.keys(files).filter(f => f.startsWith(d)).reduce((n, f) => n + Buffer.byteLength(files[f]), 0);
  const stale = Object.keys(files).filter(f => !fs.existsSync(at(f)) || fs.readFileSync(at(f), 'utf8').replace(/\r\n/g, '\n') !== files[f]);
  const extra = ['parts', 'r', 'react'].flatMap(d => fs.existsSync(at(d)) ? fs.readdirSync(at(d)).map(f => d + '/' + f).filter(f => !(f in files)) : []);
  if (unchecked.length) { console.error('The card changed after its React component was checked: ' + unchecked.join(', ') + '. Compare them, press the keys, then run node scripts/react.cjs --checked <id>.'); if (process.argv.includes('--check')) process.exit(1); }
  if (process.argv.includes('--check')) {
    if (stale.length || extra.length) { console.error(`Elements are out of date: ${stale.length} differ, ${extra.length} no longer in patterns.json.\n` + [...stale, ...extra].slice(0, 20).join('\n')); process.exit(1); }
    console.log(`Elements match patterns.json: ${count} elements, ${components} React components.`);
  } else {
    for (const f of stale) { fs.mkdirSync(path.dirname(at(f)), { recursive: true }); fs.writeFileSync(at(f), files[f]); }
    extra.forEach(f => console.log('No longer in patterns.json (left in place, review and remove by hand): ' + f));
    console.log(`${count} elements and ${components} React components: wrote ${stale.length} changed files. parts/ ${bytes('parts/')} bytes, r/ ${bytes('r/')} bytes, react/ ${bytes('react/')} bytes.`);
  }
}
