/* "Try both versions": one runner for every pair. scripts/pattern-pages.cjs puts it in a page together with the one PAIR of that page.
   PAIR.run(st, bad, report) draws one version in st. `bad` is the only thing that it gets, so only one thing can change between A and B.
   It calls report(n) with the one number that it measured, and it can return a function that stops its timers. A lower number is always better.
   PAIR.src is [name, address] of the source for the better version. Without it, the page says that this is our own advice.
   Both versions live outside .stage, so they never enter the copied code, the prompts, p/ or patterns.json. */
const box = document.getElementById('kp-box'), badV = PAIR.flip ? 'B' : 'A', goodV = PAIR.flip ? 'A' : 'B', other = v => v === 'A' ? 'B' : 'A';
box.innerHTML = `<div class="kp-bar" role="group" aria-label="Version"><button type="button" class="k-btn" data-v="A">Version A</button><button type="button" class="k-btn" data-v="B">Version B</button><button type="button" class="k-btn kp-again">Start again</button></div>
<div class="kp-st" role="group" tabindex="-1"></div>
<dl class="kp-res"><div><dt>Version A</dt><dd data-r="A">Not tried</dd></div><div><dt>Version B</dt><dd data-r="B">Not tried</dd></div></dl>
<p class="kp-say" role="status"></p>
<div class="kp-acts"><button type="button" class="k-btn kp-next" hidden></button><button type="button" class="k-btn kp-show">Just show me</button></div>
<div class="kp-why" role="group" aria-label="The difference" tabindex="-1" hidden></div>`;
const kp = s => box.querySelector(s), st = kp('.kp-st'), next = kp('.kp-next'), got = {};
let cur = 'A', halt = null, told = false, run = 0;
const words = n => PAIR.unit[n === 1 ? 0 : 1];
function draw(v) {
  cur = v; if (halt) halt(); const me = ++run; let done = false;
  st.replaceChildren(); st.scrollTop = 0; st.toggleAttribute('data-bad', v === badV); st.setAttribute('aria-label', 'Version ' + v);
  box.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
  halt = PAIR.run(st, v === badV, n => { if (done || me !== run) return; done = true; result(v, n); }) || null;
  offer();
}
/* the button for the next step: the version that has no result yet, or the better version at the end */
function offer() {
  const v = told ? goodV : other(cur); next.hidden = told ? cur === goodV : !(cur in got) || v in got;
  next.dataset.to = v; next.textContent = told ? `Open version ${v}, the better one` : `Try version ${v}`;
}
function result(v, n) {
  got[v] = n; const d = kp(`[data-r="${v}"]`), b = document.createElement('b'); b.textContent = n.toLocaleString('en'); d.replaceChildren(b, words(n));
  if (!('A' in got && 'B' in got)) kp('.kp-say').textContent = `Version ${v}: ${n.toLocaleString('en')} ${words(n)}. Now do the same task in version ${other(v)}.`;
  else { why(); kp('.kp-say').textContent = got[badV] > got[goodV] ? `Version ${goodV} is the better one. These are only your own two numbers, and one try proves little.` : 'Your two results do not show the difference. ' + PAIR.same; }
  offer();
}
function why() {
  const from = PAIR.src ? `<a href="${PAIR.src[1]}" rel="noopener">${PAIR.src[0]}</a>` : 'This is our own advice.'; told = true; kp('.kp-show').hidden = true; const w = kp('.kp-why'); w.hidden = false;
  w.innerHTML = `<dl class="k-facts"><div><dt>The one difference</dt><dd>Version ${badV} ${PAIR.bad} Version ${goodV} ${PAIR.good}</dd></div><div><dt>Why it matters</dt><dd>${PAIR.why}</dd></div><div><dt>When version ${badV} is fine</dt><dd>${PAIR.fine}</dd></div><div><dt>Source</dt><dd>${from}</dd></div></dl>`;
}
kp('.kp-bar').addEventListener('click', e => { const b = e.target.closest('button'); if (b) draw(b.dataset.v || cur); });
next.addEventListener('click', () => { draw(next.dataset.to); st.focus({ preventScroll: true }); st.scrollIntoView({ block: 'nearest' }); });
kp('.kp-show').addEventListener('click', () => { why(); draw(goodV); kp('.kp-say').textContent = `This is version ${goodV}, the better one. You can still do the task in both versions.`; kp('.kp-why').focus({ preventScroll: true }); });
draw('A');
