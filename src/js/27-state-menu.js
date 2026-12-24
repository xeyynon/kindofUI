/* ---------- State menu on the page: only the open card has one. A closed card goes back to Normal ---------- */
const stateOn = (a, on) => { if (!CARD_STATES[a.id]) return; if (!a._states) { if (on) a._states = stateMenu($('.stage', a), CARD_STATES[a.id]); } else { a._states(on); $('.state-menu', a).hidden = !on; } };
/* for prompts, patterns.json and p/<id>.md */
const stateRows = id => Object.entries(CARD_STATES[id] || {}).filter(([k]) => /^[A-Z]/.test(k)).map(([name, [stays, next, text, action]]) => ({ name, mustStay: stays, personCan: next, text: text ? text.replace('{words}', 'the words') : null, action: action || null }));
const stateText = id => { const r = stateRows(id); return r.length ? '\n\nStates to build. In each one, the first part must stay on the screen, and the second part is what the person can do next:\n' + r.map(s => `- ${s.name}: ${s.mustStay}. Next: ${s.personCan}.${s.text ? ` Example text: "${s.text}"` : ''}${s.action ? ` Button: "${s.action}".` : ''}`).join('\n') : ''; };

