/* ---------- States: what a demo shows when its data is late, missing, wrong or not allowed ---------- */
const CARD_STATES = {};
/* stateMenu puts a State menu under a demo. A card has one row for each state:
   [what must stay, what the person can do, text on the screen, its button, more]
   area: the part that the data fills. bone: one grey row, times: how many. at: the box that gets the line when the data stays.
   more: type = words for an empty field, long = longer texts, run = extra steps that return their undo, after = the answer to a request,
   act = what the button does, end = what happens when the load is done. */
function stateMenu(st, card) {
  const make = (tag, name, html) => { const x = document.createElement(tag); x.className = name; x.innerHTML = html; return x; };
  const safe = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])), names = Object.keys(card).filter(k => /^[A-Z]/.test(k));
  const bar = make('div', 'state-menu', `<label>State<select>${['Normal', ...names].map(n => `<option>${n}</option>`).join('')}</select></label><p role="status"></p>`);
  const sel = bar.querySelector('select'), line = bar.querySelector('p'); let undo = [], timer = 0, btn = null;
  const put = (f, v) => { f.value = v; f.dispatchEvent(new Event('input', { bubbles: true })); };
  /* longer words in place of the short ones, also after the demo draws its rows again */
  const swap = map => { const w = document.createTreeWalker(st, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const t = n.nodeValue.trim(); if (Object.hasOwn(map, t)) n.nodeValue = n.nodeValue.replace(t, () => map[t]); } };
  /* a state can make the demo longer than its frame: with nothing to focus in it, the frame itself takes the focus, so the arrow keys scroll it */
  let own = false; const reach = () => { const need = st.scrollHeight > st.clientHeight + 1 && ![...st.querySelectorAll('a[href],button,input,select,textarea,[tabindex="0"]')].some(x => x.checkVisibility()); if (need === own) return; own = need;
    if (need) { st.tabIndex = 0; st.setAttribute('role', 'group'); st.setAttribute('aria-label', 'Demo'); } else ['tabindex', 'role', 'aria-label'].forEach(a => st.removeAttribute(a)); };
  /* done is true when the person or the load ended the state, and false when the menu did */
  function show(name, done) {
    const kept = st.contains(document.activeElement); clearTimeout(timer); btn = null; undo.splice(0).reverse().forEach(f => f(done)); st.dataset.state = sel.value = name; queueMicrotask(reach);
    if (name === 'Normal') { line.textContent = (card.note || '') + (done ? 'Done. The demo is back to Normal.' : 'Pick a state to see what the demo does then.'); if (done && kept && !st.contains(document.activeElement)) { st.tabIndex = -1; st.focus({ preventScroll: true }); } return; }
    const [stay, next, text = '', act, more] = card[name], o = { ...card, ...more }, keep = /^(Partial|Long|Offline)/.test(name) && !(more && more.area), wait = /^(Loading|Slow)/.test(name);
    line.innerHTML = `<b>Must stay:</b> ${stay}. <b>The person can:</b> ${next}.`;
    const f = o.type && st.querySelector(o.type[0]);
    if (f && (!f.value.trim() || (name === 'Empty' && f.value === f.defaultValue))) { const was = f.value, v = o.type[1]; put(f, v); undo.push(end => { if (!end && f.value === v) put(f, was); }); }
    if (o.run) undo.push(o.run(st) || (() => {}));
    if (o.long && name === 'Long text') { swap(o.long); const seen = new MutationObserver(() => swap(o.long)); seen.observe(st, { childList: true, subtree: true }); undo.push(() => { seen.disconnect(); swap(Object.fromEntries(Object.entries(o.long).map(x => x.reverse()))); }); }
    const off = keep || !o.area ? [] : [...st.querySelectorAll(o.area)], last = off[off.length - 1], table = last && last.tagName === 'TBODY';
    off.forEach(x => x.classList.add('state-off')); undo.push(() => off.forEach(x => x.classList.remove('state-off')));
    const say = text && `<p>${text.replace('{words}', () => safe(f.value.trim()))}</p>${act ? `<button type="button">${act}</button>` : ''}`, bones = wait && last && o.bone ? `<${table ? 'tr' : 'div'} class="state-bones" aria-hidden="true">${o.bone}</${table ? 'tr' : 'div'}>`.repeat(o.times - (text ? 1 : 0)) : '';
    if (say || bones) { const box = make(table ? 'tbody' : 'div', last ? 'state-box' : 'state-line', bones + (table && say ? `<tr><td colspan="9">${say}</td></tr>` : say)); if (last) last.after(box); else (o.at ? st.querySelector(o.at) : st).append(box); undo.push(() => box.remove());
      if ((btn = box.querySelector('button'))) btn.addEventListener('click', () => { if (btn.ariaDisabled) return; clearTimeout(timer); btn.ariaDisabled = 'true'; btn.textContent = 'One moment';
        timer = setTimeout(() => { if (!o.after) { show('Normal', true); if (o.act) o.act(st); return; }
          const p = box.querySelector('p'), had = document.activeElement === btn; btn.remove(); btn = null; p.textContent = line.textContent = o.after; p.tabIndex = -1; if (had) p.focus({ preventScroll: true }); }, 900); }); }
    if (name === 'Loading') timer = setTimeout(() => { show('Normal', true); if (o.end) o.end(st); }, 4000);
  }
  sel.addEventListener('change', () => show(sel.value));
  st.addEventListener('input', e => { if (e.isTrusted && sel.value === 'Empty') show('Normal', true); });
  /* card.send: a message cannot leave while a state is on, so the send key does what the button of the state does */
  st.addEventListener('submit', e => { if (card.send && !/^(Normal|Empty|Long text)$/.test(sel.value)) { e.preventDefault(); e.stopImmediatePropagation(); if (btn) btn.click(); } }, true);
  st.after(bar); show('Normal');
  return on => { show('Normal'); if (!on) delete st.dataset.state; };
}

