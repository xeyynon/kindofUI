/* ---------- Break it, the button: only the open card and the pattern page have it. The first press loads the tool (src/break/break-it.js) ---------- */
/* stands under the demo, in one bar with the State menu. code() gives the html, css and js that visitors copy. Returns a switch: true puts the bar in, false takes it out */
function breakBar(stage, id, code) {
  if (/^(kinetic|genz)$/.test(id)) return () => {};   /* a moving band of words, with nothing to press, and a collage with one button. Their words run over the edges on purpose */
  const root = document.createElement('div'); root.className = 'brk'; root.innerHTML = '<div class="brk-bar"><button type="button" class="brk-open" aria-expanded="false">Break it</button></div><p class="brk-say" role="status">Put this demo under stress. The result is measured here, in your browser.</p>';
  const open = root.querySelector('button'), line = root.querySelector('p'); let tool = null, menu = null;
  const load = () => window.kuiBreakIt ? 0 : new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/patterns/break-it.js'; s.onload = ok; s.onerror = () => { s.remove(); no(); }; document.head.append(s); });
  open.addEventListener('click', async () => { if (!tool) { try { await load(); } catch (_) { root.classList.remove('brk-two'); line.textContent = 'This tool did not load. Check the network, then press the button again.'; return; } root.classList.toggle('brk-two', !!menu); tool = tool || window.kuiBreakIt(stage, id, () => { const c = code(); return { ...c, css: c.css.replace(/@media \(prefers-reduced-transparency:[^{]*\{[\s\S]*?\n\}\n?/g, '') }; }, root); } tool(open.ariaExpanded !== 'true'); });
  return on => { if (!on) { if (tool) tool(false); if (menu) stage.after(menu); root.remove(); return; }
    menu = stage.parentNode.querySelector('.state-menu'); stage.after(root); if (!menu) return; root.prepend(menu); root.classList.add('brk-two');
    /* "Long text" is in this bar, where it works together with the other stresses. The State menu keeps it in the code and in the prompt */
    const o = [...menu.querySelectorAll('option')].find(x => x.textContent === 'Long text'); if (o) o.remove(); };
}
const breakCode = st => { const [, html, css, js = ''] = /^(?:<!--.*?-->\n)+([\s\S]*?)\n\n\/\* CSS \*\/\n([\s\S]*?)(?:\n\n\/\* JS \*\/\n([\s\S]*))?$/.exec(codeFor(st)); return { html, css, js }; };
const breakOn = (a, on) => { if (!a.breaks) { if (!on) return; const st = $('.stage', a); a.breaks = breakBar(st, a.id, () => breakCode(st)); } a.breaks(on); };
