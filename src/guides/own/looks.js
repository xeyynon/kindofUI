/* Seven guides about two looks: a control for each side that shows the difference that this guide is about. scripts/guide-pages.cjs takes it in place of src/guides/act/.
   The key is the two cards of the guide, in the order of src/guides/6-visual-styles.js. Each side has the same parts as in src/guides/act/parts.js. */
const { BAR, bar, USE } = require('./bar.js');
/* two or three buttons. Each one sets data-own on the demo, and the line says what changed */
const pick = (stage, title, names, lines, css, more = '', html = h => h) => ({ only: `The buttons under "${title}" are`, html: h => html(h) + bar(title, names, lines[0]), css: BAR + css, js: USE + `
  const st = document.querySelector('${stage}'), lines = ${JSON.stringify(lines)};${more}
  bs.forEach((b, i) => b.addEventListener('click', () => { one(b); if (i) st.dataset.own = i; else delete st.dataset.own; say.textContent = lines[i]; }));
})();` });
/* puts a part at the end of the stage */
const last = part => h => { const i = h.lastIndexOf('</div>'); return h.slice(0, i) + part + h.slice(i); };
const put = (find, part) => h => { if (!h.includes(find)) throw new Error('src/guides/own: the card no longer holds ' + find); return h.replace(find, find + part); };

/* a ball that people move behind the glass */
const SLIDE = BAR + `
.bar3 label { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; font-weight: 600; }
.bar3 input { flex: 1 1 150px; min-width: 0; min-height: 28px; margin: 0; accent-color: #1f2430; }
.bar3 input:focus-visible { outline: 2px solid #3557e0; outline-offset: 2px; }
.ball3 { position: absolute; left: 0; top: 0; width: 72px; height: 72px; margin: -36px 0 0 -36px; border-radius: 50%; background: repeating-linear-gradient(90deg, #14104a 0 8px, #ffe14d 8px 16px); }
`;
/* at both ends of the slider the ball is outside the glass, on a phone too */
const slide = (say, start) => `
<div class="bar3"><label>Move the ball<input type="range" min="0" max="100" value="${start}"></label><p role="status">${say}</p></div>`;
const MOVE = (stage, panel, near, far) => USE + `
  const st = document.querySelector('${stage}'), panel = st.querySelector('${panel}'), range = document.querySelector('.bar3 input'), text = ${JSON.stringify([near, far])};
  const move = () => { const p = panel.getBoundingClientRect(), s = st.getBoundingClientRect(), x = -20 + (s.width + 40) * range.value / 100, y = p.top - s.top + st.scrollTop + p.height / 2;
    all('.ball3').forEach(b => { b.style.left = x + 'px'; b.style.top = y + 'px'; }); lens(p, s);
    const under = x + 36 > p.left - s.left && x - 36 < p.right - s.left, t = text[under ? 0 : 1]; if (say.textContent !== t) say.textContent = t; };
`;

