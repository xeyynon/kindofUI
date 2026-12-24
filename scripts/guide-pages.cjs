// The comparison pages, "X or Y?": guides/<name>/index.html and the list guides/index.html.
// The words are in src/guides/*.js, and src/guides/pairs.txt says why each pair is there. The demos, sources and other names come from patterns.json.
// scripts/pattern-pages.cjs writes the files, together with the sitemap. scripts/agent-files.cjs puts the short form in p/decisions.md.
// Both demos run as the elements that scripts/parts.cjs makes, so each one has its own styles, ids and script and cannot reach the other one.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), DIR = path.join(ROOT, 'src', 'guides'), SITE = 'https://kindofui.vercel.app';
const cap = s => s[0].toUpperCase() + s.slice(1), slug = t => t.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* reads the comparisons and stops the build when one is not complete */
function load(P) {
  const byId = Object.fromEntries(P.map(p => [p.id, p])), seen = new Set(), bad = [];
  const groups = fs.readdirSync(DIR).filter(f => f.endsWith('.js')).sort().map(f => require(path.join(DIR, f)));
  const all = groups.flatMap(g => g.items);
  all.forEach(x => { const no = m => bad.push(`${x.t}: ${m}`), key = [x.a, x.b].sort().join(' ');
    x.id = slug(x.t); x.heads = x.h || x.u.map(u => `Use ${u} when`); x.names = x.u.map(u => cap(u.replace(/^an? /, '')));
    [x.a, x.b, ...x.or.map(o => o[1])].forEach(id => byId[id] || no('no card ' + id));
    for (const k of [key, x.id]) { if (seen.has(k)) no('is there twice'); seen.add(k); }
    if (x.or.some(o => o[1] === x.a || o[1] === x.b)) no('"neither" leads back to one of the two');
    if (x.rows.length < 3 || x.rows.some(r => r.length !== 3) || x.A.length < 2 || x.B.length < 2 || !x.or.length) no('a part is missing');
    if (x.say.length > 160 || (x.say.match(/[.!?](\s|$)/g) || []).length !== 1) no('the answer must be one sentence of at most 160 characters');
    x.sources = x.src.map(s => { const [id, i] = s.split(':'), list = (byId[id].sources || []).filter(q => q.quote); if (id !== x.a && id !== x.b || !list[i]) no('no source ' + s); return list[i]; }); });
  if (bad.length) throw new Error('src/guides:\n' + bad.join('\n'));
  /* the short list on the home page must name the same pages */
  const home = (/GUIDE_PAGES = `([^`]*)`/.exec(fs.readFileSync(path.join(ROOT, 'src/js/25-guide-links.js'), 'utf8')) || ['', ''])[1].trim().split(/\r?\n/).join('\n'), want = all.map(x => `${x.a} ${x.b} ${x.t}`).join('\n');
  if (home !== want) throw new Error('GUIDE_PAGES in src/js/25-guide-links.js must be:\n' + want);
  return { groups, all, of: id => all.filter(x => x.a === id || x.b === id) };
}

const CSS = `.k-two{display:grid;grid-template-columns:minmax(0,1fr);gap:0 32px}
.k-two:first-of-type h2.k-h{margin-top:24px}
.k-to{margin:0}
.k-to a{display:inline-flex;align-items:center;min-height:44px;font-size:14px}
.k-page ul.k-when{margin:0;padding:0 0 0 20px}
.k-when li{margin:4px 0}
.k-vs{width:100%;border-collapse:collapse;table-layout:fixed;text-align:left}
.k-vs th,.k-vs td{padding:12px 16px 12px 0;border-bottom:1px solid var(--k-line);vertical-align:top;font-weight:400;overflow-wrap:break-word}
.k-vs thead th,.k-vs tbody th{font-weight:600}
.k-vs th:first-child{width:28%}
.k-src p{margin:0 0 12px;color:var(--k-muted);overflow-wrap:anywhere}
@media (min-width:900px){.k-two{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.k-vs{font-size:14px}.k-vs th,.k-vs td{padding-right:10px;hyphens:auto}.k-vs th:first-child{width:27%}}`;
/* the page rule for less motion cannot reach into an element, so each copy gets its own */
const CALM = '\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}';

/* t: head, top, esc, sourceHtml from scripts/pattern-pages.cjs */
function pages(data, t) {
  const { head, top, esc, sourceHtml } = t, P = data.patterns, byId = Object.fromEntries(P.map(p => [p.id, p])), G = load(P), files = {};
  const element = require('./parts.cjs').element, script = id => { const p = byId[id], js = element({ ...p, code: { ...p.code, css: p.code.css + CALM } }); if (/<\/script/i.test(js)) throw new Error(id + ': the code closes its own script tag'); return `<script>\n${js}</script>\n`; };
  const linkTo = x => `<li><a href="/guides/${x.id}">${esc(x.t)}</a><span>${esc(x.say)}</span></li>`;
  const list = a => `<ul class="k-when">\n${a.map(x => `<li>${esc(cap(x))}</li>`).join('\n')}\n</ul>`;
  G.groups.forEach(g => g.items.forEach((x, i) => {
    const two = [x.a, x.b].map(id => byId[id]), same = G.all.filter(y => y !== x && [y.a, y.b].some(id => id === x.a || id === x.b)), near = [...new Set([...same, ...g.items.slice(i + 1), ...g.items.slice(0, i)])].filter(y => y !== x).slice(0, 3);
    const src = sourceHtml({ sources: x.sources }), studies = two.filter(p => p.holds).map(p => `<p>${esc(p.title)}: ${esc(p.holds.verdict.toLowerCase())}. ${esc(p.holds.study)} ${esc(p.holds.limit)} <a href="${esc(p.holds.doi)}">${esc(p.holds.doi.replace('https://', ''))}</a></p>`);
    files[`guides/${x.id}/index.html`] = head(`${x.t} When to use each, with live demos | kindofui`, x.say, `${SITE}/guides/${x.id}`, two.map(p => p.code.css).join('\n')) + `<style>\n${CSS}\n</style>\n</head>\n<body>\n` + top(true) + `<main>
<p class="k-sec"><a href="/guides/">Guides</a>, ${esc(g.name.toLowerCase().replace(/^ai\b/, 'AI'))}</p>
<h1>${esc(x.t)}</h1>
<p class="k-lead">${esc(x.say)}</p>
<div class="k-two">
${two.map((p, k) => `<section aria-labelledby="k-${'ab'[k]}">
<h2 class="k-h" id="k-${'ab'[k]}">${esc(x.names[k])}</h2>
<div class="k-demo" role="group" aria-label="Live demo: ${esc(p.title)}"><kui-${p.id}></kui-${p.id}></div>
<p class="k-to"><a href="/patterns/${p.id}">Code and full advice: ${esc(p.title)}</a></p>
</section>`).join('\n')}
</div>
<noscript><p>The two demos need JavaScript.</p></noscript>
<h2 class="k-h" id="k-diff">The differences that decide</h2>
<table class="k-vs" aria-labelledby="k-diff">
<thead><tr><th scope="col">Question</th><th scope="col">${esc(x.names[0])}</th><th scope="col">${esc(x.names[1])}</th></tr></thead>
<tbody>
${x.rows.map(r => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('\n')}
</tbody>
</table>
<div class="k-two">
${[x.A, x.B].map((a, k) => `<section aria-labelledby="k-u${k}">\n<h2 class="k-h" id="k-u${k}">${esc(x.heads[k])}</h2>\n${list(a)}\n</section>`).join('\n')}
</div>
<h2 class="k-h">When neither fits</h2>
<ul class="k-when">
${x.or.map(([when, id]) => `<li>${esc(when)}: <a href="/patterns/${id}">${esc(byId[id].title)}</a></li>`).join('\n')}
</ul>
<section class="k-src" aria-labelledby="k-src">
<h2 class="k-h" id="k-src">Sources</h2>
<p>${src ? `The advice on this page is our opinion. ${x.sources.length > 1 ? 'These sources are from the pages of the two patterns. Each one names the line that it backs' : 'This source is from the page of one of the patterns. It names the line that it backs'}:` : 'The advice on this page is our opinion.' + (studies.length ? ' This is what studies of the two say:' : '')}</p>
${src ? src.html.split('<br>').map(s => `<p>${s}</p>`).join('\n') : studies.join('\n')}
</section>
<h2 class="k-h">More comparisons</h2>
<ul class="k-links">
${near.map(linkTo).join('\n')}
</ul>
</main>
<footer class="k-foot"><a href="/guides/">All guides</a></footer>
</div>
${script(x.a)}${script(x.b)}</body>
</html>
`;
  }));
  const n = G.all.length, q = data.decisions.length;
  files['guides/index.html'] = head(`${n + q} guides: which UI pattern should I use? | kindofui`, `${n} pages compare two patterns side by side, with both live demos. ${q} guides ask a few questions and give one answer.`, `${SITE}/guides/`, '') + `</head>\n<body>\n` + top(true) + `<main>
<h1>Which one should I use?</h1>
<p class="k-lead">${n} pages compare two patterns side by side, with both live demos. ${q} guides ask a few questions and give one answer.</p>
${G.groups.map((g, i) => `<h2 class="k-h" id="group-${i + 1}">${esc(g.name)}</h2>\n<ul class="k-links">\n${g.items.map(linkTo).join('\n')}\n</ul>`).join('\n')}
<h2 class="k-h" id="questions">Guides that ask questions</h2>
<ul class="k-links">
${data.decisions.map(d => `<li><a href="/?tool=which&amp;guide=${d.id}">${esc(d.title)}</a><span>First question: ${esc(d.start.question)}</span></li>`).join('\n')}
</ul>
</main>
</div>
</body>
</html>
`;
  return { files, guides: G };
}

/* the short form for AI agents, in p/decisions.md */
const markdown = P => { const G = load(P), title = id => P.find(p => p.id === id).title;
  return `\n# Two patterns compared\n\n` + G.all.map(x => `## ${x.t}\n\n${x.say}\n\n${[x.A, x.B].map((a, k) => `- **${x.heads[k]}:** ${a.map(s => s.replace(/\.$/, '')).join('; ')}. See [${title([x.a, x.b][k])}](${[x.a, x.b][k]}.md).`).join('\n')}\n- **When neither fits:** ${x.or.map(([w, id]) => `${w}: [${title(id)}](${id}.md)`).join('; ')}.\n- **Both demos:** ${SITE}/guides/${x.id}\n`).join('\n'); };

module.exports = { load, pages, markdown };
