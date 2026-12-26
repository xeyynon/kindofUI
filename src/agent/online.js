/* ---------- the online MCP server: one POST, one JSON answer ----------
   It keeps no session and stores no words. It serves both kinds of client: those that send their version with each request (2026-07-28)
   and those that open with "initialize" (2025-11-25 and 2025-06-18). It only reads the files of this site, and it never loads another address. */
const NEW = ['2026-07-28'], OLD = ['2025-11-25', '2025-06-18'], META = 'io.modelcontextprotocol/', INFO = { name: 'kindofui', version: String(BUILD) }, MAX = 100000;
const byId = new Map(DATA.map(p => [p.id, p])), S = (description, more) => ({ type: 'string', description, ...more }), GROUPS = [...new Set(DATA.map(p => p.group))];
const tool = (name, description, properties, required = []) => ({ name, description, inputSchema: { type: 'object', properties, ...(required.length ? { required } : {}) }, annotations: { readOnlyHint: true, openWorldHint: false } });
const PARTS = ['facts', 'keys', 'states', 'html', 'css', 'js', 'react', 'prompt'];
const TOOLS = [
  tool('find_pattern', 'Find the UI pattern that fits a description in plain words. Returns up to five patterns, best first.', { words: S('What the part looks like or does') }, ['words']),
  tool('list_patterns', 'List the ids and names of all patterns, or of one group.', { group: S('Only this group', { enum: GROUPS }) }),
  tool('get_pattern', 'Get one UI pattern: when to use it, keys, sources, HTML, CSS and JavaScript. With "parts" you get only those parts.', { id: S('Pattern id from find_pattern'), parts: { type: 'array', items: { type: 'string', enum: PARTS }, description: 'Only these parts. Default: all, without react' } }, ['id']),
  tool('key_rules', 'Get the keyboard rules for a control in your own code: each key, what it must do, what W3C asks for, and what to avoid.', { control: S('The control in plain words, such as "tabs" or "a menu that opens from a button"') }, ['control']),
  tool('get_component', 'Get the code of a pattern as a React component with TypeScript, or as one element file that works in React, Vue and plain HTML.', { id: S('Pattern id from find_pattern'), form: S('Default: react', { enum: ['react', 'element'] }) }, ['id']),
  tool('compare_patterns', 'Compare two patterns: when to use each one, and when neither fits. With one id, it lists the comparisons of that pattern.', { a: S('Pattern id'), b: S('Pattern id') }, ['a']),
  tool('choose_pattern', 'Get a short decision guide, such as modal, drawer or toast. Without an id, it lists the guides.', { id: S('Guide id', { enum: CHOICES.map(c => c.id) }) }),
  tool('review_checklist', 'Get a checklist to review an interface. Most checks name the pattern that explains them.', {})
];

const bad = text => ({ text, isError: true }), noId = id => { const f = findText(id.slice(0, 200), x => `get_pattern with id "${x}"`); return bad(`There is no pattern with the id "${id.slice(0, 40)}".` + (f.ok ? ' Did you mean one of these?\n\n' + f.text : '')); };
const file = f => readFile(new URL('../' + f, import.meta.url), 'utf8').then(t => t.replace(/\r\n/g, '\n')), full = t => t.replace(/\]\(([a-z0-9-]+)\.md\)/g, `](${SITE}/p/$1.md)`), code = (lang, name, t) => `## ${name}\n\n~~~~${lang}\n${t.trimEnd()}\n~~~~\n`;
const reactOf = async id => { const l = await Promise.all([['tsx', '.tsx'], ['css', '.css'], ['tsx', '.example.tsx']].map(async ([k, e]) => code(k, id + e, await file(`react/${id}${e}`)))); return `Save ${id}.tsx and ${id}.css in one folder. The third file shows how to use the component.\n\n${l.join('\n')}`; };
const KEY_TO = { ask: k => `ask for "${k}"`, get: id => `get_pattern with id "${id}"`, before: `To test your page, get ${SITE}/skills/kindofui/scripts/kindofui.cjs and run:`, check: k => `node kindofui.cjs check page.html --kind ${k}` };

