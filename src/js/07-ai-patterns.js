/* ---------- AI patterns ---------- */
/* Every AI card has one quiet "Make it fail" button. It breaks the demo in one way, and the demo offers a way back. Nothing here calls an AI: all answers are fixed text. */
(() => { const t = $('#pb-t'), s = $('#pb-s'), st = $('#pb-st'), att = $('#pb-att'), f = $('#pb-f'), r = $('#pb-r'); if (!f) return; let lost = false;
  const x = att.innerHTML, chip = n => x.replaceAll('brief.pdf', n);
  const u = () => s.disabled = !t.value.trim(); t.addEventListener('input', () => { u(); t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 114) + 'px'; }); u();
  const say = (m, bad) => { st.textContent = m; st.classList.toggle('err', !!bad); r.hidden = !bad; };
  att.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { b.closest('.fchip').remove(); $('#pb-a').focus(); } });
  on('#pb-a', 'click', e => e.detail > 1 || att.insertAdjacentHTML('beforeend', chip('notes.txt')));
  f.addEventListener('submit', e => { e.preventDefault(); if (!t.value.trim()) return;
    if (lost) { lost = false; say('Not sent. The connection dropped. Your text and files are still here.', true); return; }
    say('Sent: "' + t.value.trim().slice(0, 40) + '"'); t.value = ''; att.innerHTML = ''; if (document.activeElement === s) t.focus(); u(); });
  t.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } });
  r.addEventListener('click', () => { f.requestSubmit(); t.focus({ preventScroll: true }); });
  $('.fail', f.parentNode).addEventListener('click', () => { if (!t.value.trim()) { t.value = 'Summarise this brief in 5 bullet points'; att.innerHTML = x; u(); } lost = true; f.requestSubmit(); });
})();

(() => { const A = 'Layers matter most. Days in Leh are often around 20 to 25°C, but nights get cold and high passes can drop below freezing. Pack a fleece, a down jacket and thermal innerwear. Add sunscreen and sunglasses, since UV is strong at 3,500 m, and carry a refillable bottle to help with the altitude.';
  const out = $('#st-t'), c = $('#st-c'), go = $('#st-go'), stop = $('#st-stop'), more = $('#st-co'), st = $('#st-s'); if (!out) return; let tm, i = 0; const w = A.split(' ');
  out.textContent = A; c.classList.add('off');
  /* the words are not a live region: a screen reader hears the start and the end, not every word */
  const fin = (m, bad) => { const f = document.activeElement; clearInterval(tm); c.classList.add('off'); stop.hidden = true; go.hidden = false; more.hidden = i >= w.length; st.textContent = m; st.classList.toggle('err', !!bad); if (f === stop) (more.hidden ? go : more).focus({ preventScroll: true }); };
  const run = (from, end) => { const f = document.activeElement; i = from; out.textContent = w.slice(0, i).join(' '); st.textContent = 'Writing the answer'; st.classList.remove('err'); c.classList.remove('off'); go.hidden = more.hidden = true; stop.hidden = false; if (f === go || f === more) stop.focus({ preventScroll: true }); clearInterval(tm);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    tm = setInterval(() => { i = calm ? end : i + 1; out.textContent = w.slice(0, i).join(' '); if (i >= end) end < w.length ? fin('The connection dropped. This is only the first part.', true) : fin('The answer is complete.'); }, 70); };
  go.addEventListener('click', () => run(0, w.length)); more.addEventListener('click', () => run(i, w.length)); stop.addEventListener('click', e => { if (e.detail < 2) fin('You stopped the answer.'); });
  $('.fail', out.closest('.s-strm')).addEventListener('click', () => run(0, 24));
  on('#st-cp', 'click', e => { const b = e.currentTarget; try { navigator.clipboard && navigator.clipboard.writeText(out.textContent).catch(() => {}); } catch (_) {} b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1400); });
})();

(() => { const i = $('#sg-in'), w = $('.s-sugg .inp'); if (!i) return; const s = w.parentNode, g = $('.gr2', s), no = $('.no', s), st = $('.st', s), b = $$('.no button', s);
  const fill = t => { i.value = t; w.classList.add('fl'); i.focus({ preventScroll: true }); }, back = () => { no.hidden = true; g.hidden = false; };
  $$('.gr2 button', s).forEach(x => x.addEventListener('click', () => { fill(x.textContent.trim()); st.textContent = ''; }));
  i.addEventListener('blur', () => w.classList.remove('fl'));
  w.addEventListener('submit', e => { e.preventDefault(); if (!i.value.trim()) return; st.textContent = 'Sent: "' + i.value.trim().slice(0, 36) + '"'; i.value = ''; back(); });
  $('.fail', s).addEventListener('click', () => { i.value = ''; g.hidden = true; no.hidden = false; st.textContent = 'You asked: book a table for Friday at 8'; });
  b[0].addEventListener('click', () => { back(); fill('Write a message to book a table for Friday at 8'); st.textContent = 'Ready. Send it, or change it first.'; });
  b[1].addEventListener('click', () => { back(); st.textContent = ''; $('button', g).focus({ preventScroll: true }); });
})();

