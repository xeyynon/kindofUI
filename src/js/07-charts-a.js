/* ---------- Charts, first group ---------- */
/* Draws a chart in "box", and again when the box gets another width. draw(width, scale) gives the HTML; scale is 1 for normal text and 2 for text at 200%.
   Each mark in it has the class "mk" and an aria-label. The mouse, a finger, or Tab and the arrow keys go to one mark, and its words come into the line "say".
   row: how many marks stand next to each other, so that Up and Down go to the next row. Returns a function that draws again, for new data. */
function chartBox(box, say, draw, row = 1) {
  const rest = say.textContent, marks = () => [...box.querySelectorAll('.mk')]; let wide = 300, scale = 1, now = 0;
  const show = m => { marks().forEach(x => x.classList.toggle('on', x === m)); say.textContent = m ? m.getAttribute('aria-label') : rest; };
  const go = (i, focus) => { const l = marks(); if (!l.length) return; now = Math.max(0, Math.min(i, l.length - 1)); l.forEach((m, k) => m.setAttribute('tabindex', k === now ? 0 : -1)); if (focus) l[now].focus({ preventScroll: true }); };
  const held = () => box.querySelector('.mk:focus');
  const paint = () => { const h = !!held(); box.innerHTML = draw(wide, scale); go(now, h); if (!h) show(null); };
  box.addEventListener('pointerover', e => show(e.target.closest('.mk') || held()));
  box.addEventListener('pointerleave', () => show(held()));
  box.addEventListener('focusin', e => { const m = e.target.closest('.mk'); if (m) { go(marks().indexOf(m)); show(m); } });
  box.addEventListener('focusout', () => show(null));
  box.addEventListener('keydown', e => {
    const to = { ArrowRight: now + 1, ArrowLeft: now - 1, ArrowDown: now + row, ArrowUp: now - row, Home: 0, End: marks().length - 1 }[e.key];
    if (to === undefined || e.ctrlKey || e.metaKey || e.altKey) return; e.preventDefault(); if (to >= 0 && to < marks().length) go(to, true);
  });
  /* the first drawing already has the right width. Later ones wait for the next frame, because a chart that changes its height inside the observer gives a warning */
  const fit = () => { const w = box.clientWidth, z = parseFloat(getComputedStyle(box).fontSize) / 12; if (!w || w === wide && z === scale) return false; wide = w; scale = z; return true; };
  fit(); paint(); new ResizeObserver(() => requestAnimationFrame(() => { if (fit()) paint(); })).observe(box); return paint;
}
/* Round numbers for an axis from zero: chartTicks(420) is 0, 100, 200, 300, 400, 500 */
function chartTicks(max, parts = 5) {
  const p = 10 ** Math.floor(Math.log10(max / parts)), step = [1, 2, 5, 10].map(k => k * p).find(x => x * parts >= max);
  return Array.from({ length: Math.ceil(max / step - 1e-9) + 1 }, (_, i) => +(i * step).toPrecision(12));
}
// bar chart: put your own rows in DATA. One number in a row draws one bar, two numbers draw a pair
(() => { const s = $('.s-chbar'); if (!s) return;
  const DATA = {
    items: { title: 'Cups sold in November', rows: [['Filter coffee', 420], ['Masala chai', 380], ['Green tea', 210], ['Cold brew', 160], ['Hot chocolate', 90]] },
    months: { title: 'Cups sold in each month', up: true, rows: [['Jun', 900], ['Jul', 940], ['Aug', 980], ['Sep', 1050], ['Oct', 1130], ['Nov', 1260]] },
    years: { title: 'Cups sold in November of two years', names: ['This year', 'Last year'], rows: [['Filter coffee', 420, 310], ['Masala chai', 380, 390], ['Green tea', 210, 150], ['Cold brew', 160, 60], ['Hot chocolate', 90, 90]] }
  };
  const box = $('.pl', s), n = v => v.toLocaleString('en'), get = () => DATA[$(':checked', s).value];
  /* the row that matters: the largest value, or the largest change between two years */
  const main = d => d.rows.reduce((a, r) => (d.names ? r[1] - r[2] > a[1] - a[2] : r[1] > a[1]) ? r : a);
  const draw = chartBox(box, $('.rd', s), (w, z) => {
    const d = get(), t = chartTicks(Math.max(...d.rows.flatMap(r => r.slice(1)))), each = d.up ? 1 : Math.ceil(32 * z / ((w - 120 * z) / (t.length - 1))), top = t[t.length - 1], best = main(d), pc = v => v / top * 100 + '%';
    const mark = (r, inner, c) => `<div class="mk${c}" role="img" aria-label="${r[0]}: ${d.names ? r.slice(1).map((v, i) => `${n(v)} ${d.names[i].toLowerCase()}`).join(', ') : n(r[1]) + ' cups'}">${inner}</div>`;
    const lines = `<div class="gr" aria-hidden="true">${t.map((v, i) => `<i style="${d.up ? 'bottom' : 'left'}:${pc(v)}">${i % each ? '' : `<b>${n(v)}</b>`}</i>`).join('')}</div>`;
    if (d.up) return `<div class="up">${lines}<div class="cs">${d.rows.map(r => mark(r, `<span class="co">${r === best ? `<b>${n(r[1])}</b>` : ''}<i class="${r === best ? 'c1' : 'c0'}" style="height:${pc(r[1])}"></i></span><span class="nm">${r[0]}</span>`, '')).join('')}</div></div>`;
    return `<div class="fl${d.names ? ' two' : ''}">${lines}${d.rows.map(r => mark(r, `<span class="nm">${r[0]}</span><span class="bs">${r.slice(1).map((v, i) => `<span class="br"><i class="${d.names ? 'c' + (i + 1) : r === best ? 'c1' : 'c0'}" style="width:${pc(v)}"></i>${r === best ? `<b>${n(v)}</b>` : ''}</span>`).join('')}</span>`, ' rw')).join('')}</div>`;
  });
  const update = () => { const d = get(), b = main(d); $('.cp', s).textContent = d.title; $('.lg', s).hidden = !d.names;
    $('.fi', s).textContent = d.names ? `${b[0]} grew most: from ${n(b[2])} to ${n(b[1])} cups.` : `${b[0]} is the highest, with ${n(b[1])} cups.`; box.setAttribute('aria-label', d.title); draw(); };
  s.addEventListener('change', update); update(); })();
