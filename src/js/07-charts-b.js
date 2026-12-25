/* ---------- Charts, second group. Each card draws from one small list: put your own numbers there. ---------- */
/* Reads a chart point by point with one Tab stop: arrow keys, mouse or touch. The value of the range input is the number of the point; show(i) writes the values and returns them as text. */
function chartRead(plot, show) {
  const at = $('.at', plot), go = i => { at.value = i; plot.style.setProperty('--at', at.value / at.max * 100 + '%'); at.setAttribute('aria-valuetext', show(+at.value)); };
  const near = e => { const r = plot.getBoundingClientRect(); go(Math.round((e.clientX - r.left) / r.width * at.max)); };
  at.addEventListener('input', () => go(at.value)); plot.addEventListener('pointermove', near); plot.addEventListener('pointerdown', near);
  go(at.value); return go;
}
/* Box plot. The quarter points are the middles of the lower and the upper half, without the middle value itself. */
(() => { const s = $('.s-boxplot'); if (!s) return;
  const WAIT = { Hill: [6, 9, 11, 12, 13, 14, 16, 18, 21, 24, 31], Lake: [12, 14, 15, 16, 17, 18, 19, 20, 21, 22, 25], Park: [4, 8, 13, 17, 20, 23, 27, 32, 38, 44, 52], Dock: [10, 13, 16, 19, 21, 22, 24, 26, 29, 33, 40] }, END = 60;
  const mid = l => { const h = l.length >> 1; return l.length % 2 ? l[h] : (l[h - 1] + l[h]) / 2; }, pc = v => v / END * 100 + '%';
  const rows = Object.entries(WAIT).map(([name, raw]) => { const l = [...raw].sort((a, b) => a - b), h = l.length >> 1; return { name, l, min: l[0], q1: mid(l.slice(0, h)), med: mid(l), q3: mid(l.slice(-h)), max: l[l.length - 1] }; });
  $('.rows', s).innerHTML = rows.map(r => `<li><span>${r.name}</span><span class="t"><i class="w" style="left:${pc(r.min)};width:${pc(r.max - r.min)}"></i><i class="b" style="left:${pc(r.q1)};width:${pc(r.q3 - r.q1)}"></i><i class="m" style="left:${pc(r.med)}"></i>${r.l.map(v => `<i class="v" style="left:${pc(v)}"></i>`).join('')}</span><b></b><small>${r.l.join(', ')}</small></li>`).join('');
  $('.ax', s).innerHTML = [0, 20, 40, 60].map(v => `<span class="x${v % 60 ? ' o' : ''}" data-v="${v}">${v}</span>`).join('');
  const best = f => rows.reduce((a, b) => f(b) < f(a) ? b : a), li = $$('.rows li', s);
  const SAY = {
    mid: [r => r.med, r => r.med + ' min', r => `${r.name} is the quickest. The middle wait is ${r.med} minutes.`],
    half: [r => r.q3 - r.q1, r => `${r.q1} to ${r.q3}`, r => `${r.name} is the easiest to plan. The middle half of the visits takes ${r.q1} to ${r.q3} minutes.`],
    all: [r => -r.max, r => `${r.min} to ${r.max}`, r => `${r.name} has the longest wait. One visit took ${r.max} minutes.`] };
  const draw = () => { const [f, num, say] = SAY[$('.sw :checked', s).value], one = best(f); rows.forEach((r, i) => { li[i].classList.toggle('on', r === one); $('b', li[i]).textContent = num(r); }); $('.say', s).textContent = say(one); axis(); };
  /* the axis stands under the boxes: its zero is where the boxes have their zero */
  const axis = () => { const a = $('.ax', s).getBoundingClientRect(), t = $('.t', s).getBoundingClientRect(); $$('.x', s).forEach(x => { x.style.left = t.left - a.left + x.dataset.v / END * t.width + 'px'; }); };
  $('.sw', s).addEventListener('change', draw); $('.ck input', s).addEventListener('change', e => li.forEach(x => x.classList.toggle('all', e.target.checked)));
  draw(); new ResizeObserver(axis).observe($('.t', s)); })();
