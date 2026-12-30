#!/usr/bin/env node
// Writes one HTML page per pattern, so each pattern has its own address, title and description:
//   patterns/<id>/index.html, patterns/index.html (the list), patterns/icon.png, patterns/break-it.js, patterns/widths.js, patterns/guide-demos.js, patterns/offline.json, sitemap.xml, robots.txt,
//   names/index.html (names without a demo, from src/js/25-names-list.js),
//   called/ (the pages "What is this called?", made by scripts/called-pages.cjs from src/called/),
//   guides/ (the comparison pages, made by scripts/guide-pages.cjs from src/guides/),
//   and the pattern list in README.md between the two pattern-list comments.
// Everything comes from patterns.json (made by scripts/agent-files.cjs), and each page runs the same code that visitors copy.
// The home page stays one file. Plain Node, no packages.
//   node scripts/pattern-pages.cjs          write the files
//   node scripts/pattern-pages.cjs --check  exit 1 if any file differs from what patterns.json would produce
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), SITE = 'https://kindofui.suryapratik.dev', REPO = 'https://github.com/xeyynon/kindofUI';
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'patterns.json'), 'utf8')), P = data.patterns;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stop = s => /[.!?]$/.test(s) ? s : s + '.';
const secs = []; P.forEach(p => { let s = secs.find(x => x.id === p.section); if (!s) secs.push(s = { id: p.section, name: p.sectionName, items: [] }); s.items.push(p); });

/* whole sentences only, up to about 155 characters */
function summary(t) { let out = ''; for (const s of t.match(/[^.!?]+[.!?]+(\s|$)/g) || [t]) { if (out && (out + s).trim().length > 155) break; out += s; } return out.trim(); }

const GOOGLE = { 'Bricolage Grotesque': 'Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800', Figtree: 'Figtree:wght@400;500;600;700', 'JetBrains Mono': 'JetBrains+Mono:wght@400;600', VT323: 'VT323', 'DM Serif Display': 'DM+Serif+Display', Caveat: 'Caveat:wght@500', 'Press Start 2P': 'Press+Start+2P', 'Poiret One': 'Poiret+One' };
const fontsUrl = css => 'https://fonts.googleapis.com/css2?' + Object.keys(GOOGLE).filter(f => ['Bricolage Grotesque', 'Figtree', 'JetBrains Mono'].includes(f) || css.includes(f)).map(f => 'family=' + GOOGLE[f]).join('&') + '&display=swap';

/* "Try both versions": src/pairs/<id>.js (and .css) holds the A and B versions of one pattern. A page gets the shared runner and its own pair, and only if it has one.
   A pair is written after the demo, outside .k-demo and the code boxes, so its bad version is never part of the code that people copy. */
const PD = path.join(ROOT, 'src', 'pairs'), src = f => fs.readFileSync(path.join(PD, f), 'utf8').replace(/\r\n/g, '\n').trimEnd();
const PAIRS = {}; fs.readdirSync(PD).filter(f => f.endsWith('.js') && f !== 'runner.js').forEach(f => { const id = f.slice(0, -3), js = src(f), css = fs.existsSync(path.join(PD, id + '.css')) ? src(id + '.css') : '';
  if (!P.some(p => p.id === id)) throw new Error('src/pairs/' + f + ' has no pattern');
  PAIRS[id] = { js, css, info: new Function(js + '\nreturn PAIR;')() }; });
const linked = [...(/PAIR_IDS = '([^']*)'/.exec(fs.readFileSync(path.join(ROOT, 'src/js/25-pair-links.js'), 'utf8')) || ['', ''])[1].split(' ')].sort().join(' ');
if (linked !== Object.keys(PAIRS).sort().join(' ')) throw new Error('PAIR_IDS in src/js/25-pair-links.js does not match the files in src/pairs/');
const pairHtml = x => `<section class="kp" data-pair aria-labelledby="k-try">
<h2 class="k-h" id="k-try">Try both versions</h2>
<p class="kp-task">${esc(x.info.task)}</p>
<p class="kp-note">Do the task in version A and in version B. ${esc(x.info.count)}</p>
<div id="kp-box"></div>
</section>
`;

