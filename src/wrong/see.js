/* Demos and pairs that are already on a page and show what goes wrong: src/js/12-wrong-use.js links to them with #k-see.
   Key: the card whose page it is. at: 'pair' for "Try both versions", or 'demo' for the demo at the top. go(S, say) puts it in its bad state, with the
   controls that a visitor would press. S.q and S.all find parts. A pair is in its bad version already. say(text) writes what the visitor sees now, counted there and then. */
module.exports = {
  modal: { at: 'pair', go(S, say) { S.q('[aria-label="Delete the email from Shoe Barn"]').click(); const d = S.q('[role=alertdialog]'); say(d ? 'Delete was pressed one time, and the email is still there. The dialog asks for a second press.' : ''); } },
  tooltip: { at: 'pair', go(S, say) { S.q('.kp-inf').click(); const n = S.all('.kp-tip').filter(x => !x.hidden).length; say(`One info box is open. People can read the day of ${n} of the ${S.all('.kp-tip').length} deliveries.`); } },
  avatar: { at: 'pair', go(S, say) { const L = S.all('.kp-c').map(x => x.textContent), n = L.filter(x => x === 'RM').length; say(`${n} of the ${L.length} people have the initials RM. One of them is Ravi Menon.`); } },
  toolbar: { at: 'pair', go(S, say) { const B = S.all('[data-t]'); say(`${B.filter(b => b.textContent.trim()).length} of the ${B.length} tools show a name. Which one is Archive?`); } },
  rangeslider: { at: 'pair', go(S, say) { const r = S.q('[type=range]'), px = 10000 / (r.clientWidth - 16); r.value = (Math.round(1350 / px) + 1) * px; r.dispatchEvent(new Event('input', { bubbles: true })); say(`The handle is one pixel too far, and the price is ${S.q('output').textContent}. One pixel of a drag is about ₹${Math.round(px)}. Try to reach ₹1,350.`); } },
  numstep: { at: 'pair', go(S, say) { const n = Math.abs(S.q('output').textContent - 1978); say(`The year is ${S.q('output').textContent}, and you need 1978. That is ${n} presses, and here people cannot type it.`); } },
  hamburger: { at: 'pair', go(S, say) { const L = S.all('nav [data-to]'); say(`${L.filter(b => b.checkVisibility()).length} of the ${L.length} sections are in view. Press Menu to see them.`); } },
  inlinestatus: { at: 'demo', go(S, say) { S.all('.act').forEach(b => b.click()); say('Both sides try to save, and both fail. The toast stays for 3 seconds.');
    return [4100, () => { if (S.q('.toast').hidden && !S.q('.im').hidden) say('The toast is gone. Only the message on the right still says that the save failed.'); }]; } },
  delayspin: { at: 'demo', go(S, say) { const r = S.q('input'); r.value = 150; r.dispatchEvent(new Event('input', { bubbles: true })); S.q('.act').click(); say('The wait is 150 ms.');
    return [700, () => { const [a, b] = S.all('.cnt b').map(x => +x.textContent); say(`The wait was 150 ms. The spinner on the left came and went: ${a} ${a === 1 ? 'flash' : 'flashes'}. On the right: ${b}. Press Refresh to see it again.`); }]; } },
  labels: { at: 'demo', go(S, say) { S.q('[data-m=ph]').click(); S.q('.act').click(); const f = S.q('input'); say(`The first field holds "${f.value}", and its label is gone. Compare it with "Above the field".`); } },
  list: { at: 'demo', go(S, say) { const c = S.q('input'); if (!c.checked) c.click(); const n = S.all('li').filter(l => parseFloat(getComputedStyle(l).borderBottomWidth) > 0).length; say(`${n} lines stand after items, and ${S.all('hr').length} lines stand between the days. They look nearly the same.`); } }
};