// line chart: each line keeps its color when another line is off, and all lines stay on one scale
(() => { const s = $('.s-chline'); if (!s) return;
  const TIME = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const LINES = [['Central', [3100, 2950, 3200, 3350, 3400, 3600, 3900, 4100, 3700, 3500, 3450, 3300]], ['Harbour', [1200, 1300, 1500, 1750, 2000, 2300, 2600, 2900, 3000, 3150, 3300, 3450]], ['Hill', [900, 880, 920, 900, 940, 960, 1000, 980, 950, 930, 940, 920]]];
  const box = $('.pl', s), n = v => v.toLocaleString('en'), shown = () => LINES.map((l, i) => ({ name: l[0], v: l[1], c: i + 1 })).filter(l => $$('input', s)[l.c - 1].checked);
  const draw = chartBox(box, $('.rd', s), (w, z) => {
    const L = shown(), t = chartTicks(Math.max(...LINES.flatMap(l => l[1]))), top = t[t.length - 1], h = 180 + 12 * z, x0 = 40 * z, x1 = w - 52 * z, y0 = h - 20 * z, y1 = 8 * z;
    const X = i => x0 + (x1 - x0) * i / (TIME.length - 1), Y = v => y0 - (y0 - y1) * v / top, gap = X(1) - X(0), each = Math.ceil(30 * z / gap);
    /* names at the line ends: two that come too close move apart */
    const ends = L.map(l => ({ ...l, y: Y(l.v[l.v.length - 1]) })).sort((a, b) => a.y - b.y); ends.forEach((e, i) => { if (i) e.y = Math.max(e.y, ends[i - 1].y + 15 * z); });
    return `<svg viewBox="0 0 ${w} ${h}"><g aria-hidden="true">${t.map(v => `<path class="gl" d="M${x0} ${Y(v)}H${x1}"/><text x="${x0 - 6}" y="${Y(v) + 4 * z}" text-anchor="end">${n(v)}</text>`).join('')}${TIME.map((m, i) => i % each ? '' : `<text x="${X(i)}" y="${h - 3}" text-anchor="middle">${m}</text>`).join('')}
${L.map(l => `<path class="ln" style="stroke:var(--c${l.c})" d="M${l.v.map((v, i) => X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join('L')}"/>`).join('')}${ends.map(e => `<text class="nm" x="${x1 + 7}" y="${e.y + 4 * z}">${e.name}</text>`).join('')}</g>
${L.length ? TIME.map((m, i) => `<g class="mk" role="img" aria-label="${m}: ${L.map(l => `${l.name} ${n(l.v[i])}`).join(', ')}"><rect x="${X(i) - gap / 2}" y="${y1}" width="${gap}" height="${y0 - y1}" fill="transparent"/><path class="cr" d="M${X(i)} ${y1}V${y0}"/>${L.map(l => `<circle class="dt" r="5" cx="${X(i)}" cy="${Y(l.v[i])}" style="fill:var(--c${l.c})"/>`).join('')}</g>`).join('') : `<text x="${(x0 + x1) / 2}" y="${h / 2}" text-anchor="middle">No line is on</text>`}</svg>`;
  });
  const update = () => { const L = shown(), last = l => l.v[l.v.length - 1], best = L.length && L.reduce((a, l) => Math.abs(last(l) - l.v[0]) > Math.abs(last(a) - a.v[0]) ? l : a);
    $('.fi', s).textContent = best ? `${best.name} changed most: from ${n(best.v[0])} visits in ${TIME[0]} to ${n(last(best))} in ${TIME[TIME.length - 1]}.` : 'Turn on at least one library.'; draw(); };
  s.addEventListener('change', update); update(); })();