module.exports = {
  'glass liquidglass': {
    glass: { only: 'The ball and its slider are', html: h => put('<span class="orb o2"></span>', '<i class="ball3"></i>')(h) + slide('Where the glass covers the ball, its stripes turn into soft color. No sharp line runs through the words.', 40), css: SLIDE,
      js: MOVE('.s-glass', '.card', 'Where the glass covers the ball, its stripes turn into soft color. No sharp line runs through the words.', 'The ball is not behind the glass now. Here it has sharp stripes.') + `
  const lens = () => {}, p = panel.getBoundingClientRect(), s = st.getBoundingClientRect();
  range.value = Math.round((p.right - s.left + 20) / (s.width + 40) * 100); /* the ball starts half behind the glass */
  range.addEventListener('input', move); new ResizeObserver(move).observe(st); move();
})();` },
    /* the bend: the glass holds an enlarged copy of what is behind it, so the stripes jump at its edge in every browser */
    liquidglass: { only: 'The ball, its slider and the bend in the glass are', html: h => put('<div class="gl np">', '<span class="lens3" aria-hidden="true"><span class="s-lg"><i class="ball3"></i></span></span>')(put('<div class="stage s-lg">', '<i class="ball3"></i>')(h)) + slide('The stripes stay sharp and get wider in the glass. The words on them are harder to read.', 40), css: SLIDE + `
.s-lg .np > * { position: relative; }
.s-lg .np > .lens3 { position: absolute; inset: 1px; border-radius: inherit; overflow: hidden; }
.lens3 > .s-lg { position: absolute; display: block; padding: 0; }
.s-lg .np::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; box-shadow: inset 1.5px 1.5px 0 rgba(255,255,255,.8), inset -1px -1px 0 rgba(255,255,255,.4), inset 0 0 14px rgba(255,255,255,.35); }
`, js: MOVE('.stage', '.np', 'The stripes stay sharp and get wider in the glass. The words on them are harder to read.', 'The ball is not behind the glass now. Here the stripes have their normal width.') + `
  const copy = document.querySelector('.lens3 > .s-lg'), lens = (p, s) => { const x = p.left - s.left + 1, y = p.top - s.top + st.scrollTop + 1; Object.assign(copy.style, { width: s.width + 'px', height: st.clientHeight + 'px', left: -x + 'px', top: -y + 'px', transformOrigin: (x + p.width / 2) + 'px ' + (y + p.height / 2) + 'px', transform: 'scale(1.35)' }); };
  range.addEventListener('input', move); new ResizeObserver(move).observe(st); move();
})();` }
  },
  'neu clay': {
    neu: pick('.s-neu', 'Shadows', ['On', 'Off'], ['The shadows push the buttons out of the page.', 'Without the shadows, the buttons are gone. Only the words are left.'], `
.s-neu[data-own] * { box-shadow: none !important; }
`),
    clay: pick('.s-clay', 'Shadows', ['On', 'Off'], ['The shadows make the cards look puffy.', 'Without the shadows, the cards are flat, but you still see them. They have a color of their own.'], `
.s-clay[data-own] * { box-shadow: none !important; }
`)
  },
  'flat material': {
    flat: pick('.s-flat', 'Menu', ['Closed', 'Open'], ['All the tiles lie on one level.', 'The menu has no shadow. It looks like one more tile, not like a part on top.'], `
.s-flat ul { position: absolute; left: 25%; top: 20%; width: 42%; margin: 0; padding: 6px 0; list-style: none; background: #37474f; font-size: 13px; }
.s-flat:not([data-own]) ul { display: none; }
.s-flat li { padding: 8px 14px; }
`, '', last('<ul><li>Pin to start</li><li>Make larger</li><li>Remove</li></ul>')),
    material: pick('.s-mat', 'Menu', ['Closed', 'Open'], ['The cards lie a little above the page. The round button lies higher.', 'The large shadow says that the menu lies on top of all the rest.'], `
.s-mat ul { position: absolute; left: 25%; top: 20%; width: 42%; min-width: 130px; margin: 0; padding: 8px 0; list-style: none; border-radius: 4px; background: #f3edf7; font-size: 13px; box-shadow: 0 8px 10px 1px rgba(0,0,0,.2), 0 3px 14px 2px rgba(0,0,0,.16), 0 5px 5px -3px rgba(0,0,0,.24); }
.s-mat:not([data-own]) ul { display: none; }
.s-mat li { padding: 8px 14px; }
`, '', last('<ul><li>Mark as read</li><li>Move to a folder</li><li>Delete</li></ul>'))
  },
  'flat minimal': {
    flat: pick('.s-flat', 'Look', ['Flat', 'With depth'], ['Seven tiles, each in one solid color.', 'There are still seven tiles. Only shadows, gradients and round corners came back.'], `
.s-flat[data-own] > div { border-radius: 8px; background-image: linear-gradient(transparent, rgba(0,0,0,.16)); box-shadow: 0 4px 8px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.5); }
`),
    minimal: pick('.s-min', 'Look', ['Minimal', 'With extras'], ['Four things: a name, a title, one line and one link.', 'Now there are eleven things, and all of them are flat. The link that starts the work is harder to find.'], `
.s-min[data-own] { padding-block: 14px; gap: 9px; }
.s-min:not([data-own]) :is(.tools3, .foot3) { display: none; }
.s-min .tools3, .s-min .foot3 { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 0; list-style: none; font-size: 12px; }
.s-min .tools3 li { padding: 3px 9px; background: #e8eefc; color: #1c3f94; }
.s-min .foot3 { justify-content: space-between; color: #5f5f5f; }
`, '', h => last('<ul class="foot3"><li>128 words</li><li>Tip: try a template</li></ul>')(put('<div class="stage s-min">', '<ul class="tools3"><li>Bold</li><li>List</li><li>Share</li><li>Export</li><li>Print</li></ul>')(h)))
  },
  'neon vaporwave': {
    neon: pick('.s-neon', 'Glow', ['On', 'Off'], ['The letters look like light tubes in the dark.', 'Without the glow, the city at night is only pale words and thin lines.'], `
.s-neon[data-own] :is(h4, button) { text-shadow: none; box-shadow: none; }
`),
    vaporwave: pick('.s-vap', 'Glow', ['Off', 'On'], ['Soft color and a hard edge behind the letters, as on an old tape.', 'With a glow on black, it is no longer calm and starts to look like synthwave.'], `
.s-vap[data-own] h4 { text-shadow: 0 0 6px #ff2bd6, 0 0 18px #ff2bd6, 0 0 34px #ff2bd6; }
.s-vap[data-own] .sky { background: linear-gradient(#08000f, #2b0a4d 70%, #7a1b7c); }
.s-vap[data-own] .sun { filter: drop-shadow(0 0 16px #ff71ce); }
`)
  },
  'skeuo flat': {
    skeuo: pick('.s-skeu', 'New part', ['None', 'Search'], ['It looks like a real pad, so people know how to use it.', 'A paper pad has no search. You must invent how it looks in leather.'], `
.s-skeu .find3 { padding: 6px 10px; background: #4e2913; }
.s-skeu .find3 span { display: block; padding: 4px 12px; border-radius: 12px; background: #fff8e4; box-shadow: inset 0 2px 4px rgba(0,0,0,.55); color: #5b4630; font: 13px Georgia, serif; }
.s-skeu:not([data-own]) .find3 { display: none; }
.s-skeu[data-own] .paper { min-height: 108px; }
`, '', put('<div class="lea">Notes</div>', '<div class="find3"><span>Search notes</span></div>')),
    flat: pick('.s-flat', 'New part', ['None', 'Search'], ['Seven tiles. The words and the colors say what they do.', 'One more tile in a free color. The rules stay the same.'], `
.s-flat:not([data-own]) > .find3 { display: none; }
.s-flat[data-own] > :nth-last-child(2) { grid-column: span 1; }
`, '', last('<div class="find3" style="background:#5d4037"><i>⌕</i><span>Search</span></div>'))
  },
  'glass neu': {
    glass: pick('.s-glass', 'Behind it', ['Strong colors', 'One plain color'], ['The colors shine through, so the panel looks like glass.', 'There is nothing to shine through. The glass is only a grey box.'], `
.s-glass[data-own] { background: #30344a; }
.s-glass[data-own] .orb { display: none; }
`),
    neu: pick('.s-neu', 'Behind it', ['One plain color', 'Strong colors'], ['The buttons have the color of the page, and the shadows give them a shape.', 'The shadows no longer match the page. They look like white and grey smudges around the buttons.'], `
.s-neu[data-own] { background: radial-gradient(circle at 18% 28%, #ff9ec8 0, transparent 40%), radial-gradient(circle at 82% 18%, #9db1ff 0, transparent 45%), radial-gradient(circle at 62% 88%, #ffdc8a 0, transparent 40%), #c5b8e8; }
.s-neu[data-own] .nb { background: none; }
.s-neu[data-own] :is(.nb, .knob, .knob div) { color: #2c3340; }
`)
  }
};