(() => { const S = [['Q3 2026 results deck', 'acme-example.com/investors/q3.pdf', 'Page 4: revenue up 18% year on year.'], ['Investor call transcript', 'acme-example.com/investors/call', '"Subscriptions were about two thirds of new revenue."'], ['Letter from the CFO', 'acme-example.com/blog/cfo-letter', '"We expect growth to slow next quarter as the festive season ends."']];
  const box = $('#ct-s'), bs = $$('.s-cite .cn'), claim = $('#ct-c'), m = $('#ct-m'), fix = $('#ct-f'), undo = $('#ct-u'); if (!box) return; const good = S[1][2];
  const show = k => { bs.forEach((b, i) => { b.classList.toggle('on', i === k); b.setAttribute('aria-pressed', i === k); }); box.innerHTML = `<em>[${k + 1}] ${S[k][1]}</em><b>${S[k][0]}</b><span>${S[k][2]}</span>`; };
  bs.forEach((b, i) => { b.addEventListener('click', () => show(i)); b.addEventListener('mouseenter', () => show(i)); }); show(0);
  const set = (word, t, bad) => { claim.textContent = word; claim.classList.toggle('wrong', !!bad); m.textContent = t; m.classList.toggle('err', !!bad); fix.hidden = !bad; undo.hidden = bad || !t; };
  $('.fail', box.parentNode).addEventListener('click', () => { S[1][2] = '"Subscriptions were about a third of new revenue."'; show(1); set('mostly', 'Source 2 does not say "mostly". It says "a third".', true); });
  fix.addEventListener('click', () => { set('partly', 'Corrected to match source 2.', false); undo.focus({ preventScroll: true }); });
  undo.addEventListener('click', () => { set('mostly', 'Source 2 does not say "mostly". It says "a third".', true); fix.focus({ preventScroll: true }); });
})();

(() => { const b = $('#vc-b'), w = $('#vc-w'), t = $('#vc-t'), s = $('#vc-s'), row = $('#vc-r'), f = $('#vc-f'), inp = $('#vc-i'); if (!b) return;
  w.innerHTML = Array.from({ length: 18 }, (_, i) => `<i style="animation-delay:${(i * -.07).toFixed(2)}s"></i>`).join('');
  const say = 'Remind me to call the bank tomorrow at 10'; let tm;
  const edit = v => { f.hidden = !v; t.hidden = w.hidden = v; }, clear = () => { row.hidden = true; edit(false); };
  b.addEventListener('click', () => { const act = b.getAttribute('aria-pressed') !== 'true'; clear(); b.setAttribute('aria-pressed', act); b.setAttribute('aria-label', act ? 'Stop listening' : 'Start listening'); w.classList.toggle('on', act); clearInterval(tm);
    if (act) { s.textContent = 'Listening…'; const words = say.split(' '); let i = 0; t.textContent = '';
      tm = setInterval(() => { t.textContent += (i ? ' ' : '') + words[i++]; if (i >= words.length) { clearInterval(tm); setTimeout(() => { if (b.getAttribute('aria-pressed') === 'true') b.click(); }, 600); } }, 260); }
    else { s.textContent = 'Done · Reminder set for tomorrow, 10:00 AM'; t.textContent = '"' + say + '."'; } });
  $('.fail', b.parentNode).addEventListener('click', () => { if (b.getAttribute('aria-pressed') === 'true') b.click(); edit(false); t.textContent = '"' + say.replace('bank', 'tank') + '."'; s.textContent = 'Reminder set: call the tank. Is this right?'; row.hidden = false; });
  $('#vc-x').addEventListener('click', () => { inp.value = t.textContent.replace(/^"|\."$/g, ''); edit(true); row.hidden = true; s.textContent = 'Change the wrong word, then save.'; inp.focus({ preventScroll: true }); const k = inp.value.indexOf('tank'); if (k >= 0) inp.setSelectionRange(k, k + 4); });
  $('#vc-g').addEventListener('click', () => { b.click(); b.focus({ preventScroll: true }); });
  f.addEventListener('submit', e => { e.preventDefault(); const v = inp.value.trim(); if (!v) return; t.textContent = '"' + v + '."'; clear(); s.textContent = 'Reminder changed. The old one is gone.'; b.focus({ preventScroll: true }); });
})();