// stacked bars: the same rows as amounts, or as shares of each total
(() => { const s = $('.s-chstack'); if (!s) return;
  const PARTS = ['App', 'Website', 'Phone'], ROWS = [['Hill Road', 120, 90, 90], ['Lake View', 100, 60, 40], ['Station', 100, 200, 100], ['Market', 50, 75, 125]];
  const box = $('.pl', s), sum = r => r[1] + r[2] + r[3];
  /* whole percentages that add up to exactly 100: the largest rests go up first */
  const shares = r => { const x = r.slice(1).map(v => v / sum(r) * 100), p = x.map(Math.floor), up = x.map((v, i) => [v - p[i], i]).sort((a, b) => b[0] - a[0]); for (let k = 0, m = 100 - p.reduce((a, b) => a + b); k < m; k++) p[up[k][1]]++; return p; };
  const share = () => $(':checked', s).value === 'shares';
  const draw = chartBox(box, $('.rd', s), (w, z) => {
    const pct = share(), t = pct ? [0, 25, 50, 75, 100] : chartTicks(Math.max(...ROWS.map(sum)), 4), top = t[t.length - 1], wide = Math.max(1, w - 104 * z), each = Math.ceil(38 * z / (wide / (t.length - 1)));
    return `<div class="fl"><div class="gr" aria-hidden="true">${t.map((v, i) => `<i style="left:${v / top * 100}%">${i % each ? '' : `<b>${v}${pct ? '%' : ''}</b>`}</i>`).join('')}</div>${ROWS.map(r => { const p = shares(r);
      return `<div class="rw"><span class="nm">${r[0]}</span><span class="bs"><span class="br">${PARTS.map((name, i) => `<span class="mk" role="img" aria-label="${r[0]}, ${name.toLowerCase()}: ${r[i + 1]} orders, ${p[i]}% of ${sum(r)}" style="width:${(pct ? r[i + 1] / sum(r) * 100 : r[i + 1] / top * 100)}%"><i class="c${i + 1}">${pct && !i && p[0] / 100 * wide > 36 * z ? `<em>${p[0]}%</em>` : ''}</i></span>`).join('')}${pct ? '' : `<b>${sum(r)}</b>`}</span></span></div>`; }).join('')}</div>`;
  }, 3);
  const update = () => { const by = (f, d) => ROWS.reduce((a, r) => f(r) > f(a) ? r : a), a = by(sum), b = by(r => r[1] / sum(r));
    $('.fi', s).textContent = share() ? `The app has its largest share at ${b[0]}: ${shares(b)[0]}% of ${sum(b)} orders.` : `${a[0]} has the most orders: ${sum(a)}.`; $('.cp', s).textContent = share() ? 'How people order, share of each store' : 'How people order, number of orders'; box.setAttribute('aria-label', $('.cp', s).textContent); draw(); };
  s.addEventListener('change', update); update(); })();
