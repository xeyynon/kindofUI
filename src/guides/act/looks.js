/* The same three controls for every visual style: a field, a button and a switch, drawn in the look of the card. A guide about two looks shows both, so that people can press the same thing in each of them. */
const HTML = `
<form class="lk" novalidate>
  <div class="f"><label for="lk-n">Your name</label><input id="lk-n" autocomplete="off" aria-describedby="lk-s"></div>
  <button type="submit" class="go">Save</button>
  <button type="button" class="sw" role="switch" aria-checked="false"><i></i>Reminders</button>
  <p id="lk-s" role="status">Nothing is saved yet.</p>
</form>`;
/* the shape of the three controls. Each look sets the colors and the rest */
const BASE = `
.lk, .lk * { box-sizing: border-box; }
.lk { --bg: #fff; --ink: #1f2430; --line: #767d8a; --fill: #1f2430; --on: #fff; --r: 6px; --ring: #3557e0; margin: 0; padding: 16px; display: flex; flex-wrap: wrap; align-items: end; gap: 12px; background: var(--bg); color: var(--ink); font: 14px/1.4 system-ui, sans-serif; }
.lk .f { flex: 1 1 150px; min-width: 0; display: grid; gap: 4px; }
.lk label { font-size: 13px; }
.lk input { width: 100%; min-height: 40px; padding: 6px 10px; border: 1px solid var(--line); border-radius: var(--r); background: var(--field, var(--bg)); color: var(--ink); font: inherit; }
.lk button { min-height: 40px; padding: 6px 14px; border: 0; border-radius: var(--r); background: var(--fill); color: var(--on); font: inherit; font-weight: 600; cursor: pointer; }
.lk .sw { display: inline-flex; align-items: center; gap: 8px; padding: 6px 2px; background: none; color: var(--ink); font-weight: 400; box-shadow: none; }
.lk .sw i { width: 40px; height: 24px; flex: none; border: 2px solid var(--ink); border-radius: 12px; display: flex; align-items: center; padding: 0 3px; }
.lk .sw i::before { content: ""; width: 14px; height: 14px; border-radius: 50%; background: var(--ink); }
.lk .sw[aria-checked="true"] i { justify-content: flex-end; background: var(--fill); border-color: var(--fill); }
.lk .sw[aria-checked="true"] i::before { background: var(--on); }
.lk :focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }
.lk p { flex-basis: 100%; margin: 0; font-size: 13px; }
`;
const JS = `
(() => {
  const form = document.querySelector('.lk'), field = document.querySelector('#lk-n'), say = document.querySelector('#lk-s'), sw = document.querySelector('.lk .sw'), stage = document.querySelector('.stage');
  const on = () => sw.getAttribute('aria-checked') === 'true';
  form.addEventListener('submit', e => { e.preventDefault(); const n = field.value.trim();
    if (!n) { field.setAttribute('aria-invalid', 'true'); say.textContent = 'Type a name first.'; field.focus(); return; }
    field.removeAttribute('aria-invalid'); say.textContent = 'Saved for ' + n + '. Reminders are ' + (on() ? 'on.' : 'off.'); });
  sw.addEventListener('click', () => { sw.setAttribute('aria-checked', String(!on())); say.textContent = 'Reminders are ' + (on() ? 'on.' : 'off.'); });
  // the buttons and links in the picture above belong to an example page
  stage.addEventListener('click', e => { const b = e.target.closest('button:not([data-toggle]):not([role=switch]), a'); if (b) say.textContent = 'This is a part of the picture. Press the controls here.'; });
})();`;
const LOOKS = {
  flat: '.lk { --bg: #263238; --ink: #fff; --line: #fff; --fill: #fb8c00; --on: #151821; --r: 0; --ring: #fff; --field: #37474f; }\n.lk input { border-width: 0 0 2px; }\n.lk .go:hover { background: #ffa726; }\n.lk .go:active { background: #ffcc80; }',
  material: '.lk { --bg: #fdf7ff; --ink: #1d1b20; --line: #79747e; --fill: #6750a4; --ring: #6750a4; font-family: Roboto, system-ui, sans-serif; }\n.lk input { --r: 4px; }\n.lk .go { --r: 20px; padding: 6px 22px; box-shadow: 0 1px 2px rgba(0,0,0,.3), 0 1px 3px 1px rgba(0,0,0,.15); transition: box-shadow .15s; }\n.lk .go:hover { box-shadow: 0 1px 2px rgba(0,0,0,.3), 0 2px 6px 2px rgba(0,0,0,.15); }\n.lk .go:active { background: #4f378b; box-shadow: none; }',
  minimal: '.lk { --ink: #111; --fill: #111; --ring: #111; --r: 0; padding: 16px 34px; font-family: "Figtree", system-ui, sans-serif; }\n.lk input { border-width: 0 0 1px; padding-left: 0; }\n.lk .go { background: none; color: #111; text-decoration: underline; text-underline-offset: 4px; font-weight: 500; }\n.lk .go:hover { text-decoration-thickness: 2px; }\n.lk .go:active { background: #eee; }',
  glass: '.lk { --bg: #191d3a; --ink: #fff; --line: rgba(255,255,255,.6); --fill: rgba(255,255,255,.22); --ring: #fff; --r: 12px; --field: rgba(255,255,255,.12); }\n.lk input, .lk .go { border: 1px solid var(--line); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); }\n.lk .go:hover { background: rgba(255,255,255,.3); }\n.lk .go:active { background: rgba(255,255,255,.12); }',
  liquidglass: '.lk { --bg: #4a1d86; --ink: #fff; --line: rgba(255,255,255,.55); --fill: rgba(255,255,255,.16); --ring: #fff; --r: 20px; --field: rgba(255,255,255,.08); }\n.lk input { padding: 6px 16px; }\n.lk input, .lk .go { box-shadow: inset 1.5px 1.5px 0 rgba(255,255,255,.7), inset -1px -1px 0 rgba(255,255,255,.3); }\n.lk .go { padding: 6px 22px; transition: transform .15s; }\n.lk .go:hover { background: rgba(255,255,255,.26); }\n.lk .go:active { transform: scale(1.08); }',
  neobrutal: '.lk { --bg: #ffe066; --ink: #000; --line: #000; --fill: #ff6b9d; --on: #000; --ring: #000; --r: 8px; --field: #fff; font-family: "Figtree", system-ui, sans-serif; }\n.lk label { font-weight: 700; }\n.lk input, .lk .go { border: 3px solid #000; }\n.lk .go { font-weight: 800; box-shadow: 4px 4px 0 #000; transition: transform .1s, box-shadow .1s; }\n.lk .go:hover { background: #ff8fb4; }\n.lk .go:active { transform: translate(4px,4px); box-shadow: 0 0 0 #000; }\n.lk .sw i { border-width: 3px; }\n.lk .sw[aria-checked="true"] i { border-color: #000; }',
  brutal: '.lk { --ink: #000; --line: #000; --r: 0; --fill: #ddd; --on: #000; --ring: #00e; border-top: 1px solid #000; font-family: "Times New Roman", Times, serif; }\n.lk .go { border: 2px outset #999; font-weight: 400; }\n.lk .go:active { border-style: inset; }\n.lk .sw i { border: 1px solid #000; border-radius: 0; }\n.lk .sw i::before { border-radius: 0; }\n.lk .sw[aria-checked="true"] i { background: #000; border-color: #000; }\n.lk .sw[aria-checked="true"] i::before { background: #fff; }',
  neu: '.lk { --bg: #e2e7ee; --ink: #4a5363; --r: 12px; --fill: #e2e7ee; --on: #4a5363; --ring: #1a62d3; }\n.lk input { border: 0; box-shadow: inset 4px 4px 8px #c3c9d3, inset -4px -4px 8px #fff; }\n.lk .go { padding: 6px 20px; box-shadow: 5px 5px 10px #c3c9d3, -5px -5px 10px #fff; }\n.lk .go:active { box-shadow: inset 4px 4px 8px #c3c9d3, inset -4px -4px 8px #fff; color: #1a56bd; }\n.lk .sw i { border-color: transparent; box-shadow: inset 3px 3px 6px #c3c9d3, inset -3px -3px 6px #fff; }\n.lk .sw[aria-checked="true"] i { background: none; border-color: transparent; }\n.lk .sw[aria-checked="true"] i::before { background: #1a62d3; }',
  clay: '.lk { --bg: #efe4ff; --ink: #3b2a5c; --fill: #6f42c1; --ring: #3b2a5c; --r: 20px; --field: #fff; font-family: "Figtree", system-ui, sans-serif; }\n.lk input { border: 0; padding: 6px 16px; box-shadow: inset 4px 4px 10px rgba(120,80,180,.35), inset -3px -3px 8px #fff; }\n.lk .go { padding: 6px 24px; box-shadow: 6px 8px 14px rgba(138,99,210,.4), inset -4px -4px 8px rgba(40,10,90,.35), inset 4px 4px 8px rgba(255,255,255,.35); }\n.lk .go:active { box-shadow: 2px 3px 6px rgba(138,99,210,.4), inset 4px 4px 8px rgba(40,10,90,.45); }',
  neon: '.lk { --bg: #08000f; --ink: #fff; --line: #00f0ff; --fill: #ff2bd6; --on: #08000f; --ring: #00f0ff; --r: 4px; font-family: "JetBrains Mono", ui-monospace, monospace; }\n.lk input { box-shadow: 0 0 8px #00f0ff; }\n.lk .go { background: transparent; color: #ff7ae9; border: 2px solid #ff2bd6; box-shadow: 0 0 12px #ff2bd6, inset 0 0 10px #ff2bd6; }\n.lk .go:hover { color: #fff; }\n.lk .go:active { background: #ff2bd6; color: #08000f; }',
  vaporwave: '.lk { --bg: #1a0933; --ink: #fffb96; --line: #01cdfe; --fill: #ff71ce; --on: #1a0933; --ring: #fff; --r: 0; font: 18px/1.3 "VT323", monospace; }\n.lk label, .lk p { font-size: 17px; }\n.lk .go { border: 2px solid; border-color: #ffd6f1 #9c2f78 #9c2f78 #ffd6f1; font-weight: 400; }\n.lk .go:active { border-color: #9c2f78 #ffd6f1 #ffd6f1 #9c2f78; }\n.lk .sw i { border-radius: 0; }\n.lk .sw i::before { border-radius: 0; }',
  skeuo: '.lk { --bg: #5b3a1e; --ink: #fff4dc; --line: #2c1a0b; --fill: #d9c9a8; --on: #2c1a0b; --ring: #fff; --field: #fff8dc; }\n.lk input { color: #2c1a0b; box-shadow: inset 0 2px 5px rgba(0,0,0,.45); }\n.lk .go { background: linear-gradient(#fbf3df,#c9b489); border: 1px solid #2c1a0b; box-shadow: inset 0 1px 0 #fff, 0 2px 4px rgba(0,0,0,.5); text-shadow: 0 1px 0 rgba(255,255,255,.6); }\n.lk .go:active { background: linear-gradient(#b9a375,#e2d3ae); box-shadow: inset 0 2px 5px rgba(0,0,0,.5); }\n.lk .sw i { border: 1px solid #2c1a0b; background: linear-gradient(#777,#aaa); box-shadow: inset 0 2px 4px rgba(0,0,0,.6); }\n.lk .sw i::before { width: 18px; height: 18px; background: radial-gradient(circle at 35% 30%,#fff,#bbb); box-shadow: 0 1px 3px rgba(0,0,0,.6); }\n.lk .sw[aria-checked="true"] i { background: linear-gradient(#2e7d32,#66bb6a); border-color: #2c1a0b; }\n.lk .sw[aria-checked="true"] i::before { background: radial-gradient(circle at 35% 30%,#fff,#bbb); }',
  ios: '.lk { --bg: #f2f2f7; --ink: #000; --line: #c6c6c8; --fill: #0064d2; --ring: #0064d2; --r: 10px; --field: #fff; font-family: -apple-system, system-ui, sans-serif; }\n.lk .go { padding: 6px 20px; }\n.lk .go:active { opacity: .85; }\n.lk .sw i { width: 48px; height: 28px; border: 0; border-radius: 14px; background: #8e8e93; padding: 0 2px; }\n.lk .sw i::before { width: 24px; height: 24px; background: #fff; }\n.lk .sw[aria-checked="true"] i { background: #248a3d; }\n.lk .sw[aria-checked="true"] i::before { background: #fff; }',
};
module.exports = Object.fromEntries(Object.entries(LOOKS).map(([id, css]) => [id, { only: 'The field, the button and the switch under the picture are', html: h => h + HTML, css: BASE + css, js: JS }]));
