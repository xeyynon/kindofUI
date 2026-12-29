/* The frames are made from the code boxes of the page, so they run the code that visitors copy. The width rules of a demo follow the window, and each frame is a window of its own. */
(() => {
  const get = (s, e = document) => e.querySelector(s), make = t => document.createElement(t), root = get('#k-wd'), pick = get('.k-pick', root), note = get('.k-turn', root);
  const code = n => get(`[data-k-fw="HTML"] pre[aria-label="${n}"]`)?.textContent || '';
  const fonts = [...document.querySelectorAll('link[rel=stylesheet][href*="fonts.g"]')].map(l => l.outerHTML).join('');
  const rtl = () => get('input:checked', pick).value === 'rtl';
  /* English lines keep their reading order in a right-to-left frame: each line gets a bdi around it. An arrow or a star at its ends stays outside and takes the new side.
     The marks of a q are not text and stand outside the bdi, so the style of the frame gives the q itself this order, at the right side */
  const lines = S => { for (const e of S.querySelectorAll('*')) { if (e.closest('bdi,svg,script,style') || get(':scope>bdi', e)) continue;
    const row = /flex|grid/.test(getComputedStyle(e).display), L = [[]]; for (const n of e.childNodes) if (n.tagName === 'BR' || (row && n.nodeType !== 3)) L.push([]); else L.at(-1).push(n);
    for (const r of L) { while (r.length && /^[\s←↑→↓▲▾★‹›]*$/.test(r.at(-1).textContent)) r.pop(); if (!r.some(n => n.nodeType === 3 && n.data.trim())) continue;
      const a = r[0], z = r.at(-1), at = a.nodeType === 3 ? /^[\s▲★‹]*/.exec(a.data)[0].length : 0; if (z.nodeType === 3) z.splitText(z.data.replace(/[\s→↓▾›]+$/, '').length);
      if (at) r[0] = a.splitText(at); const b = make('bdi'); b.dir = 'ltr'; r[0].before(b); b.append(...r); } } };
  const frames = [320, 768, 1280].map(w => {
    const fig = make('figure'); fig.innerHTML = `<figcaption><span><b>${w} px</b> <span></span></span><button type="button" class="k-btn" aria-pressed="false" aria-label="Full size, ${w} px" hidden>Full size</button></figcaption><div class="k-box" role="group" aria-label="Frame of ${w} px"><div></div></div>`; root.append(fig);
    const box = get('.k-box', fig), fit = box.firstChild, say = get('b+span', fig), full = get('button', fig); let f = null, high = 291;
    const size = () => { const s = Math.min(1, (fig.clientWidth - 2) / w), one = s === 1 || full.ariaPressed === 'true', now = one ? 1 : s;
      full.hidden = s === 1; say.textContent = one ? 'at full size' : `wide, shown at ${Math.round(s * 100)}%`; fit.style.cssText = `width:${w * now}px;height:${Math.ceil(high * now)}px`;
      box.tabIndex = s < 1 && one ? 0 : -1;
      if (f) f.style.cssText = `width:${w}px;height:${high}px;transform:scale(${now})`; if (rtl() && one) box.scrollLeft = w; };
    const load = () => { const g = f = make('iframe'), turned = rtl(); high = 291; g.title = `Demo at ${w} px, ${turned ? 'right to left' : 'left to right'}`;
      g.srcdoc = `<!doctype html><html lang="en" dir="${turned ? 'rtl' : 'ltr'}"><title>Demo</title>${fonts}<style>[data-roll]:focus-visible{outline:2px solid #3557e0;outline-offset:-3px}[dir=rtl] q{direction:ltr;unicode-bidi:isolate;text-align:end}bdi{text-align:-webkit-match-parent;text-align:match-parent}[dir=rtl] :is(input,textarea){unicode-bidi:plaintext;text-align:right}body{margin:0;font:400 16px/1.6 Figtree,system-ui,sans-serif}\n${code('CSS')}\n${code('CSS for each screen size')}</style><body>${code('HTML')}<script>${code('JavaScript')}<\/script></html>`;
      g.onload = () => { const d = g.contentDocument, S = get('.stage', d);
        d.onclick = e => { if (e.target.closest('a[href]')) e.preventDefault(); }; d.onsubmit = () => false;
        /* the frame grows until the whole demo shows */
        const see = () => { if (turned) lines(S); if (S.scrollHeight > S.clientHeight + 1) S.style.height = S.scrollHeight + S.offsetHeight - S.clientHeight + 'px'; if (g === f && S.offsetHeight !== high) { high = S.offsetHeight; size(); } };
        if (turned) d.querySelectorAll('[placeholder]').forEach(i => { i.placeholder += '\u200e'; }); new g.contentWindow.MutationObserver(see).observe(S, { childList: 1, subtree: 1, characterData: 1, attributes: 1 }); new g.contentWindow.ResizeObserver(() => requestAnimationFrame(see)).observe(S); see(); d.fonts.ready.then(see); window.kuiRolls?.(S); g.dataset.ready = ''; };
      fit.replaceChildren(g); size(); };
    full.onclick = () => { full.ariaPressed = full.ariaPressed !== 'true'; size(); }; new ResizeObserver(() => requestAnimationFrame(size)).observe(fig); size();
    new IntersectionObserver((es, o) => { if (es.some(x => x.isIntersecting)) { o.disconnect(); load(); } }, { rootMargin: '300px 0px' }).observe(fig);
    return () => f && load();
  });
  pick.onchange = () => { note.hidden = !rtl(); frames.forEach(again => again()); };
  /* the extra CSS stands with the HTML code, in a part that starts closed */
  const link = get('a[href="#k-wd-css"]', root); if (link) link.onclick = () => { get('[name="k-fw"][value=HTML]')?.click(); get('#k-wd-css').open = true; };
  root.hidden = false;
})();