/* Page styles. Every name starts with k- so a demo's own classes and custom properties cannot clash with them. */
const CSS = `:root{--k-bg:#eceff3;--k-surface:#fff;--k-fg:#151821;--k-muted:#596273;--k-line:#d5dae2;--k-field:#6f7888;--k-accent:#3557e0}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--k-bg:#0e1015;--k-surface:#171a21;--k-fg:#e7e9ee;--k-muted:#9aa3b2;--k-line:#2a2f3a;--k-field:#68717f;--k-accent:#8aa2ff;color-scheme:dark}}
:root[data-theme="dark"]{--k-bg:#0e1015;--k-surface:#171a21;--k-fg:#e7e9ee;--k-muted:#9aa3b2;--k-line:#2a2f3a;--k-field:#68717f;--k-accent:#8aa2ff;color-scheme:dark}
body{margin:0;background:var(--k-bg);color:var(--k-fg);font:400 16px/1.6 Figtree,system-ui,sans-serif}
.k-page{max-width:760px;margin:0 auto;padding:0 max(16px,env(safe-area-inset-right,0px)) 64px max(16px,env(safe-area-inset-left,0px))}
.k-page.k-wide{max-width:1240px}
.k-top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 20px;min-height:68px;border-bottom:1px solid var(--k-line);margin-bottom:32px}
.k-brand{font:700 25px/1.2 "Bricolage Grotesque",system-ui,sans-serif;color:var(--k-fg);text-decoration:none}
.k-top nav{display:flex;gap:20px}
.k-top a,.k-links a{display:inline-flex;align-items:center;min-height:44px}
.k-page a{color:var(--k-fg);text-underline-offset:3px}
.k-top nav a{font-size:14px;font-weight:500;text-decoration:none}
.k-page a:hover{text-decoration:underline}
.k-page a:focus-visible,.k-btn:focus-visible,.k-code pre:focus-visible,.k-add pre:focus-visible{outline:2px solid var(--k-accent);outline-offset:2px}
.k-sec{margin:0 0 4px;font-size:14px;color:var(--k-muted)}
.k-page h1{margin:0 0 12px;font:700 39px/1.12 "Bricolage Grotesque",system-ui,sans-serif;letter-spacing:-.02em;overflow-wrap:anywhere}
.k-page h2.k-h{margin:40px 0 12px;font:700 25px/1.15 "Bricolage Grotesque",system-ui,sans-serif;letter-spacing:-.01em}
.k-lead{margin:0 0 24px;font-size:20px;line-height:1.5}
.k-demo{border:1px solid var(--k-line);border-radius:14px;overflow:hidden;background:var(--k-surface)}
.k-facts{margin:24px 0 0}
.k-facts div{padding:12px 0;border-bottom:1px solid var(--k-line)}
.k-facts dt{font-weight:600}
.k-facts dd{margin:0;color:var(--k-muted);overflow-wrap:anywhere}
.k-facts ul{margin:0;padding:0 0 0 20px}
.k-facts li{margin:2px 0}
.k-facts .k-not{margin:0 0 6px}
.k-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.k-code,.k-add{margin:0 0 20px}
.k-ch{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px}
.k-ch h3{margin:0;font:600 16px/1.4 Figtree,system-ui,sans-serif}
.k-code pre,.k-add pre{margin:0;max-height:360px;overflow:auto;padding:14px;border:1px solid var(--k-line);border-radius:10px;background:var(--k-surface);color:var(--k-fg);font:13px/1.55 "JetBrains Mono",ui-monospace,monospace;tab-size:2}
.k-code pre.k-wrap{white-space:pre-wrap;overflow-wrap:anywhere}
.k-more summary{display:list-item;padding:10px 0;font-weight:600;cursor:pointer}
.k-more p{margin:0 0 12px;color:var(--k-muted)}
.k-btn{min-height:36px;padding:0 12px;border:1px solid var(--k-line);border-radius:10px;background:var(--k-surface);color:var(--k-fg);font:500 14px/1.2 Figtree,system-ui,sans-serif;cursor:pointer}
.k-btn:hover{border-color:var(--k-field)}
.k-pick{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 20px;padding:0;border:0;min-width:0}
.k-pick[hidden],[data-k-fw][hidden]{display:none}
.k-pick legend{float:left;margin-right:4px;padding:0;color:var(--k-muted)}
.k-pick label{position:relative}
.k-pick input{position:absolute;opacity:0;width:1px;height:1px}
.k-pick span{display:inline-flex;align-items:center;min-height:36px;padding:0 14px;border:1px solid var(--k-line);border-radius:10px;background:var(--k-surface);font:500 14px/1.2 Figtree,system-ui,sans-serif;cursor:pointer}
.k-pick input:checked+span{background:var(--k-fg);border-color:var(--k-fg);color:var(--k-bg)}
.k-pick input:focus-visible+span{outline:2px solid var(--k-accent);outline-offset:2px}
@supports (hanging-punctuation:first){.k-pick input:focus+span{outline:2px solid var(--k-accent);outline-offset:2px}}
[data-k-fw]>p{margin:0 0 20px}
[data-k-fw]>p code{font:14px/1.5 "JetBrains Mono",ui-monospace,monospace;overflow-wrap:anywhere}
.k-shot{margin:6px 0 4px}
.k-shot>a{display:block;width:fit-content;max-width:100%}
.k-shot>a[hidden]{display:none}
.k-shot img{display:block;max-width:100%;height:auto;border:1px solid var(--k-line);border-radius:8px;box-sizing:border-box}
.k-shot figcaption{margin-top:10px}
.k-shot figcaption p{margin:0 0 4px}
.k-shot .k-small{font-size:14px}
.k-shot b{font-weight:600;color:var(--k-fg)}
.k-links{list-style:none;margin:0;padding:0}
.k-links li{border-bottom:1px solid var(--k-line);padding:4px 0 10px}
.k-links span{display:block;font-size:14px;color:var(--k-muted)}
.k-wide .k-links{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:0 32px}
.k-keys dl{margin:0}
.k-keys dl>div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:0 20px;padding:8px 0;border-bottom:1px solid var(--k-line)}
.k-keys dd{margin:0;color:var(--k-muted)}
.k-keys h3{margin:20px 0 4px;font:600 16px/1.4 Figtree,system-ui,sans-serif}
.k-keys kbd{display:inline-block;padding:0 7px;border:1px solid var(--k-line);border-radius:6px;background:var(--k-surface);font:500 14px/1.6 Figtree,system-ui,sans-serif;white-space:nowrap}
.k-keys p{margin:12px 0 0;font-size:14px;color:var(--k-muted)}
.k-foot{margin-top:48px;font-size:14px;color:var(--k-muted)}
@media (max-width:640px){.k-page h1{font-size:31px}.k-lead{font-size:16px}}
@media (max-width:430px){.k-keys dl>div{grid-template-columns:minmax(0,1fr)}}
@media (pointer:coarse){.k-btn,.k-pick span{min-height:44px}}
@media (forced-colors:active){.k-pick input:checked+span{forced-color-adjust:none;background:Highlight;color:HighlightText}}
@media (prefers-reduced-motion:reduce){.k-demo *,.k-demo *::before,.k-demo *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}`;

const CALLED_LIST = require('../src/called/questions.js');
/* the picture that an app shows for a link: the demo of the pattern, both demos of a guide (scripts/share-pictures.cjs), or the logo */
const picture = (url, title) => { const [, dir, name] = url.match(/\/(patterns|guides|called)\/([a-z0-9-]+)$/) || [], c = dir === 'called' && CALLED_LIST.find(x => x.s === name), file = dir === 'guides' ? 'guide-' + name : c ? c.id : name, p = dir !== 'guides' && P.find(p => p.id === file);
  if (!name || !fs.existsSync(path.join(__dirname, '..', 'share', file + '.jpg'))) return ['docs/og.png', 'kindofui, the interactive UI/UX reference library'];
  return [`share/${file}.jpg`, p ? `The ${p.title} demo on kindofui` : `${title.split('?')[0]}? Both demos side by side on kindofui`]; };