// pie chart: a part of one whole. The same numbers can also be bars, to see when bars read better
(() => { const s = $('.s-chpie'); if (!s) return;
  const DATA = { big: { title: 'A monthly budget', rows: [['Rent', 50], ['Food', 25], ['Travel', 15], ['Savings', 10]] }, same: { title: 'Orders in five areas', rows: [['North', 22], ['East', 21], ['West', 20], ['South', 19], ['Center', 18]] } };
  const box = $('.pl', s), on = name => $(`[name="${name}"]:checked`, s).value, get = () => DATA[on('pie-d')], total = d => d.rows.reduce((a, r) => a + r[1], 0), clear = d => d.rows[0][1] - d.rows[1][1] >= total(d) / 10;
  const draw = chartBox(box, $('.rd', s), (w, z) => {
    const d = get(), all = total(d), p = v => Math.round(v / all * 100), mark = r => `role="img" aria-label="${r[0]}: ${p(r[1])}% of the whole"`;
    if (on('pie-v') === 'bars') { const t = chartTicks(p(d.rows[0][1])), top = t[t.length - 1]; return `<div class="fl" style="--n:5em"><div class="gr" aria-hidden="true">${t.map(v => `<i style="left:${v / top * 100}%"><b>${v}%</b></i>`).join('')}</div>${d.rows.map((r, i) => `<div class="rw mk" ${mark(r)}><span class="nm">${r[0]}</span><span class="bs"><span class="br"><i class="${i ? 'c0' : 'c1'}" style="width:${p(r[1]) / top * 100}%"></i>${i ? '' : `<b>${p(r[1])}%</b>`}</span></span></div>`).join('')}</div>`; }
    const h = 180, cx = w / 2, cy = h / 2, R = Math.min(74, w / 2 - 58 * z), at = (a, r) => [cx + r * Math.sin(a), cy - r * Math.cos(a)]; let a = 0;
    return `<svg viewBox="0 0 ${w} ${h}">${d.rows.map((r, i) => { const b = a + r[1] / all * Math.PI * 2, m = (a + b) / 2, big = b - a > Math.PI ? 1 : 0, [x, y] = at(m, R + 8), P = q => q.map(v => v.toFixed(2)).join(' '), hi = !i && clear(d), out = `<g class="mk" ${mark(r)}><path class="sl" style="fill:var(--${hi ? 'c1' : 'rest'})" d="M${cx} ${cy}L${P(at(a, R))}A${R} ${R} 0 ${big} 1 ${P(at(b, R))}Z"/><text class="${hi ? 'hi' : 'nm'}" x="${x}" y="${y + 4 * z}" text-anchor="${Math.abs(Math.sin(m)) < .2 ? 'middle' : Math.sin(m) > 0 ? 'start' : 'end'}">${r[0]}${hi ? ` ${p(r[1])}%` : ''}</text></g>`; a = b; return out; }).join('')}</svg>`;
  });
  const update = () => { const d = get(), [a, b] = d.rows, all = total(d), p = v => Math.round(v / all * 100), bars = on('pie-v') === 'bars'; $('.cp', s).textContent = d.title; box.setAttribute('aria-label', d.title);
    $('.fi', s).textContent = clear(d) ? `${a[0]} takes ${p(a[1])}% of the whole.${bars ? '' : ' The pie shows that at once.'}` : bars ? `${a[0]} is the largest: ${p(a[1])}%, and ${b[0]} has ${p(b[1])}%.` : 'Which part is the largest? The pie does not show it well. Try bars.'; draw(); };
  s.addEventListener('change', update); update(); })();
// scatter plot: each row of FLATS is one dot. r is worked out from the rows
(() => { const s = $('.s-chscat'); if (!s) return;
  const FLATS = [[30, 11, 6, 1], [36, 14, 2, 1], [42, 13, 9, 1], [48, 18, 4, 2], [54, 17, 1, 1], [58, 23, 7, 2], [64, 21, 3, 2], [70, 27, 8, 2], [76, 25, 5, 3], [82, 32, 2, 3], [90, 30, 9, 3], [96, 37, 6, 3], [104, 35, 3, 4], [114, 42, 5, 4]];   /* size in square meters, rent in thousand rupees, floor, rooms */
  const box = $('.pl', s), what = () => $(':checked', s).value === 'rent' ? 1 : 2;
  const link = k => { const m = i => FLATS.reduce((a, r) => a + r[i], 0) / FLATS.length, x = m(0), y = m(k), q = (i, a, j, b) => FLATS.reduce((t, r) => t + (r[i] - a) * (r[j] - b), 0); return q(0, x, k, y) / Math.sqrt(q(0, x, 0, x) * q(k, y, k, y)); };
  const draw = chartBox(box, $('.rd', s), (w, z) => {
    const k = what(), big = $('[type=checkbox]', s).checked, tx = chartTicks(Math.max(...FLATS.map(r => r[0])), 6), ty = chartTicks(Math.max(...FLATS.map(r => r[k]))), h = 190 + 24 * z, x0 = 24 * z, x1 = w - 10, y0 = h - 36 * z, y1 = 24 * z;
    const X = v => x0 + (x1 - x0) * v / tx[tx.length - 1], Y = v => y0 - (y0 - y1) * v / ty[ty.length - 1];
    return `<svg viewBox="0 0 ${w} ${h}"><g aria-hidden="true"><text x="0" y="${11 * z}">${k === 1 ? 'Rent, thousand rupees' : 'Floor'}</text><text x="${x1}" y="${h - 4}" text-anchor="end">Size, square meters</text>${ty.map(v => `<path class="gl" d="M${x0} ${Y(v)}H${x1}"/><text x="${x0 - 6}" y="${Y(v) + 4 * z}" text-anchor="end">${v}</text>`).join('')}${tx.map(v => `<text x="${X(v)}" y="${y0 + 15 * z}" text-anchor="middle">${v}</text>`).join('')}</g>
${FLATS.map(r => `<g class="mk" role="img" aria-label="${r[0]} square meters, ${k === 1 ? `rent ${r[1]},000 rupees` : `floor ${r[2]}`}, ${r[3]} ${r[3] > 1 ? 'rooms' : 'room'}"><circle r="12" cx="${X(r[0])}" cy="${Y(r[k])}" fill="transparent"/><circle class="dt" r="${big ? (6 * Math.sqrt(r[3])).toFixed(2) : 6}" cx="${X(r[0])}" cy="${Y(r[k])}"/></g>`).join('')}</svg>`;
  });
  const update = () => { const r = link(what()), a = Math.abs(r), name = what() === 1 ? 'rent' : 'floor'; $('.cp', s).textContent = `Size and ${name} of ${FLATS.length} flats`; box.setAttribute('aria-label', $('.cp', s).textContent);
    $('.fi', s).textContent = (a >= .7 ? `Size and ${name} go together: ${r > 0 ? 'larger flats have a higher' : 'larger flats have a lower'} ${name}.` : a >= .3 ? `Size and ${name} go together only a little.` : `Size does not tell you the ${name}.`) + ` r = ${r.toFixed(2).replace('-', '\u2212')}`; draw(); };
  s.addEventListener('change', update); update(); })();
