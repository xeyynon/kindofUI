/* ---------- Components ---------- */
// inline validation: no errors on load; a field is checked when it loses focus, re-checked as you type once it shows an error; Submit stays enabled, checks both and moves focus to a summary
(() => { const e = $('#v-email'), p = $('#v-pw'), em = $('#v-em'), pm = $('#v-pm'), bar = $('#v-bar'), sum = $('#v-sum'), done = $('#v-done'); if (!e) return;
  const set = (inp, msg, err, ok) => { inp.classList.toggle('bad', !!err); inp.classList.toggle('ok', !err);
    if (err) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid');
    msg.className = 'msg ' + (err ? 'bad' : 'ok'); msg.textContent = err || ok; if (err) msg.insertAdjacentHTML('afterbegin', '<span class="vh">Error: </span>'); };
  const ve = () => { const v = e.value.trim();
    const err = !v ? 'Enter your email address.' : !/^[^@\s]+@[^@\s]+$/.test(v) ? 'Email needs an @, like name@example.com.'
      : !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v) ? 'Email needs an ending, like .com or .in.' : '';
    set(e, em, err, 'Looks good.'); return err; };
  const meter = () => { const v = p.value, s = [4, 7, 11, 15].filter(n => v.length >= n).length;   /* only the length counts: NIST says not to ask for mixed characters */
    bar.style.width = (s * 25 || 6) + '%'; bar.style.background = ['#dc2626', '#f97316', '#eab308', '#22c55e', '#16a34a'][s]; return s; };
  const vp = () => { const v = p.value, s = meter(), more = 8 - v.length;
    const err = more > 0 ? `Password needs ${more} more character${more > 1 ? 's' : ''}.` : '';
    set(p, pm, err, s >= 4 ? 'Good. This is a long password.' : 'Good. A longer password is stronger.'); return err; };
  const fields = [[e, ve, em], [p, vp, pm]];
  const fixed = i => { const li = $(`li[data-f="${i.id}"]`, sum); if (li && !i.getAttribute('aria-invalid')) li.remove(); if (!$('li', sum)) sum.hidden = true; };
  fields.forEach(([i, check]) => {
    i.addEventListener('blur', () => { check(); fixed(i); });
    i.addEventListener('input', () => { done.textContent = ''; if (i === p) meter(); if (!i.getAttribute('aria-invalid')) return; check(); fixed(i); });
  });
  $('#val').addEventListener('submit', ev => { ev.preventDefault(); fields.forEach(([, check]) => check());
    const bad = fields.filter(([i]) => i.getAttribute('aria-invalid'));
    if (!bad.length) { sum.hidden = true; done.textContent = 'Account created.'; return; }
    /* R-01: the summary names each field to fix (one line, so the 290 px stage never overflows); the full message stays at the field */
    $('ul', sum).innerHTML = bad.map(([i]) => `<li data-f="${i.id}"><a href="#${i.id}">${$(`label[for="${i.id}"]`).textContent}</a></li>`).join('');
    done.textContent = ''; sum.hidden = false; sum.focus(); });
  sum.addEventListener('click', ev => { const a = ev.target.closest('a'); if (!a) return; ev.preventDefault(); $(a.getAttribute('href')).focus(); });
  meter();
})();

// faceted filters
(() => { const P = [['Aero Run 2', 'Aero', 2799, 4.5], ['Aero Glide', 'Aero', 4499, 4.2], ['Stride Lite', 'Stride', 1999, 3.9], ['Stride Pro', 'Stride', 3599, 4.6], ['Kora Trail', 'Kora', 3299, 4.1], ['Kora Flex', 'Kora', 2499, 3.8]];
  const cb = $$('.s-fac input'), ul = $('#fac-list'), n = $('#fac-n'), ch = $('#fac-chips'); if (!ul) return;
  const fmt = x => '₹' + x.toLocaleString('en-IN');
  const r = () => { const br = cb.filter(c => c.dataset.k === 'brand' && c.checked).map(c => c.value), cheap = $('#fac-p').checked, top = $('#fac-r').checked;
    const f = P.filter(p => (!br.length || br.includes(p[1])) && (!cheap || p[2] < 3000) && (!top || p[3] >= 4));
    n.textContent = f.length; ch.innerHTML = cb.map((c, i) => { const t = c.parentNode.textContent.trim(); return c.checked ? `<button type="button" data-i="${i}" aria-label="Remove ${t}">${t} <span aria-hidden="true">×</span></button>` : ''; }).join('');
    ul.innerHTML = f.map(p => `<li><b>${p[0]}</b><span>${fmt(p[2])} · ★${p[3]}</span></li>`).join('') || '<li>No shoes match. Remove a filter.</li>'; };
  /* a press on a chip clears that filter; the focus goes to the next chip */
  ch.addEventListener('click', e => { const x = e.target.closest('button'); if (!x) return; const at = [...ch.children].indexOf(x); cb[x.dataset.i].checked = false; r(); (ch.children[at] || ch.lastElementChild || $('#fac-clr')).focus(); });
  cb.forEach(c => c.addEventListener('change', r)); on('#fac-clr', 'click', () => { cb.forEach(c => c.checked = false); r(); }); r();
})();