const head = (title, desc, url, css) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>try{var kt=localStorage.getItem("kui-theme");if(kt==="light"||kt==="dark")document.documentElement.setAttribute("data-theme",kt)}catch(e){}</script>
<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};</script>
<script defer src="/_vercel/insights/script.js"></script>
<script>addEventListener("load",function(){try{navigator.serviceWorker.register("/sw.js").catch(function(){})}catch(e){}})</script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="kindofui">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/${picture(url, title)[0]}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(picture(url, title)[1])}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/patterns/icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${esc(fontsUrl(css))}">
<style>
${CSS}
</style>
`;
const top = wide => `<div class="k-page${wide ? ' k-wide' : ''}">
<header class="k-top"><a class="k-brand" href="/">kindofui</a><nav aria-label="Site"><a href="/patterns/">All patterns</a><a href="/guides/">Guides</a><a href="${REPO}">GitHub</a></nav></header>
`;
const codeBox = (name, code, wrap, box = 'k-code') => `<div class="${box}"><div class="k-ch"><h3>${name}</h3><button type="button" class="k-btn" data-k-copy aria-label="Copy ${name}">Copy</button></div><pre tabindex="0" role="region" aria-label="${name}"${wrap ? ' class="k-wrap"' : ''}><code>${esc(code.replace(/\s+$/, ''))}</code></pre></div>
`;
/* HTML, React or Vue: the same words and code as on the home page. Without JavaScript only the HTML choice shows. */
const FW = require('./framework-text.cjs');
const REACT = require('./react.cjs'); let reactFiles;
const component = id => { const f = reactFiles = reactFiles || REACT.build(P).files; return codeBox('Install', FW.react.command(id), true) + `<p>${esc(FW.react.where(id))}</p>
` + codeBox('Example', f[`react/${id}.example.tsx`]) + FW.react.files(id).map(x => codeBox(x.name, f[x.at.slice(1)])).join('') + `<p>${esc(FW.react.note)}</p>
`; };
const frameworks = p => { const why = FW.why(p.id, p.section, p.section !== 'ai' && !!p.compareNote);
  return FW.names.slice(1).map(n => `<div data-k-fw="${n}" hidden>
` + (n === 'React' && FW.native.includes(p.id) ? component(p.id) : why ? `<p>${esc(why)}</p>
` : (n === 'React' ? `<p>${esc(FW.react.none(p.id))}</p>
` : '') + codeBox('Install', FW.command(p.id), true) + `<p>${esc(FW.where)}<code>${esc(FW.target(p.id))}</code>. <a href="/parts/${p.id}.js" download>Or download the file.</a></p>
` + codeBox('Use in ' + n, FW.use[n](p.id), true) + `<p>${esc(FW.note)}</p>
`) + '</div>\n').join(''); };
const fwPick = `<fieldset class="k-pick" id="k-pick" hidden><legend>Code for</legend>${FW.names.map((n, i) => `<label><input type="radio" name="k-fw" value="${n}"${i ? '' : ' checked'}><span>${n}</span></label>`).join('')}</fieldset>
`;
const PICK = `(() => {
  const pick = document.getElementById('k-pick'), show = v => document.querySelectorAll('[data-k-fw]').forEach(e => { e.hidden = e.dataset.kFw !== v; });
  pick.hidden = false; let v = null; try { v = localStorage.getItem('kui-code'); } catch (_) {}
  const old = [...pick.querySelectorAll('input')].find(i => i.value === v); if (old) old.checked = true;
  show(pick.querySelector('input:checked').value);
  pick.addEventListener('change', e => { show(e.target.value); try { localStorage.setItem('kui-code', e.target.value); } catch (_) {} });
})();`;
const COPY = `(() => {
  const say = document.getElementById('k-say');
  document.querySelectorAll('[data-k-copy]').forEach(b => b.addEventListener('click', async () => {
    const pre = b.closest('.k-code,.k-add').querySelector('pre'); let ok = true;
    try { await navigator.clipboard.writeText(pre.textContent); } catch (_) { ok = false; const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }
    b.textContent = ok ? 'Copied' : 'Press Ctrl+C'; say.textContent = ok ? 'Copied' : 'The text is selected. Press Ctrl+C to copy it.';
    setTimeout(() => { b.textContent = 'Copy'; say.textContent = ''; }, 2000);
  }));
})();`;

/* the source with its exact quote, the sentence that it backs, and a link that jumps to the quote */
const BACKS = { watchOut: 'It backs this warning', goodFor: 'It backs this use' };
const SOURCE_KIND = { standard: 'Standard', guide: 'Platform guide', study: 'Study', expert: 'Expert advice', origin: 'Origin' };
const day = d => `${+d.slice(8)} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`;
function sourceHtml(p) {
  const out = (p.sources || []).filter(s => s.quote).map(s => `${SOURCE_KIND[s.kind]}, <a href="${esc(s.link)}">${esc(s.publisher)}, ${esc(s.title)}</a>: “${esc(s.quote)}”${/[.!?]$/.test(s.quote) ? '' : '.'} ${s.backs ? `${s.disagrees ? 'It disagrees with' : BACKS[s.field] || 'It backs'}: “${esc(s.backs.replace(/\.$/, ''))}”.` : ''}${s.note ? ' ' + esc(s.note) : ''} ${s.checkedByHand ? 'Read by a person' : 'Quote found'} on ${day(s.found)}.`);
  if (p.sourceNote) out.push(esc(p.sourceNote));
  return out.length ? { html: out.join('<br>') } : null;
}

/* the two lists from src/js/12-deeper-notes.js, word for word */
const listHtml = a => a.length ? { html: `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>` } : null;

/* the link to a real product opens a new tab, and says so to screen readers */
const realLink = r => `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.product)}<span class="k-sr"> (opens in a new tab)</span></a>. ${esc(r.look)} Checked on ${esc(r.checked)}.`;

/* Our own picture of a real product: src/pictures/list.json holds the text, the date and the licence, pictures/ holds the files. Only this page loads the picture */
const SHOTS = require('./check-pictures.cjs')(ROOT, P.map(p => p.id));
if (SHOTS.faults.length) throw new Error('Faults in the pictures:\n' + SHOTS.faults.join('\n'));
const tab = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)}<span class="k-sr"> (opens in a new tab)</span></a>`;
function shotHtml(x) {
  if (!x) return null; const r = SHOTS.products[x.product], wide = x.show, high = Math.round(x.height * wide / x.width);
  return { html: `<figure class="k-shot"><a href="/pictures/${x.file}"><img src="/pictures/${x.file}" width="${wide}" height="${high}" loading="lazy" decoding="async" alt="${esc(`${r.name}: ${x.alt}`)}"><span class="k-sr"> Open the picture at full size</span></a><p data-k-lost hidden>The picture of ${esc(r.name)} did not load. You may be offline.</p>
<figcaption><p><b>${esc(r.name)}${r.version ? ' ' + esc(r.version) : ''}.</b> ${esc(x.look)}</p><p class="k-small">We took this picture on ${day(x.date)} and cropped it. ${tab(x.address, `Open ${r.name}`)}. Licence of the code: ${tab(r.licenceUrl, r.licence)}.${r.credit ? ` <a href="${esc(r.credit.url)}">${esc(r.credit.text.replace(/\.$/, ''))}</a>.` : ''} ${esc(r.name)} has no connection with kindofui.</p></figcaption></figure>` };
}
const LOST = `document.querySelectorAll('.k-shot img').forEach(i => { const lost = () => { i.parentNode.hidden = true; i.parentNode.nextElementSibling.hidden = false; }; if (i.complete && !i.naturalWidth) lost(); else i.addEventListener('error', lost); });`;