/* Funnel chart: how many people reached each step. */
(() => { const s = $('.s-funnel'); if (!s) return;
  const STEPS = ['Basket', 'Address', 'Payment', 'Order placed'], PEOPLE = { phone: [3000, 2100, 1680, 756], computer: [2000, 1500, 1350, 1215] };
  PEOPLE.all = STEPS.map((_, i) => PEOPLE.phone[i] + PEOPLE.computer[i]);
  const no = n => n.toLocaleString('en'), WHERE = { all: 'The largest share is lost', phone: 'On a phone, the largest share is lost', computer: 'On a computer, the largest share is lost' };
  const draw = () => { const v = $('.sw :checked', s).value, l = PEOPLE[v], lost = l.map((n, i) => i ? 1 - n / l[i - 1] : 0), top = lost.indexOf(Math.max(...lost));
    $('.fn', s).innerHTML = l.map((n, i) => `<li${i === top ? ' class="big"' : ''}><span>${STEPS[i]}</span><b>${no(n)}</b><span class="t"><i style="width:${n / l[0] * 100}%"></i></span>${i ? `<small>${no(l[i - 1] - n)} people stopped before this step, ${Math.round(lost[i] * 100)}%</small>` : ''}</li>`).join('');
    $('.say', s).textContent = `${WHERE[v]} between ${STEPS[top - 1].toLowerCase()} and ${STEPS[top].toLowerCase()}. ${Math.round(l[3] / l[0] * 100)}% of all baskets become an order.`; };
  $('.sw', s).addEventListener('change', draw); draw(); })();
/* Waterfall chart: the first number is the balance at the start, the last bar is worked out. */
(() => { const s = $('.s-waterfall'); if (!s) return;
  const START = 40000, MOVES = [['Sales', 92000], ['Rent', -18000], ['Wages', -35000], ['Supplies', -21000], ['New oven', -30000, 'once']];
  const no = n => '₹' + Math.abs(n).toLocaleString('en');
  const draw = () => { const skip = $('.ck input', s).checked; let sum = START, high = START; const rows = MOVES.map(([name, n, once]) => { const out = skip && once, from = sum; if (!out) sum += n; high = Math.max(high, sum); return { name, n, out, from, to: sum }; });
    const pc = v => v / high * 100 + '%', bar = r => `<i class="${r.n > 0 ? 'up' : 'dn'}" style="left:${pc(Math.min(r.from, r.to))};width:${pc(Math.abs(r.n))}"></i>`, link = v => `<u style="left:calc(${pc(v)} - 1px)"></u>`, total = (name, v, more) => `<li class="sum"><span>${name}</span><span class="t"><i style="left:0;width:${pc(v)}"></i>${more}</span><b>${no(v)}</b></li>`;
    $('.wf2', s).innerHTML = total('Start', START, link(START)) + rows.map(r => `<li><span>${r.name}</span><span class="t">${r.out ? '' : bar(r)}${link(r.to)}</span><b>${r.out ? 'left out' : (r.n > 0 ? '+' : '−') + no(r.n)}</b></li>`).join('') + total('End', sum, '');
    $('.say', s).textContent = `The café ends the month with ${no(sum)}. That is ${no(sum - START)} ${sum < START ? 'less' : 'more'} than at the start${skip ? ', without the oven' : ''}.`; };
  $('.ck input', s).addEventListener('change', draw); draw(); })();
