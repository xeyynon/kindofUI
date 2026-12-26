/* ---------- Share links, Saved list, URL state and keyboard shortcuts ---------- */
(() => {
  const cards = $$('article.demo'), byId = id => cards.find(a => a.id === id);
  const live = document.createElement('span'); live.className = 'kh-sr'; live.setAttribute('aria-live', 'polite'); document.body.appendChild(live);
  const say = t => { live.textContent = ''; setTimeout(() => { live.textContent = t; }, 30); };
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const linkFor = id => /^http/.test(location.protocol) ? location.origin + '/patterns/' + id : location.href.split('#')[0] + '#' + id;   // each pattern has its own page (scripts/pattern-pages.cjs)
  const copyText = (t, ok, fail) => { try { navigator.clipboard.writeText(t).then(ok, fail); } catch (_) { fail(); } };
  const flash = (b, text, back) => { b.lastChild.textContent = text; clearTimeout(b._t); b._t = setTimeout(() => { b.lastChild.textContent = back(); }, 1500); };
  const ICON_LINK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 9.5a3 3 0 0 0 4.2 0l2.3-2.3a3 3 0 0 0-4.2-4.2l-.9.9"/><path d="M9.5 6.5a3 3 0 0 0-4.2 0L3 8.8a3 3 0 0 0 4.2 4.2l.9-.9"/></svg>';
  const ICON_SAVE = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M4 2.5h8v11l-4-3-4 3z"/></svg>';

  /* Saved: kept in this browser only. If storage is blocked it still works until the tab closes. */
  const KEY = 'kui-saved';
  let saved = new Set();
  try { const raw = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(raw)) raw.forEach(id => { if (byId(id)) saved.add(id); }); } catch (_) {}
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify([...saved])); } catch (_) {} };
  const savedN = $('#saved-n');
  const syncCount = () => { savedN.textContent = saved.size; };

  /* Card actions: Code and prompt (already there), Save, Copy link */
  cards.forEach(a => {
    const code = $('.codebtn', a); if (!code) return;
    const row = document.createElement('div'); row.className = 'cardact'; code.before(row); row.appendChild(code);
    const name = $('h3', a).firstChild.textContent.trim();
    const sv = document.createElement('button'); sv.type = 'button'; sv.className = 'actbtn savebtn'; sv.innerHTML = ICON_SAVE + '<span></span>';
    const syncSave = () => { const on = saved.has(a.id); sv.setAttribute('aria-pressed', on); sv.lastChild.textContent = on ? 'Saved' : 'Save'; sv.setAttribute('aria-label', (on ? 'Saved: ' : 'Save ') + name); };
    sv.addEventListener('click', () => { if (saved.has(a.id)) saved.delete(a.id); else saved.add(a.id); store(); syncSave(); syncCount(); say(saved.has(a.id) ? name + ' saved' : name + ' removed from Saved'); if (filt === 'saved') { const vis = cards.filter(c => !c.hidden), i = vis.indexOf(a); applyFilter(); const nx = vis.slice(i + 1).concat(vis.slice(0, i).reverse()).find(c => !c.hidden); (nx ? $('.savebtn', nx) : qi).focus(); } });
    const lk = document.createElement('button'); lk.type = 'button'; lk.className = 'actbtn linkbtn'; lk.innerHTML = ICON_LINK + '<span>Copy link</span>'; lk.setAttribute('aria-label', 'Copy link to ' + name);
    lk.addEventListener('click', () => copyText(linkFor(a.id), () => { flash(lk, 'Link copied', () => 'Copy link'); say('Link copied'); }, () => { flash(lk, 'Copy failed', () => 'Copy link'); history.replaceState(null, '', '#' + a.id); say('Could not copy. The link is now in the address bar.'); }));
    row.append(sv, lk); a._sync = syncSave; syncSave();
  });
  syncCount();

  /* Land on a card from a #id link. content-visibility guesses heights for cards far away, so settle the scroll a second time once they render. */
  const land = (a, smooth) => {
    if (!a) return;
    if (CAT) { if (smooth) { const b = $('.kx-hit', a); b.scrollIntoView({ block: 'nearest' }); b.focus({ preventScroll: true }); } else openCard(a); return; }
    if (a.hidden) { filt = 'all'; qi.value = ''; $$('nav.index button').forEach(x => { x.classList.toggle('on', x.dataset.f === 'all'); x.setAttribute('aria-pressed', x.dataset.f === 'all'); }); applyFilter(); writeURL(true); }
    if (!a.hasAttribute('tabindex')) a.setAttribute('tabindex', '-1');
    const go = b => a.scrollIntoView({ block: 'start', behavior: b && !calm.matches ? 'smooth' : 'auto' });
    go(smooth); a.focus({ preventScroll: true });
    if (!smooth) [120, 450].forEach(t => setTimeout(() => go(false), t));
  };
  if (!CAT) addEventListener('hashchange', () => land(byId(location.hash.slice(1)), false));

  /* Search, section and Compare in the URL, so a view can be shared or reloaded. replaceState keeps the Back button clean. */
  const CMP_DEF = 'pricing~neu~nb';
  const cmpState = () => {
    const scr = ($('#cmp-tabs button[aria-pressed="true"]') || {}).dataset; const a = $('#cmp-a'), b = $('#cmp-b'); if (!scr || !a || !b) return {};
    const mix = side => $$('.cmpp')[side].querySelectorAll('.cmpmix select'); const m = side => [...mix(side)].filter(s => s.value).map(s => s.dataset.g + s.value).join('.');
    return { cmp: [scr.scr, a.value, b.value].join('~'), ma: m(0), mb: m(1), sa: ($('#cmp-ta') || {}).value, sb: ($('#cmp-tb') || {}).value };
  };
  const writeURL = keepHash => {
    const p = new URLSearchParams(), v = qi.value.trim(); if (v) p.set('q', v); if (filt !== 'all') p.set('s', filt);
    const c = cmpState(); if (c.cmp && c.cmp !== CMP_DEF) p.set('cmp', c.cmp); if (c.ma) p.set('ma', c.ma); if (c.mb) p.set('mb', c.mb); if (c.sa) p.set('sa', c.sa); if (c.sb) p.set('sb', c.sb);
    const tl = $('#tools-tabs button[aria-pressed="true"]'); if (tl && tl.dataset.tool !== 'finder') p.set('tool', tl.dataset.tool);
    const at = $('#tools')._at; if (at && p.get('tool') === 'which') Object.entries(at()).forEach(([k, v]) => { if (v) p.set(k, v); });   /* the open guide, its replies and the choice in its demo: 25-guide-demos.js */
    const qs = p.toString(); history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + (keepHash ? location.hash : ''));
  };
  const setSel = (el, v) => { if (el && [...el.options].some(o => o.value === v) && el.value !== v) { el.value = v; el.dispatchEvent(new Event('change')); } };
  const readURL = () => {
    const p = new URLSearchParams(location.search);
    const view = location.hash === '#compare' || ['cmp', 'ma', 'mb', 'sa', 'sb'].some(k => p.has(k)) ? 'compare' : location.hash === '#tools' || p.has('tool') ? 'tools' : null;
    const s = p.get('s') || (CAT ? view : null); const btn = s && $(`nav.index button[data-f="${CSS.escape(s)}"]`);
    if (btn) { filt = s; $$('nav.index button').forEach(x => { x.classList.toggle('on', x === btn); x.setAttribute('aria-pressed', x === btn); }); }
    const q = p.get('q'); if (q) qi.value = q.slice(0, 200);
    const c = (p.get('cmp') || '').split('~');
    ['sa', 'sb'].forEach((k, i) => { const v = p.get(k); if (v) setSel($('#cmp-t' + 'ab'[i]), v); });
    if (c.length === 3) { const t = $(`#cmp-tabs button[data-scr="${CSS.escape(c[0])}"]`); if (t) t.click(); setSel($('#cmp-a'), c[1]); setSel($('#cmp-b'), c[2]); }
    ['ma', 'mb'].forEach((k, i) => (p.get(k) || '').split('.').forEach(x => { const g = x.charAt(0), sel = $$('.cmpp')[i] && $$('.cmpp')[i].querySelector(`.cmpmix select[data-g="${CSS.escape(g)}"]`); if (sel && x.length > 1) { setSel(sel, x.slice(1)); sel.closest('details').open = true; } }));
    const tool = p.get('tool'); if (tool && $(`#tools-tabs button[data-tool="${CSS.escape(tool)}"]`)) { $('#tools')._show(tool); if (!location.hash) [0, 120, 450].forEach(t => setTimeout(() => $('#tools').scrollIntoView({ block: 'start' }), t)); }
    applyFilter();
  };
  readURL();
  qi.addEventListener('input', () => writeURL(false));
  $$('nav.index button').forEach(b => b.addEventListener('click', () => writeURL(false)));
  const tt = $('#tools-tabs'); if (tt) tt.addEventListener('click', () => writeURL(true));
  if ($('#tools')) $('#tools')._save = () => writeURL(true);
  const cmp = $('#compare'); if (cmp) { cmp.addEventListener('change', () => writeURL(true)); $('#cmp-tabs').addEventListener('click', () => writeURL(true)); }
  if (location.hash.length > 1) { const a = byId(location.hash.slice(1)); if (a) requestAnimationFrame(() => land(a, false)); }

  /* Keyboard shortcuts. Single keys can be switched off (WCAG 2.1.4) and never fire while typing or inside a demo. */
  const KK = 'kui-keys';
  let keysOn = true; try { keysOn = localStorage.getItem(KK) !== 'off'; } catch (_) {}
  const dlg = document.createElement('dialog'); dlg.className = 'kbdhelp'; dlg.setAttribute('aria-labelledby', 'kbd-t');
  const KEYS = [['j', 'Next card'], ['k', 'Previous card'], ['s', 'Save or unsave the card'], ['l', 'Copy link to the card'], ['o', CAT ? 'Open the pattern, then its code and prompt' : 'Open or close code and prompt'], ['/', 'Search'], ['?', 'Show this list']];
  dlg.innerHTML = '<h2 id="kbd-t">Keyboard shortcuts</h2><table><tbody>' + KEYS.map(k => `<tr><td><kbd>${k[0]}</kbd></td><td>${k[1]}</td></tr>`).join('') + '<tr><td><kbd>' + (/mac|iphone|ipad/i.test((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '') ? '⌘ K' : 'Ctrl K') + '</kbd></td><td>Search (always on)</td></tr></tbody></table>'
    + '<div class="kbdrow"><span id="kbd-sw-l">Single-key shortcuts</span><button type="button" class="kbdsw" role="switch" aria-labelledby="kbd-sw-l"></button></div><p class="kbdnote">Disable these shortcuts if they conflict with a screen reader or voice control. This browser keeps your choice.</p><form method="dialog"><button class="kbdclose">Close</button></form>';
  document.body.appendChild(dlg);
  const sw = $('.kbdsw', dlg); const syncSw = () => sw.setAttribute('aria-checked', keysOn);
  sw.addEventListener('click', () => { keysOn = !keysOn; try { localStorage.setItem(KK, keysOn ? 'on' : 'off'); } catch (_) {} syncSw(); say(keysOn ? 'Single-key shortcuts on' : 'Single-key shortcuts off'); }); syncSw();
  const help = () => { if (!dlg.open) dlg.showModal(); };
  const kb = $('#kh-keys'); if (kb) kb.addEventListener('click', help);
  const visible = () => cards.filter(a => !a.hidden && !a.closest('section').hidden).sort((x, y) => x.offsetTop - y.offsetTop || x.offsetLeft - y.offsetLeft);
  const current = () => { const f = document.activeElement && document.activeElement.closest && document.activeElement.closest('article.demo'); if (f && !f.hidden) return f;
    const v = visible(); let best = null, bd = Infinity; v.forEach(a => { const d = Math.abs(a.getBoundingClientRect().top - 130); if (d < bd) { bd = d; best = a; } }); return best; };
  addEventListener('keydown', e => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || dlg.open || !keysOn) return; const inCard = CAT && e.target.closest && e.target.closest('dialog.kx-detail');
    const t = e.target; if (t.closest && (t.closest('input,textarea,select,[contenteditable="true"],.stage,.cmpst,.cmpmix,dialog:not(.kx-detail),#tools,.kh-agtree'))) return;
    const k = e.key; if (!['j', 'k', 's', 'l', 'o', '/', '?'].includes(k)) return;
    e.preventDefault();
    if (k === '?') return help();
    if (inCard && (k === 'j' || k === 'k')) return stepCard(k === 'j' ? 1 : -1);
    if (k === '/') { if (inCard) closeCard(); qi.focus(); qi.select(); return; }
    const c = inCard ? $('article.demo', inCard) : current(); if (!c) return;
    if (k === 'j' || k === 'k') { const v = visible(), i = v.indexOf(c), top = c.getBoundingClientRect().top; let n;
      if (k === 'j') n = top > 140 && document.activeElement !== c ? c : v[i + 1]; else n = top < 120 && document.activeElement !== c ? c : v[i - 1];
      if (n) { land(n, true); say($('h3', n).firstChild.textContent.trim()); } return; }
    if (k === 's') return $('.savebtn', c).click();
    if (k === 'l') return $('.linkbtn', c).click();
    if (k === 'o' && CAT && !inCard) return openCard(c);
    if (k === 'o') { const b = $('.codebtn', c); b.click(); return; }
  });

  /* Saved tab: only saved cards (search still narrows them), with an honest empty state */
  const noresT = $('#nores-t'), NORES = noresT.textContent, allB = $('#nores-all');
  allB.addEventListener('click', () => { filt = 'all'; $$('nav.index button').forEach(x => { x.classList.toggle('on', x.dataset.f === 'all'); x.setAttribute('aria-pressed', x.dataset.f === 'all'); }); applyFilter(); writeURL(); qi.focus(); });
  const base = applyFilter;
  applyFilter = function () {
    base(); allB.hidden = true; $('#nores-clear').hidden = false;
    if (filt !== 'saved') { noresT.textContent = NORES; const v = qi.value.trim();
      if (v && filt !== 'all' && !nores.hidden) { const n = findCards(v).rank.size;
        if (n) { const b = $(`nav.index button[data-f="${filt}"]`), name = b ? b.firstChild.textContent.trim() : 'this section';
          noresT.textContent = `Nothing in ${name} matches "${v}". ${n} card${n > 1 ? 's' : ''} in other sections ${n > 1 ? 'do' : 'does'}.`; allB.hidden = false; } }
      return; }
    const v = qi.value.trim(), f = v ? findCards(v, a => saved.has(a.id)) : null; let n = 0;
    secs.forEach(s => { if (s.id === 'compare' || s.id === 'tools') { s.hidden = true; return; } let m = 0;
      $$('article.demo', s).forEach(a => { const ok = saved.has(a.id) && (!f || f.rank.has(a)); a.hidden = !ok; a.style.order = f && ok ? String(f.rank.get(a)) : ''; if (ok) m++; }); s.hidden = m === 0; n += m; });
    res.textContent = n + ' saved'; nores.hidden = n > 0; syncSearchUi(v, n); sayFound(f, paintFound(v, f));
    $('#nores-clear').hidden = !v;
    noresT.textContent = saved.size ? 'No saved cards match that search.' : 'Nothing saved yet. Press Save on any card to keep it here. Saved cards stay in this browser.';
  };
  applyFilter();
})();