/* "Keys, tested": only the lines that passed in scripts/keys/run.cjs */
const keyRow = l => `<div><dt>${l.keys.map(c => c.split('+').map(w => `<kbd>${esc(w)}</kbd>`).join('+')).join(` ${l.join} `)}${l.when ? ' ' + esc(l.when) : ''}</dt><dd>${esc(l.result)}</dd></div>`;
const keysHtml = k => { if (!k) return ''; const parts = [...new Set(k.lines.map(l => l.part))];
  return `<section class="k-keys" aria-labelledby="k-keys">\n<h2 class="k-h" id="k-keys">Keys, tested</h2>\n${parts.map(t => `${t ? `<h3>${esc(t)}</h3>\n` : ''}<dl>\n${k.lines.filter(l => l.part === t).map(keyRow).join('\n')}\n</dl>`).join('\n')}\n<p>${esc(k.tested)} ${esc(k.notTested)}${k.guides.length ? ' W3C guide: ' + k.guides.map(g => `<a href="${esc(g.url)}">${esc(g.name)}</a>`).join(', ') + '.' : ''}</p>\n</section>\n`; };
/* the State menu: the same script, rows and styles that the open card uses. They stay out of the normal code and have boxes of their own */
const cut = f => fs.readFileSync(path.join(ROOT, 'src', f), 'utf8').replace(/\r\n/g, '\n').trimEnd();
const MENU = cut('js/06-states.js').replace(/^[\s\S]*?const CARD_STATES = \{\};\n/, ''), ROWS = cut('js/06-states-cards.js').split(/\n(?=(?:\/\*.*\*\/\n)?(?:const st[A-Z]|CARD_STATES\.))/), SCSS = cut('css/24-states.css').split('\n');
function statesOf(p) {
  if (!p.states) return null;
  const own = ROWS.find(r => r.startsWith(`CARD_STATES.${p.id} = `)), cls = (/class="stage[^"]*?(s-[\w-]+)/.exec(p.code.html) || [])[1], mine = [...p.code.html.slice(0, 200).matchAll(/\bs-[\w-]+/g)].map(m => m[0]);
  if (!own || !cls) throw new Error('No state rows for ' + p.id);
  const help = ROWS.filter(r => { const m = /const (st[A-Z]\w*) = /.exec(r); return m && !r.startsWith('CARD_STATES') && own.includes(m[1] + '('); });
  return { css: SCSS.filter(l => !/\.s-/.test(l) || mine.some(c => new RegExp('\\.' + c + '(?![\\w-])').test(l))).join('\n'), js: `(() => {\n${[MENU, ...help, own.replace(/^CARD_STATES\.\w+ = /, 'const states = ')].join('\n')}\nstateMenu(document.querySelector('.${cls}'), states);\n})();` };
}

/* the "Break it" button, from the same source as on the home page. It reads the code from the code boxes below the demo */
const BRK_CSS = cut('css/25-break-it.css') + '\n' + cut('css/26-scroll-keys.css'), BRK_JS = `(() => {
${cut('js/30-break-it-bar.js').split('\nconst breakCode')[0]}
const st = document.querySelector('.k-demo .stage'), c = n => { const p = document.querySelector('[data-k-fw="HTML"] pre[aria-label="' + n + '"]'); return p ? p.textContent : ''; };
breakBar(st, '@id', () => ({ html: c('HTML'), css: c('CSS'), js: c('JavaScript') }))(true);
${cut('js/31-scroll-keys.js').split('\n/* the "Break it" frame')[0]}
window.kuiRolls = rollKeys([st]);
})();`;

/* "More readable": src/readable/<id>.css holds a few lines for a style with text under the contrast rule. They are not in the normal code: the switch under the demo turns them on, and the page shows them
   in a code box of their own. The number comes from the measured data. Without a measurement of the present code, the line has no number */
