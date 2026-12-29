/* ---------- Break it: a demo under stress, with a result that is measured in the visitor's browser at that moment ----------
   The stresses work on a fresh copy of the demo in a frame, made from the code that visitors copy. So "320 px wide" is a real 320 px window,
   a double click starts from an unused demo, and the demo of the card stays as the visitor left it.
   scripts/pattern-pages.cjs writes this file to patterns/break-it.js. src/js/30-break-it-bar.js loads it at the first press of the button.
   What the measuring counts, the same as MD/assets/tests/break-it-test.cjs, and only when the stress adds it:
   - text cut by more than 3 px across or 30% of its line down, with no way to scroll to it, and no full text in a title or a label;
   - text that leaves a box with a colour or a border, text on other text, a control out of reach, a field lower than its own text, sideways scroll.
   Limits: it reads boxes, not pixels. It skips drawings (svg), text that is hidden from screen readers, text on text inside turned parts and under layers
   that lie on top on purpose. It measures one moment, with all movement at its end. "Text at 200%" doubles each font size, which is close to
   text zoom but not the same. A double click is two clicks 60 ms apart, sent by the script. The focus counts as visible when the control
   or a part near it looks different from before. */
function breakIt(stage, id, code, root) {
  /* where people's own words stand in each demo: names, titles and messages. No buttons, no numbers */
  const LONG = `skeleton|.row b,.post>span:not([class])
inlinestatus|.fld span
infinite|.it
disclosure|input:not([type])
swipe|.sc,.sc small
chat|.m
modal|#mo-t
facets|.rs li b
autocomplete|[role=option]>span
datatable|td:not(.n)
dragdrop|.ti
optimistic|li>span,#opt-in
notifications|.nt span>b
tooltip|#pop>b,#pop-l
pulltorefresh|.it4 b,.it4 span
lazyload|.im span
loaders|#ld-txt
collab|.tb b,.cur em
button|#bt-n
splitbtn|#sp-msg
link|#lk-r b
textinput|#ti-n,#ti-e
textarea|.it span,#tx-w
numstep|.it b
switch|li label
fileupload|li b
formlayout|#fl-a,#fl-t,#fl-n
tagchip|ul>li
taginput|li>span
badge|th[scope=row]
avatar|li>span:not(.a),li small
list|li>span,li small
image|figcaption,.al span
treeview|.r
scrim|.pg p
bubblemenu|.doc
caret|input
material|.item b,.item div>span
skeuo|.paper
brutal|td>a
darkui|.t,.a,.list span
liquidglass|.ti b,.ti small
ios|.row em
monochrome|h4
organic|h4
threed|.nm
holographic|.nm
cards|.tx a
listdetail|button b,button span,#ld-dt h5,#ld-dt b
kanban|.kc
carousel|.sl b
shelf|.tk .t
sidebar|.sb a,.msg b,.msg div
tabbar|.scr span
crumbs|nav a,nav li>span,h5
stepper|#stp-pane
dropdown|.who b,.who small
navrail|.it3 b,.it3 span
backtotop|#btt-l div
searchfirst|#sf-list li b
promptbox|#pb-t,.fchip
editbranch|.q
chathistory|.ls button>b
modelpicker|.q,.tx
aicontext|label>b
aiaccess|.wy,.ls span
aimemory|.tx
airules|.q
streaming|.q,#st-t
aisteps|.q,li>em
toolcall|.q
regenerate|#rg-t
aiimage|#im-i
sidedoc|.q,#dc-t
compareanswers|.q
citations|#ct-s b
aisure|#su-s
aifeedback|.q
aishare|ol>li
agentplan|li>span,.hd b
aibackground|.jb b,.q
aischedule|.hd b,.tk
agentundo|.tx
approve|dd:not(:has(*))
ailimits|.u,.r
handover|.q,ul>li
voice|#vc-t
parkinson|#pn-in
focusafter|li>span
transitions|#pt-tt,#pt-det>span
persona|span>b,ul>li
cardsort|.cl2 span
editorial|h4
missingvalue|tbody th
emptyreason|tbody th
staledata|tbody th
estimate|caption
boxplot|.rows li>span:first-child
funnel|li>span:first-child
waterfall|.wf2 li:not(.sum)>span:first-child
gantt|.gn li>span:first-child
slopechart|.nm
smallbase|tbody th
tabletotal|tbody th
debounce|input
settings|.rw b,.rw small
ratings|.you>span
auth|.sub
dashboard|.kpi>span:first-child
timeline|li>b
cmdk|#cmd-list li>span
contextmenu|li b
hovercard|.cd b,.cd small,p:not([class])
calendar|.ag li>span
gallery|#gal-t
comments|li b,li p
inlineedit|.v
cookies|.ask p,.pg p
mediaplayer|.t,.tx span
timelimit|.pg>b,.pg>p:first-of-type
barchart|.nm
stackedbar|.nm
sparkline|.nm
bulletchart|th[scope=row],.ga span
listbuilder|li
bottomsheet|.sh li b,.pg p
actionsheet|.tx,.to
banner|.bn b
pullquote|h4,.ar p:not(.pq)
splitter|.a li,.z p
columnview|li,.inf b
onepage|section p`;
  /* the main action: the number of its button. once = a second quick click must change nothing. twice = a switch, or a step that a person can want two times */
  const ONCE = `agentplan agentundo aiaccess aibackground aicontext:1 aiimage:3 aimemory:2 ailimits:2 airules aischedule:1 aishare=.go aisteps:1 aisure:1 approve:1 badge:2 chat compareanswers darkpat delayspin doublesubmit:1 facets focusafter:2 formlayout goalgradient handover inlinestatus:1 labels:3 lastknown optimistic password:2 promptbox:1 pulltorefresh radio regenerate:2 reserve:4 select splitbtn stepper:1 streaming:1 suggestedit suggestions swipe:1 taginput textarea toolcall:1 validation cutlist=.more listbuilder=.add bottomsheet=li:nth-child(2)>button actionsheet=.sv banner=.x splitter columnview=li splash=.go anchorpick=input hovercard=a timepicker=li gallery=li>button cookies=.no inlineedit=.ed timelimit=.yes`, TWICE = `aifeedback avatar bubblemenu colorblind datatable datepicker dragdrop dropdown fab:3 fluent grid12 hamburger image infinite:4 ios mega micro neu notifications numstep:1 scrim:3 sidedoc:1 skeuo tagchip toolbar:1 tooltip voice:1 zeigarnik parkinson:2 button:2 contextmenu=.mo calendar=.nx comments=.re mediaplayer=.mu`;
  /* not offered: the demo is a fixed poster or a moving band, or the action changes nothing that this script can see */
  const NOT = { threed: 'long', focusafter: 'double', swiss: 'text', vaporwave: 'text' };
  /* first: what brings the words, or the action, on the screen. wait: ms until the action is done. count: what one action adds */
  const FIRST = { modal: "$('#mo-open').click()", fileupload: "const t=new DataTransfer();['receipt.pdf','taxi.pdf'].forEach(n=>t.items.add(new File(['x'],n,{type:'application/pdf'})));$('#fu-i').files=t.files;$('#fu-i').dispatchEvent(new Event('change',{bubbles:true}))" };
  const READY = { cutlist: "$('.stage [value=honest]').click()" };
  const WAIT = { inlinestatus: 1400, darkpat: 1600, pulltorefresh: 1600, textinput: 1300, textarea: 1600, checkbox: 1700, select: 1400, formlayout: 1500, taginput: 1500, image: 1500, treeview: 1500, darkui: 1600, hci: 1200, doublesubmit: 2500, optimistic: 2500, reserve: 3000, zeigarnik: 300, parkinson: 300, handover: 2600, agentplan: 2600, chat: 1600, lastknown: 2200, delayspin: 1200, skeleton: 1900, streaming: 3500, regenerate: 2500, toolcall: 3000, aisteps: 3000, approve: 1500, aibackground: 1050, aischedule: 1400 };
  const COUNT = { chat: ['.m.u', 'message sent', 'messages sent'], doublesubmit: ['[data-k=yes]+ol li', 'order sent', 'orders sent'], promptbox: ['.fchip', 'file added', 'files added'], optimistic: ['#opt-l li', 'task added', 'tasks added'] };
  /* the same demo with one usual fault: [the stress that shows it, extra CSS, [a piece of the code, what stands there instead], the fault, the fix] */
  const WEAK = {
    settings: ['text', '.s-set .rw{height:46px;overflow:hidden}', 0, 'each row has a fixed height', 'min-height: 46px in place of height'],
    modal: ['text', '.s-modal .dlg{height:138px;overflow:hidden}', 0, 'the dialog has a fixed height and hides the rest', 'no height, and overflow-y: auto on the layer around the dialog'],
    datatable: ['long', '.s-tbl table{table-layout:fixed}.s-tbl td{overflow:hidden;text-overflow:ellipsis}', 0, 'long names end in three dots, and nothing shows the rest', 'no text-overflow: ellipsis. Let the table scroll in its own box'],
    cards: ['narrow', '.s-cards ul{grid-template-columns:repeat(3,200px)}', 0, 'three columns with a fixed width', 'grid-template-columns: repeat(3, minmax(0, 1fr))'],
    chat: ['double', '', ['if(e.detail>1)return;', ''], 'the button acts on each click', 'if (event.detail > 1) return; as the first line of the click handler'],
    splitbtn: ['keys', '.s-sbtn .go{line-height:36px}', ['<button type="button" class="go">Send</button>', '<div class="go">Send</div>'], 'Send is a div with a click handler', 'a button element. The Tab key and Enter then work without more code']
  };
  /* the words that are added, with a file name that has no place to break. After a sentence comes a new sentence */
  const FILE = 'quarterly_report_final_version_2026.pdf', longer = t => !t ? 'All the extra details are in the file ' + FILE : /[.!?\u2026]$/.test(t) ? `${t} All the extra details are in the file ${FILE}.` : `${t}, with all the extra details in the file ${FILE}`;
  const FOC = 'a[href],button,input:not([type=hidden]),select,textarea,summary,[tabindex]:not([data-roll]),[contenteditable=true]';
  const COMP = ['radiogroup', 'tablist', 'toolbar', 'menu', 'menubar', 'listbox', 'tree', 'grid', 'group', 'treegrid'].map(r => `[role=${r}]`).join();
  const wait = ms => new Promise(r => setTimeout(r, ms)), cs = (e, p) => e.ownerDocument.defaultView.getComputedStyle(e, p), max = Math.max, min = Math.min;
  const row = t => { for (const l of t.split('\n')) if (l.startsWith(id + '|')) return l.slice(id.length + 1); return ''; };
  const act = t => { const m = new RegExp('(?:^| )' + id + '(?:=(\\S+)|:(\\d+))?(?: |$)').exec(t); return m && [m[1] || 'button', +m[2] || 0]; };
  const long = row(LONG), once = act(ONCE), main = once || act(TWICE), not = NOT[id] || '';
  const NAMES = { long: 'Long text', text: 'Text at 200%', narrow: '320 px wide', double: 'Double click', keys: 'Keyboard only', weak: 'Weak version' };
  const offered = Object.keys(NAMES).filter(k => !not.includes(k) && (k === 'long' ? long : k === 'double' ? main : k === 'weak' ? WEAK[id] : k === 'keys' ? stage.querySelector(FOC) : true));
  if (!offered.length) return null;

  /* ---- measuring ---- */
  /* a box that the visitor can scroll: down, or sideways. The page itself is not one of them: sideways scroll of the page is a fault. */
  const rolls = S => { const r = { down: false, side: false }; for (const e of [S, ...S.querySelectorAll('*')]) { const h = e.scrollHeight > e.clientHeight + 1, w = e.scrollWidth > e.clientWidth + 1; if ((!h && !w) || !e.clientWidth || /^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName) || (e !== S && !seen(e, S))) continue; const c = cs(e); if (h && /auto|scroll/.test(c.overflowY)) r.down = true; if (w && /auto|scroll/.test(c.overflowX)) r.side = true; } return r; };
  const seen = (e, S) => { if (!e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false; for (let x = e; x && x !== S; x = x.parentElement) { const c = cs(x); if (((x.offsetWidth <= 2 || x.offsetHeight <= 2) && c.overflow !== 'visible' && c.position === 'absolute') || c.clipPath === 'inset(50%)') return false; } return true; };
  /* how much of a rectangle nobody can bring into view: a box that scrolls makes its content reachable */
  const reach = (r, e, S) => { const q = { left: r.left, right: r.right, top: r.top, bottom: r.bottom }, out = { left: 0, top: 0 }, by = {};
    for (let x = e; x && S.contains(x); x = x.parentElement) { const c = cs(x), b = x.getBoundingClientRect(), L = b.left + parseFloat(c.borderLeftWidth), T = b.top + parseFloat(c.borderTopWidth);
      for (const [a, z, o, lo, hi, sc] of [['left', 'right', c.overflowX, L, L + (x.clientWidth || b.width), x.scrollLeft], ['top', 'bottom', c.overflowY, T, T + (x.clientHeight || b.height), x.scrollTop]]) {
        if (o === 'visible') continue; const d = /auto|scroll/.test(o) ? lo - sc - q[a] : max(lo - q[a], q[z] - hi, 0); if (d > out[a]) { out[a] = d; by[a] = x; }
        q[a] = min(max(q[a], lo), hi); q[z] = max(min(q[z], hi), lo); } }
    return { x: out.left, y: out.top, by, q }; };
  const solid = (c, n) => { const m = c.backgroundColor.match(/[\d.]+/g); return c.backgroundImage !== 'none' || (m && (m.length < 4 || +m[3] > n)); };
  const up = (e, S, f) => { for (let x = e; x && x !== S; x = x.parentElement) if (f(x, cs(x))) return x; return null; };
  const cutName = t => { t = t.trim().replace(/\s+/g, ' '); return `"${t.length > 28 ? t.slice(0, 26).trim() + '\u2026' : t}"`; }, nameOf = e => cutName(e.getAttribute('aria-label') || e.textContent || e.placeholder || e.tagName.toLowerCase());
  const controls = S => [...S.querySelectorAll(FOC)].filter(e => { const r = e.getBoundingClientRect(); return e !== S && !e.disabled && r.width >= 2 && r.height >= 2 && seen(e, S); });
  function scan(d) { const S = d.querySelector('.stage'), F = [], T = [], add = (k, node, say) => F.push({ k, node, say }), w = d.createTreeWalker(S, 4); let n;
    while ((n = w.nextNode())) { const e = n.parentElement; if (!n.data.trim() || /^(STYLE|SCRIPT|OPTION|OPTGROUP|TITLE)$/.test(e.tagName) || e.closest('svg,[aria-hidden=true]') || !seen(e, S)) continue;
      const g = d.createRange(); g.selectNodeContents(n); const R = [...g.getClientRects()].filter(r => r.width > 1 && r.height > 1); if (R.length) T.push({ n, e, t: n.data.trim(), R: R.map(r => ({ r, c: reach(r, e, S) })) }); }
    const turned = e => up(e, S, (x, c) => { const m = c.transform.match(/^matrix\(([^,]+), ([^,]+)/); return m && Math.abs(+m[2]) > .02; });
    /* a band of words that moves by itself shows all of them in turn */
    const band = e => up(e, S, (x, c) => c.animationName !== 'none' && c.animationTimingFunction === 'linear' && c.whiteSpace === 'nowrap');
    for (const x of T) { if (band(x.e)) continue; let cut = 0, out = 0; const dots = up(x.e, S, (y, c) => (c.textOverflow === 'ellipsis' && c.overflowX !== 'visible') || (c.webkitLineClamp && c.webkitLineClamp !== 'none'));
      const told = dots && up(dots, S, y => ((y.title || '') + ' ' + (y.ariaLabel || '')).includes(x.t.replace(/^[^\p{L}\p{N}]+/u, '')));
      const box = !turned(x.e) && up(x.e, S, (y, c) => c.display !== 'inline' && c.display !== 'contents' && (solid(c, .1) || (parseFloat(c.borderTopWidth) > 0 && parseFloat(c.borderBottomWidth) > 0 && parseFloat(c.borderLeftWidth) > 0)));
      for (const { r, c } of x.R) { if ((c.x > (dots ? 1 : 3) || c.y > r.height * .3) && !(dots && (c.x > c.y ? c.by.left : c.by.top) === dots && told)) cut = max(cut, c.x, c.y);
        if (box && cs(box).overflow === 'visible') { const q = box.getBoundingClientRect(); out = max(out, q.left - r.left, r.right - q.right, q.top - r.top - r.height * .25, r.bottom - q.bottom - r.height * .25); } }
      if (cut) add('cut', x.n, `${cutName(x.t)} is cut by ${Math.round(cut)} px`); else if (out > 3) add('spill', x.n, `${cutName(x.t)} leaves its box by ${Math.round(out)} px`); }
    const V = T.map(x => ({ x, R: x.R.filter(({ r, c }) => c.q.right - c.q.left > 2 && c.q.bottom - c.q.top > r.height * .4).map(o => o.c.q) }));
    V.forEach((a, i) => V.slice(i + 1).forEach(b => { if (a.x.e === b.x.e || !a.R.some(p => b.R.some(q => min(p.right, q.right) - max(p.left, q.left) > 4 && min(p.bottom, q.bottom) - max(p.top, q.top) > min(p.bottom - p.top, q.bottom - q.top) * .35))) return;
      let c = a.x.e; while (!c.contains(b.x.e)) c = c.parentElement; const layer = e => up(e, c, (x, s) => /absolute|fixed|sticky/.test(s.position) && up(e, x.parentElement, (y, t) => solid(t, .5)));
      if (!turned(c) && !layer(a.x.e) && !layer(b.x.e)) add('over', a.x.n, `${cutName(a.x.t)} lies on ${cutName(b.x.t)}`); }));
    const C = controls(S); for (const e of C) { const r = e.getBoundingClientRect(), c = reach(r, e.parentElement, S); if (c.x > r.width * .5 || c.y > r.height * .5) add('reach', e, `${nameOf(e)} is out of reach`);
      if (e.matches('input:not([type=checkbox],[type=radio],[type=range],[type=file]),textarea,select') && e.clientHeight < parseFloat(cs(e).fontSize) * .95) add('cut', e, `The field ${nameOf(e)} is lower than its own text`); }
    const R = d.documentElement, side = R.scrollWidth - R.clientWidth; if (side > 1) add('page', d.body, `The demo scrolls sideways by ${side} px`);
    return { F, texts: T.length, controls: C.length, ...rolls(S) }; }

  /* ---- the stresses ---- */
  /* no transition while the sizes change: during one, the browser still gives the old size, and each new part would double it again */
  const big = S => { const old = new Map(), still = S.ownerDocument.createElement('style'); still.textContent = '*,::before,::after{transition-duration:0s!important;transition-delay:0s!important}'; return () => { S.ownerDocument.body.append(still); for (const [e, v] of old) e.style.setProperty('font-size', ...v); old.clear();
    const L = [S, ...S.querySelectorAll('*')].filter(e => !e.ownerSVGElement).map(e => [e, parseFloat(cs(e).fontSize)]); for (const [e, s] of L) { old.set(e, [e.style.getPropertyValue('font-size'), e.style.getPropertyPriority('font-size')]); e.style.setProperty('font-size', s * 2 + 'px', 'important'); } cs(S).fontSize; still.remove(); }; };
  const lengthen = (S, again) => { for (const e of S.querySelectorAll(long)) { if (/^(INPUT|TEXTAREA)$/.test(e.tagName)) { if (!again) { e.value = longer(e.value.trim()); e.dispatchEvent(new Event('input', { bubbles: true })); } continue; }
    if (e.textContent.includes(FILE)) continue; const t = [...e.childNodes].find(x => x.nodeType === 3 && x.data.trim()); if (!t) { if (!e.children.length) e.textContent = longer(''); continue; }
    const was = t.data.trim(); for (const x of [e, ...(e.closest('li,tr') || e).querySelectorAll('[title],[aria-label]')]) for (const k of ['title', 'aria-label']) if ((x.getAttribute(k) || '').includes(was)) x.setAttribute(k, x.getAttribute(k).replace(was, () => longer(was))); t.data = longer(was); } };
  const sig = S => S.innerText.replace(/\s+/g, ' ').replace(/[\d.,]+ (ms|s|MB)\b/g, '# $1') + [...S.querySelectorAll('input,textarea,select,[aria-pressed],[aria-expanded],[aria-selected],[aria-checked],details,dialog')].map(e => (e.value || '').slice(0, 40) + (e.checked ? 'c' : '') + (e.open ? 'o' : '') + ['pressed', 'expanded', 'selected', 'checked'].map(a => e.getAttribute('aria-' + a) || '').join('')).join();
  /* one click where the main action was, on the thing that lies there now. detail counts the clicks, as in a real double click */
  const press = (d, p, detail) => { const t = d.elementFromPoint(...p); if (t) for (const k of ['mousedown', 'mouseup', 'click']) t.dispatchEvent(new d.defaultView.MouseEvent(k, { bubbles: true, cancelable: true, composed: true, view: d.defaultView, detail, clientX: p[0], clientY: p[1] })); return t; };
  const spot = d => { const S = d.querySelector('.stage'), e = S.querySelectorAll(main[0])[main[1]]; if (!e) return null; for (let x = e.parentElement; S.contains(x); x = x.parentElement) { const r = e.getBoundingClientRect(), b = x.getBoundingClientRect(); if (x.scrollHeight > x.clientHeight && /auto|scroll/.test(cs(x).overflowY)) x.scrollTop += r.top < b.top ? r.top - b.top : max(0, r.bottom - b.bottom); }
    const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

  /* ---- the bar ---- */
  const make = (tag, cls, html) => { const x = document.createElement(tag); x.className = cls; x.innerHTML = html; return x; };
  const button = k => `<button type="button" data-brk="${k}"${k === 'double' ? '' : ' aria-pressed="false"'}>${NAMES[k]}</button>`;
  const set = make('div', 'brk-set', offered.filter(k => k !== 'weak').map(button).join('')), more = make('div', 'brk-set', (WEAK[id] ? button('weak') : '') + '<button type="button" class="brk-reset" aria-disabled="true">Back to normal</button>');
  const box = make('div', 'brk-box', ''), open = root.querySelector('.brk-open'), line = root.querySelector('.brk-say'), reset = more.querySelector('.brk-reset'); set.setAttribute('role', 'group'); set.setAttribute('aria-label', 'Stresses'); open.after(set); line.after(more); set.hidden = more.hidden = true;
  const on = new Set(); let turn = 0, frame = null, keys = null, wide = 0;
  const say = t => { if (line.textContent !== t) line.textContent = t; };
  const REST = line.textContent, CALM = 'Pick one or more. The first ones work together.';
  const paint = () => { root.querySelectorAll('[data-brk][aria-pressed]').forEach(b => b.setAttribute('aria-pressed', on.has(b.dataset.brk))); reset.setAttribute('aria-disabled', !on.size && !frame); };
  const clear = () => { turn++; keys = null; box.replaceChildren(); box.remove(); frame = null; stage.classList.remove('brk-away'); };

  /* a fresh copy of the demo. It stays unseen, with all movement at its end, until it is measured */
  const STILL = '*,::before,::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important;transition-delay:0s!important;scroll-behavior:auto!important}';
  async function copy(weak) { const c = code(), f = document.createElement('iframe'), W = weak && WEAK[id], fonts = [...document.querySelectorAll('link[rel=stylesheet][href*="fonts.googleapis.com"]')].map(l => l.outerHTML).join('');
    let { html, js } = c; if (W && W[2]) { if (!(html + js).includes(W[2][0])) throw new Error('weak: ' + id); html = html.replaceAll(...W[2]); js = js.replaceAll(...W[2]); }
    f.className = 'brk-frame'; f.title = 'Demo under stress'; f.style.height = stage.offsetHeight + 'px';
    f.srcdoc = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Demo</title>${fonts}<style>[data-roll]:focus-visible{outline:2px solid #3557e0;outline-offset:2px}.stage[data-roll]:focus-visible{outline-offset:-3px}body{margin:0;font:400 16px/1.6 Figtree,system-ui,sans-serif}\n${c.css}\n${W ? W[1] : ''}</style><style id="brk-still">${STILL}</style><body><i id="brk-top" tabindex="-1" style="position:absolute;outline:0"></i>${html}<script>{let n=7;Math.random=()=>(n=(n*16807)%2147483647)/2147483647}\n${js.replace(/<\/script/gi, '<\\/script')}<\/script>`;
    const ready = new Promise(r => f.addEventListener('load', r, { once: true })); box.append(f); await ready; const d = f.contentDocument, S = d.querySelector('.stage');
    /* a link in a demo goes nowhere: only a jump inside the demo works */
    d.addEventListener('click', e => { const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented) return; e.preventDefault(); const t = d.getElementById((a.getAttribute('href').match(/^#(.+)/) || [])[1]); if (t) t.scrollIntoView({ block: 'nearest' }); });
    d.addEventListener('submit', e => e.preventDefault());
    new f.contentWindow.ResizeObserver(() => { f.style.height = S.offsetHeight + 'px'; }).observe(S); await wait(180); await Promise.race([d.fonts.ready, wait(1500)]); return { f, d, S }; }
  const run = (c, js) => js && c.f.contentWindow.Function('$', js)(s => c.d.querySelector(s));
  async function stress(c) { const { S, d, f } = c, base = new Map(); if (!on.has('weak')) for (const x of scan(d).F) base.set(x.node, (base.get(x.node) || '') + x.k); if (on.has('narrow')) f.style.width = '320px'; if (on.has('long')) { run(c, FIRST[id]); lengthen(S); }
    const grow = on.has('text') && big(S); if (grow) { grow(); const v = S.style.display; S.style.display = 'none'; void S.offsetHeight; S.style.display = v; /* Firefox checks the @container rules in em again only in a new layout */ } const again = m => { if (on.has('long')) lengthen(S, true); if (grow && m.some(x => [...x.addedNodes].some(n => n.nodeType === 1))) grow(); };
    if (grow || on.has('long')) new f.contentWindow.MutationObserver(again).observe(S, { childList: true, subtree: true });
    await wait(160); const r = scan(d); r.F = r.F.filter(x => { const b = base.get(x.node) || ''; return !(b.includes(x.k) || (x.k === 'spill' && b.includes('cut'))); }); return r; }

  /* ---- the keyboard: which controls Tab reached, and if the focus could be seen ---- */
  const look = e => { const f = (x, p) => { const c = cs(x, p); return [c.outlineStyle === 'none' ? '' : c.outlineStyle + c.outlineWidth + c.outlineColor, c.boxShadow, c.borderColor, c.borderWidth, c.backgroundColor, c.textDecorationLine, c.color].join(); }; return f(e) + f(e, '::after'); };
  const near = (e, S) => { const L = [e, ...[...e.parentElement.children].slice(0, 12), ...[...e.children].slice(0, 4), ...(e.labels || [])]; for (let x = e, i = 0; i < 3 && x.parentElement && x !== S; i++) L.push(x = x.parentElement); return L; };
  const group = e => e.type === 'radio' && e.name ? 'radio ' + e.name : e;
  /* the stops of the Tab key, and the controls that no key reaches. A part of a tree, a menu or a row of tabs counts with its group */
  const stops = S => { const C = [...S.querySelectorAll(FOC)].filter(e => { const r = e.getBoundingClientRect(), L = e.labels && e.labels[0]; return e !== S && !e.disabled && !e.closest('[inert]') && (r.width >= 2 && r.height >= 2 && (seen(e, S) || (e.matches('input') && seen(e.parentElement, S))) || (e.matches('input') && L && seen(L, S))); }), tab = C.filter(e => e.tabIndex >= 0 || e.isContentEditable), lost = [];
    for (const e of C) { if (tab.includes(e) || e.ariaDisabled === 'true' || e.closest('[role=option]') || !e.matches('a,button,input,select,textarea,summary,[role]') || tab.some(x => x.parentElement === e.parentElement && (x.tagName === e.tagName || x.matches('input,[role=spinbutton]')))) continue;
      let g = e.closest(COMP), ok = false; while (g && !ok) { ok = tab.some(x => g.contains(x) || (g.id && x.getAttribute('aria-controls') === g.id) || (x.ariaHasPopup && g.getAttribute('role') === 'menu')); g = g.parentElement.closest(COMP); } if (!ok) lost.push(e); }
    for (const e of S.querySelectorAll('*')) if (cs(e).cursor === 'pointer' && cs(e.parentElement).cursor !== 'pointer' && seen(e, S)) { const f = e.closest(FOC + ',label'); if (!(f && f !== S) && !e.querySelector(FOC) && !e.matches('[role=option]')) lost.push(e); }
    return { tab: new Set(tab.map(group)), lost }; };
  function walk({ d, S, f }) { if (S.contains(d.activeElement)) d.activeElement.blur(); const k = { got: new Set(), dim: new Set(), idle: new Map() }; for (const e of controls(S)) for (const x of near(e, S)) if (!k.idle.has(x)) k.idle.set(x, look(x));
    k.say = () => { const { tab, lost } = stops(S), n = [...tab].filter(x => k.got.has(x)).length, all = tab.size + lost.length, end = n === tab.size;
      return `${n} of ${all} controls reached with Tab.` + (!n ? ' The mouse and touch do nothing in the demo now. Press Tab.' : '') + (k.dim.size ? ` The focus is not visible on ${[...k.dim][0]}.` : end && n ? ' The focus is visible on each one.' : '') + (end && lost.length ? ` No key reaches ${nameOf(lost[0])}.` : ''); };
    d.addEventListener('focusin', e => { const t = e.target; if (!S.contains(t) || t === S) return; setTimeout(() => { if (keys !== k) return; k.got.add(group(t));
      if (d.activeElement === t) { const L = near(t, S).filter(x => k.idle.has(x)), r = t.getBoundingClientRect(), hid = t.matches('input') && (cs(t).opacity === '0' || r.width < 3), v = hid && t.labels && t.labels[0] ? t.labels[0] : t, vr = v.getBoundingClientRect(), q = reach(vr, v.parentElement, S).q;
        if ((L.length && !L.some(x => look(x) !== k.idle.get(x))) || q.right - q.left < min(4, vr.width) || q.bottom - q.top < min(8, vr.height * .5)) k.dim.add(nameOf(t)); } say(k.all()); }, 60); });
    k.all = () => [k.first, k.say(), k.last].filter(Boolean).join(' '); f.classList.add('brk-off'); return k; }

  async function apply(dbl, from) { const my = ++turn; keys = null; const W = on.has('weak') && WEAK[id], here = document.activeElement; paint(); if (!on.size && !dbl) { clear(); paint(); say(CALM); return; }
    root.setAttribute('aria-busy', 'true'); const old = [...box.children]; if (!box.isConnected) stage.after(box); wide = box.clientWidth;
    try {
      const c = await copy(W); if (my !== turn) return c.f.remove(); const r = await stress(c); if (my !== turn) return c.f.remove(); let words = '';
      if (dbl) { const a = await copy(W); await stress(a); if (my !== turn) return a.f.remove(); run(a, READY[id]); run(c, READY[id]); if (READY[id]) await wait(350);
        old.forEach(x => x.remove()); show(c); say('Two quick clicks. One moment.'); words = await twice(c, a); a.f.remove(); if (my !== turn) return; if (box.contains(document.activeElement) && here && here.isConnected) here.focus({ preventScroll: true }); }
      else { old.forEach(x => x.remove()); show(c); }
      const shape = on.has('text') || on.has('narrow') || on.has('long'); if (shape && !dbl) words = tell(r);
      const fault = W ? `The fault in this version: ${W[3]}. The fix: ${W[4]}.` : '';
      if (on.has('keys')) { keys = walk(c); keys.first = words; keys.last = fault; words = keys.all(); if (from === 'keys') c.d.getElementById('brk-top').focus({ preventScroll: true }); } else words = [words, fault].filter(Boolean).join(' ');
      say(words);
    } catch (e) { if (my === turn) { on.clear(); clear(); paint(); say('This did not work in your browser. The demo is back to normal.'); } throw e; } finally { if (my === turn) root.removeAttribute('aria-busy'); } }
  const show = c => { c.d.getElementById('brk-still').remove(); frame = c.f; c.f.classList.add('brk-on'); stage.classList.add('brk-away'); paint(); if (window.kuiRolls) window.kuiRolls(c.S); };
  const tell = r => r.F.length ? `Broken: ${r.F[0].say}${r.F.length > 1 ? `, and ${r.F.length - 1} more ${r.F.length > 2 ? 'faults' : 'fault'}` : ''}.` : `You can read everything. ${r.side ? 'One part scrolls sideways in its own box.' : 'No sideways scroll.'}${r.down ? ' Scroll down in the demo to see all of it.' : ''} Measured: ${r.texts} ${r.texts === 1 ? 'text' : 'texts'} and ${r.controls} ${r.controls === 1 ? 'control' : 'controls'}.`;
  /* the copy on the screen gets two quick clicks, an unseen copy gets one click, or two slow ones for a step that counts each time. Both must end the same */
  async function twice(c, a) { const ms = WAIT[id] || 900, n = COUNT[id], num = x => n ? x.d.querySelectorAll(n[0]).length : 0, was = num(c), start = sig(a.S), p = spot(c.d), q = spot(a.d); if (!p || !q) return 'The main action is not on the screen now.';
    press(a.d, q, 1); press(c.d, p, 1); await wait(60); const hit = press(c.d, p, 2); await wait(ms); const one = sig(a.S); if (!once) { press(a.d, spot(a.d) || q, 1); await wait(ms); }
    const same = sig(c.S) === sig(a.S), add = num(c) - was, what = n ? `${add} ${add === 1 ? n[1] : n[2]}` : '';
    if (one === start) return 'The click changed nothing that this check can see.';
    if (once) return same ? `2 quick clicks, ${what || '1 action'}. The second click changed nothing.` : `Broken: 2 quick clicks, ${what || '2 actions'}. The second click acted again.`;
    if (!same && hit && !hit.closest(FOC) && sig(c.S) === one) return '2 quick clicks, 1 step. The button had moved, so the second click hit nothing.';
    return same ? '2 quick clicks, 2 steps. Each click counted, as in a slow pair.' : 'Broken: 2 quick clicks do not end like 2 slow clicks.'; }

  const openIt = v => { open.setAttribute('aria-expanded', v); set.hidden = more.hidden = !v; root.classList.toggle('brk-in', v); const s = v && root.querySelector('.state-menu select'); if (s) { if (s.value !== 'Normal') { s.value = 'Normal'; s.dispatchEvent(new Event('change')); } } on.clear(); clear(); paint(); if (v) fit(); say(v ? CALM : REST); };
  /* no keyboard, no "Keyboard only": it would lock a phone. A stage that is not wider than 320 px has no narrower size to try */
  const fit = () => { const no = { keys: !matchMedia('(any-pointer:fine),(any-hover:hover)').matches, narrow: (stage.offsetWidth || box.clientWidth) <= 320 }; set.querySelectorAll('[data-brk]').forEach(b => { b.hidden = !!no[b.dataset.brk]; }); };
  /* the double click takes the normal size: a stress can move another button under the pointer */
  const calm = () => ['long', 'text', 'narrow', 'keys'].forEach(k => on.delete(k));
  root.addEventListener('click', e => { const b = e.target.closest('button'), k = b && b.dataset.brk; if (!b || b === open || e.detail > 1) return; if (!k) { if (b.ariaDisabled !== 'true') { on.clear(); apply(); } return; } if (k === 'double') { calm(); apply(true); return; }
    if (on.has(k)) on.delete(k); else { on.add(k); const s = k === 'weak' && WEAK[id][0]; if (s === 'double') { calm(); apply(true); return; } if (s && !on.has(s)) { on.add(s); if (s === 'keys') { apply(false, 'keys'); return; } } } apply(false, k); });
  let late = 0; addEventListener('resize', () => { clearTimeout(late); late = setTimeout(() => { if (frame && box.isConnected && Math.abs(box.clientWidth - wide) > 1) apply(); }, 300); });
  return v => { if (v === !set.hidden) return; openIt(v); };
}
window.kuiBreakIt = breakIt;
