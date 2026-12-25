/* The bar of buttons and the line under it, which the guides add to a demo: src/guides/act/parts.js and src/guides/own/looks.js use it. */
const BAR = `
.bar3, .bar3 * { box-sizing: border-box; }
.bar3 { padding: 12px 16px 14px; border-top: 1px solid #dfe3ea; background: #fff; color: #1f2430; font: 13px/1.45 system-ui, sans-serif; display: grid; gap: 8px; }
.bar3 div { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.bar3 b { font-weight: 600; margin-right: 4px; }
.bar3 button { min-height: 36px; padding: 6px 12px; border: 1px solid #767d8a; border-radius: 6px; background: #fff; color: #1f2430; font: inherit; cursor: pointer; }
.bar3 button:hover { background: #f3f4f7; }
.bar3 button[aria-pressed="true"] { background: #1f2430; border-color: #1f2430; color: #fff; }
.bar3 button:focus-visible { outline: 2px solid #3557e0; outline-offset: 2px; }
.bar3 p { margin: 0; min-height: 38px; }
`;
const bar = (title, names, say, group = true) => `
<div class="bar3"><div role="group" aria-label="${title}"><b>${title}</b>${names.map((n, i) => `<button type="button"${group ? ` aria-pressed="${group !== 'none' && !i}"` : ''}>${n}</button>`).join('')}</div><p role="status">${say}</p></div>`;
/* bs: the buttons, say: the line under them, one(b): marks one button as the active one, keys(e, name): for a part that scrolls */
const USE = `
(() => {
  const all = s => [...document.querySelectorAll(s)], bs = all('.bar3 button'), say = document.querySelector('.bar3 p'), one = b => bs.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  // a part that scrolls on a phone also scrolls with the arrow keys
  const keys = (e, name) => { if (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1) { e.tabIndex = 0; e.setAttribute('role', 'region'); e.setAttribute('aria-label', name); } };`;
module.exports = { BAR, bar, USE };
