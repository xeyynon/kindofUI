/* ---------- the commands ---------- */
const SITE = 'https://kindofui.suryapratik.dev', ME = (() => { const a = process.argv[1] || 'kindofui.cjs', r = path.relative(process.cwd(), a), f = (r && !r.startsWith('..') ? r : a).replace(/\\/g, '/'); return 'node ' + (/\s/.test(f) ? `"${f}"` : f); })(), byId = new Map(DATA.map(p => [p.id, p]));
const HELP = `kindofui, build ${BUILD}: find a UI pattern, get its facts and code, and get and check the keys of your own controls.

  find "<words>"            the pattern that fits the words, and up to four more
  get <id>                  the facts, keys, sources and code of one pattern
  keys "<control>"          the keys that a control needs: tabs, date picker, a menu that opens from a button
  check <file or address>   press the keys of the controls on your page, and walk the page with Tab:
                            the order, the visible focus, controls that Tab never reaches, parts that hold the focus
    --kind <kind>           only this kind (list: check --kinds); --kind page is only the walk
    --in "<css selector>"   only this part of the page; it must hold the control and what it opens
    --opener "<name>"       the name of the button that opens the dialog or menu
    --json                  the result as JSON
    --browser <path>        use this Chrome, Edge or Chromium
    --allow-remote          also open and load addresses that are not on this computer
  mcp                       run as an MCP server on stdin and stdout (takes --browser and --allow-remote)

check presses real keys, and a menu item that it chooses does its work. Use a page with test data.
The walk presses only Tab, Shift+Tab and Escape. "please look" marks a place that can be right, and it does not change the exit code.
Exit codes of check: 0 no fault found, 1 a line that the W3C guide asks for fails or the walk found a clear fault, 2 the check could not run or is not complete.`;

function findText(words, get = id => `${ME} get ${id}`) {
  const f = finder(words), l = f.ids.slice(0, 5).map(id => byId.get(id)); if (!l.length) return { ok: false, text: 'Nothing found. We may not have this. Use other words, for example what the part looks like or what it does.' };
  const names = f.names.slice(0, 4).map(e => `${e.kind ? 'Name' : 'Name without a demo'}: ${e.name}${e.aka.length ? ` (also called ${e.aka.join(', ')})` : ''}. ${e.def} ${e.kind === 'part' ? 'Part of' : e.line.startsWith('We') ? 'Closest demo' : 'The demo that shows it'}: ${e.closest}.`); if (f.also.length) names.push(`${names.length ? 'Also: ' : f.rest === 'Other names: ' ? f.rest : 'Names without a demo: '}${f.also.join(', ')}.`);
  const one = (p, i) => `${i + 1}. ${p.title} (${p.id}): ${p.text}${f.why(p.id).length ? `\n   Matches: ${f.why(p.id).join(', ')}` : ''}`;
  return { ok: true, text: `${f.sure ? sentence(f.head) : 'Not sure. ' + f.head}\n\n${names.length ? names.join('\n') + '\n\n' : ''}${l.map(one).join('\n')}\n\nGood for: ${l[0].goodFor || '-'}\nWatch out: ${l[0].watchOut || '-'}\nFacts and code of the first one: ${get(l[0].id)}` };
}
const shortFacts = p => [`# ${p.title}`, '', p.text, '', p.alsoCalled && `- Also called: ${p.alsoCalled}`, p.goodFor && `- Good for: ${p.goodFor}`, p.watchOut && `- Watch out: ${p.watchOut}`, p.limits && `- Limits and misuse: ${p.limits}`, p.seenIn && `- Seen in: ${p.seenIn}`, p.basedOn && `- Based on: ${p.basedOn}`, ...(p.keys ? ['', 'Keys, tested:', ...p.keys.map(k => '- ' + k)] : []), '', `Page: ${SITE}/patterns/${p.id}`].filter(x => x !== null && x !== undefined && x !== false).join('\n');
async function getText(id) {
  id = String(id).trim().toLowerCase(); const p = byId.get(id); if (!p) { const f = findText(id.slice(0, 200)); return { ok: false, text: `There is no pattern with the id "${id.slice(0, 40)}".` + (f.ok ? ' Did you mean one of these?\n\n' + f.text : '') }; }
  try { const r = await fetch(`${SITE}/p/${id}.md`, { redirect: 'error', signal: AbortSignal.timeout(8000) }); if (!r.ok) throw 0; const t = await r.text(); if (!t.startsWith('# ')) throw 0; return { ok: true, text: t }; }
  catch (_) { return { ok: true, offline: true, text: `The site did not answer, so the code and the sources are missing. These are the short facts in this file (build ${BUILD}).\n\n${shortFacts(p)}` }; }
}
const KEY_TO = { ask: k => `keys ${k}`, get: id => `${ME} get ${id}`, before: 'Then press the keys of your page:', check: k => `${ME} check page.html --kind ${k}` };
const kindsText = () => 'Kinds that check can test:\n  ' + PAGE_KIND.padEnd(16) + ' The whole page: Tab order, visible focus, controls out of reach, focus traps\n' + KIND_LIST.map(k => `  ${k.padEnd(16)} ${kindName(k)}${KINDS[k].lines.every(l => l.rule === 'own') ? ' (our own rules, only with --kind)' : ['button', 'link'].includes(k) ? ' (only with --kind)' : ''}`).join('\n');

