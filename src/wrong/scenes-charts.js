/* The scenes of "See it go wrong" for charts, numbers and colors. The rules are in scenes.js. One page gets one scene, so each scene stays small. */
const SCENES = {
  zerobase: { on: ['Bars from zero', 'Line with its own axis'], run(st, bad, H) {
    const V = [980, 984, 991, 996], M = ['Jan', 'Feb', 'Mar', 'Apr'], y = v => 130 - (v - 970) * 4;
    st.innerHTML = `<h3>Water in the lake, in cm</h3>${bad ? `<div class="kw-cols4">${V.map((v, i) => `<div><i class="kw-b1" style="height:${v * .15}px"></i>${M[i]}</div>`).join('')}</div>` : `<svg viewBox="0 0 320 160" class="kw-ch" role="img" aria-label="A line that goes up from ${V[0]} to ${V[3]}"><path d="M40 10h280M40 130h280" stroke="var(--k-line)"/><text x="0" y="14">1000</text><text x="6" y="134">970</text><path class="kw-ln" d="M${V.map((v, i) => `${60 + i * 80} ${y(v)}`).join('L')}"/>${M.map((m, i) => `<text x="${48 + i * 80}" y="154">${m}</text>`).join('')}</svg>`}`;
    return () => { const h = bad ? H.all('.kw-b1').map(x => x.getBoundingClientRect().height) : [0, H.q('.kw-ln').getBoundingClientRect().height], d = Math.max(...h) - Math.min(...h); return `The water rose by ${V[3] - V[0]} cm. On the screen this is ${d < 10 ? d.toFixed(1) : Math.round(d)} pixels.` + (bad ? ' The bars look the same.' : ' The axis starts at 970 and says so.'); };
  } },
  piechart: { on: ['Pie chart', 'Bar chart'], run(st, bad, H) {
    const V = [['Tea', 18], ['Rice', 17], ['Oil', 16], ['Milk', 17], ['Salt', 15], ['Eggs', 17]], C = ['#8fb0c4', '#c9b29d', '#a9c3a1', '#c7a5b4', '#b3aacb', '#d9c08f'], xy = (a, r) => [80 + r * Math.sin(a * Math.PI / 50), 80 - r * Math.cos(a * Math.PI / 50)].map(n => n.toFixed(1)).join(' '); let s = 0;
    st.innerHTML = '<h3>Which one sells the least?</h3>' + (bad ? `<svg viewBox="0 0 160 160" class="kw-ch kw-pie" role="img" aria-label="Pie with ${V.length} parts of a similar size">${V.map(([n, v], i) => { const a = s; s += v; return `<path fill="${C[i]}" stroke="#fff" d="M80 80L${xy(a, 78)}A78 78 0 0 1 ${xy(s, 78)}Z"/><text fill="#151821" text-anchor="middle" x="${xy(a + v / 2, 50).replace(' ', '" y="')}">${n}</text>`; }).join('')}</svg>` : V.map(([n, v]) => `<div class="kw-hb"><span>${n}</span><i class="kw-b1" style="width:${v / 18 * 70}%"></i>${v}</div>`).join(''));
    return () => { if (bad) return `The largest and the smallest part are ${Math.round((Math.max(...V.map(v => v[1])) - Math.min(...V.map(v => v[1]))) * 3.6)} degrees apart, out of 360. The answer is Salt.`; const w = H.all('.kw-b1').map(x => x.getBoundingClientRect().width); return `The shortest bar is ${Math.round(Math.max(...w) - Math.min(...w))} pixels shorter than the longest one, and each bar has its number.`; };
  } },
  linechart: { on: ['One line chart', 'Small charts'], run(st, bad, H) {
    const T = { Pune: [20, 45, 30, 60, 35], Goa: [50, 25, 55, 20, 65], Agra: [35, 60, 15, 45, 25], Delhi: [65, 35, 50, 30, 55], Kochi: [10, 30, 65, 40, 15], Surat: [40, 15, 40, 70, 45] }, K = Object.keys(T), C = ['#3f6f8f', '#a0603a', '#4f7d45', '#97506e', '#6a5fa0', '#8a7420'];
    const line = (k, w) => `<path fill="none" stroke="${C[K.indexOf(k)]}" stroke-width="2" d="M${T[k].map((v, i) => `${i * w / 4} ${80 - v}`).join('L')}"/>`;
    st.innerHTML = '<h3>Rain, June to October</h3>' + (bad ? `<svg viewBox="0 0 320 80" class="kw-ch" role="img" aria-label="${K.length} lines in one chart">${K.map(k => line(k, 320)).join('')}</svg><p class="kw-lg">${K.map((k, i) => `<span><i style="background:${C[i]}"></i>${k}</span>`).join('')}</p>` : `<div class="kw-tri">${K.map(k => `<div>${k}<svg viewBox="0 0 100 80" class="kw-ch" role="img" aria-label="Rain in ${k}">${line(k, 100)}</svg></div>`).join('')}</div>`);
    return () => { let n = 0; K.forEach((a, i) => K.slice(i + 1).forEach(b => { for (let k = 0; k < 4; k++) if ((T[a][k] - T[b][k]) * (T[a][k + 1] - T[b][k + 1]) < 0) n++; })); return bad ? `${K.length} lines cross each other ${n} times. Try to follow the line of Kochi.` : `Each of the ${K.length} charts has one line, and nothing crosses it.`; };
  } },
  stackedbar: { on: ['Stacked bars', 'Bar chart'], run(st, bad, H) {
    const D = [['May', 30, 24, 20], ['June', 14, 27, 30], ['July', 44, 25, 10], ['August', 22, 28, 26]];
    st.innerHTML = `<h3>In which month did we sell the most bread?</h3>${D.map(d => `<div class="kw-hb"><span>${d[0]}</span>${bad ? `<i class="kw-b2" style="width:${d[1]}%"></i>` : ''}<i class="kw-b1" style="width:${d[2]}%"></i>${bad ? `<i class="kw-b2" style="width:${d[3]}%"></i>` : d[2]}</div>`).join('')}${bad ? '<p class="kw-lg">Bread is in the middle. Milk is before it, rice after it.</p>' : ''}`;
    return () => { const n = new Set(H.all('.kw-b1').map(x => Math.round(x.getBoundingClientRect().left))).size; return n > 1 ? `The ${D.length} parts for bread start at ${n} different places, so people cannot see which one is the longest. It is August.` : `The ${D.length} bars start at the same line. August is the longest.`; };
  } },
  sparkline: { on: ['Two sparklines', 'Small charts, one scale'], run(st, bad, H) {
    const T = { Tea: [100, 101, 100, 102, 103, 104], Rice: [100, 250, 180, 420, 610, 900] }, K = Object.keys(T);
    st.innerHTML = `<h3>What grew more this year?</h3>${K.map(k => { const lo = bad ? Math.min(...T[k]) : 0, hi = bad ? Math.max(...T[k]) : 900; return `<div class="kw-row"><b>${k}</b><svg viewBox="0 0 160 60" width="160" role="img" aria-label="${k} goes up"><path class="kw-ln" d="M${T[k].map((v, i) => `${2 + i * 31} ${58 - (v - lo) / (hi - lo) * 56}`).join('L')}"/></svg></div>`; }).join('')}`;
    return () => { const h = H.all('.kw-ln').map(x => Math.round(x.getBoundingClientRect().height)); return `On the screen, tea rises by ${h[0] || 'less than 1'} ${h[0] ? 'pixels' : 'pixel'} and rice by ${h[1]}.` + (bad ? ` But tea grew by ${T.Tea[5] - 100} kg, and rice by ${T.Rice[5] - 100}.` : ' Both charts use the same scale, from 0 to 900 kg.'); };
  } },
  boxplot: { on: ['Box plot', 'Histogram'], run(st, bad, H) {
    const G = { 'Clinic A': [10, 15, 20, 25, 30, 35, 40, 45, 50], 'Clinic B': [10, 20, 20, 20, 30, 40, 40, 40, 50] }, x = v => 10 + (v - 10) * 7.5, box = L => { const [a, b, c, d, e] = [0, 2, 4, 6, 8].map(i => x(L[i])); return `<path d="M${a} 14v16M${e} 14v16M${a} 22H${b}M${d} 22H${e}M${b} 8H${d}V36H${b}ZM${c} 8v28" fill="none" stroke="currentColor" stroke-width="2"/>`; };
    const dots = L => L.map((v, i) => `<circle cx="${x(v)}" cy="${34 - 13 * L.slice(0, i).filter(w => w === v).length}" r="5.5" fill="currentColor"/>`).join('');
    st.innerHTML = `<h3>Minutes that people waited</h3>${Object.entries(G).map(([k, L]) => `<p>${k}</p><svg viewBox="0 0 320 42" class="kw-ch kw-g" role="img" aria-label="${k}, 10 to 50 minutes">${bad ? box(L) : dots(L)}</svg>`).join('')}<p class="kw-ends"><span>10</span><span>30</span><span>50</span></p>`;
    return () => { const [a, b] = H.all('.kw-g').map(s => s.innerHTML); return a === b ? 'The two boxes are the same, and the clinics are not. At clinic B, most people wait 20 or 40 minutes.' : 'Each dot is one person. At clinic B, they gather at 20 and at 40 minutes.'; };
  } },
  slopechart: { on: ['Slope chart', 'Line chart'], run(st, bad, H) {
    const V = [40, 36, 8, 24, 42], M = ['Jan', 'Feb', 'Mar', 'Apr', 'May'], P = V.map((v, i) => [20 + i * 68, 100 - v * 2]), L = bad ? [P[0], P[4]] : P;
    st.innerHTML = `<h3>Guests in the hotel</h3><svg viewBox="0 0 320 130" class="kw-ch" role="img" aria-label="A line from ${V[0]} to ${V[4]}"><path class="kw-ln" d="M${L.map(p => p.join(' ')).join('L')}"/>${L.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="currentColor"/><text text-anchor="middle" x="${p[0]}" y="125">${M[P.indexOf(p)]}</text><text text-anchor="middle" x="${p[0]}" y="${p[1] - 10}">${V[P.indexOf(p)]}</text>`).join('')}</svg>`;
    return () => { const n = H.all('circle').length; return `The chart shows ${n} of the ${V.length} months.` + (n < 5 ? ` In March only ${V[2]} guests came, and the straight line says nothing about it.` : ` People see that March had only ${V[2]} guests.`); };
  } },
  twoaxes: { on: ['Two scales in one chart', 'Two charts'], run(st, bad, H) {
    const A = [20, 30, 45, 60, 80], B = [12, 13, 14, 15, 16], M = ['Jan', 'Feb', 'Mar', 'Apr', 'May']; let top = 24;
    const l = (V, hi, c) => `<path class="kw-ln${c}" d="M${V.map((v, i) => `${i * 80} ${100 - v / hi * 100}`).join('L')}"/>`, ch = (s, t) => `<svg viewBox="0 0 320 100" class="kw-ch" role="img" aria-label="${t}">${s}</svg>`;
    const draw = () => { H.q('.kw-in').innerHTML = bad ? ch(l(A, 100, '') + l(B, top, ' kw-l2'), 'Rain and guests, two lines') + `<p>Thick: rain, 0 to 100 mm. Thin: guests, 0 to ${top}.</p>` : `<p>Rain, 0 to 100 mm</p>${ch(l(A, 100, ''), 'Rain')}<p>Guests, 0 to 20</p>${ch(l(B, 20, ' kw-l2'), 'Guests')}`; };
    st.innerHTML = `<h3>Rain and guests in the hotel</h3><div class="kw-in"></div>${bad ? '<button type="button" class="kw-b">Change the scale for guests</button>' : ''}`; draw(); if (bad) H.q('button').onclick = () => { top = { 24: 30, 30: 50, 50: 24 }[top]; draw(); };
    return () => { const i = A.findIndex((a, k) => k && a / 100 > B[k] / top && A[k - 1] / 100 <= B[k - 1] / top); return bad ? `With this scale, the lines cross between ${M[i - 1]} and ${M[i]}. The scale decides it, and not the rain or the guests.` : 'Each measure has its own chart, so no crossing says something that is not true.'; };
  } },
  barchart: { on: ['Bar chart', 'Table'], run(st, bad, H) {
    const V = [['Asha', 11840], ['Ravi', 11790], ['Meera', 11865], ['Imran', 11810]], rs = n => '₹' + n.toLocaleString('en');
    st.innerHTML = `<h3>What do we pay each person?</h3>${bad ? V.map(v => `<div class="kw-hb"><span>${v[0]}</span><i class="kw-b1" style="width:${v[1] / 160}%"></i></div>`).join('') + '<p class="kw-ends"><span>₹0</span><span>₹12,000</span></p>' : `<table><thead><tr><th scope="col">Name</th><th scope="col">Pay</th></tr></thead><tbody>${V.map(v => `<tr><td>${v[0]}</td><td>${rs(v[1])}</td></tr>`).join('')}</tbody></table>`}`;
    return () => { if (!bad) return `${V.length} exact amounts are in view.`; const w = H.all('.kw-b1').map(x => x.getBoundingClientRect().width); return `The bars differ by ${(Math.max(...w) - Math.min(...w)).toFixed(1)} pixels, and 0 of the ${V.length} amounts can be read. Nobody can pay from this.`; };
  } },
  waterfall: { on: ['Waterfall chart', 'Table with a total'], run(st, bad, H) {
    const D = [['Tea', -4], ['Post', -6], ['Refund', 9], ['Bus', -8], ['Pens', -3], ['Tip', 5]], A = 2000; let at = A;
    st.innerHTML = `<h3>Small cash box</h3>${bad ? `<div class="kw-wf"><div><i class="kw-b1" style="height:${A * .07}px"></i>Start</div>${D.map(([n, v]) => { const hi = Math.max(at, at + v); at += v; return `<div><i class="kw-b1 kw-ch1" style="height:${Math.abs(v) * .07}px;margin-bottom:${(hi - Math.abs(v)) * .07}px"></i>${n}</div>`; }).join('')}<div><i class="kw-b1" style="height:${at * .07}px"></i>End</div></div>` : `<table><tbody><tr><td>Start</td><td>₹${A}</td></tr>${D.map(([n, v]) => { at += v; return `<tr><td>${n}</td><td>${v > 0 ? '+' : '&minus;'}₹${Math.abs(v)}</td></tr>`; }).join('')}<tr><th scope="row"><b>End</b></th><td><b>₹${at}</b></td></tr></tbody></table>`}`;
    return () => { if (!bad) return `${D.length} changes and the total can be read, and people can check the sum.`; const h = H.all('.kw-ch1').map(x => x.getBoundingClientRect().height); return `The ${D.length} changes are ${Math.min(...h).toFixed(1)} to ${Math.max(...h).toFixed(1)} pixels high. The two big bars take the room.`; };
  } },
  missingvalue: { on: ['The same words for all', 'A reason in each cell'], run(st, bad, H) {
    const R = [['Asha', '38 h', ''], ['Ravi', '', 'On leave'], ['Meera', '', 'Not sent yet'], ['Imran', '', 'Not paid by the hour']], no = 'No value';
    st.innerHTML = `<h3>Hours this week</h3><table><thead><tr><th scope="col">Name</th><th scope="col">Hours</th></tr></thead><tbody>${R.map(r => `<tr><td>${r[0]}</td><td class="${r[1] ? '' : 'kw-x'}">${r[1] || (bad ? no : r[2])}</td></tr>`).join('')}</tbody></table>`;
    return () => { const n = new Set(H.all('.kw-x').map(x => x.textContent)).size; return `3 people have no hours, for 3 different reasons, and the table names ${bad ? 0 : n} of them.` + (bad ? ' Nobody sees that only Meera must still send her hours.' : ' People see that Meera must still send her hours.'); };
  } },
  monochrome: { on: ['Only grey', 'Status in color'], run(st, bad, H) {
    const S = [['Pump 1', 'Runs', '#1c6b3c'], ['Pump 2', 'Runs', '#1c6b3c'], ['Pump 3', 'Too hot', '#b42318'], ['Pump 4', 'Runs', '#1c6b3c'], ['Pump 5', 'Off', '#5b6472'], ['Pump 6', 'Runs', '#1c6b3c']];
    st.innerHTML = `<h3>Pumps</h3><div class="kw-tiles">${S.map(s => `<div class="kw-pump" style="background:${bad ? '#5b6472' : s[2]}"><b>${s[0]}</b><br>${s[1]}</div>`).join('')}</div>`;
    return () => { const n = new Set(H.all('.kw-pump').map(x => getComputedStyle(x).backgroundColor)).size; return n > 1 ? `The ${S.length} boxes have ${n} colors. The one that is too hot stands out, and its words say why.` : `All ${S.length} boxes have the same grey. One pump is too hot, and people must read each box to find it.`; };
  } },
  duotone: { on: ['Two colors', 'True colors'], run(st, bad, H) {
    const C = [['Red', '#b23b32'], ['Green', '#3f7d4c'], ['Blue', '#3a5f9e']];
    st.innerHTML = `<h3>Choose a shirt</h3>${bad ? '<svg width="0" height="0" class="kw-no" aria-hidden="true"><filter id="kw-duo" color-interpolation-filters="sRGB"><feColorMatrix values=".3 .5 .2 0 0 .3 .5 .2 0 0 .3 .5 .2 0 0 0 0 0 1 0"/><feComponentTransfer><feFuncR type="table" tableValues=".16 .98"/><feFuncG type="table" tableValues=".1 .82"/><feFuncB type="table" tableValues=".35 .6"/></feComponentTransfer></filter></svg>' : ''}<div class="kw-tri">${C.map((c, i) => `<div class="kw-sh"><svg viewBox="0 0 90 80" class="kw-ch" role="img" aria-label="Shirt ${i + 1}"${bad ? ' style="filter:url(#kw-duo)"' : ''}><path fill="#e9ecef" d="M0 0h90v80H0z"/><path fill="${c[1]}" d="m32 14-22 12 8 18 8-4v30h38V40l8 4 8-18-22-12q-13 10-26 0z"/></svg>Shirt ${i + 1}</div>`).join('')}</div>`;
    return () => bad ? 'The shirts are red, green and blue. The picture shows all three in the same purple.' : 'The shirts are red, green and blue, and people can see it.';
  } }
};
module.exports = SCENES;