/* Treemap: sizes in GB. A part with a list inside can be opened. */
(() => { const s = $('.s-treemap'); if (!s) return;
  const PHONE = { name: 'Phone', parts: [{ name: 'Photos and videos', parts: [{ name: 'Videos', n: 27 }, { name: 'Photos', n: 15 }, { name: 'Screenshots', n: 4 }] }, { name: 'Apps', parts: [{ name: 'Games', n: 14 }, { name: 'Maps', n: 8 }, { name: 'Chat', n: 5 }, { name: 'Bank', n: 4 }] }, { name: 'System', n: 18 }, { name: 'Music', parts: [{ name: 'Albums', n: 9 }, { name: 'Podcasts', n: 3 }] }, { name: 'Files', n: 7 }] };
  const size = x => x.n || x.parts.reduce((a, p) => a + size(p), 0), box = $('.tm', s), back = $('.bk', s); let now = PHONE;
  /* fills the rectangle row by row and keeps each box as close to a square as it can */
  const place = (l, w, h) => { const out = [], k = w * h / l.reduce((a, x) => a + size(x), 0); let x = 0, y = 0, i = 0;
    while (i < l.length) { const side = Math.min(w, h), worst = r => { const a = r.map(p => size(p) * k), d = a.reduce((p, q) => p + q, 0) / side; return Math.max(...a.map(q => Math.max(d * d / q, q / (d * d)))); }; let row = [l[i]]; while (i + row.length < l.length && worst([...row, l[i + row.length]]) <= worst(row)) row.push(l[i + row.length]);
      const d = row.reduce((a, p) => a + size(p) * k, 0) / side; let at = 0; row.forEach(p => { const q = size(p) * k / d; out.push(w >= h ? [x, y + at, d, q] : [x + at, y, q, d]); at += q; }); if (w >= h) { x += d; w -= d; } else { y += d; h -= d; } i += row.length; } return out; };
  const fit = () => { const W = box.clientWidth, H = box.clientHeight; if (!W) return; const l = now.parts, small = []; place(l, W, H).forEach(([x, y, w, h], i) => { const li = box.children[i], b = li.firstChild; li.style.cssText = `left:${x / W * 100}%;top:${y / H * 100}%;width:${w / W * 100}%;height:${h / H * 100}%`; b.classList.remove('no'); b.title = ''; const r = b.getBoundingClientRect(); if ([...b.children].some(e => { const q = e.getBoundingClientRect(); return q.right > r.right - 2 || q.bottom > r.bottom - 3; })) { b.classList.add('no'); b.title = `${l[i].name} ${size(l[i])} GB`; small.push(b.title); } }); $('.sm', s).textContent = small.length ? 'Too small for a name: ' + small.join(', ') + '.' : ''; };
  const draw = () => { now.parts.sort((a, b) => size(b) - size(a)); const all = size(now), top = now.parts[0], share = Math.round(size(top) / all * 100);
    box.innerHTML = now.parts.map(p => { const tag = p.parts ? 'button type="button"' : 'div'; return `<li><${tag} class="bo" style="background:rgb(59 98 204/${(.12 + .5 * size(p) / all).toFixed(2)})"><span>${p.name}</span> <b>${size(p)}\u00a0GB${p.parts ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>' : ''}</b></${tag.split(' ')[0]}></li>`; }).join('');
    $('.cp', s).textContent = now === PHONE ? `What fills this phone: ${all} GB` : `${now.name}: ${all} GB`; back.hidden = now === PHONE; $('.say', s).textContent = `${top.name} ${/s$/.test(top.name) ? 'take' : 'takes'} the most space: ${size(top)} of ${all} GB, or ${share}%.`; fit(); };
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; now = now.parts[[...box.children].indexOf(b.parentNode)]; draw(); back.focus(); });
  back.addEventListener('click', () => { const from = now; now = PHONE; draw(); $('button', box.children[PHONE.parts.indexOf(from)]).focus(); });
  draw(); new ResizeObserver(fit).observe(box); })();
