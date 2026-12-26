/* ---------- Accessibility & motion ---------- */
on('#cb-b', 'click', e => { const b = e.currentTarget, st = b.closest('.stage'), v = st.classList.toggle('cbs'); b.setAttribute('aria-pressed', v); b.textContent = v ? 'Show normal vision' : 'Simulate deuteranopia'; });
/* the switch starts as the system of the person asks */
(() => { const box = $('#rm-c'); if (!box) return; const show = () => { box.closest('.s-rm').classList.toggle('red', box.checked); $('#rm-cap').textContent = box.checked ? 'Reduced: shapes stay still and the ticker stops.' : 'Full motion: floating shapes and a scrolling ticker.'; };
  box.addEventListener('change', show); if (matchMedia('(prefers-reduced-motion:reduce)').matches) { box.checked = true; show(); } })();
on('#ease-b', 'click', () => { const s = $('#ease'); s.classList.remove('go'); void s.offsetWidth; s.classList.add('go'); });
(() => { let mode = 'slide', at; const L = $('#pt-list'), D = $('#pt-det'); if (!L) return; const T = ['Goa', 'Munnar', 'Jaipur'], G = ['#f6d365,#fda085', '#84fab0,#8fd3f4', '#a18cd1,#fbc2eb'];
  const mb = $$('.s-pt .mode button'); mb.forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; mb.forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); }));
  const anim = (el, c) => { el.classList.remove('anim-slide', 'anim-back', 'anim-fade', 'anim-scale'); void el.offsetWidth; el.classList.add(c); };
  $$('#pt-list button').forEach(b => b.addEventListener('click', () => { const i = +b.dataset.i; $('#pt-tt').textContent = T[i]; $('#pt-img').style.background = `linear-gradient(135deg,${G[i]})`; L.hidden = true; D.hidden = false; at = b; $('#pt-tt').focus({ preventScroll: true }); anim(D, 'anim-' + mode); }));
  on('#pt-bk', 'click', () => { D.hidden = true; L.hidden = false; if (at) at.focus({ preventScroll: true }); anim(L, mode === 'slide' ? 'anim-back' : 'anim-' + mode); });
})();
/* The same save button as a div and as a button. The first three rows say what happened to your own press. Role and name are read from the code, because a page cannot hear a screen reader. */
(() => { const box = $('.s-aria'); if (!box) return;
  const both = [...box.querySelectorAll('.ic')], lists = box.querySelectorAll('dl'), say = box.querySelector('[role="status"]'); let key = '';
  const put = (i, k, v) => { lists[i].querySelector(`[data-k="${k}"]`).textContent = v; }, side = ['left', 'right'];
  const skipped = i => { put(i, 'tab', 'Goes past it'); put(i, 'enter', 'Does not get here'); };
  box.addEventListener('keydown', e => { key = e.key; }); box.addEventListener('pointerdown', () => { key = ''; });
  both.forEach((c, i) => {
    put(i, 'role', c.getAttribute('role') || (c.tagName === 'BUTTON' ? 'button' : 'none')); put(i, 'name', c.getAttribute('aria-label') || c.textContent.trim() || 'none');
    c.addEventListener('click', e => { const on = c.classList.toggle('on'), typed = !e.detail && /^(Enter| )$/.test(key); if (c.hasAttribute('aria-pressed')) c.setAttribute('aria-pressed', on);
      put(i, typed ? 'enter' : 'click', 'Works'); say.textContent = `The ${side[i]} one: ${on ? 'saved' : 'not saved'}${typed ? ', with the keyboard' : ''}.`; });
    c.addEventListener('focusin', e => { if (key !== 'Tab') return; put(i, 'tab', 'Stops here'); const from = e.relatedTarget;
      if (i && from && (from === both[0] || both[0].compareDocumentPosition(from) & Node.DOCUMENT_POSITION_PRECEDING)) { if (lists[0].querySelector('[data-k="tab"]').textContent !== 'Stops here') skipped(0); say.textContent = `The left one: ${lists[0].querySelector('[data-k="tab"]').textContent}. The right one has the focus. Now press Enter.`; } });
  });
  box.querySelector('.go').addEventListener('click', () => { say.textContent = 'Now press Tab.'; });
  /* for people with no keyboard: the page tries to put the focus on each one and looks where it is */
  box.querySelector('.probe').addEventListener('click', e => { const back = e.currentTarget; key = '';
    const took = both.map((c, i) => { c.focus({ preventScroll: true }); const yes = c.matches(':focus'); if (yes) put(i, 'tab', 'Stops here'); else skipped(i); return `${side[i]}: ${yes ? 'yes' : 'no'}`; }); back.focus({ preventScroll: true }); say.textContent = `Takes the focus? ${took.join(', ').replace('left', 'Left')}.`; });
})();
