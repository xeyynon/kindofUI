/* ---------- check: press the keys of the contracts on one page and say what happened ---------- */
const KEY_WORDS = { ArrowUp: 'Up Arrow', ArrowDown: 'Down Arrow', ArrowLeft: 'Left Arrow', ArrowRight: 'Right Arrow', PageUp: 'Page Up', PageDown: 'Page Down', ',': 'Comma', '*': 'Star' };
const KIND_NAMES = { 'menu-choice': 'Menu button, with one item chosen', 'disclosure-menu': 'Disclosure with links', toggle: 'Toggle button', choice: 'Buttons, one is on', sort: 'Table that sorts', select: 'Select', tags: 'Tag input', send: 'Message field', 'form-errors': 'Form with a list of mistakes' };
const PAGE_KIND = 'page';   /* no control, but the check of the whole page: whole-page.js */
const NOT_BY_NAME = ['reorder', 'tour', 'focus-moves'];   /* these need details of our own demos */
const kindName = k => KIND_NAMES[k] || KINDS[k].name, KIND_LIST = Object.keys(KINDS).filter(k => !NOT_BY_NAME.includes(k));
const RULE = { guide: 'The W3C guide asks for this', optional: 'The guide calls this optional', own: 'Our own rule, not a rule of the guide' };
const LIMITS = 'Not covered: screen readers, touch, contrast, other browsers, frames and shadow DOM.';

