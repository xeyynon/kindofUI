/* ---------- What's new: builds from git tags, newest first; a dot marks builds since your last visit ---------- */
(() => {
  const btn = $('#kh-build'), src = $('#kui-builds'); if (!btn || !src) return;
  let builds = []; try { builds = JSON.parse(src.textContent); } catch (_) { return; }
  const cur = builds[0].n, KEY = 'kui-seen-build';
  let seen = null; try { seen = parseInt(localStorage.getItem(KEY), 10); } catch (_) {}
  const mark = () => { try { localStorage.setItem(KEY, String(cur)); } catch (_) {} };
  if (!seen) { mark(); seen = cur; }            // first visit: nothing is "new" yet
  const fresh = builds.filter(b => b.n > seen).length, dot = $('.kh-new', btn);
  if (fresh) { dot.hidden = false; btn.setAttribute('aria-label', `What's new in build ${cur}, ${fresh} update${fresh > 1 ? 's' : ''} since your last visit`); }
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const day = d => new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const dlg = document.createElement('dialog'); dlg.className = 'wn'; dlg.setAttribute('aria-labelledby', 'wn-t');
  const render = since => {
    dlg.innerHTML = `<div class="wn-in"><div class="wn-head"><div><h2 id="wn-t">What's new</h2><p>Every kindofui build, newest first</p></div></div><ol class="wn-list">`
      + builds.map((b, i) => (since && i === 0 && b.n > since ? '<li class="wn-mark" aria-hidden="true">New since your last visit</li>' : '') + (since && b.n === since && i > 0 ? '<li class="wn-mark" aria-hidden="true">Earlier</li>' : '')
        + `<li class="wn-b"><h3>Build ${b.n}<span>${day(b.d)}</span></h3><p class="wn-t">${esc(b.t)}</p><ul>${b.c.map(x => `<li>${esc(x)}</li>`).join('')}</ul></li>`).join('')
      + '</ol><div class="wn-foot"><a href="https://github.com/xeyynon/kindofUI/commits/main" target="_blank" rel="noopener noreferrer">Full history on GitHub</a><form method="dialog"><button>Close</button></form></div></div>';
  };
  document.body.appendChild(dlg);
  const open = () => { render(fresh && !dlg.dataset.done ? seen : null); dlg.dataset.done = '1'; dlg.showModal(); mark(); dot.hidden = true; btn.setAttribute('aria-label', `What's new in build ${cur}`); };
  btn.addEventListener('click', open);
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  if (location.hash === '#whats-new') requestAnimationFrame(open);
  addEventListener('hashchange', () => { if (location.hash === '#whats-new' && !dlg.open) open(); });
})();