// autocomplete
(() => { const C = [['Bengaluru', 'Karnataka'], ['Bhopal', 'Madhya Pradesh'], ['Bhubaneswar', 'Odisha'], ['Bareilly', 'Uttar Pradesh'], ['Bathinda', 'Punjab'], ['Chennai', 'Tamil Nadu'], ['Coimbatore', 'Tamil Nadu'], ['Dehradun', 'Uttarakhand'], ['Delhi', 'Delhi'], ['Hyderabad', 'Telangana'], ['Indore', 'Madhya Pradesh'], ['Jaipur', 'Rajasthan'], ['Kochi', 'Kerala'], ['Kolkata', 'West Bengal'], ['Lucknow', 'Uttar Pradesh'], ['Mumbai', 'Maharashtra'], ['Mysuru', 'Karnataka'], ['Nagpur', 'Maharashtra'], ['Patna', 'Bihar'], ['Pune', 'Maharashtra'], ['Surat', 'Gujarat'], ['Vadodara', 'Gujarat'], ['Varanasi', 'Uttar Pradesh'], ['Visakhapatnam', 'Andhra Pradesh']];
  const i = $('#ac-in'), ul = $('#ac-list'); if (!i) return; let k = 0, f = [];
  const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const r = () => { const q = i.value.trim().toLowerCase();
    f = q ? C.filter(c => c[0].toLowerCase().includes(q)).sort((a, b) => a[0].toLowerCase().indexOf(q) - b[0].toLowerCase().indexOf(q)) : []; k = 0;
    ul.hidden = !q;
    ul.innerHTML = f.length ? f.map((c, j) => { const s = c[0].toLowerCase().indexOf(q);
      return `<li role="option" id="${ul.id}-${j}"><b>${esc(c[0].slice(0, s))}<mark>${esc(c[0].slice(s, s + q.length))}</mark>${esc(c[0].slice(s + q.length))}</b><span>${c[1]}</span></li>`; }).join('') : (q ? '<li role="option" aria-disabled="true">No city found. Check the spelling.</li>' : ''); mark(); };
  // focus stays in the field; aria-activedescendant tells a screen reader which option is marked
  const mark = () => { const o = !ul.hidden, l = o && f.length && ul.children[k]; i.setAttribute('aria-expanded', o);
    if (f.length) [...ul.children].forEach((x, j) => { x.classList.toggle('on', j === k); x.setAttribute('aria-selected', j === k); });
    if (l) { i.setAttribute('aria-activedescendant', l.id); ul.scrollTop = Math.min(l.offsetTop - 4, Math.max(ul.scrollTop, l.offsetTop + l.offsetHeight + 4 - ul.clientHeight)); } else i.removeAttribute('aria-activedescendant'); };
  const pick = j => { if (!f[j]) return; i.value = f[j][0]; ul.hidden = true; mark(); };
  ul.addEventListener('click', e => { const li = e.target.closest('li'); if (li) pick([...ul.children].indexOf(li)); });
  i.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!f.length) return; if (ul.hidden) ul.hidden = false; else k = (k + (e.key === 'ArrowDown' ? 1 : -1) + f.length) % f.length; mark(); }
    else if (e.key === 'Enter') { e.preventDefault(); if (!ul.hidden) pick(k); } else if (e.key === 'Escape' && !ul.hidden) { e.preventDefault(); e.stopPropagation(); ul.hidden = true; mark(); } });
  i.addEventListener('input',()=>{r();$('.s-ac [role=status]').textContent=!i.value.trim()?'':f.length===1?'1 city found':(f.length||'No')+' cities found'});r();
})();