/* which address to open; only files and addresses of this computer, unless a person allowed more */
function placeOf(page, allowRemote) {
  page = String(page).trim(); if (/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?([/?#]|$)/i.test(page)) page = 'http://' + page;
  const no = 'This tool opens only files and addresses on this computer (localhost, 127.0.0.1, [::1]). A person can allow other addresses with --allow-remote.';
  if (/^https?:/i.test(page)) { let u; try { u = new URL(page); } catch (_) { throw new Stop('The address is not correct.'); } if (!allowRemote && !isLocal(u.hostname)) throw new Stop(no); return u.href; }
  let f = page; if (/^file:/i.test(page)) { try { f = fileURLToPath(page); } catch (_) { throw new Stop('The file address is not correct.'); } } else if (/^[a-z][a-z0-9+.-]+:/i.test(page)) throw new Stop(no);
  f = path.resolve(f); if (f.startsWith('\\\\') && !allowRemote) throw new Stop(no); if (!/\.x?html?$/i.test(f)) throw new Stop('Give an HTML file (.html, .htm or .xhtml) or an address on this computer.');
  if (!fs.existsSync(f) || !fs.statSync(f).isFile()) throw new Stop('The file was not found: ' + page.slice(0, 200)); return pathToFileURL(f).href;
}

/* Text from the page is cut to 40 characters and marked, because an agent can read this result. */
const cut = (s, max = 40) => { const t = s.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069]+/g, ' ').replace(/[[\]"]/g, "'").trim(); return `[page text: "${t.length > max ? t.slice(0, max) + '...' : t}"]`; };
function mark(message, heard, own = []) {
  const known = [...new Set([...heard].flatMap(s => [s, s.slice(0, 40)]))].filter(Boolean).sort((a, b) => b.length - a.length); let out = '';
  const m = /^(Expected )([\s\S]*)(, got )([\s\S]*)$/.exec(message), n = /^(The next button must show three different slides: )([\s\S]*)$/.exec(message); if (m && !message.startsWith('Expected the focus')) return m[1] + cut(m[2]) + m[3] + cut(m[4]); if (n) return n[1] + cut(n[2]);
  for (let i = 0; i < message.length;) { if (message[i] === '"') { const k = known.find(s => message.startsWith(s + '"', i + 1)); if (k !== undefined) { out += own.includes(k) ? `"${k}"` : cut(k); i += k.length + 2; continue; } const e = message.indexOf('"', i + 1); if (e > 0) { const t = message.slice(i + 1, e); out += !t || own.includes(t) ? `"${t}"` : cut(t); i = e + 1; continue; } }
    else { const k = known.find(s => s.length > 40 && message.startsWith(s, i)); if (k) { out += cut(k); i += k.length; continue; } } out += message[i++]; }
  return out;
}

/* look at the part once before the test: is the dialog modal, does it hold a calendar, which letter opens the list */
async function lookFirst(page, p) {
  const { d } = page, soon = async (f, ms) => { const end = Date.now() + ms; for (;;) { const v = await f(); if (v || Date.now() > end) return v; await nap(40); } };
  if (p.kind === 'dialog' && !p.asked) { const b = (await d.find(p.o.opener))[0]; if (!b) return false; await d.focus(b.ref); await d.press('Enter'); const m = await soon(async () => (await d.find({ role: ['dialog', 'alertdialog'] }))[0], 1500); if (!m) return true;
    const g = (await d.find({ role: 'grid', within: m.ref }))[0]; if (g && /\b(january|february|march|april|may|june|july|august|september|october|november|december) \d{4}\b/i.test(g.name)) p.kind = 'datepicker'; else if (g) p.notes.push('The dialog has a grid. If it is a calendar, give the grid a name such as "May 2026", so that this check can press the keys of a date picker.');
    if (!m.modal && !p.named) p.skip = 'The button opens a dialog that is not marked as modal. The key rules here are for modal dialogs. Use --kind dialog to press them anyway.'; return true; }
  if (p.kind === 'combobox') { const f = (await d.find(p.o.field || { role: 'combobox' }))[0]; if (!f) return false; const letters = [...new Set([...(p.first || []), ...'aesmbcti1'])].slice(0, 9); let any = null, n = 0;
    for (const c of letters) { await d.focus(f.ref); await d.press('End'); for (let i = (await d.state(f.ref)).value.length; i > 0; i--) await d.press('Backspace'); await d.type(c);
      const l = await soon(async () => { const b = (await d.find({ role: 'listbox' }))[0], x = b ? (await d.find({ role: 'option', within: b.ref })).filter(o => !o.disabled) : []; return x.length > 1 && x; }, n++ < 2 ? 1500 : 500); if (!l) continue;
      const fits = l.every(x => x.name.toLowerCase().replace(/\s/g, '').includes(c)); if (fits && l.length <= 30) { p.o.type = c; return true; } if (!any || l.length < any.n) any = { c, n: l.length, fits }; }
    if (any) { p.o.type = any.c; if (!any.fits) p.o.fuzzy = true; } else p.skip = 'No list with two or more options opened after typing one letter, so this check cannot press its keys.'; return true; }
  return false;
}
/* A command box: Enter does something and does not fill the field. The guide allows that too. */
const RUNS = { id: 'enter', keys: ['Enter'], result: 'Does what the marked option says.', rule: 'guide', async run(d, k, o) {
  const f = (await d.find(o.field || { role: 'combobox' }))[0], live = async () => JSON.stringify((await Promise.all((await d.find({ role: ['status', 'alert', 'log'] })).map(s => d.text(s.ref))))), boxed = async () => (await d.find({ role: ['dialog', 'alertdialog'] })).length;
  await d.focus(f.ref); await d.press('End'); for (let i = (await d.state(f.ref)).value.length; i > 0; i--) await d.press('Backspace'); await d.type(o.type || 'a'); await nap(300); await d.press('ArrowDown'); await nap(100); const a = await d.active(), was = [await live(), await d.url(), await boxed()]; if (!a || a.role !== 'option') throw new Error('Down Arrow must mark an option');
  await d.press(k); for (let i = 0; i < 40; i++) { if (await live() !== was[0] || await d.url() !== was[1] || await boxed() < was[2]) return; await nap(40); } throw new Error('Enter must take the marked option'); } };
/* the same line in another kind that the guide also allows: [kind, line] */
const ALSO = { 'menu-button.open': 'menu-choice', 'choice.press': 'toggle', 'combobox.enter': RUNS };

/* the keys of one line; '' when it passed, NA when it cannot apply, else the reason */
async function pressLine(d, l, o) { for (const k of l.letters ? [l.keys[0]] : l.keys) { try { if (await l.run(d, k, o) === NA) return NA; } catch (e) { if (e instanceof Stop) throw e; return `${l.letters || l.keys.length < 2 ? '' : (KEY_WORDS[k] || k) + ': '}${e.message.split('\n')[0]}`; } } return ''; }
/* "the test cannot start" is a fault of the line when it is the key of the line itself that did nothing */
const ownKey = (w, l) => /so the test cannot start/.test(w) && l.keys.some(k => w.startsWith((KEY_WORDS[k] || k) + ' must '));
const NO_START = /^([\w ]+: )?(Found no |Found fewer than two)|so the test cannot start|before the test\b|The page could not be read$/, NOT_HERE = /^(Found no closed folder|The toolbar has fewer than two controls)/;
const TURNED = { ArrowRight: 'ArrowDown', ArrowLeft: 'ArrowUp' };

/* page: a file or an address; html: text of a page. plan: for our own tests, the exact lines to press: [{ kind, l, o, part }] */
async function check({ page, html, kind, inside, opener, browser, allowRemote, plan, total = 60000, perLine = 10000, signal }) {
  const end = Date.now() + total, left = () => end - Date.now(); if (kind && kind !== PAGE_KIND && !KIND_LIST.includes(kind)) throw new Stop(`There is no kind "${String(kind).slice(0, 40)}". The kinds are: ${PAGE_KIND}, ${KIND_LIST.join(', ')}.`); if (kind === PAGE_KIND && (inside || opener)) throw new Stop('--kind page looks at the whole page. It takes no --in and no --opener.'); if (!html) placeOf(page, allowRemote);
  const b = await startBrowser({ browser, allowRemote }), stop = () => { b.close(); }; if (signal) { if (signal.aborted) stop(); signal.addEventListener('abort', stop); }
  const res = { build: BUILD, browser: b.name, found: [], hints: [], lines: [], page: null, unfinished: null, blocked: [], scriptErrors: 0 };
  try {
    let url; if (html) { const f = path.join(b.dir, 'page.html'); fs.writeFileSync(f, '\ufeff' + html); url = pathToFileURL(f).href; } else url = placeOf(page, allowRemote);
    const p = await openPage(b, { url, root: inside, allowRemote }), late = 'The check took longer than ' + total / 1000 + ' seconds.'; await within(p.go(), left(), late);
    if (inside) { const n = await p.evaluate(`(s => { try { const l = document.querySelectorAll(s); return l.length ? { n: l.length, self: l[0].matches('button,summary,input,select,textarea,[role=button],[role=tablist],[role=toolbar],[role=tree],[role=radiogroup],[role=combobox],[role=slider],[role=spinbutton],[role=switch],[role=checkbox],[role=group]') } : { n: 0 }; } catch (_) { return null; } })(${JSON.stringify(inside)})`);
      if (!n) throw new Stop('The selector of --in is not a correct CSS selector.'); if (!n.n) throw new Stop('No part of the page fits the selector of --in.'); if (n.self && n.n === 1) p.setRoot(inside = `:has(> :is(${inside}))`); }
    let parts; if (plan) { parts = [{ kind: null, o: {}, lines: plan, count: 1, notes: [] }]; await nap(200); }
    else if (kind === PAGE_KIND) parts = [];
    else { const f = await within(p.evaluate(`globalThis.__parts(${JSON.stringify(inside || null)}, ${JSON.stringify(kind || null)}, ${JSON.stringify(opener || null)})`), left(), late); parts = f.parts; res.hints = f.hints; }
    let dirty = false; const home = await p.d.url();
    const fresh = async () => { if (!dirty && await p.d.url() === home) return; await p.go(); dirty = false; };
    for (const x of parts) {
      p.setRoot(x.root || inside || null); if (!plan && !x.skip) { await within(fresh(), Math.min(left(), 15000), late); if (await within(lookFirst(p, x), Math.min(left(), 15000), 'The page did not answer, so the check stopped.')) { dirty = true; await within(fresh(), left(), late); } }
      const own = [x.o.type].filter(Boolean); if (!plan) res.found.push({ kind: x.kind, name: kindName(x.kind), count: x.count, tested: x.skip ? 0 : x.each || 1, notes: x.skip ? [x.skip, ...x.notes] : x.notes }); if (x.skip) continue;
      const lines = plan ? x.lines : KINDS[x.kind].lines.filter(l => !l.only && !(x.kind === 'select' && l.letters && !x.o.letter)).map(l => ({ kind: x.kind, l, o: x.o }));
      for (const { kind: kd, l, o, part } of lines) {
        const d = !x.vertical ? p.d : { ...p.d, press: k => p.d.press(TURNED[k] || k) }, keys = l.keys.map(k => x.vertical && TURNED[k] || k), k = KINDS[kd], r = { kind: kd, line: l.id, ...(part ? { part } : {}), keys: keys.map(c => c.split('+').map(w => KEY_WORDS[w] || w).join('+')), join: l.join || 'or', when: l.when || null, must: l.result, rule: l.rule, source: l.rule === 'own' ? null : APG + (l.at || k.at), result: 'ok', happened: null };
        /* <input type=number> without code of its own: the browser moves the text cursor with these keys */ const excused = x.plainNumber && ['home', 'end'].includes(l.id);
        res.lines.push(r); const slow = 'slow', run = async (line, opts) => { p.heard.clear(); const w = await within(pressLine(d, line, opts), Math.min(perLine, left()), slow); return w && w !== NA ? { w, text: mark(w, p.heard, own) } : { w }; };
        try {
          await within(fresh(), Math.min(left(), 15000), late); let a = await run(l, o);
          if (a.w && a.w !== NA) { dirty = true; /* a page that was used before can be in the way, so a line counts as failed only when it fails on a fresh page too */ await within(fresh(), left(), late); const again = await run(l, o); dirty = true; if (!again.w) r.note = 'It failed once and worked on a fresh page. The first time: ' + a.text; a = again; }
          const also = !plan && a.w && a.w !== NA && ALSO[kd + '.' + l.id]; if (also && !(also === 'toggle' && !x.other)) { await within(fresh(), left(), late); const line = typeof also === 'string' ? KINDS[also].lines.find(y => y.id === l.id) : also, c = await run(line, also === 'toggle' ? x.other.o : o); dirty = true; if (!c.w) { a = c; r.must = line.result; r.rule = line.rule; r.when = line.when || null; r.source = line.rule === 'own' ? null : APG + (line.at || KINDS[typeof also === 'string' ? also : kd].at); if (typeof also === 'string') r.kind = also; } }
          if (a.w === NA || (a.w && NOT_HERE.test(a.w))) r.result = 'does not apply'; else if (a.w) { r.happened = a.text; r.result = (NO_START.test(a.w) && !ownKey(a.w, l)) || x.unsure ? 'not tested' : l.rule === 'guide' && !excused ? 'fault' : 'missing'; if (excused && r.result === 'missing') r.note = 'This is not counted as a fault. The page uses the number field of the browser, and that field has no such key'; }
        } catch (e) { if (!(e instanceof Stop)) { r.result = 'not tested'; r.happened = 'The page could not be read'; dirty = true; continue; } r.result = 'not finished'; r.happened = e.message === slow ? (left() <= 0 ? late : `The line took longer than ${perLine / 1000} seconds.`) : e.message; res.unfinished = r; break; }
      }
      if (res.unfinished) break;
    }
    /* the whole page comes last, so that it takes no time from the keys of the controls */
    if (!plan && !inside && !opener && (!kind || kind === PAGE_KIND)) { const slow = 'The page did not answer, or the time was over', none = why => ({ lines: Object.keys(PAGE_RULES).map(rule => ({ rule, result: 'not tested', what: why + '.' })), stops: 0, measured: 0, unmeasured: 0, done: false, why });
      if (res.unfinished || left() < 4000) res.page = none(res.unfinished ? 'The check stopped before this' : 'The time was over. Use --kind page for this part alone'); else { p.setRoot(null); const ms = Math.min(left() - 3000, kind ? Infinity : 25000); try { await within(p.go(), left(), slow); res.page = await within(wholePage(p, ms), ms + 2500, slow); } catch (e) { res.page = none(e instanceof Stop ? sentence(e.message).slice(0, -1) : 'The page could not be read'); } } res.page.alone = kind === PAGE_KIND; }
    res.blocked = [...p.blocked].filter(h => /^[\w.:[\]-]{1,100}$/.test(h)).slice(0, 5); res.scriptErrors = p.errors();
  } finally { if (signal) signal.removeEventListener('abort', stop); await b.close(); }
  const n = w => res.lines.filter(w).length; res.pressed = n(r => ['ok', 'fault', 'missing'].includes(r.result)); const pg = res.page || { lines: [], stops: 0, done: true }; res.keyFaults = n(r => r.result === 'fault'); res.pageFaults = pg.lines.filter(l => l.result === 'fault').length; res.faults = res.keyFaults + res.pageFaults; res.notTested = n(r => r.result === 'not tested' && r.rule === 'guide');
  const any = res.pressed || pg.stops; res.exit = res.faults ? 1 : res.unfinished || !any || !pg.done || res.notTested ? 2 : 0; res.notCovered = LIMITS + (res.page ? ' ' + PAGE_LIMITS : ''); return res;
}

const sentence = s => /[.!?]$/.test(s) ? s : s + '.';
const keysText = r => (r.part ? r.part + ', ' : '') + r.keys.join(` ${r.join} `) + (r.when ? ' ' + r.when : '');
function report(res) {
  const out = [`kindofui key check, build ${res.build}`, ''], WORD = { ok: 'ok', fault: 'FAULT', missing: 'no', 'not tested': 'not tested', 'does not apply': 'does not apply', 'not finished': 'NOT FINISHED' };
  if (res.found.length) out.push('Found: ' + res.found.map(f => `${f.name} (--kind ${f.kind})${f.count > f.tested && f.tested ? `, ${f.count} on the page, ${f.tested === 1 ? 'the first one' : 'the first ' + f.tested} tested` : ''}`).join('; ') + '.');
  res.found.forEach(f => f.notes.forEach(t => out.push(`${f.name}: ${t}`))); out.push(...res.hints); if (!res.found.length && !res.lines.length && !(res.page && res.page.alone)) out.push('The page declares no control of a kind that this check knows (role, aria-expanded, aria-haspopup, aria-pressed). Name the kind with --kind, or list the kinds with: check --kinds');
  let kind = null; for (const r of res.lines) { if (r.kind !== kind) { kind = r.kind; out.push('', kindName(kind)); }
    out.push(`- ${WORD[r.result]} | ${keysText(r)}: ${r.must} ${r.rule === 'optional' && r.result === 'missing' ? 'The guide calls this optional, so it is not a fault' : RULE[r.rule]}${r.source ? ': ' + r.source : '.'}`); if (r.happened) out.push(`  What happened: ${sentence(r.happened)}`); if (r.note) out.push(`  Note: ${sentence(r.note)}`); }
  if (res.page) out.push(...(res.page.alone ? [] : ['']), 'The whole page', ...(res.page.lines.length ? pageReport(res.page) : ['- does not apply | Tab came to no control.']));
  out.push(''); if (res.unfinished) out.push(`The check stopped. This line did not finish: ${keysText(res.unfinished)} (${kindName(res.unfinished.kind)}).`);
  if (res.page && res.page.alone) out.push(`Walked in ${res.browser}.` + (res.exit === 0 ? ' No fault found by this check.' : res.page.done ? '' : ' The check is not complete.'));
  else out.push(`${res.pressed} ${res.pressed === 1 ? 'line' : 'lines'} pressed in ${res.browser}. ` + (res.keyFaults ? `${res.keyFaults} ${res.keyFaults === 1 ? 'line' : 'lines'} that the W3C guide asks for failed.` : res.exit === 0 ? 'No fault found by this check.' : res.faults ? '' : res.pressed || (res.page && res.page.stops) ? 'No fault found in what was tested, but the check is not complete.' : 'Nothing was pressed.').trim());
  if (res.page) { const look = res.page.lines.filter(l => l.result === 'look').length; out.push(`The whole page: ${res.page.stops} Tab ${res.page.stops === 1 ? 'stop' : 'stops'}, ${res.pageFaults} clear ${res.pageFaults === 1 ? 'fault' : 'faults'}, ${look} ${look === 1 ? 'place' : 'places'} to look at.`); } if (res.notTested) out.push(`${res.notTested} ${res.notTested === 1 ? 'line that the guide asks for was' : 'lines that the guide asks for were'} not tested.`);
  if (res.scriptErrors) out.push(`The page had ${res.scriptErrors} script ${res.scriptErrors === 1 ? 'error' : 'errors'}.`); if (res.blocked.length) out.push(`The page asked for files from ${res.blocked.join(', ')}. This check did not load them. A person can allow that with --allow-remote.`);
  if (/Edge/.test(res.browser)) out.push('Microsoft Edge connects to Microsoft by itself when it starts. This tool cannot turn that off. Use Chrome or Chromium with --browser if you do not want that.');
  out.push(res.notCovered); if (!res.pressed && !(res.page && (res.page.stops || res.page.lines.length))) out.push('Nothing was tested. This is not a pass.'); return out.join('\n');
}
