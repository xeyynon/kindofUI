<script id="app-js">
(function(){
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];

  // pristine markup of every demo, kept for View code (taken before any behaviour changes the DOM)
  const PRISTINE = new Map($$('article.demo').map(a => [a.id, $('.stage', a).outerHTML]));

  // generic toggles
  $$('[data-toggle]').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')));

  /* generic tabs: a click shows the panel. A group whose markup has role="tablist" also gets the W3C APG keyboard:
     one Tab stop on the selected tab, Left and Right Arrow wrap, Home and End, and a tab opens its panel as soon as it gets focus */
  $$('[data-tabs]').forEach(g=>{
    const tabs=$$('[data-tab]',g),aria=!!$('[role=tablist]',g);
    const pick=(b,focus)=>{
      tabs.forEach(x=>{const on=x===b;x.classList.toggle('on',on);if(aria){x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1}else for(const a of['aria-pressed','aria-current'])if(x.hasAttribute(a))x.setAttribute(a,on)});
      $$('[data-panel]',g).forEach(p=>p.hidden=p.dataset.panel!==b.dataset.tab);
      if(focus)b.focus();
    };
    tabs.forEach(b=>b.addEventListener('click',()=>pick(b)));
    if(aria)g.addEventListener('keydown',e=>{
      const i=tabs.indexOf(e.target),n=tabs.length;if(i<0)return;
      const d=getComputedStyle(g).direction==='rtl'?n-1:1,j={ArrowRight:(i+d)%n,ArrowLeft:(i+n-d)%n,Home:0,End:n-1}[e.key];
      if(j===undefined)return;e.preventDefault();pick(tabs[j],true);
    });
  });

  // hamburger
  const ham=$('#ham'),hb=$('.hb',ham);
  const hamOpen=(o,back)=>{ham.classList.toggle('open',o);hb.setAttribute('aria-expanded',o);if(back)hb.focus()};
  hb.addEventListener('click',()=>hamOpen(!ham.classList.contains('open')));
  ham.addEventListener('keydown',e=>{if(e.key==='Escape'&&ham.classList.contains('open')){e.preventDefault();e.stopPropagation();hamOpen(false,true)}});
  $$('.drawer a',ham).forEach((a,i,all)=>a.addEventListener('click',e=>{e.preventDefault();all.forEach(x=>x.removeAttribute('aria-current'));a.setAttribute('aria-current','page');hamOpen(false,true)}));

  // scrollytelling
  const steps=$$('#sc-steps .step'),dot=$('#sc-dot'),box=$('#sc-steps');
  function upd(){
    const mid=box.getBoundingClientRect().top+box.clientHeight/2;let best=steps[0],d=1e9;
    steps.forEach(s=>{const r=s.getBoundingClientRect();const dd=Math.abs(r.top+r.height/2-mid);if(dd<d){d=dd;best=s}});
    steps.forEach(s=>s.classList.toggle('on',s===best));
    dot.style.background=best.dataset.c;dot.style.width=dot.style.height=best.dataset.s+'px';dot.textContent=best.dataset.l;
  }
  box.addEventListener('scroll',upd,{passive:true});
  if(getComputedStyle(box).direction==='rtl')$('.s-scrolly .hint').textContent='scroll the left side ←';

  // command palette
  const cmds=[['Create issue','C'],['Go to inbox','G I'],['Search projects','/'],['Assign to me','I'],['Change theme','⌘ T'],['Invite teammates',''],['Open settings','⌘ ,'],['Log out','']];
  const ci=$('#cmd-input'),cl=$('#cmd-list');
  let ck=0,cmdHits=[];   // the marked row, and the commands that match
  function markCmd(){   // focus stays in the box; aria-activedescendant tells a screen reader which row is marked
    [...cl.children].forEach((l,i)=>{if(!cmdHits.length)return;l.classList.toggle('on',i===ck);l.setAttribute('aria-selected',i===ck)});
    const l=cmdHits.length&&cl.children[ck];
    if(l){ci.setAttribute('aria-activedescendant',l.id);cl.scrollTop=Math.min(l.offsetTop-6,Math.max(cl.scrollTop,l.offsetTop+l.offsetHeight+6-cl.clientHeight))}else ci.removeAttribute('aria-activedescendant');
  }
  function renderCmd(){
    const q=ci.value.trim().toLowerCase();cmdHits=cmds.filter(c=>c[0].toLowerCase().includes(q));ck=0;cl.hidden=false;ci.setAttribute('aria-expanded','true');
    cl.innerHTML=cmdHits.length?cmdHits.map((c,i)=>`<li role="option" id="${cl.id}-${i}"><span>${c[0]}</span>${c[1]?`<kbd>${c[1]}</kbd>`:''}</li>`).join(''):'<li class="empty" role="option" aria-disabled="true">No commands match</li>';
    markCmd();
  }
  function runCmd(){if(cmdHits[ck])$('#cmd-ran').textContent='You ran: '+cmdHits[ck][0]}
  ci.addEventListener('input',()=>{renderCmd();$('#cmd-n').textContent=cmdHits.length===1?'1 command':(cmdHits.length||'No')+' commands'});
  ci.addEventListener('keydown',e=>{const n=cmdHits.length;
    if((e.key==='ArrowDown'||e.key==='ArrowUp')&&n){e.preventDefault();if(cl.hidden)return renderCmd();ck=(ck+(e.key==='ArrowDown'?1:n-1))%n;markCmd()}
    else if(e.key==='Enter'){e.preventDefault();if(!cl.hidden)runCmd()}
    else if(e.key==='Escape'&&!cl.hidden){e.preventDefault();e.stopPropagation();ci.value='';renderCmd();cl.hidden=true;ci.setAttribute('aria-expanded','false');ci.removeAttribute('aria-activedescendant')}});   // Escape clears the box and closes the list; a letter, an arrow key or a click opens it again
  ci.addEventListener('click',()=>{if(cl.hidden)renderCmd()});
  cl.addEventListener('click',e=>{const i=[...cl.children].indexOf(e.target.closest('li'));if(i>=0&&cmdHits[i]){ck=i;markCmd();runCmd()}});renderCmd();

  // stepper
  const sp=['Cart: 2 items · ₹1,840','Deliver to: 14 MG Road, Pune 411001','Pay with: UPI · name@okbank','Order placed. Arriving Thursday.'];
  let si=1;const sli=$$('#stp li'),pane=$('#stp-pane'),bk=$('#stp-back'),nx=$('#stp-next');
  function rs(say){sli.forEach((l,i)=>{l.className=i<si?'done':i===si?'cur':'';if(i===si)l.setAttribute('aria-current','step');else l.removeAttribute('aria-current');l.querySelector('i').textContent=i<si?'✓':i+1});pane.textContent=sp[si];if(say)$('#stp-say').textContent=`Step ${si+1} of ${sp.length}, ${sli[si].lastChild.textContent}. ${sp[si]}`;bk.disabled=si===0;nx.textContent=si===3?'Start over':si===2?'Place order':'Next'}
  nx.addEventListener('click',e=>{if(e.detail>1)return;si=si===3?0:si+1;rs(true)});bk.addEventListener('click',e=>{if(e.detail>1)return;if(si>0){si--;rs(true);if(!si)nx.focus()}});rs();

  // like / copy
  const like=$('#like'),ln=$('#like-n');
  like.addEventListener('click',()=>{const on=!like.classList.contains('on');like.classList.toggle('on',on);like.setAttribute('aria-pressed',on);ln.textContent=128+(on?1:0)});
  const cp=$('#copy');
  cp.addEventListener('click',()=>{try{navigator.clipboard&&navigator.clipboard.writeText('https://suryapratik.vercel.app/').catch(()=>{})}catch(e){}cp.textContent='Copied ✓';cp.nextElementSibling.textContent='Link copied';cp.classList.add('ok');setTimeout(()=>{cp.textContent='Copy link';cp.nextElementSibling.textContent='';cp.classList.remove('ok')},1500)});

  // skeleton
  const sr=$('#skel-r');
  const loaded=`<span class="lbl">Loaded</span>
    <div class="post"><div class="row"><span class="av" style="background:#f59e0b;border-radius:50%;width:24px;height:24px"></span><b>Aditi Rao</b></div><span class="ph" style="background:linear-gradient(135deg,#60a5fa,#a78bfa)"></span><span>Sunset at Marine Drive</span></div>
    <div class="post"><div class="row"><span class="av" style="background:#10b981;border-radius:50%;width:24px;height:24px"></span><b>Kabir Sen</b></div><span class="ph" style="background:linear-gradient(135deg,#fbbf24,#f87171)"></span></div>`;
  const skel=$('.s-skel .col').innerHTML.replace('Loading','Loading…');
  sr.innerHTML=loaded;
  const skSay=$('.s-skel [role=status]');let skT;
  $('#skel-btn').addEventListener('click',()=>{sr.innerHTML=skel;skSay.textContent='Loading';clearTimeout(skT);skT=setTimeout(()=>{sr.innerHTML=loaded;skSay.textContent='2 posts loaded'},1500)});
  // last known value vs spinner vs skeleton: same data, same slow network, measured time with nothing to read
  (() => {
    const st = $('.s-lkv'); if (!st) return;
    const btn = $('.lk-btn', st), rows = $$('.lk-row', st), DELAY = 1600;
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    let orders = 1284, rev = 4.21, busy = false;
    const fmt = n => n.toLocaleString('en-IN');
    const tile = (r, o, v, when) => { $('.lk-tile', r).innerHTML = `<div class="lk-top"><span>Orders today</span><span class="lk-when">${when}</span></div><div class="lk-num">${fmt(o)}</div><div class="lk-sub">₹${v.toFixed(2)}L revenue</div>`; };
    const blank = (r, ms) => { $('.lk-lbl small b', r).textContent = ms ? (ms / 1000).toFixed(1) + ' s' : '0 s'; };
    btn.addEventListener('click', () => {
      if (busy) return; busy = true; btn.setAttribute('aria-disabled', 'true'); btn.textContent = 'Refreshing';
      const t0 = performance.now(), next = [orders + 13 + Math.floor(Math.random() * 9), rev + 0.04 + Math.random() * 0.04];
      rows.forEach(r => {
        const k = r.dataset.lk, t = $('.lk-tile', r);
        if (k === 'spin') t.innerHTML = '<div class="lk-mid"><span class="lk-ring" role="img" aria-label="Loading"></span></div>';
        if (k === 'skel') t.innerHTML = '<span class="lk-sk" style="width:40%"></span><span class="lk-sk" style="width:55%;height:14px"></span><span class="lk-sk" style="width:35%"></span>';
        if (k === 'last') $('.lk-when', r).innerHTML = '<span class="lk-ring" aria-hidden="true"></span>Updating';
      }); $('[role=status]', st).textContent = 'Updating';
      setTimeout(() => {
        const ms = performance.now() - t0; [orders, rev] = next;
        rows.forEach(r => {
          const k = r.dataset.lk;
          if (k === 'last') {
            const n = $('.lk-num', r); n.textContent = fmt(orders); $('.lk-sub', r).textContent = '₹' + rev.toFixed(2) + 'L revenue'; $('.lk-when', r).textContent = 'Just updated';
            if (!calm.matches) { n.classList.add('chg'); requestAnimationFrame(() => requestAnimationFrame(() => n.classList.remove('chg'))); }
            blank(r, 0);
          } else { tile(r, orders, rev, ''); blank(r, ms); }
        });
        $('[role=status]', st).textContent = 'The numbers are new';   // one short line, not each number
        busy = false; btn.removeAttribute('aria-disabled'); btn.textContent = 'Refresh';
      }, DELAY);
    });
  })();

  // delayed spinner: same response time, two loading policies, real flash count
  (() => {
    const st = $('.s-dly'); if (!st) return;
    const range = $('input', st), out = $('output', st), go = $('.act', st), boxes = $$('.box', st), cnt = $$('.cnt b', st), says = $$('[role=status]', st), flashes = [0, 0];
    const spin = (i, on) => { $('.ov', boxes[i]).hidden = !on; says[i].textContent = on ? 'Loading' : ''; };
    range.addEventListener('input', () => { out.textContent = range.value + ' ms'; });
    go.addEventListener('click', e => {
      if (e.detail > 1 || go.hasAttribute('aria-disabled')) return; const d = +range.value; go.setAttribute('aria-disabled', 'true');
      boxes.forEach((box, i) => { const t0 = performance.now();
        if (i === 0) { spin(i, true); setTimeout(() => { spin(i, false); if (performance.now() - t0 < 300) cnt[0].textContent = ++flashes[0]; }, d); }
        else if (d > 300) { setTimeout(() => { spin(i, true); const shownAt = performance.now(); setTimeout(() => { spin(i, false); if (performance.now() - shownAt < 300) cnt[1].textContent = ++flashes[1]; }, Math.max(d - 300, 500)); }, 300); } });
      setTimeout(() => { go.removeAttribute('aria-disabled'); }, Math.max(d, d > 300 ? 800 : 0) + 50);
    });
  })();

  // reserve space: a banner arrives late; a tap aimed at Cancel lands wherever the page has moved to
  (() => {
    const st = $('.s-rsv'); if (!st) return;
    const go = $('.act', st), phones = $$('.ph', st);
    const target = ph => $$('.opt', ph)[1];
    const reset = ph => { const sl = $('.slot', ph); sl.innerHTML = ''; sl.style.height = ''; $('.tap', ph).style.top = (target(ph).offsetTop + 17) + 'px'; $('.tap', ph).hidden = true; ph.nextElementSibling.textContent = ''; };
    phones.forEach(reset);
    go.addEventListener('click', () => {
      if (go.hasAttribute('aria-disabled')) return; go.setAttribute('aria-disabled', 'true'); phones.forEach(reset);
      phones.forEach(ph => { const y0 = target(ph).offsetTop, tap = $('.tap', ph); tap.style.top = (y0 + 17) + 'px';
        setTimeout(() => { const sl = $('.slot', ph); sl.innerHTML = '<div class="ban">Free delivery this week</div>'; if (!sl.classList.contains('keep')) sl.style.height = '34px';
        setTimeout(() => { tap.hidden = false; const r = tap.getBoundingClientRect(), hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2), b = hit && hit.closest('.opt'), moved = target(ph).offsetTop - y0;
          ph.nextElementSibling.innerHTML = `Aimed at Cancel order, tapped: <b>${b ? b.textContent : 'the banner'}</b>. Page moved ${moved} px.`; go.removeAttribute('aria-disabled'); }, 80); }, 900); });
    });
  })();

  // error summary: the same mistakes, with and without a summary that takes focus
  (() => {
    const st = $('.s-esum'); if (!st) return;
    const sc = $('.sc', st), form = $('form', st), line = $('.st', st); let mode = 'no';
    const CHECKS = { name: v => v.trim() ? '' : 'Enter your full name', email: v => /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(v) ? '' : 'Enter an email address like name@example.com', phone: v => /^\d{10}$/.test(v.replace(/\s/g, '')) ? '' : 'Enter a 10 digit phone number', pin: v => /^\d{6}$/.test(v) ? '' : 'Enter a 6 digit PIN code' };
    const clear = () => { $$('.sum', sc).forEach(x => x.remove()); $$('label', form).forEach(l => { l.classList.remove('bad'); const m = $('.msg', l); if (m) m.remove(); $('input', l).removeAttribute('aria-invalid'); }); };
    $$('.seg button', st).forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; $$('.seg button', st).forEach(x => x.setAttribute('aria-pressed', x === b)); clear(); line.textContent = 'Press Continue with the mistakes left in'; }));
    $('.act', st).addEventListener('click', () => {
      clear(); const errs = $$('label', form).map(l => [l, CHECKS[l.dataset.f]($('input', l).value)]).filter(x => x[1]);
      errs.forEach(([l, msg]) => { l.classList.add('bad'); const i = $('input', l); i.setAttribute('aria-invalid', 'true'); const m = document.createElement('span'); m.className = 'msg'; m.textContent = msg; i.before(m); });
      if (!errs.length) { line.textContent = 'All good, sent.'; return; }
      if (mode === 'yes') { const box = document.createElement('div'); box.className = 'sum'; box.tabIndex = -1; box.setAttribute('role', 'alert');
        box.innerHTML = `<b>There ${errs.length > 1 ? 'are ' + errs.length + ' problems' : 'is a problem'}</b>` + errs.map(([l, msg]) => `<a href="#" data-f="${l.dataset.f}">${msg}</a>`).join('');
        sc.prepend(box); sc.scrollTop = 0; box.focus(); line.textContent = 'Focus moved to the summary'; }
      else { sc.scrollTop = sc.scrollHeight; line.textContent = `${errs.length} errors, all above where you are`; }
    });
    sc.addEventListener('click', e => { const a = e.target.closest('.sum a'); if (!a) return; e.preventDefault(); const i = $(`label[data-f="${a.dataset.f}"] input`, form); i.scrollIntoView({ block: 'nearest' }); i.focus(); });
  })();

  // label placement: the same filled form three ways, then a check
  (() => {
    const st = $('.s-lbl'); if (!st) return;
    const frm = $('.frm', st), F = [['Email', 'asha@studio', 'email'], ['Phone', '', 'tel']];
    const draw = m => { frm.innerHTML = F.map(([l, v, t], i) => m === 'ph' ? `<div class="f"><input type="${t}" aria-label="${l}" placeholder="${l}" value="${v}"></div>` : `<div class="f${m === 'fl' ? ' float' : ''}"><label for="${frm.id}-${i}">${l}</label><input id="${frm.id}-${i}" type="${t}" value="${v}"></div>`).join('')
      + '<div><button class="act" type="button">Check</button></div><p class="note"></p>'; };
    frm.addEventListener('click', e => { if (!e.target.closest('.act')) return; const box = $('.f', frm), inp = $('input', box), ok = /\S+@\S+\.\S+/.test(inp.value); $$('.err', frm).forEach(x => x.remove()); inp.removeAttribute('aria-invalid'); inp.removeAttribute('aria-describedby');
      /* the error stands next to the label, not in it, and the field points to it */
      if (!ok) { const er = document.createElement('span'); er.className = 'err'; er.id = frm.id + '-e'; er.textContent = 'Enter a valid email address'; box.append(er); inp.setAttribute('aria-invalid', 'true'); inp.setAttribute('aria-describedby', er.id); }
      const m = $('.seg [aria-pressed="true"]', st).dataset.m; $('.note', frm).textContent = m === 'ph' ? 'Which field is wrong? The label vanished when the text went in.' : m === 'fl' ? 'The label is there, but small and faint.' : 'Label, value and error all readable.'; });
    $$('.seg button', st).forEach(b => b.addEventListener('click', () => { $$('.seg button', st).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(b.dataset.m); }));
    draw('ph');
  })();

  // password: hidden rules one at a time vs rules up front, live ticks, show password, paste allowed
  (() => {
    const st = $('.s-pwd'); if (!st) return;
    const frm = $('.frm', st), HIDDEN = [[v => v.length >= 8, 'Must be at least 8 characters'], [v => /[A-Z]/.test(v), 'Must contain a capital letter'], [v => /\d/.test(v), 'Must contain a number'], [v => /[^A-Za-z0-9]/.test(v), 'Must contain a symbol']];
    const COMMON = ['password', 'password123', '123456789012345', 'qwertyuiopasdfg'], GOOD = [[v => v.length >= 15, '15 or more characters (spaces are fine)'], [v => v && !COMMON.includes(v.toLowerCase()), 'Not a common password']];
    let tries = 0;
    const draw = m => { tries = 0;
      frm.innerHTML = m === 'bad'
        ? `<label for="${frm.id}-i" style="font:600 11.5px var(--body)">New password</label><div class="row"><input id="${frm.id}-i" type="password" autocomplete="new-password"></div>`
          + '<p class="err" role="alert"></p><div class="foot"><span>Attempts: <b class="t">0</b></span><button class="act" type="button">Create account</button></div>'
        : `<label for="${frm.id}-i" style="font:600 11.5px var(--body)">New password</label><ul id="${frm.id}-r">` + GOOD.map(g => `<li>${g[1]}<span class="vh"></span></li>`).join('') + `</ul><div class="row"><input id="${frm.id}-i" type="password" aria-describedby="${frm.id}-r" autocomplete="new-password">` + '<button class="eye" type="button" aria-label="Show password" aria-pressed="false">' + EYE + '</button></div><p class="err" role="alert"></p><div class="foot"><span>Attempts: <b class="t">0</b></span><button class="act" type="button">Create account</button></div>';
      const inp = $('input', frm);
      if (m === 'bad') inp.addEventListener('paste', e => { e.preventDefault(); $('.err', frm).textContent = 'Pasting is not allowed'; });
      else { const tick = () => $$('li', frm).forEach((li, i) => { const ok = !!GOOD[i][0](inp.value); li.classList.toggle('ok', ok); $('.vh', li).textContent = ok ? ', met' : ', not met yet'; }); inp.addEventListener('input', tick); tick(); }
      const eye = $('.eye', frm); if (eye) eye.addEventListener('click', () => { const on = inp.type === 'password'; inp.type = on ? 'text' : 'password'; eye.setAttribute('aria-pressed', on); eye.setAttribute('aria-label', on ? 'Hide password' : 'Show password'); });
      $('.act', frm).addEventListener('click', e => { if (e.detail > 1) return; $('.t', frm).textContent = ++tries; const v = inp.value, rules = m === 'bad' ? HIDDEN : GOOD, miss = rules.find(r => !r[0](v)); $('.err', frm).textContent = miss ? (m === 'bad' ? miss[1] : 'Check the rules above') : 'Account created'; $('.err', frm).style.color = miss ? '' : '#1e7f4f'; }); };
    const EYE = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z"/><circle cx="8" cy="8" r="2"/></svg>';
    $$('.seg button', st).forEach(b => b.addEventListener('click', () => { $$('.seg button', st).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(b.dataset.m); }));
    draw('bad');
  })();

  // double submit: three quick clicks on each side, a ledger of orders
  (() => {
    const st = $('.s-dbl'); if (!st) return;
    $$('.act', st).forEach(btn => { const ol = btn.nextElementSibling, safe = btn.dataset.k === 'yes'; let n = 0, busy = false; const say = $('[role=status]', st);
      btn.addEventListener('click', () => {
        if (safe) { if (busy) return; busy = true; btn.setAttribute('aria-disabled', 'true'); btn.textContent = 'Paying…'; say.textContent = 'Paying'; }
        setTimeout(() => { n++; const li = document.createElement('li'); li.textContent = `Order ${1040 + n}, ₹499 charged`; ol.append(li); ol.setAttribute('aria-label', `${n} orders created`);
          if (safe) { busy = false; btn.removeAttribute('aria-disabled'); btn.textContent = 'Pay ₹499'; say.textContent = 'Paid. ' + li.textContent; } }, 1500); }); });
  })();

  // search as you type: slow replies for short queries arrive last; a pause plus cancelling keeps the right results
  (() => {
    const st = $('.s-deb'); if (!st) return;
    const inp = $('input', st), panes = $$('.pane', st); let timer = 0, latest = 0, seq = 0;
    const SHOP = ['Desk lamp', 'Floor lamp', 'Table lamp', 'Clip lamp', 'Lamp shade', 'Lampstand', 'Ladder', 'Large plate', 'Lunch box'];
    const count = q => { const n = SHOP.filter(x => x.toLowerCase().includes(q.toLowerCase())).length; $('[role=status]', st).textContent = `${n || 'No'} ${n === 1 ? 'product' : 'products'} for ${q}`; };   // after the pause only
    const fake = q => new Promise(res => setTimeout(() => res(q), Math.max(120, 900 - q.length * 170)));   // shorter queries are slower here, like a busy index
    const log = (pane, txt, cls) => { const li = document.createElement('li'); li.textContent = txt; if (cls) li.className = cls; $('.log', pane).append(li); $('.log', pane).scrollTop = 1e6; return li; };
    const show = (pane, q) => { const s = $('.shown', pane), b = document.createElement('b'); b.textContent = q || 'nothing'; s.replaceChildren('Showing: ', b); s.classList.toggle('stale', q !== inp.value.trim()); };
    inp.addEventListener('input', () => {
      const q = inp.value.trim(); if (!q) return;
      const li = log(panes[0], 'GET ?q=' + q); fake(q).then(r => { li.textContent += '  done'; show(panes[0], r); });
      clearTimeout(timer); timer = setTimeout(() => { const id = ++seq; latest = id; $$('.log li', panes[1]).forEach(x => { if (/pending/.test(x.textContent)) { x.textContent = x.textContent.replace('pending', 'cancelled'); x.className = 'x'; } });
        const l2 = log(panes[1], 'GET ?q=' + q + '  pending'); fake(q).then(r => { if (id !== latest) return; l2.textContent = 'GET ?q=' + q + '  done'; show(panes[1], r); count(r); }); }, 300);
    });
    inp.addEventListener('input', () => panes.forEach(p => { const s = $('.shown', p); s.classList.toggle('stale', !!$('b', s) && $('b', s).textContent !== 'nothing yet' && $('b', s).textContent !== inp.value.trim()); }));
  })();

  // inline message vs toast: both saves fail; one message waits for you, the other does not
  (() => {
    const st = $('.s-inl'); if (!st) return;
    $$('.pane', st).forEach(p => { const btn = $('.act', p), toast = p.dataset.k === 'toast';
      btn.addEventListener('click', () => { if (btn.hasAttribute('aria-disabled')) return; btn.textContent = 'Saving…'; btn.setAttribute('aria-disabled', 'true');
        setTimeout(() => { btn.textContent = 'Save changes'; btn.removeAttribute('aria-disabled');
          if (toast) { const t = $('.toast', p); t.textContent = "Couldn't save. Try again."; t.hidden = false; clearTimeout(t._t); t._t = setTimeout(() => { t.hidden = true; }, 3000); }
          else { const m = $('.im', p); m.hidden = false; m.innerHTML = 'Couldn\u2019t save your name. <button type="button">Try again</button>'; } }, 700); });
      p.addEventListener('click', e => { if (e.target.closest('.im button')) { $('.im', p).hidden = true; btn.focus(); btn.click(); } }); });
  })();

  // focus after actions: delete with the keyboard and see where focus goes
  (() => {
    const st = $('.s-fcs'); if (!st) return;
    const ul = $('ul', st), now = $('.now b', st); let mode = 'lost';
    const reset = () => { ul.innerHTML = ['Invoice 1042', 'Invoice 1041', 'Invoice 1040', 'Invoice 1039'].map(n => `<li><span>${n}</span><button class="ghost" type="button" aria-label="Delete ${n}">Delete</button></li>`).join(''); now.textContent = 'nothing yet'; now.className = ''; };
    const where = () => { const a = document.activeElement; if (a && st.contains(a)) { now.textContent = a.getAttribute('aria-label') || a.textContent; now.className = ''; } else { now.textContent = 'the page (lost)'; now.className = 'lost'; } };
    ul.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || e.detail > 1) return; const li = b.closest('li'), next = li.nextElementSibling || li.previousElementSibling; $('[role=status]', st).textContent = $('span', li).textContent + ' deleted'; li.remove();
      if (mode === 'kept' && next) $('button', next).focus(); else b.blur(); setTimeout(where, 30); });
    st.addEventListener('focusin', where);
    $$('.seg button', st).forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; $$('.seg button', st).forEach(x => x.setAttribute('aria-pressed', x === b)); reset(); }));
    $('.now .ghost', st).addEventListener('click', reset); reset();
  })();

  // back button: a mini browser with its own history
  (() => {
    const st = $('.s-back'); if (!st) return;
    const page = $('.page', st), url = $('.url', st), res = $('.res', st); let mode = 'no', stack = [], from;
    const shop = () => { page.innerHTML = '<p class="hd">Desk lamps</p>' + [1, 2, 3, 4, 5, 6].map(i => `<button class="th" type="button" aria-label="Open photo ${i}"></button>`).join('') + '<div class="lb" hidden><div></div></div>'; url.textContent = 'shop.example/lamps'; };
    const away = () => { page.innerHTML = '<div class="away"><b style="color:#1f2430">Search results</b><i style="width:90%"></i><i style="width:70%"></i><i style="width:80%"></i></div>'; url.textContent = 'shop.example/search?q=lamp'; };
    const reset = () => { stack = ['search']; shop(); res.textContent = 'Open a photo, then press the Back arrow.'; };
    page.addEventListener('click', e => { const t = e.target.closest('.th'); if (!t) return; from = t; $('.lb', page).hidden = false; if (mode === 'yes') { stack.push('photo'); url.textContent = 'shop.example/lamps#photo'; } res.textContent = 'Photo open. Now press the Back arrow.'; });
    $('.bk', st).addEventListener('click', () => { const lb = $('.lb', page);
      if (mode === 'yes' && stack[stack.length - 1] === 'photo') { stack.pop(); lb.hidden = true; from.focus(); url.textContent = 'shop.example/lamps'; res.innerHTML = 'Back <b>closed the photo</b>. You are still on the lamps page.'; }
      else if (page.querySelector('.th')) { away(); res.innerHTML = 'Back <b>left the page</b>. The lamps and your place are gone.'; setTimeout(reset, 2600); } });
    $$('.seg button', st).forEach(b => b.addEventListener('click', () => { mode = b.dataset.m; $$('.seg button', st).forEach(x => x.setAttribute('aria-pressed', x === b)); reset(); }));
    reset();
  })();

  // infinite + pagination
  const titles=['Morning standup notes','Hiring plan for Q1','Logo feedback round','Pricing page draft','Customer interview #12','Sprint retro','Bug: login timeout','Launch checklist','Holiday calendar','API rate limits','Design crit recap','Onboarding emails'];
  const feed=$('#inf-feed');let n=0;
  function more(k){for(let i=0;i<k&&n<60;i++,n++){const d=document.createElement('div');d.className='it';d.textContent=`#${n+1} ${titles[n%titles.length]}`;d.setAttribute('role','article');d.setAttribute('aria-label',d.textContent);d.setAttribute('aria-posinset',n+1);d.setAttribute('aria-setsize',60);d.tabIndex=n?-1:0;feed.appendChild(d)}}
  more(8);feed.addEventListener('scroll',()=>{if(feed.scrollTop+feed.clientHeight>feed.scrollHeight-20)more(5)},{passive:true});
  // keys of a feed: Page Down and Page Up go to the next and the previous item, Control+End leaves the list
  const toItem=d=>{if(!d||d.className!=='it')return;[...feed.children].forEach(x=>{x.tabIndex=x===d?0:-1});d.focus()};
  feed.addEventListener('focusin',e=>{if(e.target.tabIndex<0)toItem(e.target)});
  feed.addEventListener('keydown',e=>{const d=document.activeElement;if(e.key==='PageDown'){e.preventDefault();if(!d.nextElementSibling)more(5);toItem(d.nextElementSibling)}else if(e.key==='PageUp'){e.preventDefault();toItem(d.previousElementSibling)}else if(e.key==='End'&&e.ctrlKey){e.preventDefault();$('#pg-btns button').focus()}});
  const pf=$('#pg-feed'),pb=$('#pg-btns');let pgi=0;
  function rp(){pf.innerHTML=Array.from({length:5},(_,i)=>{const k=pgi*5+i;return `<div class="it">#${k+1} ${titles[k%titles.length]}</div>`}).join('');
    pb.innerHTML=['‹',1,2,3,'›'].map(x=>`<button class="${x===pgi+1?'on':''}"${x===pgi+1?' aria-current="page"':''} data-p="${x}"${x==='‹'?' aria-label="Previous page"':x==='›'?' aria-label="Next page"':''}>${x}</button>`).join('')}
  pb.addEventListener('click',e=>{const p=e.target.dataset.p;if(!p)return;pgi=p==='‹'?Math.max(0,pgi-1):p==='›'?Math.min(2,pgi+1):p-1;rp();pb.querySelector(`[data-p="${p}"]`).focus()});rp();

  // swipe deck
  const people=[['Ishita, 26','Loves trekking',"#f472b6,#be185d"],['Aarav, 28','Coffee and code',"#60a5fa,#1d4ed8"],['Zoya, 25','Painter',"#fbbf24,#ea580c"],['Vikram, 29','Plays the tabla',"#34d399,#047857"]];
  const deck=$('#deck');
  function fill(){deck.innerHTML='';people.slice().reverse().forEach(p=>{const c=document.createElement('div');c.className='sc';c.style.background=`linear-gradient(160deg,${p[2]})`;c.innerHTML=`${p[0]}<small>${p[1]}</small>`;deck.appendChild(c);drag(c)});front()}
  function front(){[...deck.children].forEach(c=>c.setAttribute('aria-hidden',c!==top()))}   // the cards under the top one are hidden
  function top(){return deck.lastElementChild}
  function fly(c,dir){if(c.dataset.gone)return;c.dataset.gone='';const next=c.previousElementSibling,name=x=>x.firstChild.data;$('.s-swipe [role=status]').textContent=`${dir>0?'Liked':'Skipped'} ${name(c)}. ${next?'Next: '+name(next)+', '+next.lastChild.textContent:'That was the last card. The first one comes again'}.`;c.style.transform=`translateX(${dir*260}px) rotate(${dir*25}deg)`;c.style.opacity='0';setTimeout(()=>{c.remove();front();if(!deck.children.length)setTimeout(fill,400)},300)}
  function drag(c){let x0=null,dx=0;
    c.addEventListener('pointerdown',e=>{if(c!==top())return;x0=e.clientX;c.classList.add('drag');c.setPointerCapture(e.pointerId)});
    c.addEventListener('pointermove',e=>{if(x0===null)return;dx=e.clientX-x0;c.style.transform=`translateX(${dx}px) rotate(${dx/12}deg)`});
    const end=()=>{if(x0===null)return;c.classList.remove('drag');x0=null;if(Math.abs(dx)>70)fly(c,Math.sign(dx));else c.style.transform='';dx=0};
    c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end)}
  /* the second click of a double click must not choose for the next card */ $('#sw-no').addEventListener('click',e=>{if(e.detail<2&&top())fly(top(),-1)});$('#sw-yes').addEventListener('click',e=>{if(e.detail<2&&top())fly(top(),1)});fill();

  // chat
  const log=$('#chat-log'),cf=$('#chat-form'),cin=$('#chat-in');
  function say(t,who){const d=document.createElement('div');d.className='m '+who;const w=document.createElement('span');w.className='vh';w.textContent=who==='u'?'You: ':'Assistant: ';d.append(w,t);log.appendChild(d);log.scrollTop=log.scrollHeight}
  const replies=['Thanks! I have passed that to the delivery team.','Sure. Your package is in Nagpur and on schedule.','Done. You will get an SMS with the new address.'];let ri=0;
  cf.addEventListener('submit',e=>{e.preventDefault();const t=cin.value.trim();if(!t)return;say(t,'u');cin.value='';setTimeout(()=>say(replies[ri++%3],'b'),600)});
  $$('#chat-log .qr button').forEach(b=>b.addEventListener('click',e=>{if(e.detail>1)return;say(b.textContent,'u');setTimeout(()=>say(replies[ri++%3],'b'),600)}));

  // modal + toast
  const ov=$('#mo-ov'),toast=$('#mo-toast');let tt;
  const moOpen=$('#mo-open'),moDlg=ov.querySelector('[role=dialog]');
  const moClose=()=>{ov.hidden=true;moDlg.removeAttribute('aria-modal');moOpen.focus()};
  moOpen.addEventListener('click',()=>{ov.hidden=false;moDlg.setAttribute('aria-modal','true');clearTimeout(tt);toast.hidden=true;$('#mo-cancel').focus()});
  $('#mo-cancel').addEventListener('click',moClose);
  ov.addEventListener('mousedown',e=>{if(!e.target.closest('button'))e.preventDefault()});   // a click on the words keeps the focus, so Escape still works
  ov.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();moClose();return}
    if(e.key==='Tab'){const f=[...moDlg.querySelectorAll('button')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
  const moHide=()=>{clearTimeout(tt);const had=toast.contains(document.activeElement);toast.hidden=true;if(had)moOpen.focus()};
  const moUndo=$('#mo-undo'),moMsg=toast.firstChild;
  $('#mo-del').addEventListener('click',()=>{ov.hidden=true;moDlg.removeAttribute('aria-modal');moMsg.nodeValue='Project deleted';moUndo.hidden=false;toast.hidden=false;moUndo.focus()});
  const moWait=()=>{if(moUndo.hidden)return;clearTimeout(tt);if(!toast.hidden&&!toast.matches(':hover')&&!toast.contains(document.activeElement))tt=setTimeout(moHide,10000)};   // the 10 seconds stand still while the focus or the pointer is on the message
  toast.addEventListener('pointerenter',()=>{if(!moUndo.hidden)clearTimeout(tt)});toast.addEventListener('pointerleave',moWait);toast.addEventListener('focusout',()=>setTimeout(moWait));
  moUndo.addEventListener('click',()=>{clearTimeout(tt);moMsg.nodeValue='Project restored';moOpen.focus();moUndo.hidden=true;tt=setTimeout(()=>{toast.hidden=true},4000)});   // R-12: Undo says what happened in the same status toast, then focus returns to the button that started it

  // fake countdown
  let s=299;const dt=$('#dp-t');setInterval(()=>{s=s<=0?299:s-1;dt.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')},1000);

  /* ===== v2 ===== */