/* one pattern page, cut at its headings; a heading inside a block of code does not count */
const CUT = { 'States': 'states', 'Keys, tested': 'keys', 'Prompt for an AI assistant': 'prompt', 'Code': 'code', 'HTML': 'html', 'CSS': 'css', 'JavaScript': 'js' }, NAMES = new Map(Object.entries(CUT));
function cutPage(t) { const out = { facts: '' }; let at = 'facts', fence = ''; for (const l of t.split('\n')) { const f = /^(`{3,}|~{3,})/.exec(l); if (f && (!fence || l === fence)) fence = fence ? '' : f[1]; const h = !fence && /^##+ (.*)$/.exec(l), n = h && NAMES.get(h[1]); if (n && !(n in out)) out[at = n] = ''; out[at] += l + '\n'; } return out; }
async function some(t, p, want) {
  const c = cutPage(t), l = PARTS.filter(x => want.includes(x)), out = want.includes('facts') ? [] : [`# ${p.title}`]; if (l.some(x => ['html', 'css', 'js'].includes(x))) c.note = c.code.replace(/^## Code\s*/, '');
  for (const x of l) out.push(x === 'react' ? p.react ? `## React\n\n${await reactOf(p.id)}` : 'This pattern has no React component. Use get_component with form "element".' : c[x] || { js: 'This pattern needs no JavaScript.', keys: 'This pattern has no tested keys. For the rules of a control, use key_rules.', states: 'This pattern has no list of states.' }[x]);
  const code1 = out.findIndex(x => /^### /.test(x)); if (code1 >= 0) out.splice(code1, 0, c.note); return out.map(x => x.trim()).join('\n\n');
}
const RUN = {
  find_pattern: a => ({ text: findText(a.words, id => `get_pattern with id "${id}"`).text }),
  list_patterns: a => ({ text: GROUPS.filter(g => !a.group || g === a.group).map(g => `## ${g}\n\n${DATA.filter(p => p.group === g).map(p => `- ${p.id}: ${p.title}`).join('\n')}`).join('\n\n') }),
  get_pattern: async a => { const id = a.id.trim().toLowerCase(); if (!byId.has(id)) return noId(id); const t = full(await file(`p/${id}.md`)); return { text: a.parts ? await some(t, byId.get(id), a.parts) : t }; },
  key_rules: a => ({ text: keyRules(a.control, KEY_TO).text }),
  get_component: async a => { const id = a.id.trim().toLowerCase(), p = byId.get(id); if (!p) return noId(id);
    if (a.form === 'element') return { text: `# ${p.title}: element file\n\nSave it as ${id}.js. The first lines say how to use it.\n\n${code('js', id + '.js', await file(`parts/${id}.js`))}` };
    if (!p.react) return bad(`"${id}" has no React component. Use form "element", which also works in React, or get_pattern for the HTML, CSS and JavaScript.`);
    return { text: `# ${p.title}: React component\n\n${await reactOf(id)}` }; },
  compare_patterns: a => { const x = a.a.trim().toLowerCase(), y = a.b && a.b.trim().toLowerCase(); for (const i of [x, y]) if (i && !byId.has(i)) return noId(i); if (x === y) return bad('"a" and "b" are the same pattern.');
    const mine = PAIRS.filter(p => p.a === x || p.b === x), g = y && mine.find(p => p.a === y || p.b === y); if (g) return { text: full(g.text) };
    const list = mine.map(p => `- ${p.title} compare_patterns with a "${p.a}" and b "${p.b}"`).join('\n'), side = i => { const p = byId.get(i); return `## ${p.title} (${i})\n\n${p.text}\n\n- Good for: ${p.goodFor || '-'}\n- Watch out: ${p.watchOut || '-'}`; };
    if (y) return { text: `There is no written comparison of these two. These are the facts of each one.\n\n${side(x)}\n\n${side(y)}${list ? `\n\nComparisons of "${x}":\n\n${list}` : ''}` };
    return { text: list ? `Comparisons of "${x}":\n\n${list}` : `There is no written comparison of "${x}". Give a second id in "b" to see the facts of both.` }; },
  choose_pattern: a => { if (!a.id) return { text: `Decision guides. Call choose_pattern again with one of these ids.\n\n${CHOICES.map(c => `- ${c.id}: ${c.title}`).join('\n')}` }; return { text: full(CHOICES.find(c => c.id === a.id).text) }; },
  review_checklist: async () => ({ text: full(await file('p/ux-audit.md')) })
};
/* says what is wrong with the arguments, or nothing */
function wrong(t, a) {
  if (!a || typeof a !== 'object' || Array.isArray(a)) return '"arguments" must be an object.'; const { properties, required = [] } = t.inputSchema;
  for (const k of required) if (a[k] === undefined || a[k] === null) return `"${k}" is missing: ${properties[k].description}.`;
  for (const [k, p] of Object.entries(properties)) { const v = a[k]; if (v === undefined || v === null) continue;
    if (p.type === 'array') { const names = p.items.enum; if (!Array.isArray(v) || !v.length || v.length > 20 || v.some(x => !names.includes(x))) return `"${k}" must be a list with one or more of: ${names.join(', ')}.`; continue; }
    if (typeof v !== 'string' || !v.trim()) return `"${k}" must be text.`; if (v.length > 300) return `"${k}" is too long. Use up to 300 characters.`; if (p.enum && !p.enum.includes(v)) return `"${k}" must be one of: ${p.enum.join(', ')}.`; }
}

const HEAD = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
const send = (status, m) => new Response(JSON.stringify({ jsonrpc: '2.0', ...m }), { status, headers: HEAD }), fail = (status, id, codeNo, message, data) => send(status, { ...(id === undefined ? {} : { id }), error: { code: codeNo, message, ...(data ? { data } : {}) } });
const HOSTS = [SITE, ...[process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL].filter(Boolean).map(h => 'https://' + h)];
const named = h => { const m = /^=\?base64\?([A-Za-z0-9+/]*={0,2})\?=$/i.exec(h || ''); return m ? Buffer.from(m[1], 'base64').toString('utf8') : h; };

/* reads the body and stops when it is too long */
async function read(q) { const parts = []; let n = 0; if (q.body) for await (const b of q.body) { n += b.length; if (n > MAX) return null; parts.push(b); } return Buffer.concat(parts).toString('utf8'); }

async function answerTo(q) {
  const h = k => q.headers.get(k), origin = h('origin'); if (origin !== null && !HOSTS.includes(origin)) return fail(403, undefined, -32600, 'Requests from other web pages are not allowed');
  if (q.method !== 'POST') return new Response('This address is for AI agents. It is an MCP server and takes POST requests only. The site is at ' + SITE + '\n', { status: 405, headers: { ...HEAD, 'Content-Type': 'text/plain; charset=utf-8', Allow: 'POST' } });
  if (!/^application\/json\s*(;|$)/i.test(h('content-type') || '')) return fail(415, undefined, -32600, 'The Content-Type must be application/json');
  if (+h('content-length') > MAX) return fail(413, undefined, -32600, 'The message is too long'); const raw = await read(q); if (raw === null) return fail(413, undefined, -32600, 'The message is too long');
  let m; try { m = JSON.parse(raw); } catch (_) { return fail(400, undefined, -32700, 'Parse error'); }
  if (!m || typeof m !== 'object' || Array.isArray(m) || m.jsonrpc !== '2.0') return fail(400, undefined, -32600, 'Invalid request');
  const none = () => new Response(null, { status: 202, headers: { 'Cache-Control': 'no-store' } });
  if (typeof m.method !== 'string') return 'id' in m && ('result' in m || 'error' in m) ? none() : fail(400, undefined, -32600, 'Invalid request');
  const id = m.id, note = !('id' in m); if (!note && typeof id !== 'string' && !Number.isInteger(id)) return fail(400, undefined, -32600, 'The id must be text or a whole number');
  const p = m.params && typeof m.params === 'object' ? m.params : {}, meta = p._meta && typeof p._meta === 'object' ? p._meta : {}, sent = h('mcp-protocol-version'), inBody = meta[META + 'protocolVersion'], opens = m.method === 'initialize' && inBody === undefined;
  if (sent === null && !opens) return fail(400, id, -32020, 'The header MCP-Protocol-Version is missing');
  if (sent !== null && !NEW.includes(sent) && !OLD.includes(sent)) return fail(400, id, -32022, 'Unsupported protocol version', { supported: [...NEW, ...OLD], requested: sent.slice(0, 40) });
  const modern = NEW.includes(sent); if (note) return none();
  if (modern) {
    if (inBody !== sent) return fail(400, id, -32020, 'The header MCP-Protocol-Version and the version in _meta are not the same');
    if (h('mcp-method') !== m.method) return fail(400, id, -32020, 'The header Mcp-Method is missing or differs from the method');
    if (m.method === 'tools/call' && (h('mcp-name') === null || named(h('mcp-name')) !== p.name)) return fail(400, id, -32020, 'The header Mcp-Name is missing or differs from the name of the tool');
    if (typeof meta[META + 'clientCapabilities'] !== 'object' || !meta[META + 'clientCapabilities']) return fail(400, id, -32602, `Invalid params: "${META}clientCapabilities" is missing in _meta`);
  } else if (inBody !== undefined && inBody !== sent) return fail(400, id, -32020, 'The header MCP-Protocol-Version and the version in _meta are not the same');
  const ok = (r, cache) => send(200, { id, result: modern ? { resultType: 'complete', ...r, ...(cache ? { ttlMs: 3600000, cacheScope: 'public' } : {}), _meta: { [META + 'serverInfo']: INFO } } : r });
  if (!modern && m.method === 'initialize') return ok({ protocolVersion: OLD.includes(p.protocolVersion) ? p.protocolVersion : OLD[0], capabilities: { tools: {} }, serverInfo: INFO });
  if (!modern && m.method === 'ping') return ok({}); if (modern && m.method === 'server/discover') return ok({ supportedVersions: [...NEW, ...OLD], capabilities: { tools: {} } }, true);
  if (m.method === 'tools/list') return ok({ tools: TOOLS }, true); if (m.method !== 'tools/call') return fail(modern ? 404 : 200, id, -32601, 'Method not found');
  const t = TOOLS.find(x => x.name === p.name); if (!t) return fail(modern ? 400 : 200, id, -32602, 'Unknown tool: ' + String(p.name).slice(0, 40));
  const a = p.arguments === undefined ? {} : p.arguments, no = wrong(t, a); let r; try { r = no ? bad(no) : await RUN[t.name](a); } catch (_) { r = bad('The tool stopped with an error.'); }
  return ok({ content: [{ type: 'text', text: r.text }], isError: !!r.isError });
}
export default { fetch: q => answerTo(q).catch(() => fail(500, undefined, -32603, 'Internal error')) };