/* Gantt chart: a task starts on the day after the last task that it waits for. */
(() => { const s = $('.s-gantt'); if (!s) return;
  const TASKS = [{ id: 'paint', name: 'Painting', days: 3 }, { id: 'floor', name: 'Floor', days: 3, after: ['paint'] }, { id: 'shelves', name: 'Shelves', days: 2, after: ['floor'] }, { id: 'stock', name: 'Stock', days: 4 }, { id: 'fill', name: 'Fill the shop', days: 2, after: ['shelves', 'stock'] }], SPAN = 16;
  const plan = (late, by) => { const end = {}; return TASKS.map(t => { const from = 1 + Math.max(0, ...(t.after || []).map(a => end[a])), more = t.id === late ? by : 0; end[t.id] = from + t.days + more - 1; return { t, from, to: end[t.id], more }; }); };
  const first = plan(), last = l => Math.max(...l.map(r => r.to)), PLAN = last(first), pc = d => d / SPAN * 100 + '%', name = id => TASKS.find(t => t.id === id).name.toLowerCase(), days = n => n + (n === 1 ? ' day' : ' days'), by = $('.sl input', s);
  $('.pl', s).textContent = 'Plan: day ' + PLAN;
  $('.ax', s).innerHTML = [1, 6, 11, 16].map(v => `<span class="x" style="left:${pc(v - .5)}">${v}</span>`).join('');
  const draw = () => { const late = $('.sw :checked', s).value, n = +by.value, l = plan(late, n), move = last(l) - PLAN; $('.sl output', s).textContent = n;
    $('.gn', s).innerHTML = l.map((r, i) => `<li${r.from !== first[i].from ? ' class="mv"' : ''}><span>${r.t.name}</span> <small>day ${r.from} to ${r.to}${r.t.after ? ', after ' + r.t.after.map(name).join(' and ') : ''}</small><span class="t"><i style="left:${pc(r.from - 1)};width:${pc(r.t.days)}"></i>${r.more ? `<i class="lt" style="left:${pc(r.from - 1 + r.t.days)};width:${pc(r.more)}"></i>` : ''}<u style="left:${pc(PLAN)}"></u></span></li>`).join('');
    const who = late === 'paint' ? 'The painting' : 'The stock'; $('.say', s).textContent = !n ? `The plan: the shop is ready after day ${PLAN}, at the dashed line.` : move ? `${who} is ${days(n)} late. The shop is ready after day ${PLAN + move}, ${days(move)} later than the plan.` : `${who} is ${days(n)} late. The shop is still ready after day ${PLAN}.`; };
  $('.sw', s).addEventListener('change', draw); by.addEventListener('input', draw); draw(); })();
/* Candlestick chart: first, highest, lowest and last price of each day. A week takes the first price of its first day and the last price of its last day. */
(() => { const s = $('.s-candle'); if (!s) return;
  const DAYS = [[100, 103, 99, 102], [102, 104, 101, 103], [103, 104, 98, 99], [99, 101, 97, 100], [100, 105, 100, 104], [104, 107, 103, 106], [106, 108, 104, 105], [105, 106, 101, 102], [102, 103, 98, 99], [99, 102, 98, 101], [101, 103, 100, 102], [102, 106, 101, 105], [105, 109, 104, 108], [108, 109, 105, 106], [106, 110, 106, 109]], WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const dayNo = i => 4 + i + 2 * Math.floor(i / 5), LOW = 95, HIGH = 110, y = v => (HIGH - v) / (HIGH - LOW) * 100, plot = $('.plot', s); let l = [];
  const SETS = { day: () => DAYS.map((d, i) => ({ d, x: i % 5 ? '' : dayNo(i) + ' May', name: `${WD[i % 5]} ${dayNo(i)} May` })), week: () => [0, 5, 10].map(i => { const w = DAYS.slice(i, i + 5); return { d: [w[0][0], Math.max(...w.map(d => d[1])), Math.min(...w.map(d => d[2])), w[4][3]], x: `${dayNo(i)} to ${dayNo(i + 4)}`, name: `${dayNo(i)} to ${dayNo(i + 4)} May` }; }) };
  const go = chartRead(plot, i => { const c = l[i]; if (!c) return ''; const [o, h, w, e] = c.d, t = `${c.name}: first ${o}, highest ${h}, lowest ${w}, last ${e}. ${e > o ? 'It rose by ' + (e - o) : e < o ? 'It fell by ' + (o - e) : 'It did not change'}.`; $('.rd', s).textContent = t; return t; });
  const draw = () => { const v = $('.sw :checked', s).value, up = c => c.d[3] >= c.d[0] ? ' up' : ''; l = SETS[v](); const n = l.length - 1;
    $('.dr', s).innerHTML = [95, 100, 105, 110].map(t => `<i class="g" style="top:${y(t)}%"><b>${t}</b></i>`).join('') + l.map((c, i) => { const [o, h, w, e] = c.d, x = i / n * 100; return `<i class="w${up(c)}" style="left:${x}%;top:${y(h)}%;height:${y(w) - y(h)}%"></i><i class="b${up(c)}" style="--n:${n};left:${x}%;top:${y(Math.max(o, e))}%;height:${Math.max(1, Math.abs(y(o) - y(e)))}%"></i>${c.x ? `<span class="x${i === n ? ' z' : i && i < 10 ? ' o' : ''}" style="left:${x}%">${c.x}</span>` : ''}`; }).join('');
    const at = $('.at', s), was = at.value / at.max; at.max = n; go(Math.round(was * n)); const rose = l.filter(up).length; $('.say', s).textContent = `${rose} of ${l.length} ${v}s rose. The price went from ${l[0].d[0]} to ${l[n].d[3]}.`; };
  $('.sw', s).addEventListener('change', draw); draw(); })();