const CON = require('./style-contrast.cjs'), CARDS = JSON.parse(CON.RE.exec(cut('data/kui-contrast.html'))[1]).cards, READABLE = CON.READABLE;
Object.keys(READABLE).forEach(id => { if (!P.some(p => p.id === id)) throw new Error('src/readable: no pattern with the name ' + id); });
if ((/READ_IDS = '([^']*)'/.exec(cut('js/25-pair-links.js')) || ['', ''])[1].split(' ').sort().join() !== Object.keys(READABLE).sort().join()) throw new Error('READ_IDS in src/js/25-pair-links.js does not match the files in src/readable/');
const readMeasured = p => { const r = (CARDS[p.id] || {}).readable; return r && r.code === CON.readHash(p) ? r : null; };
const readCss = p => `<style>\n${SCSS.filter(l => /^\.state-menu[ {[](?!select|b\{)/.test(l)).join('\n')}\n${cut('readable/switch.css')}\n</style>\n<style id="k-rd-css" media="not all">\n${READABLE[p.id]}\n</style>\n`;
const readJs = p => { const r = readMeasured(p); return `<script>\n(() => {\nconst ON = ${JSON.stringify(`All text in this demo now passes the contrast rule.${r ? ` The lowest is ${r.low} to 1.` : ''} To copy it, open “Add the readable text” under Code, HTML.`)};\n${cut('readable/switch.js')}\n})();\n</script>\n`; };

/* "At three widths": the demo in frames of 320, 768 and 1280 px, on the pages of the layouts, the navigation patterns and the patterns of src/widths/more.json, which gives a reason for each.
   src/widths/<id>.css has the layouts for each screen size. The frames use it, and the page shows it as a code box. The section stays hidden without JavaScript, and its script is a file of its own (patterns/widths.js) */
const NARROW = t => t.replace(/\/\*[\s\S]*?\*\/\n?/g, '').replace(/^ +/gm, ''), WD_CSS = NARROW(cut('widths/three-widths.css'));
/* what keeps its direction in a right-to-left page, and why */
const STAYS = JSON.parse(cut('widths/stays.json')), MORE = JSON.parse(cut('widths/more.json')), wide = p => /^(layouts|navigation)$/.test(p.section) || p.id in MORE, WIDE_CSS = {};
fs.readdirSync(path.join(ROOT, 'src/widths')).filter(f => f.endsWith('.css') && f !== 'three-widths.css').forEach(f => { WIDE_CSS[f.slice(0, -4)] = cut('widths/' + f); });
[...Object.keys(STAYS), ...Object.keys(MORE), ...Object.keys(WIDE_CSS)].forEach(id => { if (!P.some(p => p.id === id && wide(p))) throw new Error('src/widths: no pattern with three widths has the name ' + id); });
const widthsHtml = p => `<section class="k-wd" id="k-wd" aria-labelledby="k-wd-h" hidden>
<h2 class="k-h" id="k-wd-h">At three widths</h2>
<p>The working demo in three frames. Each frame is a real window, so the width rules of the code act as on a phone, a tablet and a computer.${WIDE_CSS[p.id] ? ' The frames also use the <a href="#k-wd-css">CSS for each screen size</a>.' : ''}</p>
<fieldset class="k-pick"><legend>Direction</legend><label><input type="radio" name="k-dir" value="ltr" autocomplete="off" checked><span>Left to right</span></label><label><input type="radio" name="k-dir" value="rtl" autocomplete="off"><span>Right to left</span></label></fieldset>
<p class="k-turn" role="status" hidden>The words stay English. Only the direction changes.${STAYS[p.id] ? ' ' + esc(STAYS[p.id]) : ''} Each English line keeps its reading order here. On your own page, put English lines in a bdi element for that.</p>
</section>
`;

/* "When not to use it" and "See it go wrong": the words come from src/js/12-wrong-use.js, the scenes and the states from src/wrong/. A page gets only its own ones.
   They stand below the demo and outside the code boxes, so they are never part of the code that people copy */
