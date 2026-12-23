/* ---------- "Keys, tested": the keys that passed a real key press on the code of the card ----------
   The lines come from #kui-keys, which scripts/keys/run.cjs writes. Never write a line here or in that file by hand.
   The card, the prompt, patterns.json, p/*.md and the pattern pages all use keysFor(). */
const KEYS = (() => { try { return JSON.parse($('#kui-keys').textContent); } catch (_) { return { patterns: {} }; } })();
const KEY_WORDS = { ArrowUp: 'Up Arrow', ArrowDown: 'Down Arrow', ArrowLeft: 'Left Arrow', ArrowRight: 'Right Arrow', PageUp: 'Page Up', PageDown: 'Page Down', ',': 'Comma' };
const keysFor = id => { const p = KEYS.patterns[id]; if (!p) return null; const guides = [], day = new Date(KEYS.date + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const lines = p.lines.map(x => { const [k, l, part] = x.split('.'), kind = KEYS.kinds[k], n = kind.lines[l]; if (kind.guide && !guides.some(g => g.url === kind.guide.url)) guides.push(kind.guide);
    return { keys: n.keys.map(c => c.split('+').map(w => KEY_WORDS[w] || w).join('+')), join: n.join || 'or', part: part || null, when: n.when || null, result: n.result + (n.rule === 'optional' ? ' (W3C: optional)' : n.rule === 'own' ? ' (our rule)' : ''), rule: n.rule, source: n.source || null }; });
  return { lines, guides, tested: `Real key presses in ${KEYS.browser}, ${day}.`, notTested: 'Not tested: other browsers and screen readers.' }; };
const keyLine = l => (l.part ? l.part + ', ' : '') + l.keys.join(` ${l.join} `) + (l.when ? ' ' + l.when : '') + ': ' + l.result;
const keysPrompt = id => { const k = keysFor(id); return k ? '\n\nMust do with the keyboard:\n' + k.lines.map(l => '- ' + keyLine(l)).join('\n') + `\n${k.tested} ${k.notTested}` : ''; };
Object.keys(KEYS.patterns).forEach(id => { const a = document.getElementById(id), k = keysFor(id), after = a && ($('.meta .kx-holds', a) || $('.meta .ua', a)); if (!after) return;
  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; }, box = el('div', 'kx-keys', el('h4', '', 'Keys, tested')); let part = null, dl;
  k.lines.forEach(l => { if (!dl || l.part !== part) { part = l.part; if (part) box.append(el('h5', '', part)); box.append(dl = el('dl')); }
    const dt = el('dt'); l.keys.forEach((c, i) => { if (i) dt.append(` ${l.join} `); c.split('+').forEach((w, j) => dt.append(...(j ? ['+'] : []), el('kbd', '', w))); }); if (l.when) dt.append(' ' + l.when); dl.append(el('div', '', dt, el('dd', '', l.result))); });
  const p = el('div', 'kx-kn', k.tested + ' ' + k.notTested); if (k.guides.length) { p.append(' W3C guide: '); k.guides.forEach((g, i) => { const n = el('a', '', g.name); n.href = g.url; n.rel = 'noopener'; p.append(i ? ', ' : '', n); }); p.append('.'); }
  box.append(p); after.after(box); });
