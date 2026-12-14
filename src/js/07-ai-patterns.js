/* ---------- AI patterns ---------- */
(() => { const t = $('#pb-t'), s = $('#pb-s'), st = $('#pb-st'), att = $('#pb-att'), f = $('#pb-f'); if (!f) return;
  const u = () => s.disabled = !t.value.trim(); t.addEventListener('input', u); u();
  att.addEventListener('click', e => { const b = e.target.closest('button'); if (b) b.closest('.fchip').remove(); });
  on('#pb-a', 'click', () => { const c = document.createElement('span'); c.className = 'fchip'; c.innerHTML = 'notes.txt <button type="button" aria-label="Remove file">×</button>'; att.appendChild(c); });
  f.addEventListener('submit', e => { e.preventDefault(); if (!t.value.trim()) return; st.textContent = 'Sent: "' + t.value.trim().slice(0, 40) + '"'; t.value = ''; att.innerHTML = ''; u(); });
  t.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } });
})();

(() => { const A = 'Layers matter most. Days in Leh are often around 20 to 25°C, but nights get cold and high passes can drop below freezing. Pack a fleece, a down jacket and thermal innerwear. Add sunscreen and sunglasses, since UV is strong at 3,500 m, and carry a refillable bottle to help with the altitude.';
  const out = $('#st-t'), c = $('#st-c'), go = $('#st-go'), stop = $('#st-stop'); if (!out) return; let tm;
  out.textContent = A; c.classList.add('off');
  const fin = () => { clearInterval(tm); c.classList.add('off'); stop.hidden = true; go.hidden = false; };
  go.addEventListener('click', () => { const w = A.split(' '); let i = 0; out.textContent = ''; c.classList.remove('off'); go.hidden = true; stop.hidden = false; clearInterval(tm);
    tm = setInterval(() => { out.textContent += (i ? ' ' : '') + w[i++]; if (i >= w.length) fin(); }, 70); });
  stop.addEventListener('click', fin);
  on('#st-cp', 'click', e => { const b = e.currentTarget; try { navigator.clipboard && navigator.clipboard.writeText(out.textContent).catch(() => {}); } catch (_) {} b.textContent = 'Copied ✓'; setTimeout(() => b.textContent = 'Copy', 1400); });
})();

(() => { const i = $('#sg-in'), w = $('.s-sugg .inp'); if (!i) return;
  $$('.s-sugg .gr2 button').forEach(b => b.addEventListener('click', () => { i.value = b.textContent.replace(/^\S\s*/, '').trim(); w.classList.add('fl'); i.focus(); }));
  i.addEventListener('blur', () => w.classList.remove('fl'));
})();

(() => { const S = [['Q3 2026 results deck', 'acme-example.com/investors/q3.pdf', 'Page 4: revenue up 18% year on year.'], ['Investor call transcript', 'acme-example.com/investors/call', '"Subscriptions were about two thirds of new revenue."'], ['Letter from the CFO', 'acme-example.com/blog/cfo-letter', '"We expect growth to slow next quarter as the festive season ends."']];
  const box = $('#ct-s'), bs = $$('.s-cite .cn'); if (!box) return;
  const show = k => { bs.forEach((b, i) => b.classList.toggle('on', i === k)); box.innerHTML = `<em>[${k + 1}] ${S[k][1]}</em><b>${S[k][0]}</b><span>${S[k][2]}</span>`; };
  bs.forEach((b, i) => { b.addEventListener('click', () => show(i)); b.addEventListener('mouseenter', () => show(i)); }); show(0);
})();

(() => { const b = $('#vc-b'), w = $('#vc-w'), t = $('#vc-t'), s = $('#vc-s'); if (!b) return;
  w.innerHTML = Array.from({ length: 18 }, (_, i) => `<i style="animation-delay:${(i * -.07).toFixed(2)}s"></i>`).join('');
  const say = 'Remind me to call the bank tomorrow at 10'; let tm;
  b.addEventListener('click', () => { const act = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', act); b.setAttribute('aria-label', act ? 'Stop listening' : 'Start listening'); w.classList.toggle('on', act); clearInterval(tm);
    if (act) { s.textContent = 'Listening…'; const words = say.split(' '); let i = 0; t.textContent = '';
      tm = setInterval(() => { t.textContent += (i ? ' ' : '') + words[i++]; if (i >= words.length) { clearInterval(tm); setTimeout(() => { if (b.getAttribute('aria-pressed') === 'true') b.click(); }, 600); } }, 260); }
    else { s.textContent = 'Done · Reminder set for tomorrow, 10:00 AM'; t.textContent = '"' + say + '."'; } });
})();