function argsOf(list, flags) { const o = { _: [] }; for (let i = 0; i < list.length; i++) { const a = list[i], m = /^--([a-z-]+)(?:=([\s\S]*))?$/.exec(a); if (!m) { o._.push(a); continue; } const t = flags[m[1]]; if (!t) throw new Stop(`There is no option --${m[1]} for this command.`);
    if (t === 'yes') { if (m[2] !== undefined) throw new Stop(`--${m[1]} takes no value.`); o[m[1]] = true; } else { const v = m[2] !== undefined ? m[2] : list[++i]; if (v === undefined || v === '') throw new Stop(`--${m[1]} needs a value.`); o[m[1]] = v; } } return o; }
async function main(argv) {
  const [cmd, ...rest] = argv, say = t => process.stdout.write(t + '\n');
  if (cmd === 'clean-up') { await cleanUpAfter(path.resolve(rest[0] || '.')); return 0; }
  if (!cmd || ['help', '--help', '-h'].includes(cmd) || rest.includes('--help')) { say(HELP); return cmd ? 0 : 2; }
  if (['--version', '-v'].includes(cmd)) { say('kindofui build ' + BUILD); return 0; }
  if (cmd === 'find') { const a = argsOf(rest, {}), w = a._.join(' ').trim(); if (!w) throw new Stop('Give the words to look for: find "small box that opens on hover"'); const r = findText(w); say(r.text); return r.ok ? 0 : 1; }
  if (cmd === 'get') { const a = argsOf(rest, {}); if (a._.length !== 1) throw new Stop('Give one pattern id, for example: get tabs'); const r = await getText(a._[0]); say(r.text); return r.ok ? 0 : 1; }
  if (cmd === 'keys') { const a = argsOf(rest, {}), w = a._.join(' ').trim(); if (!w) throw new Stop('Say which control: keys "date picker"'); if (w.length > 300) throw new Stop('Use up to 300 characters.'); const r = keyRules(w, KEY_TO); say(r.text); return r.ok ? 0 : 1; }
  if (cmd === 'check') { const a = argsOf(rest, { kind: 1, in: 1, opener: 1, browser: 1, json: 'yes', kinds: 'yes', 'allow-remote': 'yes' }); if (a.kinds) { say(kindsText()); return 0; } if (a._.length !== 1) throw new Stop('Give one HTML file or one address on this computer: check page.html');
    const r = await check({ page: a._[0], kind: a.kind, inside: a.in, opener: a.opener, browser: a.browser, allowRemote: !!a['allow-remote'] }); say(a.json ? JSON.stringify(r, null, 1) : report(r)); return r.exit; }
  if (cmd === 'mcp') { const a = argsOf(rest, { browser: 1, 'allow-remote': 'yes' }); await serveMcp({ browser: a.browser, allowRemote: !!a['allow-remote'] }); return 0; }
  throw new Stop(`There is no command "${cmd.slice(0, 40)}". See: ${ME} help`);
}

if (require.main === module) {
  let stopping = false; for (const s of ['SIGINT', 'SIGTERM', 'SIGHUP', 'SIGBREAK']) try { process.on(s, () => { if (stopping) return; stopping = true; closeAll().finally(() => process.exit(130)); }); } catch (_) { }
  main(process.argv.slice(2)).then(c => { process.exitCode = c; if (!stopping) setTimeout(() => process.exit(c), 500).unref(); }, async e => { await closeAll(); if (stopping) return; process.stderr.write((e instanceof Stop ? e.message : 'The tool stopped with an error: ' + e.message) + '\n'); process.exit(2); });
} else module.exports = { find: w => finder(w), findText, getText, check, report, mark, KINDS, KIND_LIST, NA, installed, startBrowser, openPage, closeAll, TOOLS, BUILD, keyRules };
