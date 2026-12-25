/* ---------- "Lowest text contrast in this demo": one number for each visual style ----------
   The numbers come from #kui-contrast, which scripts/style-contrast.cjs measures in a real browser. That file says how it measures and where it can be wrong.
   Never write a number here or in the data file by hand. The card, the prompt, patterns.json, p/*.md and the pattern pages all use contrastFor(). */
const CONTRAST = (() => { try { return JSON.parse($('#kui-contrast').textContent); } catch (_) { return { cards: {} }; } })();
const CON_LABEL = 'Lowest text contrast in this demo';
const conRule = r => r === 3 ? 'rule for large text: 3' : 'rule: 4.5';
const contrastFor = id => { const c = CONTRAST.cards[id]; if (!c) return null;
  const name = x => `"${x.text}" (${x.ratio} to 1${x.rule === c.rule ? '' : ', ' + conRule(x.rule)})`, shown = c.under.slice(0, 3).map(name), more = c.under.length - shown.length;
  const names = more ? shown.join(', ') + ` and ${more} more` : shown.join(' and ').replace(/ and (?=.* and ")/, ', ');
  const moves = !c.under.some(x => x.moves) ? '' : c.under.every(x => x.moves) ? ' It is under the rule only at some moments of the movement.' : ' Some of it is under the rule only at some moments of the movement.';
  return { ratio: c.low, rule: c.rule, passes: !c.under.length, underTheRule: c.under, text: `${c.low} to 1 (${conRule(c.rule)}).` + (c.under.length ? ` ${c.under.length === 1 ? 'This text is' : 'These texts are'} under the rule: ${names}.${moves}` : ''),
    measured: `Measured with nothing pressed, at ${CONTRAST.widths.join(' and ')} px, in ${CONTRAST.browser}, ${new Date(CONTRAST.date + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}.` }; };
Object.keys(CONTRAST.cards).forEach(id => { const u = document.querySelector('#' + id + ' .meta .ua'); if (!u) return; const p = document.createElement('p'), b = document.createElement('b'); p.className = 'kx-con'; b.textContent = CON_LABEL + ':'; p.append(b, ' ' + contrastFor(id).text); u.after(p); });
