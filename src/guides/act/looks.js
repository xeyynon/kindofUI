/* The same three controls in four looks: a field, a button and a switch, drawn in the look of the card. Two guides use them, neo-brutalism or brutalism and iOS or Material Design,
   because there the controls themselves are the difference. The other guides about looks have controls of their own: src/guides/own/looks.js. */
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
  material: '.lk { --bg: #fdf7ff; --ink: #1d1b20; --line: #79747e; --fill: #6750a4; --ring: #6750a4; font-family: Roboto, system-ui, sans-serif; }\n.lk input { --r: 4px; }\n.lk .go { --r: 20px; padding: 6px 22px; box-shadow: 0 1px 2px rgba(0,0,0,.3), 0 1px 3px 1px rgba(0,0,0,.15); transition: box-shadow .15s; }\n.lk .go:hover { box-shadow: 0 1px 2px rgba(0,0,0,.3), 0 2px 6px 2px rgba(0,0,0,.15); }\n.lk .go:active { background: #4f378b; box-shadow: none; }',
  neobrutal: '.lk { --bg: #ffe066; --ink: #000; --line: #000; --fill: #ff6b9d; --on: #000; --ring: #000; --r: 8px; --field: #fff; font-family: "Figtree", system-ui, sans-serif; }\n.lk label { font-weight: 700; }\n.lk input, .lk .go { border: 3px solid #000; }\n.lk .go { font-weight: 800; box-shadow: 4px 4px 0 #000; transition: transform .1s, box-shadow .1s; }\n.lk .go:hover { background: #ff8fb4; }\n.lk .go:active { transform: translate(4px,4px); box-shadow: 0 0 0 #000; }\n.lk .sw i { border-width: 3px; }\n.lk .sw[aria-checked="true"] i { border-color: #000; }',
  brutal: '.lk { --ink: #000; --line: #000; --r: 0; --fill: #ddd; --on: #000; --ring: #00e; border-top: 1px solid #000; font-family: "Times New Roman", Times, serif; }\n.lk .go { border: 2px outset #999; font-weight: 400; }\n.lk .go:active { border-style: inset; }\n.lk .sw i { border: 1px solid #000; border-radius: 0; }\n.lk .sw i::before { border-radius: 0; }\n.lk .sw[aria-checked="true"] i { background: #000; border-color: #000; }\n.lk .sw[aria-checked="true"] i::before { background: #fff; }',
  ios: '.lk { --bg: #f2f2f7; --ink: #000; --line: #c6c6c8; --fill: #0064d2; --ring: #0064d2; --r: 10px; --field: #fff; font-family: -apple-system, system-ui, sans-serif; }\n.lk .go { padding: 6px 20px; }\n.lk .go:active { opacity: .85; }\n.lk .sw i { width: 48px; height: 28px; border: 0; border-radius: 14px; background: #8e8e93; padding: 0 2px; }\n.lk .sw i::before { width: 24px; height: 24px; background: #fff; }\n.lk .sw[aria-checked="true"] i { background: #248a3d; }\n.lk .sw[aria-checked="true"] i::before { background: #fff; }',
};
module.exports = Object.fromEntries(Object.entries(LOOKS).map(([id, css]) => [id, { only: 'The field, the button and the switch under the picture are', html: h => h + HTML, css: BASE + css, js: JS }]));
