// The pages "What is this called?": called/<question>/index.html and the list called/index.html. scripts/pattern-pages.cjs writes them, with the sitemap.
// The words are in src/called/questions.js. The demo is the element that scripts/parts.cjs makes, as on the guides.
const path = require('path'), ALL = require(path.join(__dirname, '..', 'src', 'called', 'questions.js'));
const cap = s => s.replace(/[a-z]/i, c => c.toUpperCase());

function pages(data, { head, top, esc, SITE, guides, CALM }) {
  const byId = Object.fromEntries(data.patterns.map(p => [p.id, p])), files = {}, bad = [], seen = new Set(), { element, onSite, noHeads } = require('./parts.cjs');
  ALL.forEach(x => { const no = m => bad.push(`${x.s}: ${m}`);
    if (!/^[a-z0-9-]+$/.test(x.s) || seen.has(x.s)) no('the address is wrong or there twice'); seen.add(x.s);
    [x.id, ...x.not.map(n => n[0])].forEach(id => byId[id] || no('no card ' + id)); if (x.not.some(n => n[0] === x.id)) no('a thing that looks alike is the card itself');
    if (!/\?$/.test(x.q) || !x.name || x.see.length < 2 || !x.not.length) no('a part is missing'); if (x.asked && (x.asked.length !== 3 || !/^https:/.test(x.asked[2]))) no('the public question is not complete'); });
  if (bad.length) throw new Error('src/called/questions.js:\n' + bad.join('\n'));
  const answer = x => `${/^(tags|breadcrumbs)$/.test(x.name) ? 'They are' : 'It is'} called ${x.name}.`, others = x => x.aka.length ? ` People also say ${x.aka.length > 1 ? x.aka.slice(0, -1).join(', ') + ' or ' + x.aka.at(-1) : x.aka[0]}.` : '';
  const linkTo = x => `<li><a href="/called/${x.s}">${esc(x.q)}</a><span>${esc(cap(x.name.replace(/^an? /, '')))}</span></li>`;
  ALL.forEach((x, i) => { const p = byId[x.id], js = element({ ...p, code: { html: noHeads(p.code.html), css: onSite(p.code.css) + CALM, js: noHeads(p.code.js || '') } }); if (/<\/script/i.test(js)) throw new Error(x.id + ': the code closes its own script');
    const g = guides.of(x.id).slice(0, 3), near = [...ALL.slice(i + 1), ...ALL.slice(0, i)].slice(0, 4);
    files[`called/${x.s}/index.html`] = head(`${x.q} | kindofui`, `${answer(x)}${others(x)} See a live demo, and how to tell it from things that look alike.`, `${SITE}/called/${x.s}`, p.code.css) + `</head>\n<body>\n` + top() + `<main>
<p class="k-sec"><a href="/called/">What is this called?</a></p>
<h1>${esc(x.q)}</h1>
<p class="k-lead">${esc(answer(x)).replace(esc(x.name), `<b>${esc(x.name)}</b>`)}${esc(others(x))}${x.also ? ' ' + esc(x.also) : ''}</p>
${x.note ? `<p>${esc(x.note)}</p>\n` : ''}<div class="k-demo" role="group" aria-label="Live demo: ${esc(p.title)}"><kui-${p.id}></kui-${p.id}></div>
<noscript><p>The demo needs JavaScript.</p></noscript>
<p><a href="/patterns/${p.id}">Code and full advice: ${esc(p.title)}</a></p>
<h2 class="k-h">How to recognise it</h2>
<ul>
${x.see.map(s => `<li>${esc(s)}</li>`).join('\n')}
</ul>
<h2 class="k-h">Looks alike, but is something else</h2>
<ul>
${x.not.map(([id, name, how]) => `<li><a href="/patterns/${id}">${esc(name)}</a>: ${esc(how)}</li>`).join('\n')}
</ul>
${g.length ? `<h2 class="k-h">Which one should I use?</h2>\n<ul class="k-links">\n${g.map(y => `<li><a href="/guides/${y.id}">${esc(y.t)}</a><span>${esc(y.say)}</span></li>`).join('\n')}\n</ul>\n` : ''}${x.asked ? `<p class="k-sec">Where this question comes up: <a href="${esc(x.asked[2])}">${esc(x.asked[0])}</a>.</p>\n` : ''}<h2 class="k-h">More questions</h2>
<ul class="k-links">
${near.map(linkTo).join('\n')}
</ul>
</main>
<footer class="k-foot"><a href="/called/">All questions</a></footer>
</div>
<script>
${js}
</script>
</body>
</html>
`; });
  files['called/index.html'] = head(`What is this called? ${ALL.length} parts of an interface and their names | kindofui`, `${ALL.length} questions about things that people see on a screen but cannot name. Each answer has the name and a live demo.`, `${SITE}/called/`, '') + `</head>\n<body>\n` + top(true) + `<main>
<h1>What is this called?</h1>
<p class="k-lead">${ALL.length} things that people see on a screen but cannot name. Each answer has the name and a live demo.</p>
<ul class="k-links">
${ALL.map(linkTo).join('\n')}
</ul>
<h2 class="k-h">Not in the list?</h2>
<p>Describe it in your own words in the <a href="/">search on the home page</a>, or look through <a href="/names/">more names</a>.</p>
</main>
</div>
</body>
</html>
`;
  return { files, all: ALL, of: id => ALL.filter(x => x.id === id) };
}
module.exports = { pages };