// histogram: the slider sets how wide each bin is, and the script counts again
(() => { const s = $('.s-chhist'); if (!s) return;
  const TIMES = [11, 11, 12, 13, 14, 14, 14, 14, 15, 16, 16, 17, 17, 18, 18, 18, 18, 18, 18, 18, 19, 19, 19, 19, 19, 20, 20, 21, 22, 22, 22, 23, 23, 23, 24, 26, 26, 26, 28, 28, 29, 32, 33, 33, 33, 34, 34, 34, 35, 35, 35, 35, 36, 36, 36, 37, 37, 37, 37, 37, 37, 37, 38, 38, 39, 40, 40, 40, 40, 41, 41, 43, 43, 43, 43, 46, 46, 46, 47, 48];
  const END = 60, box = $('.pl', s), size = () => +$('input', s).value;
  const bins = () => { const w = size(), l = Array.from({ length: Math.ceil(END / w) }, (_, i) => ({ from: i * w, to: (i + 1) * w, n: 0 })); TIMES.forEach(t => l[Math.floor(t / w)].n++); return l; };
  /* a peak is higher than what stands next to it; bins of the same height count as one */
  const peaks = l => { const h = l.map(b => b.n).filter((v, i, a) => v !== a[i - 1]); return h.filter((v, i) => v > (h[i - 1] ?? 0) && v > (h[i + 1] ?? 0)).length; };
  const draw = chartBox(box, $('.rd', s), () => {
    const l = bins(), max = Math.max(...l.map(b => b.n)), t = chartTicks(max, 4), top = t[t.length - 1], all = l[l.length - 1].to;
    return `<div class="up"><div class="gr" aria-hidden="true">${t.map(v => `<i style="bottom:${v / top * 100}%"><b>${v}</b></i>`).join('')}</div><div class="bn">${l.map(b => `<span class="mk" role="img" aria-label="${b.from} to under ${b.to} minutes: ${b.n} of ${TIMES.length} orders" style="left:${b.from / all * 100}%;width:${size() / all * 100}%"><i class="${b.n === max ? 'c1' : 'c0'}" style="height:${b.n / top * 100}%"></i></span>`).join('')}</div><div class="xs" aria-hidden="true">${[0, 10, 20, 30, 40, 50, 60].map(v => `<b style="left:${v / all * 100}%">${v}</b>`).join('')}</div></div>`;
  });
  const update = () => { const l = bins(), top = Math.max(...l.map(b => b.n)), b = l.filter(x => x.n === top).map(x => `${x.from} to under ${x.to}`), k = peaks(l), t = size() + ' minutes'; $('output', s).textContent = t; $('input', s).setAttribute('aria-valuetext', t);
    $('.fi', s).textContent = `This picture has ${k} ${k > 1 ? 'peaks' : 'peak'}. ${b.length > 1 ? 'The highest bars are' : 'The highest bar is'} ${b.join(' and ')} minutes, with ${top} orders${b.length > 1 ? ' each' : ''}.`; draw(); };
  s.addEventListener('input', update); update(); })();