// sortable table
(() => { const D = [['Aditi Rao', 'Design', 42, 96], ['Kabir Sen', 'Engineering', 57, 88], ['Meera Iyer', 'Engineering', 38, 92], ['Rohan Shah', 'Product', 21, 99], ['Zoya Khan', 'Design', 33, 85], ['Vikram Das', 'Support', 64, 90]];
  const tb = $('#tbl tbody'), th = $$('#tbl th'); if (!tb) return; let sk = 2, dir = -1;
  const r = () => { const d = D.slice().sort((a, b) => (typeof a[sk] === 'number' ? a[sk] - b[sk] : a[sk].localeCompare(b[sk])) * dir);
    tb.innerHTML = d.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td><td class="n">${x[2]}</td><td class="n">${x[3]}%</td></tr>`).join('');
    th.forEach((h, i) => h.setAttribute('aria-sort', i === sk ? (dir > 0 ? 'ascending' : 'descending') : 'none')); };
  th.forEach((h, i) => h.querySelector('button').addEventListener('click', () => { dir = i === sk ? -dir : (typeof D[0][i] === 'number' ? -1 : 1); sk = i; r(); })); r();
})();

// drag & drop reorder
(() => { const dl = $('#dnd'); if (!dl) return; const name = li => li.querySelector('.ti').firstChild.textContent.trim();
  dl.querySelectorAll('.h').forEach(h => h.setAttribute('aria-label', 'Move ' + name(h.closest('li')) + ', use the arrow keys'));
  dl.addEventListener('keydown', e => { const h = e.target.closest('.h'); if (!h || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return; e.preventDefault();
    const li = h.closest('li'), to = e.key === 'ArrowUp' ? li.previousElementSibling : li.nextElementSibling; if (!to) return; e.key === 'ArrowUp' ? to.before(li) : to.after(li); h.focus(); say(li); });
  // the same move without a drag: click a handle to pick the row up, then click the row where it must go (WCAG 2.5.7)
  const say = li => { $('#dnd-say').textContent = name(li) + ' moved to position ' + ([...dl.children].indexOf(li) + 1) + ' of ' + dl.children.length; };
  let up = null; const pick = li => { if (up) { up.classList.remove('up'); up.querySelector('.h').setAttribute('aria-pressed', 'false'); } up = li; if (li) { li.classList.add('up'); li.querySelector('.h').setAttribute('aria-pressed', 'true'); $('#dnd-say').textContent = name(li) + ' picked up. Choose the new place.'; } };
  dl.addEventListener('click', e => { const li = e.target.closest('li'), h = e.target.closest('.h'); if (!li) return; if (!up) { if (h) pick(li); return; } if (li === up) return pick(null);
    const m = up, L = [...dl.children]; pick(null); L.indexOf(m) < L.indexOf(li) ? li.after(m) : li.before(m); m.querySelector('.h').focus(); say(m); });
  dl.addEventListener('keydown', e => { if (e.key === 'Escape' && up) { e.preventDefault(); e.stopPropagation(); pick(null); } });
  dragItems($('.s-dnd'), { item: 'li', list: 'ol', handle: '.h', began: () => pick(null), ended: say });
})();

// optimistic UI
(() => { const f = $('#opt-f'), i = $('#opt-in'), l = $('#opt-l'), fail = $('#opt-fail'); if (!f) return;
  const said=$('.s-opt [role=status]');
    const save=li=>{li.className='pend';said.textContent=''; $('em', li).textContent = 'Saving…';
    setTimeout(() => { if (fail.checked) { li.className='err';said.textContent='Not saved: '+li.firstChild.textContent;$('em',li).innerHTML='Not saved<button type="button">Retry</button>'; $('em button', li).addEventListener('click', () => save(li)); }
      else { li.className = ''; $('em', li).textContent = 'Saved ✓'; } }, 900); };
  f.addEventListener('submit', e => { e.preventDefault(); const t = i.value.trim(); if (!t) return; const li = document.createElement('li'); li.innerHTML = '<span></span><em></em>'; li.firstChild.textContent = t; l.prepend(li); save(li); i.value = ''; });
})();

// notifications
on('#ntf-b', 'click', e => { const p = $('#ntf-p'); p.hidden = !p.hidden; e.currentTarget.setAttribute('aria-expanded', !p.hidden); });
on('#ntf-r', 'click', () => { $$('.s-ntf .nt.un').forEach(n=>{n.classList.remove('un');$('.vh',n).remove()}); $('#ntf-c').hidden = true; $('#ntf-b').setAttribute('aria-label', 'Notifications, none unread'); });

// popover + copy
on('#pop-b', 'click', e => { const p = $('#pop'); p.hidden = !p.hidden; e.currentTarget.setAttribute('aria-expanded', !p.hidden); });
// Escape hides an open tooltip (focus stays) and closes the popover (focus goes back to its button)
(() => { const s = $('.s-tip'); if (!s) return; const tips = $$('.tw', s), pop = $('#pop'), b = $('#pop-b');
  document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const t = tips.filter(x => x.matches(':hover,:focus-within') && !x.classList.contains('esc'));
    if (t.length) t.forEach(x => x.classList.add('esc')); else if (!pop.hidden && pop.parentNode.contains(document.activeElement)) { pop.hidden = true; b.setAttribute('aria-expanded', 'false'); b.focus(); } else return;
    e.preventDefault(); e.stopPropagation(); }, true);
  tips.forEach(x => ['mouseleave', 'focusout'].forEach(n => x.addEventListener(n, () => x.classList.remove('esc'))));
})();
on('.s-tip .cp2', 'click', e => { const t = e.currentTarget; try { navigator.clipboard && navigator.clipboard.writeText('https://docs.example.com/q4').catch(() => {}); } catch (_) {} t.textContent = 'Link copied ✓'; setTimeout(() => t.textContent = 'Copy link', 1500); });

// pull to refresh
(() => { const l = $('#ptr-l'), ind = $('#ptr-i'); if (!l) return; let y0 = null, dy = 0, busy = false, k = 0;
  const nm = [['Arjun', 'Tickets are booked'], ['Mom', 'Call when free'], ['HR', 'Holiday list for 2027'], ['Ishita', 'Sent the photos']];
  const begin = y => { if (busy) return; y0 = y; dy = 0; l.style.transition = ind.style.transition = 'none'; };
  const pull = y => { dy = Math.max(0, Math.min(90, (y - y0) * .6)); l.style.transform = `translateY(${dy}px)`; ind.style.transform = `translateY(${dy - 40}px) rotate(${dy * 4}deg)`; };
  /* the pull and the Refresh button load in the same way */
  const load = () => { if (busy) return; busy = true; $('#ptr-s').textContent = 'Checking for new messages'; l.style.transition = ind.style.transition = 'transform .25s'; l.style.transform = 'translateY(48px)'; ind.style.transform = 'translateY(8px)'; ind.classList.add('go');
      setTimeout(() => { const x = nm[k++ % nm.length]; const d = document.createElement('div'); d.className = 'it4 new'; d.innerHTML = `<b>${x[0]}</b><span>${x[1]}</span>`; $('.hd2', l).after(d); $('#ptr-s').textContent = `1 new message from ${x[0]}`;
        ind.classList.remove('go'); l.style.transform = ''; ind.style.transform = ''; busy = false; }, 1000); };
  const end = () => { if (y0 === null) return; y0 = null; l.style.transition = ind.style.transition = 'transform .25s';
    if (dy > 55) load(); else { l.style.transform = ''; ind.style.transform = ''; } dy = 0; };
  $('#ptr-b').addEventListener('click', load);
  // mouse and pen: pointer events
  l.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || e.target.closest('button')) return; begin(e.clientY); if (y0 !== null) l.setPointerCapture(e.pointerId); });
  l.addEventListener('pointermove', e => { if (e.pointerType !== 'touch' && y0 !== null) pull(e.clientY); });
  l.addEventListener('pointerup', e => { if (e.pointerType !== 'touch') end(); }); l.addEventListener('pointercancel', e => { if (e.pointerType !== 'touch') end(); });
  // touch: take over only a downward pull; an upward drag or a scroll already under way stays with the page
  l.addEventListener('touchstart', e => begin(e.touches[0].clientY), { passive: true });
  l.addEventListener('touchmove', e => { if (y0 === null) return; const y = e.touches[0].clientY;
    if (y > y0 && e.cancelable) { e.preventDefault(); pull(y); } else { dy = 0; end(); } }, { passive: false });
  l.addEventListener('touchend', end); l.addEventListener('touchcancel', end);
})();

// lazy loading (blur-up)
(() => { const s = $('#lz'); if (!s) return; let io;
  const g = ['#f6d365,#fda085', '#84fab0,#8fd3f4', '#a18cd1,#fbc2eb', '#fccb90,#d57eeb', '#e0c3fc,#8ec5fc', '#f093fb,#f5576c', '#4facfe,#00f2fe', '#43e97b,#38f9d7', '#fa709a,#fee140', '#30cfd0,#330867', '#ff9a9e,#fecfef', '#667eea,#764ba2'];
  const alt=['yellow to orange','green to light blue','purple to pink','orange to purple','lilac to blue','pink to red','blue to cyan','green to turquoise','pink to yellow','turquoise to dark purple','salmon to light pink','blue to purple'];
    const build=()=>{s.innerHTML=g.map((c,i)=>`<div class="im" role="img" aria-label="Colors from ${alt[i]}" style="--bg2:linear-gradient(135deg,${c})"><span>photo_${String(i + 1).padStart(2, '0')}.jpg</span></div>`).join(''); s.scrollTop = 0;
    if ('IntersectionObserver' in window) { io && io.disconnect(); io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { const t = en.target; io.unobserve(t); setTimeout(() => t.classList.add('ld'), 500 + Math.random() * 500); } }), { root: s }); $$('.im', s).forEach(x => io.observe(x)); }
    else $$('.im', s).forEach(x => x.classList.add('ld')); };
  build(); on('#lz-r', 'click', build);
})();

// loaders
(() => { const ring = $('#ld-ring'), pct = $('#ld-pct'), bar = $('#ld-bar'), txt = $('#ld-txt'); if (!ring) return; let p = 0;
  setInterval(() => { p = p >= 100 ? 0 : p + 2; ring.style.setProperty('--p', p); pct.textContent = p + '%'; bar.style.width=p+'%';[ring,bar.parentNode].forEach(x=>x.setAttribute('aria-valuenow',p)); txt.textContent = p >= 100 ? 'Upload complete ✓' : `Uploading report.pdf · ${(p * 4.2 / 100).toFixed(1)} of 4.2 MB`; }, 120);
  on('#ld-btn', 'click', e => { const b = e.currentTarget; if (b.classList.contains('busy')) return; b.classList.add('busy'); b.textContent = 'Saving…';
    setTimeout(() => { b.classList.remove('busy'); b.textContent = 'Saved ✓'; setTimeout(() => b.textContent = 'Save changes', 1500); }, 1600); });
})();

// OTP
(() => { const ins = $$('#otp input'), s = $('#otp-s'), w = $('#otp'); if (!w) return;
  const chk = () => { const v = ins.map(i => i.value).join(''); const ok = v.length === 6; w.classList.toggle('ok', ok); s.classList.toggle('ok', ok); s.textContent = ok ? 'Code verified ✓' : 'Resend code in 0:24'; };
  ins.forEach((i, k) => {
    i.addEventListener('input', () => { i.value = i.value.replace(/\D/g, '').slice(-1); if (i.value && ins[k + 1]) ins[k + 1].focus(); chk(); });
    i.addEventListener('keydown', e => { if (e.key === 'Backspace' && !i.value && ins[k - 1]) ins[k - 1].focus(); });
    i.addEventListener('paste', e => { e.preventDefault(); const d = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6); d.split('').forEach((c, j) => { if (ins[k + j]) ins[k + j].value = c; }); ins[Math.min(5, k + d.length)].focus(); chk(); });
  });
})();

// ratings
(() => { const bs = $$('#stars button'), t = $('#star-t'); if (!bs.length) return; let v = 0; const L = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];
  const paint = n => bs.forEach((b, i) => b.classList.toggle('on', i < n));
  bs.forEach((b, i) => { b.addEventListener('mouseenter', () => paint(i + 1)); b.addEventListener('focus', () => paint(i + 1));
    b.addEventListener('click', () => { v = i + 1; paint(v); bs.forEach((x, j) => x.setAttribute('aria-pressed', j === v - 1)); t.textContent = `You rated ${v} of 5 · ${L[v]}. Thanks!`; }); });
  $('#stars').addEventListener('mouseleave', () => paint(v));
})();