/* Slope chart: name, before, after. Labels that are too close move apart, and a thin line shows which end they belong to. */
(() => { const s = $('.s-slope'); if (!s) return;
  const SHOPS = [['Airport', 52, 71], ['Harbour', 64, 68], ['Market', 58, 49], ['Museum', 75, 83], ['Station', 47, 63], ['Park', 70, 69]], LOW = 45, HIGH = 85, GAP = 9.8;
  const y = v => (HIGH - v) / (HIGH - LOW) * 100;
  const apart = k => { const l = SHOPS.map((r, i) => ({ i, y: y(r[k]) })).sort((a, b) => a.y - b.y || a.i - b.i); for (let n = 0; n < 60; n++) l.forEach((a, j) => { const b = l[j + 1]; if (b && b.y - a.y < GAP) { const d = (GAP - b.y + a.y) / 2; a.y -= d; b.y += d; } }); return l.sort((a, b) => a.i - b.i).map(a => a.y); };
  const L = apart(1), R = apart(2);
  const draw = () => { const v = $('.sw :checked', s).value, d = r => r[2] - r[1], on = r => v === 'all' || (v === 'up' ? d(r) > 0 : d(r) < 0), order = SHOPS.map((r, i) => i).sort((a, b) => on(SHOPS[a]) - on(SHOPS[b])), c = i => on(SHOPS[i]) ? ' on' : '';
    $('.dr', s).innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="none">' + order.map(i => { const a = y(SHOPS[i][1]), b = y(SHOPS[i][2]); return `<path class="${c(i).trim()}" d="M0 ${a}L100 ${b}"/>`; }).join('') + '</svg>' + [[1, L, 'le'], [2, R, 'ri']].map(([k, to, side]) => `<svg class="${side}" viewBox="0 0 100 100" preserveAspectRatio="none">${SHOPS.map((r, i) => `<path class="ld" d="M${k === 1 ? 100 : 0} ${y(r[k])}L${k === 1 ? 0 : 100} ${to[i]}"/>`).join('')}</svg>`).join('') + order.map(i => `<i class="d${c(i)}" style="left:0;top:${y(SHOPS[i][1])}%"></i><i class="d${c(i)}" style="left:100%;top:${y(SHOPS[i][2])}%"></i>`).join('');
    $('.sp ul', s).innerHTML = SHOPS.map((r, i) => `<li class="${c(i).trim()}"><span class="l" style="top:${L[i]}%"><b class="nm" title="${r[0]}">${r[0]}</b> ${r[1]}</span> <span class="r" style="top:${R[i]}%"><i class="vh">then </i>${r[2]} (${d(r) < 0 ? '−' : '+'}${Math.abs(d(r))})</span></li>`).join('');
    const up = SHOPS.filter(r => d(r) > 0), down = SHOPS.filter(r => d(r) < 0), most = l => l.reduce((a, b) => Math.abs(d(b)) > Math.abs(d(a)) ? b : a), pts = r => `${r[0]}, from ${r[1]}% to ${r[2]}%`;
    $('.say', s).textContent = v === 'all' ? `${up.length} of ${SHOPS.length} shops got better, and ${down.length} got worse.` : v === 'up' ? `The largest gain is at ${pts(most(up))}.` : `The largest loss is at ${pts(most(down))}.`; };
  $('.sw', s).addEventListener('change', draw); draw(); })();
