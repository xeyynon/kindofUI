/* ---------- Copy-code generator ---------- */
const RULES = []; [...document.styleSheets].forEach(sh => { try { [...sh.cssRules].forEach(r => RULES.push(r)); } catch (_) { /* cross-origin font sheet */ } });
const HELP = ['phone', 'wf', 'bx', 'ln', 'center', 'sk', 'vs2'];
/* values the page provides through custom properties; a copied demo gets the ones it actually uses, with the light theme values */
const TOKENS = { display: '"Bricolage Grotesque",system-ui,sans-serif', body: '"Figtree",system-ui,sans-serif', mono: '"JetBrains Mono",ui-monospace,monospace', bg: '#eceff3', surface: '#ffffff', fg: '#151821', muted: '#596273', line: '#d5dae2', accent: '#3557e0', warn: '#c2352b' };
/* The copied CSS is read from the page's own stylesheet text, not from the browser's rebuilt version of it: the rebuilt version loses
   shorthands that contain var() (for example font: 9px var(--mono)) when another property in the same rule overrides part of them,
   and writes colours as rgb(). Reading the source keeps every declaration and reads as written. */
let CSS_TREE = null;
function parseCss(s) {
  let i = 0; const n = s.length;
  const skip = () => { for (;;) { while (i < n && /\s/.test(s[i])) i++; if (s[i] === '/' && s[i + 1] === '*') { const e = s.indexOf('*/', i + 2); i = e < 0 ? n : e + 2; } else break; } };
  const readTo = stops => { const st = i; let depth = 0, q = null; while (i < n) { const c = s[i]; if (q) { if (c === '\\') i++; else if (c === q) q = null; } else if (c === '"' || c === "'") q = c; else if (c === '(') depth++; else if (c === ')') depth--; else if (depth <= 0 && stops.includes(c)) break; i++; } return s.slice(st, i); };
  const braces = () => { const st = i; let d = 1, q = null; while (i < n && d) { const c = s[i]; if (q) { if (c === '\\') i++; else if (c === q) q = null; } else if (c === '"' || c === "'") q = c; else if (c === '{') d++; else if (c === '}') d--; i++; } return s.slice(st, i - 1); };
  function block() {
    const rules = [];
    for (;;) {
      skip(); if (i >= n) return rules; if (s[i] === '}') { i++; return rules; }
      const head = readTo('{;}').trim(); if (s[i] === ';') { i++; continue; } if (s[i] !== '{') continue; i++;
      if (/^@(keyframes|-webkit-keyframes|font-face|page|property)/.test(head)) rules.push({ head, raw: braces().replace(/\/\*[\s\S]*?\*\//g, '').trim() });
      else if (head[0] === '@') rules.push({ head, rules: block() });
      else rules.push({ head, body: braces() });
    }
  }
  return block();
}
/* "a:b;c:d" into ["a: b", "c: d"], ignoring semicolons inside brackets and strings */
function declsOf(body) {
  const out = []; let cur = '', depth = 0, q = null; body = body.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const c of body) { if (q) { cur += c; if (c === q) q = null; continue; } if (c === '"' || c === "'") { q = c; cur += c; continue; } if (c === '(') depth++; if (c === ')') depth--; if (c === ';' && depth <= 0) { out.push(cur); cur = ''; } else cur += c; }
  out.push(cur);
  return out.map(d => d.trim().replace(/\s+/g, ' ').replace(/^([\w-]+)\s*:\s*/, '$1: ')).filter(Boolean);
}
const FONTS = ['Bricolage Grotesque', 'Figtree', 'JetBrains Mono', 'VT323', 'DM Serif Display', 'Caveat', 'Press Start 2P', 'Poiret One'];

/* The demo JavaScript shown in View code is read from this page's own script, so it can never drift from what runs here.
   The script is cut into independent chunks: at every top-level comment, and at every top-level statement that starts in column 0. */
const APP_SRC = (() => { const el = document.getElementById('app-js'), t = el ? el.textContent : '', a = t.indexOf('(function(){'), z = t.lastIndexOf('})();'); return a < 0 || z < 0 ? '' : t.slice(a + 12, z); })();
function splitChunks(src) {
  const cuts = [0], n = src.length; let depth = 0, i = 0, prev = '', hasCode = false;
  const bol = k => src.lastIndexOf('\n', k - 1) + 1, atBol = k => /^[ \t]*$/.test(src.slice(bol(k), k)), cut = k => { cuts.push(bol(k)); hasCode = false; };
  const skipStr = q => { i++; while (i < n && src[i] !== q) { if (src[i] === '\\') i++; i++; } i++; prev = q; };
  const skipTpl = () => { i++; while (i < n && src[i] !== '`') { if (src[i] === '\\') { i += 2; continue; } if (src[i] === '$' && src[i + 1] === '{') { i += 2; scan(true); continue; } i++; } i++; prev = '`'; };
  const skipRe = () => { i++; let cls = false; while (i < n) { const c = src[i]; if (c === '\\') { i += 2; continue; } if (c === '[') cls = true; else if (c === ']') cls = false; else if (c === '/' && !cls) break; i++; } i++; while (/[a-z]/i.test(src[i] || '')) i++; prev = ')'; };
  function scan(inTpl) {
    let local = 0;
    while (i < n) {
      const c = src[i], d = src[i + 1];
      if (!inTpl && depth === 0 && hasCode && src[i - 1] === '\n' && /[;}]/.test(prev) && !/[\s\/})\]]/.test(c)) cut(i);
      if (c === '/' && d === '/') { if (!inTpl && depth === 0 && atBol(i)) cut(i); while (i < n && src[i] !== '\n') i++; continue; }
      if (c === '/' && d === '*') { if (!inTpl && depth === 0 && atBol(i)) cut(i); i = src.indexOf('*/', i + 2) + 2; continue; }
      if (!/\s/.test(c)) hasCode = true;
      if (c === '"' || c === "'") { skipStr(c); continue; }
      if (c === '`') { skipTpl(); continue; }
      if (c === '/' && !/[\w$)\]]/.test(prev)) { skipRe(); continue; }
      if (inTpl) { if (c === '{') local++; if (c === '}') { if (local === 0) { i++; return; } local--; } }
      else if ('({['.includes(c)) depth++; else if (')}]'.includes(c)) depth--;
      if (!/\s/.test(c)) prev = c;
      i++;
    }
  }
  scan(false);
  return cuts.map((s, k) => src.slice(s, cuts[k + 1] === undefined ? n : cuts[k + 1])).filter(s => s.trim());
}
const NOT_DEMO = /\b(CARD_STATES|breakBar|breakOn|breakCode|rollKeys|stateMenu|st[A-Z]\w*|parseCss|declsOf|CSS_TREE|TOKENS|FONTS|dedent|TOK|HELPERS|NOT_DEMO|APP_SRC|splitChunks|CHUNKS|CHUNK_CACHE|PRISTINE|tokensOf|stageHits|jsFor|codeFor|applyFilter|RULES|HELP|LBL|secs|qi|TXT)\b|const UA\s*=|nav\.index/;
let CHUNK_CACHE = null;   // the script is only cut into chunks the first time someone opens a code panel, not on every page load
const CHUNKS = () => CHUNK_CACHE || (CHUNK_CACHE = splitChunks(APP_SRC).filter(c => !NOT_DEMO.test(c)));
const HELPERS = [[/\bchartRead\(/, /^\s*(?:\/\*[\s\S]*?\*\/\s*)*function chartRead\b/], [/\bholdKeys\(/, /^\s*(?:(?:\/\*[\s\S]*?\*\/|\/\/[^\n]*)\s*)*const holdKeys\b/], [/\bon\(/, /^\s*(?:\/\*[\s\S]*?\*\/\s*)?const on\b/], [/\bdragItems\(/, /^\s*(?:\/\*[\s\S]*?\*\/\s*)?function dragItems\b/], [/\bchartBox\(/, /^\s*(?:\/\*[\s\S]*?\*\/\s*)?function chartBox\b/], [/\bchartTicks\(/, /^\s*(?:\/\*[\s\S]*?\*\/\s*)?function chartTicks\b/], [/\bkbCount\b/, /^\s*(?:\/\*[\s\S]*?\*\/\s*)?function kbCount\b/]];
const TOK = new Map();
function tokensOf(c) {
  let t = TOK.get(c); if (t) return t;
  t = { ids: [], pre: [], cls: new Set(), attrs: new Set() };
  for (const m of c.matchAll(/#([A-Za-z][\w-]*)(\$\{)?/g)) (m[2] ? t.pre : t.ids).push(m[1]);
  for (const m of c.matchAll(/getElementById\(\s*['"`]([\w-]+)/g)) t.ids.push(m[1]);
  for (const m of c.matchAll(/\.(s-[\w-]+)/g)) t.cls.add(m[1]);
  for (const m of c.matchAll(/(?<![#.][\w-]+ )\[(data-[\w-]+)\]/g)) t.attrs.add(m[1]);   /* '#a [data-x]' belongs to #a, not to every demo with data-x */
  TOK.set(c, t); return t;
}
function stageHits(c, st, ids) {
  const t = tokensOf(c);
  return t.ids.some(i => ids.has(i)) || t.pre.some(p => [...ids].some(i => i.startsWith(p))) ||
    [...t.cls].some(k => st.classList.contains(k) || st.querySelector('.' + k)) ||
    [...t.attrs].some(a => st.hasAttribute(a) || st.querySelector('[' + a + ']'));
}
const dedent = s => { const L = s.replace(/\r/g, '').replace(/^\s*\n/, '').trimEnd().split('\n'), ind = Math.min(...L.filter(l => l.trim()).map(l => l.match(/^ */)[0].length)); return L.map(l => l.slice(ind)).join('\n'); };
function jsFor(st) {
  const ids = new Set([...st.querySelectorAll('[id]')].map(e => e.id)); if (st.id) ids.add(st.id);
  const hit = CHUNKS().filter(c => stageHits(c, st, ids)); if (!hit.length) return '';
  const body = hit.join('\n');
  const helpers = HELPERS.filter(([use]) => use.test(body)).map(([, decl]) => CHUNKS().find(c => decl.test(c))).filter(c => c && !hit.includes(c)).map(c => c.replace(/^\s*\/\*[\s\S]*?\*\/\s*/, ''));
  const S = stageClass(st), html = PRISTINE.get(st.closest('article').id) || st.outerHTML;
  /* the site finds a demo with $('.s-name') or with its id; in the copied code that is the copy itself, so the check that it exists is not needed.
     $$('[data-x]') looks inside a copy only, so a demo that has the attribute itself is added */
  const self = st.id ? `(?:\\.${S}|#${st.id})` : '\\.' + S, onSelf = [...new Set([...html.matchAll(/^\s*<div class="stage[^>]*>/g)].flatMap(m => [...m[0].matchAll(/\s(data-[\w-]+)/g)].map(x => x[1])))].join('|') || '-';
  const code = [...helpers, ...hit].map(dedent).join('\n\n').replace(new RegExp(`\\$\\('${self}'\\)`, 'g'), 'demo').replace(new RegExp(`\\$\\$\\('\\[(?:${onSelf})\\]'\\)`, 'g'), '[demo, ...$&]').replace(/const (\w+) = demo([^;\n]*); if \(!\1\) return;/g, 'const $1 = demo$2;');
  return eachCopy(S, 'started', idsOf(html, S) + '\n\n' + code.replace(NO_HEAD, '$1'));
}
const stageClass = st => [...st.classList].find(c => /^s-/.test(c));
/* The copied script runs once for each copy of the demo, so a page can hold the same demo more than once. */
const eachCopy = (S, mark, body) => `document.querySelectorAll('.${S}:not([data-${mark}])').forEach(demo => {\n${body.includes(`demo.dataset.${mark} = `) ? '' : `  demo.dataset.${mark} = '';\n`}` + body.split('\n').map(l => l ? '  ' + l : l).join('\n') + '\n});';
/* $ and $$ look only inside the copy. A demo with ids also gives each further copy its own ids, and moves the attributes that point to them. */
function idsOf(html, S) {
  if (!/\sid="/.test(html)) return 'const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];';
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])), names = new Set(['id']);
  for (const m of html.matchAll(/\s(for|list|aria-(?:labelledby|describedby|controls|owns|details|errormessage|activedescendant))="([^"]+)"/g)) if (m[2].split(' ').some(i => ids.has(i))) names.add(m[1]);
  const sel = [...names].map(n => `[${n}]`), links = [...html.matchAll(/\shref="#([^"]+)"/g)].some(m => ids.has(m[1])); if (links) { names.add('href'); sel.push('[href^="#"]'); }
  const all = /^\s*<div class="stage[^>]*\sid="/.test(html) ? q => `[demo, ...demo.querySelectorAll('${q}')]` : q => `demo.querySelectorAll('${q}')`;
  return `// An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
let copy = 1; while (document.querySelector(\`.${S}[data-started="\${copy}"]\`)) copy++;
demo.dataset.started = copy;
const end = copy > 1 ? '-copy' + copy : '';
const own = id => id.endsWith(end) ? id : id + end;
${names.size === 1 ? `${all('[id]')}.forEach(el => { el.id = own(el.id); });` : `${all(sel.join(', '))}.forEach(el => {
  for (const name of [${[...names].map(n => `'${n}'`).join(', ')}]) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
});`}
const $ = (s, r = demo) => r.querySelector(s.replace(/#[\\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\\w-]+/g, own))];`;
}
const RESET = 'a button input select textarea label fieldset legend form h1 h2 h3 h4 h5 h6 p ul ol li dl dt dd table caption thead tbody tfoot tr th td blockquote q code pre kbd b strong i em small u s mark cite figure figcaption nav aside section header footer main article details summary hr output progress meter'.split(' ');
const isState = sel => /\.state-|\[data-state/.test(sel);   /* rules and scripts of the State menu join the copied code only when a person asks for them */
function statesJs(st) {
  const ids = new Set([...st.querySelectorAll('[id]')].map(e => e.id));   /* a further copy has "-copy2" after each id */
  const id = st.closest('article').id, bare = c => c.replace(/^\s*(\/\*[\s\S]*?\*\/\s*)*/, '').trim(), all = splitChunks(APP_SRC), own = all.filter(c => new RegExp('^CARD_STATES\\.' + id + ' = ').test(bare(c))).map(bare)[0], body = all.find(c => /^\s*(\/\*[\s\S]*?\*\/\s*)*function stateMenu\b/.test(c));
  const helpers = all.filter(c => { const m = /^\s*(?:\/\*[\s\S]*?\*\/\s*)?const (st[A-Z]\w*) = /.exec(c); return m && new RegExp('\\b' + m[1] + '\\(').test(own); });
  return '/* The State menu under the demo. Use it to look at each state, then show the same states in your product when the data is late or missing. */\n' + eachCopy(stageClass(st), 'menu', [body, ...helpers, own.replace(/^CARD_STATES\.\w+ = /, 'const states = '), 'stateMenu(demo, states);'].map(dedent).join('\n\n').replace(/#([a-z][\w-]*)/g, (m, i) => ids.has(i) ? `:is(#${i}, [id^="${i}-copy"])` : m));
}
/* on this page the titles inside a demo are no headings, so they do not fill the list of headings; in your page they are */
const NO_HEAD = /(<h[1-6]\b[^>]*) role="none"/g;
function codeFor(st, states) {
  const html = (PRISTINE.get(st.closest('article').id) || st.outerHTML).replace(/ data-toggle=""/g, ' data-toggle').replace(NO_HEAD, '$1');
  const cls = [...st.classList].filter(c => /^s-/.test(c)).map(c => new RegExp('\\.' + c + '(?![\\w-])'));
  const hs = HELP.filter(h => new RegExp('class="([^"]* )?' + h + '( [^"]*)?"').test(html)).map(h => new RegExp('^\\.' + h + '(?![\\w-])'));
  const mine = sel => sel.split(',').some(p => cls.some(x => x.test(p)) || hs.some(x => x.test(p.trim())));
  const anims = new Set();
  const tree = CSS_TREE || (CSS_TREE = parseCss($('style').textContent));
  /* keep a rule if its selector is ours; for @media, @supports and @container keep only the inner rules that are ours */
  const take = r => {
    if (r.raw !== undefined) return '';
    if (r.rules) { const inner = r.rules.map(take).filter(Boolean); return inner.length ? r.head + ' {\n  ' + inner.join('\n  ') + '\n}' : ''; }
    if (isState(r.head) ? !states || (/\.s-/.test(r.head) && !mine(r.head)) : !mine(r.head)) return '';
    (r.body.match(/(?:^|;)\s*animation(?:-name)?\s*:[^;]*/g) || []).forEach(m => m.replace(/^[;\s]*animation(?:-name)?\s*:/, '').split(/[\s,]+/).forEach(x => x && anims.add(x)));
    const d = declsOf(r.body); return d.length ? r.head + ' { ' + d.join('; ') + '; }' : '';
  };
  const css = tree.map(take).filter(Boolean);
  tree.forEach(r => { const m = r.raw !== undefined && /^@keyframes\s+([\w-]+)/.exec(r.head); if (m && anims.has(m[1])) css.push(r.head + ' {\n  ' + r.raw + '\n}'); });
  const js = [jsFor(st), states && statesJs(st)].filter(Boolean).join('\n\n');   /* a script that sets .hidden needs the rule too: a display value in the demo's CSS would keep the part on screen */
  if (/\shidden(?=[\s>=])/.test(html) || /\.hidden\s*=[^=]|\.toggleAttribute\('hidden'/.test(js)) css.unshift('[hidden] { display: none !important; }'); let out = css.join('\n').replaceAll('.copy-only ', '');   /* .copy-only: a rule for the copied code that the demo on this site does not follow */
  /* what the page gives every demo for free, scoped to this demo so it cannot touch the page it is pasted into */
  const S = stageClass(st);
  /* the styles that a page gives to plain tags must not change the demo: put them back to what the browser gives. :where keeps this weaker than the demo's own rules */
  const tags = RESET.filter(t => new RegExp('<' + t + '[\\s>]').test(html + js));
  const base = S ? `${tags.length ? `/* the tag styles of your page do not change this demo */\n.${S} :where(${tags.join(', ')}) { all: revert; }\n` : ''}/* base styles the site gives every demo (scoped to this demo) */\n.${S}, .${S} *, .${S} *::before, .${S} *::after { box-sizing: border-box; }\n.${S} { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }\n.${S} button { font: inherit; cursor: pointer; }\n` : '';
  const used = Object.keys(TOKENS).filter(k => new RegExp('var\\(--' + k + '\\b').test(out + html));
  const tokenLine = used.length ? ':root { ' + used.map(k => '--' + k + ': ' + TOKENS[k] + ';').join(' ') + ' }\n' : '';
  const fonts = FONTS.filter(f => (tokenLine + out).includes(f));   /* includes the fonts that arrive through tokens such as --display */
  out = tokenLine + (fonts.length ? '/* fonts used (all on Google Fonts): ' + fonts.join(', ') + ' */\n' : '') + base + out;
  /* this site stops all motion for people who ask for less. A demo with motion and no rule of its own takes that rule along */
  if (S && /(?:transition|animation)(?:-[a-z]+)*:\s*(?!none)/.test(out) && !/prefers-reduced-motion/.test(out)) out += `\n/* people who ask for less motion get none */\n@media (prefers-reduced-motion:reduce) {\n  .${S}, .${S} *, .${S} *::before, .${S} *::after { animation: none !important; transition: none !important; }\n}`;
  const note = codeNote(st.closest('article').id);
  return '<!-- HTML -->\n' + (note ? '<!-- ' + note + ' -->\n' : '') + html + '\n\n/* CSS */\n' + out + (js ? '\n\n/* JS */\n' + js : '');
}

/* A prompt per card, written only from what the card itself says: its name, description, good for / watch out, and where it is seen. */
const KIND = { styles: 'Design this interface in the {t} visual style.', layouts: 'Build this layout for my page: {t}.', navigation: 'Build this navigation pattern for my app: {t}.', interaction: 'Build this UI pattern for my app: {t}.', ai: 'Build this AI interface pattern for my app: {t}.', honest: 'Show data honestly in my app with this pattern: {t}.', charts: 'Build this chart for my app: {t}.' };
/* Browser support, from web-features (Baseline). Which features each card uses is found by scanning the card's own copied code
   (scripts/agent-files.cjs writes the result into #kui-baseline); the status and dates are web-features' own. */
const BL = (() => { try { return JSON.parse(document.getElementById('kui-baseline').textContent); } catch (_) { return {}; } })();
const MON = d => { const [y, m] = String(d).split('-'); return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1] + ' ' + y; };
function baselineText(id) {
  if (!BL.cards || !BL.features) return '';
  const used = (BL.cards[id] || []).map(k => ({ k, ...BL.features[k] })).filter(f => f.name);
  const newly = used.filter(f => f.b === 'low'), limited = used.filter(f => f.b === false);
  if (!newly.length && !limited.length) return 'Works in all major browsers (Baseline Widely available). Browsers support every web feature that the site found in this code.';
  const out = [];
  if (newly.length) out.push(newly.map(f => `${f.name} (since ${MON(f.lo)})`).join(', ') + (newly.length > 1 ? ' are' : ' is') + ' fine in current major browsers but not older ones (Baseline Newly available).');
  if (limited.length) out.push(limited.map(f => f.name).join(', ') + (limited.length > 1 ? ' are' : ' is') + ' not in every major browser yet (web-features). Keep a fallback.');
  return out.join(' ');
}
/* Cards that show a mistake next to the good version: [the mistake, the good version], with the names that the demo shows.
   The copied code holds both, so the code and the prompt say which one to build. */
const PAIRS = { delayspin: ['Spinner at once', 'Delayed spinner'], reserve: ['Nothing reserved', 'Space reserved'], errsummary: ['Errors at the fields only', 'Error summary on top'], labels: ['Placeholder only', 'Above the field'], password: ['Hidden rules', 'Rules up front'], doublesubmit: ['Unprotected', 'Protected'], debounce: ['A request per key', 'Wait for a pause'], inlinestatus: ['Toast', 'Inline message'], backbutton: ['Back leaves the page', 'Back closes the photo'], fitts: ['Small & far', 'Big & near'], hick: ['16 choices at once', 'Grouped into 4'], jakob: ['Reinvented', 'Familiar'], miller: ['One long string', 'Chunked'], vonrestorff: ['All the same', 'One stands out'], tesler: ['User does the work', 'System does the work'], doherty: ['1.5 s response', 'Under 400 ms'], aesthetic: ['Unpolished', 'Polished'], colorblind: ['Red vs green only', 'Blue vs orange + labels'], focus: ['outline: none', 'Visible focus ring'], focusafter: ['Focus is lost', 'Focus moves on'], aria: ['No meaning', 'Real meaning'], postel: ['Strict field', 'Tolerant field'], hci: ['Before', 'After'] };
const pairNote = id => id === 'darkpat' ? 'This code shows tricks to avoid, each with a label. Do not build them.' : PAIRS[id] ? `This code shows different versions to compare. Build "${PAIRS[id][1]}". "${PAIRS[id][0]}" shows the mistake: do not copy it.` : $('#' + id + ' [value="misleading"]') ? 'The demo shows one screen in two versions. Build only "Honest". "Misleading" shows the mistake: do not copy it. Leave the switch and the line below the screen out of the product.' : $('#' + id + ' .bad .fail') ? 'The line with "Make it fail" and "Scripted demo" is only for this demo. Leave it out of the product, and keep the way back that it shows.' : '';
/* the note at the top of the copied code and in the prompt */
const codeNote = id => pairNote(id) || (id === 'accordion' ? 'The same name on each details element makes a group: only one part is open at a time, on the whole page. A second list on the page needs a name of its own.' : '');
const BASE_RULES = ['Match my existing stack, components and design tokens. If I have none, use semantic HTML, CSS and a little vanilla JavaScript.', 'Every control must work with the keyboard and show a visible focus ring.', 'Keep text contrast at WCAG AA or better (4.5:1 for body text, 3:1 for large text and icons).', 'Respect prefers-reduced-motion. Keep any motion calm and short.', 'Make it work from 320px wide to large desktops, with no sideways scroll.', 'Use realistic content instead of lorem ipsum. Do not add features that I did not ask for.', 'Target browsers: use web features that are Baseline Widely available. If you use newer ones (see Browser support), add a fallback.'];
function factsFor(a) {
  const m = $('.meta', a), desc = ($('p:not(.seen):not(.ua)', m) || {}).textContent || '', sl = (($('.seen', m) || {}).textContent || '').trim(), lab = /^Based on:/.test(sl) ? 'Based on' : 'Seen in', seen = sl.replace(/^(Seen in|Based on):\s*/, ''), u = UA[a.id];
  const about = (desc.trim().match(/[^.!?]+[.!?]+(\s|$)/g) || [desc]).filter((x, i) => !i || !/^\s*(Try|Click|Tap|Scroll|Hover|Press|Drag|Type|Open|Toggle|Switch|Resize|Pick|Change|Move|Fix both|Add a task|Rate it|Swipe|Look away)\b|to try it/i.test(x)).join('').trim();
  const bl = baselineText(a.id);
  const aka = (($('.kx-aka', m) || {}).textContent || '').replace(/^Also called:\s*/, '').trim();
  return [about && 'What it is: ' + about, aka && 'Also called: ' + aka, u && 'Good for: ' + u[0] + '.', u && 'Watch out: ' + u[1] + '.', u && u[2] && 'Limits and misuse: ' + u[2] + '.', holdsText(a.id) && 'Does it hold? ' + holdsText(a.id), deeperText(a.id), contrastFor(a.id) && CON_LABEL + ': ' + contrastFor(a.id).text + ' ' + contrastFor(a.id).measured, seen && lab + ': ' + seen.trim(), sourceText(a.id) && 'Source: ' + sourceText(a.id), bl && 'Browser support: ' + bl].filter(Boolean).join('\n');
}
const promptFor = a => { const n = codeNote(a.id); return promptBody(a) + keysPrompt(a.id) + stateText(a.id) + (n ? '\n\nImportant: ' + n : ''); };
function promptBody(a) {
  const sec = secOf(a).id, m = $('.meta', a), t = $('h3', m).firstChild.textContent.trim();
  const desc = ($('p:not(.seen):not(.ua)', m) || {}).textContent || '', sl = (($('.seen', m) || {}).textContent || '').trim(), lab = /^Based on:/.test(sl) ? 'Based on' : 'Seen in', seen = sl.replace(/^(Seen in|Based on):\s*/, ''), u = UA[a.id];
  const about = (desc.trim().match(/[^.!?]+[.!?]+(\s|$)/g) || [desc]).filter((x, i) => !i || !/^\s*(Try|Click|Tap|Scroll|Hover|Press|Drag|Type|Open|Toggle|Switch|Resize|Pick|Change|Move|Fix both|Add a task|Rate it|Swipe|Look away)\b|to try it/i.test(x)).join('').trim();
  const facts = factsFor(a);
  const list = r => r.map((x, i) => (i + 1) + '. ' + x).join('\n');
  if (KIND[sec]) return KIND[sec].replace('{t}', t) + '\n\n' + facts + '\n\nRequirements:\n' + list(BASE_RULES) + '\n\nUse the kindofui reference code below for the look and behaviour. Adapt it to my project. Do not paste it as is.';
  if (sec === 'laws') return 'Review my UI against ' + t + '.\n\n' + facts + '\n\nFor each screen or component I share:\n' + list(['Point to each exact place where it breaks this law. Say why it matters to the user.', 'Suggest a concrete fix for each one, smallest change first.', 'When I tell you, apply the fixes in code. Keep my existing styles.', 'Tell me how to check the result, for example with a quick user test or a measurement.']) + '\n\nThe kindofui code below is a small working demo of the law.';
  if (sec === 'access') return 'Make my UI follow this accessibility and motion practice: ' + t + '.\n\n' + facts + '\n\nSteps:\n' + list(['Audit every page and component that I share against this practice. List each problem with its element.', 'Fix the problems in code. Change the visual design only as much as necessary.', 'Follow WCAG 2.2 AA. For each fix, say which success criterion it covers.', 'Tell me how to test it myself: keyboard only, a screen reader, 200% zoom and reduced motion.']) + '\n\nThe kindofui code below is a small working demo of the practice.';
  return 'Help me use ' + t + ' on my project.\n\n' + facts + '\n\nSteps:\n' + list(['Ask me the few questions you need about my product and users first.', 'Explain the method to me step by step for my case, not in general.', 'Make the outputs of the method (for example notes, a table or a checklist) in plain text I can share.', 'Tell me what to do next and how I can know that it worked.']) + '\n\nThe kindofui code below is a small working demo of the method.';
}

$$('article.demo').forEach(a => {
  const m = $('.meta', a), u = UA[a.id];
  { const t = baselineText(a.id); if (t) { const b = document.createElement('p'); b.className = 'kx-support'; b.title = `Status from web-features ${BL.version}. The site found the features with a scan of this card's code.`; b.innerHTML = '<b>Browser support:</b> '; b.append(t); $('.seen', m).after(b);   /* as text: a feature name can hold markup, such as "Mutually exclusive <details> elements" */ } }
  { const s = sourceBox(a.id); if (s) $('.seen', m).after(s); }
  if (u) { const p = document.createElement('p'); p.className = 'ua'; p.innerHTML = `<span><b>Good for:</b> ${u[0]}</span><span><b>Watch out:</b> ${u[1]}</span>`; $('.seen', m).before(p); }
  const b = document.createElement('button'); b.type = 'button'; b.className = 'codebtn'; b.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5"/></svg>Code and prompt<svg class="chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>'; b.setAttribute('aria-expanded', 'false'); { const h = $('h3', m); if (h) { h.id = h.id || 'h-' + a.id; a.setAttribute('aria-labelledby', h.id); b.setAttribute('aria-label', 'Code and prompt for ' + h.firstChild.textContent.trim()); } } m.appendChild(b);
  let box = null;
  b.addEventListener('click', () => {
    if (box) box.hidden = !box.hidden;
    else { box = document.createElement('div'); box.className = 'code';
      box.innerHTML = '<div class="pr-bar"><span>Prompt for AI</span><button type="button">Copy prompt</button></div><div class="ptxt" tabindex="0" role="region" aria-label="Prompt text"></div><div class="code-bar"><span></span><button type="button">Copy</button></div><pre><code></code></pre>';
      let src = codeFor($('.stage', a)); $('code', box).textContent = src;
      const pr = promptFor(a); $('.ptxt', box).textContent = pr + '\n\n(Copy prompt adds the code below as the reference.)';
      $('.pr-bar button', box).addEventListener('click', ev => { const t = ev.currentTarget, txt = pr + '\n\n' + src;
        const done = () => { t.textContent = 'Copied'; announce('Prompt copied'); setTimeout(() => t.textContent = 'Copy prompt', 1500); };
        const sel = () => { const r = document.createRange(); r.selectNodeContents($('.ptxt', box)); const g = getSelection(); g.removeAllRanges(); g.addRange(r); t.textContent = 'Selected, press Ctrl+C'; announce('Prompt selected. Press Ctrl+C to copy it.'); };
        try { navigator.clipboard.writeText(txt).then(done, sel); } catch (_) { sel(); } });
        frameworkChoice(box, a); $('.code-bar span', box).textContent = /\n\/\* JS \*\/\n/.test(src) ? 'HTML + CSS + JS' : 'HTML + CSS · no JavaScript needed'; $('.cardact', m).after(box);
      if (CARD_STATES[a.id]) { const l = document.createElement('label'), c = document.createElement('input'); l.className = 'kx-states'; c.type = 'checkbox'; l.append(c, 'Add the states'); $('.code-bar span', box).after(l);
        c.addEventListener('change', () => { src = codeFor($('.stage', a), c.checked); $('code', box).textContent = src; announce(c.checked ? 'The code has the states' : 'The code has the normal version only'); }); }
      $('.code-bar button', box).addEventListener('click', ev => { const t = ev.currentTarget, c = $('code', box);
        const done = () => { t.textContent = 'Copied'; setTimeout(() => t.textContent = 'Copy', 1500); };
        const sel = () => { const r = document.createRange(); r.selectNodeContents(c); const s = getSelection(); s.removeAllRanges(); s.addRange(r); t.textContent = 'Selected, press Ctrl+C'; };
        try { navigator.clipboard.writeText(c.textContent).then(done, sel); } catch (_) { sel(); } }); }
    b.setAttribute('aria-expanded', !box.hidden);
  });
});