// sparklines: a small line next to its number, in tiles, in a table, or as plain numbers
(() => { const s = $('.s-chspark'); if (!s) return;
  const ROWS = [['Orders', [980, 940, 1010, 1050, 1020, 1090, 1130, 1100, 1160, 1210, 1190, 1240]], ['Returns', [62, 58, 60, 55, 57, 52, 49, 51, 46, 44, 45, 41]], ['Minutes to answer', [14, 15, 14, 16, 15, 17, 16, 18, 19, 18, 20, 21]]];
  const out = $('.vw', s), n = v => v.toLocaleString('en'), last = v => v[v.length - 1], change = v => { const p = Math.round((last(v) / v[0] - 1) * 100); return p ? `${p > 0 ? 'Up' : 'Down'} ${Math.abs(p)}%` : 'No change'; };
  const line = ([name, v]) => { const a = Math.min(...v), b = Math.max(...v), y = x => b === a ? 50 : 100 - (x - a) / (b - a) * 100; return `<span class="sp" role="img" aria-label="${name}, ${v.length} weeks: from ${n(v[0])} to ${n(last(v))}. Lowest ${n(a)}, highest ${n(b)}."><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${v.map((x, i) => (i / (v.length - 1) * 100).toFixed(1) + ' ' + y(x).toFixed(1)).join('L')}"/></svg><i style="left:100%;top:${y(last(v))}%"></i></span>`; };
  const VIEW = {
    tiles: () => `<ul class="ti">${ROWS.map(r => `<li><span class="nm">${r[0]}</span><b class="no">${n(last(r[1]))}</b><small>${change(r[1])}</small>${line(r)}</li>`).join('')}</ul>`,
    table: () => `<table><thead><tr><th scope="col">Measure</th><th scope="col">12 weeks</th><th scope="col" class="n">Now</th><th scope="col" class="n">Change</th></tr></thead><tbody>${ROWS.map(r => `<tr><th scope="row">${r[0]}</th><td>${line(r)}</td><td class="n">${n(last(r[1]))}</td><td class="n">${change(r[1])}</td></tr>`).join('')}</tbody></table>`,
    all: () => `<table class="all"><thead><tr><th scope="col">Week</th>${ROWS.map(r => `<th scope="col" class="n">${r[0]}</th>`).join('')}</tr></thead><tbody>${ROWS[0][1].map((_, i) => `<tr><th scope="row">${i + 1}</th>${ROWS.map(r => `<td class="n">${n(r[1][i])}</td>`).join('')}</tr>`).join('')}</tbody></table>`
  };
  const update = () => { out.innerHTML = VIEW[$(':checked', s).value](); }; s.addEventListener('change', update); update(); })();
// bullet chart: one bar and one target line for each store. The gauges show the same numbers
(() => { const s = $('.s-chbull'); if (!s) return;
  const ROWS = [['Hill Road', 72], ['Lake View', 58], ['Station', 45], ['Market', 31]], END = 100;
  const out = $('.vw', s), aim = () => +$('[type=range]', s).value, say = v => { const d = v - aim(); return d > 0 ? d + ' over' : d < 0 ? -d + ' short' : 'On target'; };
  /* a half circle: 0 is on the left, END is on the right */
  const at = (v, r) => { const a = Math.PI * (1 - v / END); return `${(60 + r * Math.cos(a)).toFixed(2)} ${(62 - r * Math.sin(a)).toFixed(2)}`; }, arc = v => `M${at(0, 48)}A48 48 0 0 1 ${at(v, 48)}`;
  const VIEW = {
    bars: () => { const a = aim(); return `<table><thead><tr><th scope="col">Store</th><th scope="col"><div class="hd"><span style="left:${a / END * 100}%;transform:translateX(-${a / END * 100}%)">Target ${a}</span></div></th><th scope="col">Sales</th></tr></thead><tbody>${ROWS.map(([name, v]) => `<tr><th scope="row">${name}</th><td><div class="tk" aria-hidden="true"><i style="width:${v / END * 100}%"></i><u style="left:${a / END * 100}%"></u></div></td><td><b>${v}</b>${say(v)}</td></tr>`).join('')}</tbody><tfoot aria-hidden="true"><tr><td></td><td><div class="ax">${[0, 25, 50, 75, 100].map(p => `<span style="left:${p}%">${p * END / 100}</span>`).join('')}</div></td><td></td></tr></tfoot></table>`; },
    gauges: () => `<ul class="ga">${ROWS.map(([name, v]) => `<li><svg viewBox="0 0 120 70" aria-hidden="true"><path d="${arc(END)}"/><path class="v" d="${arc(v)}"/><line x1="${at(aim(), 38).replace(' ', '" y1="')}" x2="${at(aim(), 59).replace(' ', '" y2="')}"/></svg><b>${v}</b><span>${name}</span><small>${say(v)}</small></li>`).join('')}</ul>`
  };
  const update = () => { const a = aim(), k = ROWS.filter(r => r[1] >= a).length, low = ROWS.reduce((x, r) => r[1] < x[1] ? r : x), bars = $(':checked', s).value === 'bars'; $('output', s).textContent = a; out.innerHTML = VIEW[bars ? 'bars' : 'gauges']();
    $('.fi', s).textContent = `${k} of ${ROWS.length} stores reached the target.${low[1] < a ? ` ${low[0]} is the furthest from it.` : ''}`; $('.rd', s).textContent = bars ? 'All bars start on one line, so you compare the stores at a glance. The dark line is the target.' : 'The same numbers. Round gauges do not start on one line, so the stores are harder to compare.'; };
  s.addEventListener('input', update); update(); })();