/* Forecast with a range. SURE holds how many standard deviations each range takes. The deviation grows with the square root of the months ahead. */
(() => { const s = $('.s-forecast'); if (!s) return;
  const MON = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '), KNOWN = [410, 430, 425, 450, 470, 465, 490, 500], NEXT = [512, 524, 536, 548], DEV = 15, SURE = { 50: [.674, '5 of 10'], 80: [1.282, '8 of 10'], 95: [1.96, '19 of 20'] };
  const LOW = 350, HIGH = 650, n = KNOWN.length - 1, end = MON.length - 1, x = i => i / end * 100, y = v => (HIGH - v) / (HIGH - LOW) * 100, line = l => 'M' + l.map(([i, v]) => `${x(i)} ${y(v)}`).join('L');
  const range = i => { const k = SURE[$('.sw :checked', s).value][0] * DEV * Math.sqrt(i - n), m = NEXT[i - n - 1]; return [Math.round(m - k), Math.round(m + k)]; };
  const go = chartRead($('.plot', s), i => { const t = i <= n ? `${MON[i]}: ${KNOWN[i]} orders, counted.` : `${MON[i]}: ${range(i).join(' to ')} orders, forecast. Middle: ${NEXT[i - n - 1]}.`; $('.rd', s).textContent = t; return t; });
  const draw = () => { const ahead = NEXT.map((_, j) => n + 1 + j), band = [[n, KNOWN[n]], ...ahead.map(i => [i, range(i)[1]]), ...ahead.map(i => [i, range(i)[0]]).reverse()];
    $('.dr', s).innerHTML = [350, 450, 550, 650].map(t => `<i class="g" style="top:${y(t)}%"><b>${t}</b></i>`).join('') + `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="ar" d="${line(band)}Z"/><path class="fu" d="${line([[n, KNOWN[n]], ...ahead.map((i, j) => [i, NEXT[j]])])}"/><path d="${line(KNOWN.map((v, i) => [i, v]))}"/></svg><i class="now" style="left:${x(n)}%"></i><span class="n" style="right:${100 - x(n)}%;margin-right:6px">Counted</span><span class="n f" style="left:${x(n)}%;margin-left:6px">Forecast</span><i class="d" style="left:${x(n)}%;top:${y(KNOWN[n])}%"></i>` + [0, 3, 7, 11].map(i => `<span class="x${i % 11 ? ' o' : ''}" style="left:${x(i)}%">${MON[i]}</span>`).join('');
    go($('.at', s).value); const [a, b] = range(end); $('.say', s).textContent = `Plan for ${a} to ${b} orders in December. If the model is right, ${SURE[$('.sw :checked', s).value][1]} such ranges hold the real number.`; };
  $('.sw', s).addEventListener('change', draw); draw(); })();