const SCENES = {}, SEE = require('../src/wrong/see.js'), WCSS = NARROW(cut('wrong/scenes.css')), WRUN = cut('wrong/runner.js'),
  /* a page gets only the parts of the runner that it uses: "scene", "links", "see" and "pair" stand around them */
  runOf = (scene, see) => NARROW(['links', 'scene', 'see', 'pair'].reduce((t, k) => ({ scene, see, links: scene && String(scene.run).includes('#k-wrong'), pair: see && see.at === 'pair' })[k] ? t : t.replace(new RegExp(`^ *\\/\\* the ${k} starts \\*\\/[\\s\\S]*?\\/\\* the ${k} ends \\*\\/\\n`, 'm'), ''), WRUN)),
  /* and only the rules that can meet something in it: each kw- name, and each tag, of a selector must stand in the code of the page */
  meets = (sel, code) => [...sel.matchAll(/\.(kw(?:-\w+)?)|\[(aria-\w+|readonly|type=\w+)|(?:^|[\s>+(])([a-z][a-z0-9]*)(?![\w-]*[(=])/g)].every(([, name, attr, tag]) => name ? new RegExp('(?<![\\w-])' + name + '(?![\\w-])').test(code) : code.includes(attr ? attr.replace('type=', '') : '<' + tag)),
  rulesFor = (css, code) => css.replace(/([^{}\n]+)\{([^{}]*)\}/g, (_, s, body) => { const L = s.split(/,(?![^(]*\))/).filter(x => meets(x.trim(), code)); return L.length ? `${L.join(',')}{${body}}` : ''; }).replace(/^@media[^{]+\{\}\n?/gm, '').replace(/\n{2,}/g, '\n').trim();
fs.readdirSync(path.join(ROOT, 'src/wrong')).filter(f => /^scenes.*\.js$/.test(f)).forEach(f => Object.entries(require('../src/wrong/' + f)).forEach(([k, v]) => { if (SCENES[k]) throw new Error('src/wrong: two scenes for ' + k); SCENES[k] = v; }));
const uses = P.flatMap(p => p.wrongUse || []), lineTo = (id, h) => uses.find(x => x.seeIt === `/patterns/${id}#${h}`);
uses.forEach(x => { const [id, h] = x.seeIt.replace('/patterns/', '').split('#'); if (h === 'k-see' ? !SEE[id] || SEE[id].at === 'pair' && !PAIRS[id] : h !== 'k-wrong' || !SCENES[id]) throw new Error(`src/js/12-wrong-use.js: nothing shows ${x.seeIt}`); });
Object.keys(SCENES).forEach(k => { if (!lineTo(k, 'k-wrong')) throw new Error('src/wrong/scenes.js: no line of src/js/12-wrong-use.js leads to ' + k); });
Object.keys(SEE).forEach(k => { if (!lineTo(k, 'k-see')) throw new Error('src/wrong/see.js: no line of src/js/12-wrong-use.js leads to ' + k); });
const wrongHtml = p => { const x = SCENES[p.id] && lineTo(p.id, 'k-wrong'); return !x ? '' : `<section class="kw" id="k-wrong" aria-labelledby="k-wrong-h" hidden>
<h2 class="k-h" id="k-wrong-h">See it go wrong${x.part ? ': ' + esc(x.part.toLowerCase()) : ''}</h2>
<p>${esc(x.when)}.</p>
<div class="kw-bar" role="group" aria-label="Version">${SCENES[p.id].on.map((n, i) => `<button type="button" class="k-btn" aria-pressed="${!i}">${esc(n)}</button>`).join('')}</div>
<div class="kw-st" role="group" tabindex="-1" aria-label="Example"></div>
<p class="kw-say" role="status"></p>
</section>
`; };
const code = o => NARROW(String(o).replace(/\r\n/g, '\n'));
const wrongJs = p => { const run = SCENES[p.id], see = SEE[p.id]; return run || see ? `(() => {\nconst ${[run && `SCENE = { ${code(run.run)} }`, see && `SEE = { at: '${see.at}', ${code(see.go)} }`].filter(Boolean).join(', ')};\n${runOf(run, see)}\n})();` : ''; };
const wrongCss = p => rulesFor(WCSS, wrongJs(p) + wrongHtml(p));
const wrongFact = p => p.wrongUse && { html: p.wrongUse.map(x => `<p class="k-not">${x.part ? esc(x.part) + ': ' : ''}${esc(x.when)}. ${esc(x.goesWrong)} Use instead: <a href="/patterns/${x.pattern}">${esc(x.title)}</a>. <a class="kw-see" href="${x.seeIt}" aria-label="See it happen: ${esc(x.when)}">See it happen</a></p>`).join('') };

/* the comparison pages, and the links to them from the page of each pattern */
const { files: GUIDES, guides } = require('./guide-pages.cjs').pages(data, { head, top, esc, sourceHtml });
const { files: CALLED, all: called, of: calledOf } = require('./called-pages.cjs').pages(data, { head, top, esc, SITE, guides, CALM: require('./guide-pages.cjs').CALM });

function page(p) {
  const pair = PAIRS[p.id], states = statesOf(p);
  const url = `${SITE}/patterns/${p.id}`, sec = secs.find(s => s.id === p.section), i = sec.items.indexOf(p);
  const near = Array.from({ length: Math.min(5, sec.items.length - 1) }, (_, k) => sec.items[(i + 1 + k) % sec.items.length]);
  const facts = [['Also called', p.alsoCalled], ['In other words', calledOf(p.id).length && { html: calledOf(p.id).map(x => `<a href="/called/${x.s}">${esc(x.q)}</a>`).join('<br>') }], ['Good for', p.goodFor], ['Watch out', p.watchOut], ['When not to use it', wrongFact(p)], ['Limits and misuse', p.limits], ['Does it hold?', p.holds && `${p.holds.verdict}. ${p.holds.study}${p.limits ? '' : ' Limit: ' + p.holds.limit}`, p.holds && p.holds.doi], ['Use something else when', listHtml(p.useInstead.map(x => `${esc(x.when)}: <a href="/patterns/${x.pattern}">${esc(x.title)}</a>`))], ['Compared side by side', guides.of(p.id).length && { html: guides.of(p.id).map(x => `<a href="/guides/${x.id}">${esc(x.t)}</a>`).join(', ') }], ['Make it work for everyone', listHtml(p.forEveryone.map(esc))], ['Lowest text contrast in this demo', p.textContrast && p.textContrast.text], ['Seen in', p.seenIn], ['Based on', p.basedOn], ['Use it in a real product', p.realProduct], ['A picture from a real product', shotHtml(SHOTS.pictures[p.id])], ['Source', sourceHtml(p)], ['Browser support', p.browserSupport]].filter(f => f[1]);
  return head(`${p.title}: live demo, when to use it and code | kindofui`, summary(p.description), url, p.code.css) +
    `<style>\n${require('./parts.cjs').onSite(p.code.css)}\n</style>\n${pair ? `<style>\n${src('runner.css')}\n${pair.css}\n</style>\n` : ''}${states ? `<style>\n${states.css}\n</style>\n` : ''}${READABLE[p.id] ? readCss(p) : ''}<style>\n${BRK_CSS}\n</style>\n${wide(p) ? `<style>\n${WD_CSS}\n</style>\n` : ''}${wrongJs(p) ? `<style>\n${wrongCss(p)}\n</style>\n` : ''}</head>\n<body>\n` + top() +
    `<main>
<p class="k-sec">${esc(p.sectionName)}</p>
<h1>${esc(p.title)}</h1>
<p class="k-lead">${esc(p.description)}</p>
<div class="k-demo" role="group" aria-label="Live demo: ${esc(p.title)}">
${require('./parts.cjs').noHeads(p.code.html)}
</div>
${wide(p) ? widthsHtml(p) : ''}${pair ? pairHtml(pair) : ''}${wrongHtml(p)}<dl class="k-facts">
${facts.map(([k, v, link]) => `<div><dt>${k}</dt><dd>${v.html || (v.url ? realLink(v) : esc(stop(v)))}${link ? ` <a href="${esc(link)}">${esc(link.replace('https://', ''))}</a>` : ''}</dd></div>`).join('\n')}
</dl>
${keysHtml(p.keys)}<h2 class="k-h">Prompt for an AI assistant</h2>
${codeBox('Prompt', p.prompt, true)}<h2 class="k-h">Code</h2>
${fwPick}<div data-k-fw="HTML">
${codeBox('HTML', p.code.html)}${codeBox('CSS', p.code.css)}${p.code.js ? codeBox('JavaScript', p.code.js) : ''}${states ? `<details class="k-more"><summary>Add the states</summary>\n<p>The code above is the normal version. Put this code after it to get the State menu and all its states.</p>\n${codeBox('CSS for the states', states.css, false, 'k-add')}${codeBox('JavaScript for the states', states.js, false, 'k-add')}</details>\n` : ''}${READABLE[p.id] ? `<details class="k-more"><summary>Add the readable text</summary>\n<p>The code above is the normal version. Put this after the CSS to get the version that “More readable” shows.</p>\n${codeBox('CSS for readable text', READABLE[p.id], false, 'k-add')}</details>\n` : ''}${WIDE_CSS[p.id] ? `<details class="k-more" id="k-wd-css"><summary>Add the layout for each screen size</summary>\n<p>The code above shows the demo in a small box. Put this after the CSS, and the demo fills a phone, a tablet or a computer, as in the three frames.</p>\n${codeBox('CSS for each screen size', WIDE_CSS[p.id], false, 'k-add')}</details>\n` : ''}</div>
${frameworks(p)}<h2 class="k-h">More in ${esc(p.sectionName)}</h2>
<ul class="k-links">
${near.map(n => `<li><a href="/patterns/${n.id}">${esc(n.title)}</a><span>${esc(summary(n.description))}</span></li>`).join('\n')}
</ul>
</main>
<footer class="k-foot"><a href="/#${p.id}">See this pattern in the full library</a></footer>
<div id="k-say" role="status" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></div>
</div>
${p.code.js ? `<script>\n${require('./parts.cjs').noHeads(p.code.js)}\n</script>\n` : ''}${states ? `<script>\n${states.js}\n</script>\n` : ''}${READABLE[p.id] ? readJs(p) : ''}<script>\n${READABLE[p.id] ? BRK_JS.replace("css: c('CSS')", "css: c('CSS') + (document.getElementById('k-rd-css').media === 'all' ? '\\n' + c('CSS for readable text') : '')").replace('@id', p.id) : BRK_JS.replace('@id', p.id)}\n</script>\n${wide(p) ? '<script src="/patterns/widths.js" defer></script>\n' : ''}${pair ? `<script>\n(() => {\n${pair.js}\n${src('runner.js')}\n})();\n</script>\n` : ''}${wrongJs(p) ? `<script>\n${wrongJs(p)}\n</script>\n` : ''}<script>
${COPY}
${PICK}${SHOTS.pictures[p.id] ? '\n' + LOST : ''}
</script>
</body>
</html>
`;
}

function indexPage() {
  return head(`All ${P.length} UI and UX patterns | kindofui`, `${P.length} UI and UX patterns. Each pattern has its own page with a live demo, when to use it, and code that you can copy.`, `${SITE}/patterns/`, '') + `</head>\n<body>\n` + top(true) +
    `<main>
<h1>All patterns</h1>
<p class="k-lead">${P.length} patterns. Each page has a live demo, when to use the pattern, and code that you can copy.</p>
${secs.map(s => `<h2 class="k-h" id="${s.id}">${esc(s.name)}</h2>\n<ul class="k-links">\n${s.items.map(p => `<li><a href="/patterns/${p.id}">${esc(p.title)}</a><span>${esc(p.goodFor ? 'Good for: ' + p.goodFor : summary(p.description))}</span></li>`).join('\n')}\n</ul>`).join('\n')}
</main>
</div>
</body>
</html>
`;
}

/* One page for the names that have no demo; each name has its own anchor */
const N = require('./names.cjs')(P);
function namesPage() {
  return head(`Names of ${N.count} more interface parts | kindofui`, `${N.count} names of interface parts, each with one sentence and a link to a live demo.`, `${SITE}/names/`, '') + `<style>.k-names{margin:0}.k-names dt{margin-top:20px;font-weight:600;scroll-margin-top:16px}.k-names dt:target{text-decoration:underline;text-underline-offset:4px}.k-names dd{margin:0}.k-names .k-by{font-size:14px;color:var(--k-muted)}</style>\n</head>\n<body>\n` + top() +
    `<main>
<h1>More names</h1>
<p class="k-lead">These ${N.count} names have no demo of their own. Each one has a sentence and a link: to the closest demo, to the demo that shows the state, or to the pattern that the part belongs to. The names come from public standards, platform guides, government design systems and Wikipedia.</p>
<nav aria-label="Groups"><ul class="k-links">
${N.groups.map((g, i) => `<li><a href="#group-${i + 1}">${esc(g.name)}</a></li>`).join('\n')}
</ul></nav>
${N.groups.map((g, i) => `<h2 class="k-h" id="group-${i + 1}">${esc(g.name)}</h2>\n<dl class="k-names">\n${g.items.map(e => `<dt id="${e.id}">${esc(e.name)}</dt><dd>${esc(e.def)}</dd>${e.aka ? `<dd class="k-by">Also called: ${esc(e.aka)}</dd>` : ''}<dd class="k-by">${e.line}: <a href="/patterns/${e.closest.id}">${esc(e.closest.title)}</a>. Source: ${esc(e.sources)}.</dd>`).join('\n')}\n</dl>`).join('\n')}
</main>
</div>
</body>
</html>
`;
}

const md = s => String(s).replace(/([|<>*_[\]])/g, '\\$1');
const readmeList = () => secs.map(s => `<details>\n<summary><b>${esc(s.name)}</b> (${s.items.length})</summary>\n\n| Pattern | Good for |\n|---|---|\n${s.items.map(p => `| [${md(p.title)}](${SITE}/patterns/${p.id}) | ${md(p.goodFor || summary(p.description))} |`).join('\n')}\n\n</details>`).join('\n\n');

const files = { 'patterns/index.html': indexPage(), 'names/index.html': namesPage(), ...GUIDES, ...CALLED, 'robots.txt': `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
  'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[`${SITE}/`, `${SITE}/patterns/`, `${SITE}/names/`, `${SITE}/guides/`, ...guides.all.map(x => `${SITE}/guides/${x.id}`), `${SITE}/called/`, ...called.map(x => `${SITE}/called/${x.s}`), ...P.map(p => `${SITE}/patterns/${p.id}`)].map(u => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n` };
P.forEach(p => { if (!/^[\w-]+$/.test(p.id)) throw new Error('Unsafe id: ' + p.id); files[`patterns/${p.id}/index.html`] = page(p); });
const icon = /rel="icon"[^>]*href="data:image\/png;base64,([^"]+)"/.exec(fs.readFileSync(path.join(ROOT, 'src', 'head.html'), 'utf8'));
if (!icon) throw new Error('No icon found in src/head.html');
files['patterns/icon.png'] = Buffer.from(icon[1], 'base64');
files['patterns/break-it.js'] = cut('break/break-it.js') + '\n';
files['patterns/widths.js'] = cut('widths/three-widths.js') + '\n';
files['patterns/guide-demos.js'] = require('./guide-demos.cjs')(data.decisions, { cut, NARROW });
/* what "Keep offline" saves (src/js/28-offline.js): the pages, and their size in MB */
const zlib = require('zlib'), saved = { '': fs.readFileSync(path.join(ROOT, 'ui-style-atlas.html'), 'utf8').replace(/\r\n/g, '\n'), 'patterns/': files['patterns/index.html'], 'names/': files['names/index.html'] }, mb = n => +(n / 1e6).toFixed(1);
Object.entries({ ...GUIDES, ...CALLED }).forEach(([f, t]) => { saved[f.replace('index.html', '')] = t; });
P.forEach(p => { saved[`patterns/${p.id}/`] = files[`patterns/${p.id}/index.html`]; });
files['patterns/offline.json'] = JSON.stringify({ version: require('crypto').createHash('sha256').update(JSON.stringify(saved)).digest('hex').slice(0, 12), download: mb(Object.values(saved).reduce((n, t) => n + zlib.gzipSync(t).length, 0)), disk: mb(Object.values(saved).reduce((n, t) => n + Buffer.byteLength(t), 0)), pages: Object.keys(saved) });
const RM = path.join(ROOT, 'README.md'), rm = fs.readFileSync(RM, 'utf8').replace(/\r\n/g, '\n'), RE = /(<!-- pattern-list:start[^>]*-->\n)[\s\S]*?(\n<!-- pattern-list:end -->)/;
if (!RE.test(rm)) throw new Error('README.md has no pattern-list comments');
files['README.md'] = rm.replace(RE, (m, a, b) => a + readmeList() + b);

const same = (f, t) => { const fp = path.join(ROOT, f); return fs.existsSync(fp) && (Buffer.isBuffer(t) ? fs.readFileSync(fp).equals(t) : fs.readFileSync(fp, 'utf8').replace(/\r\n/g, '\n') === t.replace(/\r\n/g, '\n')); };
const stale = Object.keys(files).filter(f => !same(f, files[f]));
const dir = path.join(ROOT, 'patterns'), extra = fs.existsSync(dir) ? fs.readdirSync(dir).filter(d => !['index.html', 'icon.png', 'offline.json', 'break-it.js', 'widths.js', 'guide-demos.js'].includes(d) && !P.some(p => p.id === d)) : [];
const gdir = path.join(ROOT, 'guides'), goneGuides = fs.existsSync(gdir) ? fs.readdirSync(gdir).filter(d => d !== 'index.html' && !guides.all.some(x => x.id === d)) : [];
const cdir = path.join(ROOT, 'called'), goneCalled = fs.existsSync(cdir) ? fs.readdirSync(cdir).filter(d => d !== 'index.html' && !called.some(x => x.s === d)) : [];
/* The tested lines belong to one version of the code. When a demo changes, press its keys again. */
const KD = JSON.parse(/id="kui-keys">([\s\S]*?)<\/script>/.exec(fs.readFileSync(path.join(ROOT, 'src/data/kui-keys.html'), 'utf8'))[1]), hash = p => require('crypto').createHash('sha256').update(p.code.html + '\n' + p.code.css + '\n' + p.code.js).digest('hex').slice(0, 10);
const untested = Object.keys(KD.patterns).filter(id => { const p = P.find(x => x.id === id); return !p || hash(p) !== KD.patterns[id].code; });
if (untested.length) { console.error('The code changed after the key test: ' + untested.join(', ') + '. Run node scripts/keys/run.cjs, then build again.'); if (process.argv.includes('--check')) process.exitCode = 1; }
/* The measured contrast belongs to one version of the code too, and every visual style needs one. */
const CD = CARDS, unmeasured = P.filter(p => p.section === 'styles' && (!CD[p.id] || CD[p.id].code !== CON.codeHash(p) || READABLE[p.id] && !readMeasured(p))).map(p => p.id).concat(Object.keys(CD).filter(id => !P.some(p => p.id === id && p.section === 'styles')));
if (unmeasured.length) { console.error('The code changed after the contrast was measured: ' + unmeasured.join(', ') + '. Run node scripts/style-contrast.cjs, then build again.'); if (process.argv.includes('--check')) process.exitCode = 1; }
if (process.argv.includes('--check')) {
  if (goneGuides.length) { console.error('No longer in src/guides: guides/' + goneGuides.join(', guides/')); process.exitCode = 1; }
  if (goneCalled.length) { console.error('No longer in src/called: called/' + goneCalled.join(', called/')); process.exitCode = 1; }
  if (stale.length || extra.length) { console.error(`Pattern pages are out of date: ${stale.length} differ, ${extra.length} no longer in patterns.json.\n` + [...stale, ...extra.map(e => 'patterns/' + e)].slice(0, 20).join('\n')); process.exit(1); }
  console.log(`Pattern pages match patterns.json: ${P.length} pages and ${guides.all.length} comparisons.`);
} else {
  for (const f of stale) { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), f === 'README.md' && /\r\n/.test(fs.readFileSync(RM, 'utf8')) ? files[f].replace(/\n/g, '\r\n') : files[f]); }
  extra.forEach(e => console.log('No longer in patterns.json (left in place, review and remove by hand): patterns/' + e));
  goneGuides.forEach(d => console.log('No longer in src/guides (left in place, review and remove by hand): guides/' + d));
  goneCalled.forEach(d => console.log('No longer in src/called (left in place, review and remove by hand): called/' + d));
  console.log(`${called.length} questions in called/. ${N.count} names in names/index.html. ${guides.all.length} comparisons in guides/.`);
  console.log(`${P.length} pattern pages: wrote ${stale.length} changed files.`);
}