// heat map: a real table. The slider marks the busy hours, and the box shows every number
(() => { const s = $('.s-chheat'); if (!s) return;
  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], FIRST = 10;   /* the first column is 10:00 */
  const SEEN = [[8, 11, 19, 24, 17, 14, 18, 26, 21], [7, 12, 18, 22, 16, 13, 19, 27, 20], [9, 13, 21, 26, 18, 15, 21, 29, 23], [8, 14, 22, 27, 19, 17, 24, 33, 28], [11, 16, 27, 34, 26, 25, 36, 48, 44], [22, 34, 47, 58, 64, 61, 55, 49, 38], [18, 29, 43, 52, 56, 51, 42, 31, 19]];
  const STEPS = [15, 30, 45, 60], tb = $('tbody', s), pick = $('[type=range]', s), rd = $('.rd', s), rest = rd.textContent, hour = i => FIRST + i + ':00';
  $('thead tr', s).innerHTML = '<td></td>' + SEEN[0].map((_, i) => `<th scope="col" aria-label="${hour(i)}">${FIRST + i}</th>`).join('');
  tb.innerHTML = SEEN.map((r, d) => `<tr><th scope="row" aria-label="${DAYS[d]}">${DAYS[d].slice(0, 3)}</th>${r.map(v => `<td class="h${STEPS.filter(x => v >= x).length}"><span>${v}</span></td>`).join('')}</tr>`).join('');
  $('.lg', s).innerHTML = [0, ...STEPS].map((v, i) => `<span><i class="ky h${i}"></i>${i < STEPS.length ? `${v} to ${STEPS[i] - 1}` : v + ' or more'}</span>`).join('');
  const name = td => { const d = td.parentNode.rowIndex - 1, i = td.cellIndex - 1; return `${DAYS[d]}, ${hour(i)}: ${SEEN[d][i]} visitors`; };
  tb.addEventListener('pointerover', e => { const td = e.target.closest('td'); rd.textContent = td ? name(td) : rest; }); tb.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') rd.textContent = rest; });   /* after a tap the words stay */
  const update = () => { const all = $$('td', tb), over = all.filter(td => { const o = +td.textContent > +pick.value; td.classList.toggle('ov', o); return o; }), top = all.reduce((a, td) => +td.textContent > +a.textContent ? td : a);
    $('table', s).classList.toggle('nu', $('[type=checkbox]', s).checked); $('output', s).textContent = pick.value; $('.fi', s).textContent = `${over.length} of ${all.length} hours have more than ${pick.value} visitors. The busiest is ${name(top).replace(': ', ', with ')}.`; };
  s.addEventListener('input', update); update(); })();