/* Two measures, one time line. The right scale can end anywhere, and that is the problem. */
(() => { const s = $('.s-twoaxes'); if (!s) return;
  const MON = 'Jan Feb Mar Apr May Jun Jul Aug'.split(' '), A = [200, 210, 205, 220, 230, 228, 240, 250], B = [4000, 4600, 5200, 5600, 6400, 7000, 7900, 8800], no = n => n.toLocaleString('en'), n = MON.length - 1, ix = (l, i) => Math.round(l[i] / l[0] * 100), top = $('.sl input', s), view = () => $('.sw :checked', s).value;
  const go = chartRead($('.plot', s), i => { const t = view() === 'index' ? `${MON[i]}: orders ${ix(A, i)}, app visits ${ix(B, i)}.` : `${MON[i]}: ${no(A[i])} orders, ${no(B[i])} app visits.`; $('.rd', s).textContent = t; return t; });
  const line = (l, y, c) => `<path class="${c}" d="M${l.map((v, i) => `${i / n * 100} ${y(v)}`).join('L')}"/>`, dot = (l, y, c) => `<i class="d ${c}" style="left:100%;top:${y(l[n])}%"></i>`, grid = (t, y, r) => `<i class="g" style="top:${y(t)}%"><b>${no(t)}</b>${r === undefined ? '' : `<b class="r">${no(r)}</b>`}</i>`;
  const draw = () => { const v = view(), end = +top.value, scale = (hi, a = 0, h = 100) => q => a + h - q / hi * h; let ya, yb, lines, say;
    if (v === 'dual') { ya = scale(300); yb = scale(end); lines = [0, 1, 2, 3].map(k => grid(k * 100, ya, k * end / 3)).join(''); const k = A.findIndex((_, i) => i && (ya(A[i]) - yb(B[i])) * (ya(A[i - 1]) - yb(B[i - 1])) <= 0);
      say = k > 0 ? `The lines cross between ${MON[k - 1]} and ${MON[k]}. That comes from the scales, not from the data.` : 'Now the lines do not meet. The data did not change, only the right scale.'; }
    else if (v === 'split') { ya = scale(300, 0, 42); yb = scale(9000, 58, 42); lines = [0, 300].map(t => grid(t, ya)).join('') + [0, 9000].map(t => grid(t, yb)).join(''); say = 'Each measure has its own chart and its own scale from zero. Nothing can cross.'; }
    else { ya = q => scale(250)(q / A[0] * 100); yb = q => scale(250)(q / B[0] * 100); lines = [0, 50, 100, 150, 200, 250].map(t => grid(t, scale(250))).join(''); say = `Since January, orders grew by ${ix(A, n) - 100}% and app visits by ${ix(B, n) - 100}%. January is 100.`; }
    $('.dr', s).innerHTML = lines + `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${line(A, ya, 'a')}${line(B, yb, 'b')}</svg>${dot(A, ya, 'a')}${dot(B, yb, 'b')}` + [0, 2, 4, 7].map(i => `<span class="x${i % 7 ? ' o' : ''}" style="left:${i / n * 100}%">${MON[i]}</span>`).join('');
    $('.sl', s).classList.toggle('off', v !== 'dual'); $('.sl output', s).textContent = no(end); $('.say', s).textContent = say; go($('.at', s).value); };
  $('.sw', s).addEventListener('change', draw); top.addEventListener('input', draw); draw(); })();
/* Chart with a table view: both come from the same list. */
(() => { const s = $('.s-charttable'); if (!s) return;
  const YEARS = [2021, 2022, 2023, 2024, 2025, 2026], LOANS = { Books: [820, 790, 760, 700, 690, 650], 'E-books': [210, 260, 330, 420, 480, 560] }, HIGH = 900, n = YEARS.length - 1, y = v => (HIGH - v) / HIGH * 100, names = Object.keys(LOANS), c = i => 'ab'[i], tb = $('.tb', s);
  $('.dr', s).innerHTML = [0, 300, 600, 900].map(t => `<i class="g" style="top:${y(t)}%"><b>${t}</b></i>`).join('') + `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${names.map((k, i) => `<path class="${c(i)}" d="M${LOANS[k].map((v, j) => `${j / n * 100} ${y(v)}`).join('L')}"/>`).join('')}</svg>` + names.map((k, i) => `<i class="d ${c(i)}" style="left:100%;top:${y(LOANS[k][n])}%"></i>`).join('') + YEARS.map((t, j) => `<span class="x${j % n ? ' o' : ''}" style="left:${j / n * 100}%">${t}</span>`).join('');
  $('thead', s).innerHTML = `<tr><th scope="col">Year</th>${names.map(k => `<th scope="col">${k}</th>`).join('')}</tr>`; $('tbody', s).innerHTML = YEARS.map((t, j) => `<tr><th scope="row">${t}</th>${names.map(k => `<td>${LOANS[k][j]}</td>`).join('')}</tr>`).join('');
  chartRead($('.plot', s), i => { const t = `${YEARS[i]}: ${names.map(k => `${k} ${LOANS[k][i]}`).join(', ')}.`; $('.rd', s).textContent = t; return t; });
  tb.addEventListener('click', () => { const on = tb.getAttribute('aria-pressed') !== 'true'; tb.setAttribute('aria-pressed', on); $('.gr', s).hidden = on; $('table', s).hidden = !on; }); })();
