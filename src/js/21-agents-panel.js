/* ---------- For AI agents: a short explanation for people, with the files agents read ---------- */
(() => {
  const SITE = 'https://kindofui.suryapratik.dev';
  let n = 0; try { n = JSON.parse($('#kui-builds').textContent) && $$('article.demo').length; } catch (_) { n = $$('article.demo').length; }
  const EX = `Read ${SITE}/llms.txt. Then build my checkout page with the error summary and double-submit protection patterns from kindofui.`;
  const FILES = [['/llms.txt', `Start here: an index of all ${n} patterns with links`], ['/patterns.json', 'The whole library as data: facts, prompts and code for every pattern, plus the decision guides and the UX audit'], ['/p/delayspin.md', 'One Markdown page per pattern (any card id works), with its prompt and code'], ['/p/decisions.md', 'Every "Which should I use?" guide as questions and answers'], ['/p/ux-audit.md', 'The UX audit checklist, each check linked to its pattern'], ['/p/names.md', 'Names of interface parts, also those that have no demo here. Use it when you do not know the name of a part']];
  const dlg = document.createElement('dialog'); dlg.className = 'agd'; dlg.setAttribute('aria-labelledby', 'ag-t');
  dlg.innerHTML = `<h2 id="ag-t">Use kindofui from an AI agent</h2><p>Give these files to Claude, Cursor or any other AI agent. The agent can find patterns, follow the decision guides and review an interface against the audit. It uses the same facts, prompts and code that you see on this page.</p>`
    + `<h3>Try this prompt</h3><div class="ag-ex"><code>${EX}</code><button type="button" class="ag-copy">Copy</button></div>`
    + `<h3>Connect your agent with one address</h3><p>This is an MCP server. You download nothing. The agent can search, get the code of a pattern, compare two patterns and read the guides. For your own code, it can ask which keys a control needs. We do not store the words that it sends.</p><div class="ag-ex"><code>${SITE}/mcp</code><button type="button" class="ag-copy">Copy</button></div>`
    + `<div class="ag-steps ag-ways"><p><b>Claude Code:</b> type <code>claude mcp add --transport http kindofui ${SITE}/mcp</code></p><p><b>claude.ai:</b> open Settings, then Connectors. Add a custom connector with the address.</p><p><b>Any other agent:</b> add the address as a remote MCP server (Streamable HTTP).</p></div>`
    + '<h3>Install the kindofui skill</h3><ol class="ag-steps"><li><a href="/kindofui-skill.zip" download>Download kindofui-skill.zip</a> (SKILL.md tells an agent when and how to use these files. kindofui.cjs finds patterns, gives key rules and checks keys).</li>'
    + '<li><b>Claude Code:</b> unzip it into your skills folder, so that the file is at <code>~/.claude/skills/kindofui/SKILL.md</code>. Then start a new session.</li>'
    + '<li><b>claude.ai:</b> upload the zip in your Skills settings. Code execution must be on.</li>'
    + '<li><b>Any other agent:</b> give it <a href="/skills/kindofui/SKILL.md" target="_blank" rel="noopener">SKILL.md</a> as instructions. Or give it /llms.txt.</li></ol>'
    + '<h3>Check the keys of your own page</h3><p>The skill has one file for the terminal. It opens your page in Chrome or Edge, presses the keys, and compares the result with the W3C guide. It also walks the page with Tab and lists controls out of reach, controls with no visible focus, and parts that Tab cannot leave. It needs Node 20 or newer and no packages. Your page stays on your computer. Open a terminal in the folder of the skill:</p>'
    + '<div class="ag-ex"><code>node scripts/kindofui.cjs check path/to/page.html</code></div>'
    + '<p class="ag-mcp">The same file is also a local MCP server. It has the key test, which the online one does not have. Give the agent this command, with the full path of the file:</p><div class="ag-ex"><code>node scripts/kindofui.cjs mcp</code></div>'
    + `<h3>The files</h3><ul>${FILES.map(([f, d]) => `<li><a href="${f}" target="_blank" rel="noopener">${f}</a><span>${d}</span></li>`).join('')}</ul>`
    + '<form method="dialog" class="ag-foot"><button>Close</button></form>';
  document.body.appendChild(dlg);
  const open = e => { if (e) e.preventDefault(); if (!dlg.open) dlg.showModal(); };
  [$('#kf-agents')].forEach(b => b && b.addEventListener('click', open));
  // the header menu: Copy for AI, Show, Download .md. The Markdown is the same index agents read (llms.txt); if that file
  // cannot be reached (offline, opened from disk) the same kind of index is built from the cards on the page.
  const btn = $('#kh-agents'), menu = $('#kh-agmenu'), items = $$('[data-ag]', menu); let md = null;
  const fromPage = () => { const secs = {}; $$('article.demo').forEach(a => { const s = secOf(a), h = $('h2', s).textContent; (secs[h] = secs[h] || []).push(`- [${$('h3', a).firstChild.textContent.trim()}](${SITE}/p/${a.id}.md)`); });
    return `# kindofui\n\n> ${$$('article.demo').length} live UI and UX patterns. Each pattern has when to use it, when it hurts, a ready AI prompt and copyable code.\n\n` + Object.entries(secs).map(([h, l]) => `## ${h}\n\n${l.join('\n')}\n`).join('\n'); };
  const load = () => md ? Promise.resolve(md) : fetch('/llms.txt').then(r => r.ok ? r.text() : Promise.reject()).catch(fromPage).then(t => (md = t));
  const isOpen = () => menu.classList.contains('open');
  const close = (focus = true) => { menu.classList.remove('open'); btn.parentElement.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); if (focus) btn.focus(); };
  addEventListener('resize', () => { if (menu.classList.contains('open')) place(); });
  const RAIL = 19;   // the tree line's x inside the card (1px border + 18px)
  const place = () => { const wrap = btn.parentElement, w = wrap.getBoundingClientRect(), c = $('svg', btn).getBoundingClientRect(), x = Math.round(c.left + c.width / 2 - w.left);
    wrap.style.setProperty('--ag-x', x + 'px'); const left = Math.min(x - RAIL, innerWidth - 16 - 290 - w.left); menu.style.setProperty('--ag-left', left + 'px');
    const kids = $('.kh-agkids', menu), last = kids.lastElementChild; kids.style.setProperty('--ag-tail', (kids.clientHeight - last.offsetTop - 19) + 'px'); };
  const openMenu = () => { place(); menu.classList.add('open'); btn.parentElement.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); load(); };
  btn.addEventListener('click', () => (isOpen() ? close(false) : openMenu()));
  btn.addEventListener('keydown', e => { if (e.key === 'ArrowDown' && isOpen()) { e.preventDefault(); items[0].focus(); } });
  menu.addEventListener('keydown', e => { const i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[Math.min(i + 1, items.length - 1)].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); i <= 0 ? btn.focus() : items[i - 1].focus(); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { e.preventDefault(); close(); } });
  document.addEventListener('click', e => { if (isOpen() && !e.target.closest('.kh-ag')) close(false); });
  btn.parentElement.addEventListener('focusout', e => { if (isOpen() && e.relatedTarget && !btn.parentElement.contains(e.relatedTarget)) close(false); });
  const flash = (it, text) => { const b = $('b', it), was = b.dataset.t || (b.dataset.t = b.textContent); b.textContent = text; announce(text); setTimeout(() => { b.textContent = was; }, 1400); };
  menu.addEventListener('click', e => { const it = e.target.closest('[data-ag]'); if (!it) return;
    const k = it.dataset.ag;
    if (k === 'show') { close(true); open(); return; }
    load().then(t => {
      if (k === 'copy') { try { navigator.clipboard.writeText(t).then(() => { flash(it, 'Copied'); setTimeout(() => close(), 1100); }, () => flash(it, 'Copy failed. Use Download.')); } catch (_) { flash(it, 'Copy failed. Use Download.'); } }
      if (k === 'skill') { const a = document.createElement('a'); a.href = '/kindofui-skill.zip'; a.download = 'kindofui-skill.zip'; document.body.appendChild(a); a.click(); a.remove(); flash(it, 'Downloaded'); setTimeout(() => close(), 1100); return; }
      if (k === 'download') { const u = URL.createObjectURL(new Blob([t], { type: 'text/markdown' })), a = document.createElement('a'); a.href = u; a.download = 'kindofui.md'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 1000); flash(it, 'Downloaded'); setTimeout(() => close(), 1100); }
    });
  });
  $$('.ag-copy', dlg).forEach(c => c.addEventListener('click', e => { const b = e.currentTarget, text = b.previousElementSibling.textContent, done = t => { b.textContent = t; setTimeout(() => { b.textContent = 'Copy'; }, 1500); };
    try { navigator.clipboard.writeText(text).then(() => done('Copied'), () => done('Copy failed')); } catch (_) { done('Copy failed'); } }));
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
})();

