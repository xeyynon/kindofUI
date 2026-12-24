/* ---------- A demo that scrolls and holds nothing to focus: its frame takes the focus, so the arrow keys scroll it in every browser ---------- */
/* Also on the pattern pages. Only while it scrolls. Copied code does not have it. A card is measured when it comes near the screen, not when the page loads */
function rollKeys(stages) {
  const FOC = 'a[href],button,input,select,textarea,summary,[tabindex],[contenteditable=true]', mine = new WeakMap();
  const rolls = e => { const h = e.scrollHeight > e.clientHeight + 1, w = e.scrollWidth > e.clientWidth + 1; if ((!h && !w) || !e.clientWidth) return false; const c = e.ownerDocument.defaultView.getComputedStyle(e); return (h && /auto|scroll/.test(c.overflowY)) || (w && /auto|scroll/.test(c.overflowX)); };
  const holds = e => [...e.querySelectorAll(FOC)].some(x => !mine.has(x) && x.tabIndex >= 0 && !x.disabled && x.checkVisibility({ visibilityProperty: true }));
  function check(st) {
    /* the keys of a list box or a menu come from its own control */
    const all = [st, ...st.querySelectorAll('*')], on = all.filter(e => rolls(e) && (mine.has(e) || !e.matches('[tabindex="0"],input,select,textarea,[role=listbox],[role=menu]')) && !e.closest('[aria-hidden=true],[inert]') && !holds(e));
    for (const e of all) {
      if (on.includes(e)) { const add = mine.get(e) || {}; mine.set(e, add);
        if (!e.hasAttribute('role') && /^(DIV|SPAN|PRE|FIGURE)$/.test(e.tagName)) add.role = 'group';
        if (!e.hasAttribute('aria-label') && !e.hasAttribute('aria-labelledby')) add['aria-label'] = e === st ? 'Demo, scrolls' : 'Part of the demo, scrolls';
        Object.assign(add, { tabindex: '0', 'data-roll': '' }); for (const k in add) if (e.getAttribute(k) !== add[k]) e.setAttribute(k, add[k]);
      } else if (mine.has(e) && e !== e.ownerDocument.activeElement) { for (const k in mine.get(e)) e.removeAttribute(k); mine.delete(e); }
    }
  }
  const wait = new Set(), soon = st => { if (!st || wait.has(st)) return; wait.add(st); setTimeout(() => { wait.delete(st); check(st); }, 300); };
  const size = new ResizeObserver(es => es.forEach(x => soon(x.target)));
  const words = new MutationObserver(ms => ms.forEach(m => soon((m.target.closest ? m.target : m.target.parentElement).closest('.stage'))));
  const near = new IntersectionObserver(es => es.forEach(x => { if (!x.isIntersecting) return; near.unobserve(x.target); check(x.target); size.observe(x.target); words.observe(x.target, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'data-state'] }); }), { rootMargin: '200px 0px' });
  stages.forEach(st => near.observe(st));
  return check;
}
/* the "Break it" frame uses the same check */
window.kuiRolls = rollKeys($$('article.demo .stage'));