// small multiples: one small chart for each store, all with the same axes. Own scales show why that matters
(() => { const s = $('.s-chmult'); if (!s) return;
  const TIME = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], STORES = [['Central', [82, 84, 83, 88, 91, 96]], ['Harbour', [60, 64, 70, 77, 81, 88]], ['Station', [45, 43, 40, 36, 33, 30]], ['Market', [25, 24, 26, 25, 27, 26]], ['Hill Road', [12, 13, 12, 14, 13, 14]], ['Airport', [8, 9, 11, 12, 14, 16]]];
  const box = $('.pl', s), view = () => $(':checked', s).value, last = r => r[1][r[1].length - 1], top = l => { const t = chartTicks(Math.max(...l), 4); return t[t.length - 1]; }, all = STORES.flatMap(r => r[1]);
  const mark = r => `<g class="mk" role="img" aria-label="${r[0]}: ${r[1].map((v, i) => `${TIME[i]} ${v}`).join(', ')}">`;
  const draw = chartBox(box, $('.rd', s), (w, z) => {
    const path = (v, X, Y) => 'M' + v.map((x, i) => X(i).toFixed(1) + ' ' + Y(x).toFixed(1)).join('L'), left = 26 * z;
    if (view() === 'one') { const h = 200, x1 = w - 66 * z, y0 = h - 20 * z, y1 = 8, t = chartTicks(Math.max(...all), 4), m = t[t.length - 1], X = i => left + (x1 - left) * i / (TIME.length - 1), Y = v => y0 - (y0 - y1) * v / m;
      const step = 24, ends = STORES.map(r => ({ r, y: Y(last(r)) })).sort((a, b) => a.y - b.y); ends.forEach((e, i) => { if (i) e.y = Math.max(e.y, ends[i - 1].y + step); }); const low = ends[ends.length - 1].y - y0; if (low > 0) for (let i = ends.length - 1, y = y0; i >= 0 && ends[i].y > y; i--, y -= step) ends[i].y = y;
      return `<svg viewBox="0 0 ${w} ${h}"><g aria-hidden="true">${t.map(v => `<path class="gl" d="M${left} ${Y(v)}H${x1}"/><text x="${left - 6}" y="${Y(v) + 4 * z}" text-anchor="end">${v}</text>`).join('')}<text x="${left}" y="${h - 3}">${TIME[0]}</text><text x="${x1}" y="${h - 3}" text-anchor="end">${TIME[TIME.length - 1]}</text></g>${ends.map(e => `${mark(e.r)}<rect x="${x1 + 4}" y="${e.y - 12}" width="${w - x1 - 4}" height="24" fill="transparent"/><path class="ln q" d="${path(e.r[1], X, Y)}"/><path class="ld" d="M${x1} ${Y(last(e.r))}L${x1 + 9} ${e.y}"/><text class="nm" x="${x1 + 12}" y="${e.y + 4 * z}">${e.r[0]}</text></g>`).join('')}</svg>`; }
    const own = view() === 'own', cols = w > 420 ? 3 : 2, gap = 14, cw = (w - left - gap * (cols - 1)) / cols, ph = cols > 2 ? 62 : 46, rh = ph + 22 * z + 8, rows = Math.ceil(STORES.length / cols), h = rows * rh + 16 * z;
    return `<svg viewBox="0 0 ${w} ${h}">${STORES.map((r, k) => { const c = k % cols, x = left + c * (cw + gap), y = Math.floor(k / cols) * rh + 18 * z, m = own ? top(r[1]) : top(all), X = i => x + (cw - 6) * i / (TIME.length - 1), Y = v => y + ph - ph * v / m, base = k + cols >= STORES.length;
      return `${mark(r)}<rect x="${x}" y="${y - 16 * z}" width="${cw}" height="${ph + 16 * z}" fill="transparent"/><text class="nm" x="${x}" y="${y - 5 * z}">${r[0]}</text>${own ? `<text x="${x + cw - 6}" y="${y - 5 * z}" text-anchor="end">0 to ${m}</text>` : ''}<path class="gl" d="M${x} ${y}H${x + cw}M${x} ${y + ph}H${x + cw}"/>${own ? '' : STORES.map(o => o === r ? '' : `<path class="bk" d="${path(o[1], X, Y)}"/>`).join('')}<path class="ln" d="${path(r[1], X, Y)}"/><circle class="dt" r="5" cx="${X(TIME.length - 1)}" cy="${Y(last(r))}"/>${!own && !c ? `<text x="${left - 6}" y="${y + 4 * z}" text-anchor="end">${m}</text><text x="${left - 6}" y="${y + ph + 4 * z}" text-anchor="end">0</text>` : ''}${base ? `<text x="${x}" y="${y + ph + 14 * z}">${TIME[0]}</text><text x="${x + cw - 6}" y="${y + ph + 14 * z}" text-anchor="end">${TIME[TIME.length - 1]}</text>` : ''}</g>`; }).join('')}</svg>`;
  });
  const update = () => { const by = f => STORES.reduce((a, r) => f(r) > f(a) ? r : a), g = by(r => last(r) - r[1][0]), a = by(last), b = by(r => -Math.max(...r[1]));
    $('.fi', s).textContent = { same: `${g[0]} gained most: from ${g[1][0]} to ${last(g)} orders a day.`, own: `Now ${b[0]} looks as large as ${a[0]}. But it sells ${last(b)} a day, not ${last(a)}.`, one: `${STORES.length} lines in one chart. Point at a name to find its line.` }[view()]; draw(); };
  s.addEventListener('change', update); update(); })();
