/* ---------- Visual styles ---------- */
// 3D card tilt
(() => { const st = $('.s-3d'), cd = $('.s-3d .cd'), calm = matchMedia('(prefers-reduced-motion:reduce)'); if (!st) return;
  st.addEventListener('pointermove', e => { if (calm.matches) return; const r = st.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    cd.style.transform = `rotateX(${(-y * 34).toFixed(1)}deg) rotateY(${(x * 40).toFixed(1)}deg)`; cd.style.setProperty('--gx', ((x + .5) * 100).toFixed(0) + '%'); });
  st.addEventListener('pointerleave', () => { cd.style.transform = ''; cd.style.removeProperty('--gx'); });
})();
/* ---------- four looks from 1995 to 2010 ---------- */
// Frutiger Aero: the buttons change the reading
(() => { const st = $('.s-fru'); if (!st) return; const bs = [...st.querySelectorAll('.gem button')], [big, line] = st.querySelector('.now').children;
  bs.forEach(b => b.addEventListener('click', () => { bs.forEach(x => x.setAttribute('aria-pressed', String(x === b))); big.textContent = b.dataset.v; line.textContent = b.dataset.t; }));
})();
// Aqua: the import runs, and the same button stops it
(() => { const st = $('.s-aqua'); if (!st) return; const go = st.querySelector('.go'), bar = st.querySelector('.bar'), say = st.querySelector('.say'), box = st.querySelector('input'); let n = 0, timer = 0;
  const show = (text, label) => { bar.setAttribute('aria-valuenow', n); bar.firstElementChild.style.width = n / 48 * 100 + '%'; if (text) say.textContent = text; go.textContent = label; st.querySelector('.bd').classList.toggle('busy', !!timer); };
  const stop = () => { clearInterval(timer); timer = 0; };
  go.addEventListener('click', () => {
    if (timer) { stop(); return show(`Stopped after ${n} of 48 photos.`, 'Go on'); }
    if (n === 48) { n = 0; return show('Ready to import.', 'Import'); }
    timer = setInterval(() => { n++; if (n < 48) return show('', 'Stop'); stop(); show('All 48 photos are imported.' + (box.checked ? ' The card is empty.' : ' They are still on the card.'), 'Start over'); }, 60);
    show('Importing 48 photos.', 'Stop');
  });
})();
// Windows Aero: the settings change the glass of their own window
(() => { const st = $('.s-aero'); if (!st) return; const win = st.querySelector('.win'), range = st.querySelector('[type=range]'), see = st.querySelector('[type=checkbox]');
  const draw = () => { const [h, s] = st.querySelector('[type=radio]:checked').value.split(' '); st.style.setProperty('--h', h); st.style.setProperty('--s', s); st.style.setProperty('--k', range.value / 100); win.classList.toggle('solid', !see.checked); range.disabled = !see.checked; };
  st.addEventListener('input', draw); st.querySelector('form').addEventListener('submit', e => e.preventDefault());
})();
// Vernacular web: a guestbook that people can sign
(() => { const st = $('.s-vern'); if (!st) return; const field = st.querySelector('input'), book = st.querySelector('.gb');
  st.querySelector('form').addEventListener('submit', e => { e.preventDefault(); const name = field.value.trim(); if (!name) return field.focus();
    const li = document.createElement('li'), b = document.createElement('b'); b.textContent = name; li.append(b, ': I was here!'); book.prepend(li); while (book.children.length > 3) book.lastElementChild.remove(); field.value = ''; });
  st.addEventListener('click', e => { if (e.target.closest('.lk a')) e.preventDefault(); });
})();
