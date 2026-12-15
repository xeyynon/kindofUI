/* ---------- Compare tool: 12 styles as tokens, 7 everyday screens, and a mixer that takes each token group from any style ---------- */
(() => {
  const NAMES = { minimal: 'Minimalism', glass: 'Glassmorphism', liquid: 'Liquid Glass', neu: 'Neumorphism', nb: 'Neo-brutalism', bru: 'Brutalism', mat: 'Material', flat: 'Flat', skeu: 'Skeuomorphism', clay: 'Claymorphism', dark: 'Dark UI', retro: 'Retro / Y2K' };
  const SYS = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
  const neuOut = (x, b) => `${x}px ${x}px ${b}px color-mix(in srgb,var(--k-surface-solid) 84%,#000),-${x}px -${x}px ${b}px color-mix(in srgb,var(--k-surface-solid) 40%,#fff)`;
  const neuIn = 'inset 3px 3px 6px color-mix(in srgb,var(--k-surface-solid) 84%,#000),inset -3px -3px 6px color-mix(in srgb,var(--k-surface-solid) 40%,#fff)';
  // Four groups. Colours: every colour role. Shape: border widths and corner radii. Depth: shadows, blur, text shadow. Type: font, size, spacing, weights.
  const G = {
    C: ['stage', 'fg', 'muted', 'surface', 'surface-solid', 'card-bc', 'accent', 'on-accent', 'accent-ink', 'line', 'field', 'field-ink', 'field-bc', 'btn-bc'],
    S: ['bw', 'btn-bw', 'field-bw', 'radius', 'radius-btn', 'radius-field'],
    D: ['shadow', 'btn-shadow', 'field-shadow', 'blur', 'tshadow'],
    T: ['font', 'scale', 'track', 'head-weight', 'btn-weight']
  };
  const GN = { C: 'Colors', S: 'Shape', D: 'Depth', T: 'Type' };
  const row = (keys, vals) => Object.fromEntries(keys.map((k, i) => [k, vals[i]]));
  const def = (c, s, d, t) => ({ C: row(G.C, c), S: row(G.S, s), D: row(G.D, d), T: row(G.T, t) });
  const W = 'rgba(255,255,255,';
  const BEVEL = '#fff #404040 #404040 #fff', SUNK = '#404040 #fff #fff #404040';
  const T = {
    minimal: def(['#ffffff', '#111111', '#666666', '#ffffff', '#ffffff', '#e6e6e6', '#111111', '#ffffff', '#111111', '#d9d9d9', '#ffffff', '#111111', '#cfcfcf', 'transparent'],
      ['1px', '1px', '1px', '6px', '4px', '4px'], ['none', 'none', 'none', 'none', 'none'], [SYS, '1', 'normal', '600', '600']),
    glass: def(['radial-gradient(circle at 20% 25%,#ff6fae 0,transparent 35%),radial-gradient(circle at 80% 75%,#6f8bff 0,transparent 40%),#191d3a', '#ffffff', W + '.78)', W + '.14)', '#3a3f66', W + '.4)', W + '.92)', '#222222', '#ffffff', W + '.35)', W + '.12)', '#ffffff', W + '.4)', 'transparent'],
      ['1px', '1px', '1px', '18px', '10px', '10px'], ['0 8px 32px rgba(0,0,0,.25)', 'none', 'none', 'blur(14px)', 'none'], [SYS, '1', 'normal', '600', '600']),
    liquid: def(['repeating-linear-gradient(60deg,rgba(255,255,255,.1) 0 14px,transparent 14px 28px),linear-gradient(150deg,#ff9966,#ff5e62 35%,#8e2de2 70%,#00c6ff)', '#ffffff', W + '.85)', W + '.1)', '#9a4a8a', W + '.5)', W + '.3)', '#ffffff', '#ffffff', W + '.45)', W + '.14)', '#ffffff', W + '.5)', W + '.5)'],
      ['0px', '0px', '1px', '28px', '999px', '999px'], ['inset 1.5px 1.5px 0 rgba(255,255,255,.8),inset -1px -1px 0 rgba(255,255,255,.3),inset 0 0 20px rgba(255,255,255,.2),0 10px 26px rgba(0,0,0,.22)', 'inset 1px 1px 0 rgba(255,255,255,.8)', 'inset 1px 1px 0 rgba(255,255,255,.5)', 'blur(3px) saturate(190%)', '0 1px 3px rgba(0,0,0,.25)'], [SYS, '1', 'normal', '600', '600']),
    neu: def(['#e2e7ee', '#4f5867', '#6b7483', '#e2e7ee', '#e2e7ee', 'transparent', '#e2e7ee', '#2f6fd8', '#3b82f6', '#c9d0da', '#e2e7ee', '#3b4351', 'transparent', 'transparent'],
      ['0px', '0px', '0px', '18px', '12px', '12px'], [neuOut(9, 18), neuOut(5, 10), neuIn, 'none', 'none'], [SYS, '1', 'normal', '700', '700']),
    nb: def(['#ffe066', '#000000', '#333333', '#ffffff', '#ffffff', '#000000', '#ff6b9d', '#000000', '#ff6b9d', '#000000', '#ffffff', '#000000', '#000000', '#000000'],
      ['3px', '3px', '3px', '10px', '8px', '8px'], ['7px 7px 0 var(--k-fg)', '4px 4px 0 var(--k-fg)', '3px 3px 0 var(--k-fg)', 'none', 'none'], [SYS, '1', 'normal', '800', '700']),
    bru: def(['#ffffff', '#000000', '#333333', '#ffffff', '#ffffff', '#000000', '#eeeeee', '#000000', '#0000ee', '#000000', '#ffffff', '#000000', '#767676', '#f4f4f4 #767676 #767676 #f4f4f4'],
      ['1px', '2px', '1px', '0px', '0px', '0px'], ['none', 'none', 'none', 'none', 'none'], ['"Times New Roman",Times,serif', '1.08', 'normal', '700', '400']),
    mat: def(['#fdf7ff', '#1d1b20', '#49454f', '#ffffff', '#ffffff', 'transparent', '#6750a4', '#ffffff', '#6750a4', '#cac4d0', '#ffffff', '#1d1b20', '#79747e', 'transparent'],
      ['0px', '0px', '1px', '16px', '20px', '4px'], ['0 2px 6px rgba(0,0,0,.15),0 1px 2px rgba(0,0,0,.1)', 'none', 'none', 'none', 'none'], ['Roboto,' + SYS, '1', '.01em', '500', '500']),
    flat: def(['#ecf0f1', '#ffffff', '#eaf4fb', '#3498db', '#3498db', 'transparent', '#e74c3c', '#ffffff', '#2ecc71', W + '.5)', '#ffffff', '#2c3e50', 'transparent', 'transparent'],
      ['0px', '0px', '0px', '0px', '0px', '0px'], ['none', 'none', 'none', 'none', 'none'], [SYS, '1', 'normal', '700', '700']),
    skeu: def(['repeating-linear-gradient(90deg,#8a5a34 0 14px,#7d5030 14px 28px,#94633b 28px 40px)', '#3b2a1a', '#6b5640', 'linear-gradient(#fdfbf5,#ece6d6)', '#f5f0e4', '#b9ab8c', 'linear-gradient(#6fcf6f,#2f8f2f)', '#ffffff', '#3f9f3f', '#cbbd9e', '#ffffff', '#3b2a1a', '#a8997a', '#1f6b1f'],
      ['1px', '1px', '1px', '8px', '8px', '5px'], ['0 10px 20px rgba(0,0,0,.45),inset 0 1px 0 #fff', 'inset 0 1px 0 rgba(255,255,255,.5),0 2px 3px rgba(0,0,0,.3)', 'inset 0 2px 3px rgba(0,0,0,.18)', 'none', '0 1px 0 rgba(255,255,255,.7)'], ['Georgia,"Times New Roman",serif', '1', 'normal', '700', '700']),
    clay: def(['#efe4ff', '#3b2a5c', '#6a5a8c', '#ffffff', '#ffffff', 'transparent', '#ffb4c6', '#3b2a5c', '#8a63d2', '#e2d6f7', '#f6f0ff', '#3b2a5c', 'transparent', 'transparent'],
      ['0px', '0px', '0px', '30px', '18px', '16px'], ['12px 14px 26px rgba(138,99,210,.35),inset -6px -6px 14px rgba(160,120,220,.25),inset 6px 6px 12px #fff', 'inset -4px -4px 8px rgba(0,0,0,.12),inset 4px 4px 8px rgba(255,255,255,.6),4px 6px 12px rgba(255,120,160,.35)', 'inset 3px 3px 6px rgba(138,99,210,.18),inset -3px -3px 6px #fff', 'none', 'none'], [SYS, '1', 'normal', '800', '700']),
    dark: def(['#0c0e12', '#e8eaf0', '#9aa3b2', '#171a21', '#171a21', '#262b35', '#8aa2ff', '#0c0e12', '#8aa2ff', '#2e3440', '#0f1116', '#e8eaf0', '#2e3440', 'transparent'],
      ['1px', '1px', '1px', '12px', '8px', '8px'], ['0 10px 30px rgba(0,0,0,.4)', 'none', 'none', 'none', 'none'], [SYS, '1', 'normal', '600', '600']),
    retro: def(['#008080', '#000000', '#404040', '#c0c0c0', '#c0c0c0', BEVEL, '#c0c0c0', '#000000', '#000080', '#808080', '#ffffff', '#000000', SUNK, BEVEL],
      ['2px', '2px', '2px', '0px', '0px', '0px'], ['none', 'none', 'none', 'none', 'none'], ['"VT323",monospace', '1.2', 'normal', '400', '400'])
  };
  /* Error colour per style, readable on that style's surface */
  const DANGER = { minimal: '#c62828', glass: '#ffd1d1', liquid: '#fff0f0', neu: '#b3261e', nb: '#c00000', bru: '#cc0000', mat: '#b3261e', flat: '#ffe08a', skeu: '#a32020', clay: '#c0264b', dark: '#ff8a80', retro: '#800000' };
  G.C.push('danger'); Object.keys(T).forEach(k => { T[k].C.danger = DANGER[k]; });
  const ic = d => `<svg class="kx-ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = { list: '<path d="M6 4h8M6 8h8M6 12h8M2.5 4h.01M2.5 8h.01M2.5 12h.01"/>', link: '<path d="M6.5 9.5a3 3 0 0 0 4.2 0l2.3-2.3a3 3 0 0 0-4.2-4.2l-.9.9"/><path d="M9.5 6.5a3 3 0 0 0-4.2 0L3 8.8a3 3 0 0 0 4.2 4.2l.9-.9"/>', undo: '<path d="M5 3 2 6l3 3"/><path d="M2 6h7a4 4 0 0 1 0 8H7"/>',
    heart: '<path d="M8 13.5S2 10 2 5.8A3 3 0 0 1 8 4.4a3 3 0 0 1 6 1.4C14 10 8 13.5 8 13.5Z"/>', chat: '<path d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z"/>', share: '<path d="M8 2v8M5 5l3-3 3 3M3 9v4.5h10V9"/>', search: '<circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/>',
    folder: '<path d="M1.5 4.5v8h13v-7H8L6.5 4h-5z"/>', bell: '<path d="M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3z"/><path d="M6.5 14h3"/>', check: '<path d="m3 8.5 3 3 7-7"/>' };
  const av = (t, big) => `<span class="kx-av${big ? ' kx-av-l' : ''}" aria-hidden="true">${t}</span>`;
  const row2 = (a, b, cls) => `<div class="kx-row kx-between${cls ? ' ' + cls : ''}"><span>${a}</span><span>${b}</span></div>`;
  /* Screens: id, tab label, group, html, error text, loading text, what it is (for the prompt). Every screen reads only the tokens. .kx-main is the action the State switch acts on. */
  const SCR = [
    ['pricing', 'Pricing', 'mkt', '<div class="kx-card kx-pad kx-w220 kx-stack"><span class="kx-small kx-muted">PRO PLAN</span><div class="kx-price kx-h">₹499<span> / month</span></div><ul class="kx-list"><li>Unlimited projects</li><li>Priority support</li><li>Custom domain</li></ul><button class="kx-btn kx-full kx-main" type="button">Upgrade</button></div>',
      'Payment failed. Try another card.', 'Upgrading…', 'A pricing card: plan name, monthly price, three included features and an Upgrade button.'],
    ['navbar', 'Landing', 'mkt', '<div class="kx-col"><div class="kx-card kx-bar"><span class="kx-h">Northwind</span><span class="kx-links"><span class="on">Home</span><span>Docs</span><span class="hide-n">Pricing</span></span><button class="kx-btn kx-sm" type="button">Sign up</button></div><div class="kx-card kx-pad kx-stack"><div class="kx-h kx-title">Run your shop from one place</div><p class="kx-p kx-muted">Payments, stock and invoices together.</p><div class="kx-row"><button class="kx-btn kx-main" type="button">Start free</button><button class="kx-btn kx-ghost" type="button">See demo</button></div></div></div>',
      "Couldn't start your trial. Try again.", 'Starting…', 'The top of a landing page: a navbar with logo, links and Sign up. Below it, a hero with a headline, one line of copy, a primary Start free button and a secondary See demo button.'],
    ['product', 'Product card', 'mkt', '<div class="kx-card kx-prod kx-w220"><div class="kx-img"></div><div class="kx-pads kx-stack"><div class="kx-row kx-between"><span class="kx-h">Desk lamp</span><span class="kx-h">₹1,299</span></div><span class="kx-small kx-muted">Warm white, rated 4.6 of 5</span><button class="kx-btn kx-full kx-main" type="button">Add to cart</button></div></div>',
      'Out of stock in this colour.', 'Adding…', 'A product card: image, name, price, a short detail line and an Add to cart button.'],
    ['paywall', 'Paywall', 'mkt', '<div class="kx-card kx-pad kx-w260 kx-stack"><span class="kx-small kx-muted">NORTHWIND PLUS</span><div class="kx-h kx-title">Get more from every order</div><ul class="kx-list"><li>Free delivery on every order</li><li>Early access to sales</li><li>Priority support</li></ul><span class="kx-small kx-muted">7 days free, then ₹149 a month. Cancel anytime.</span><div class="kx-row"><button class="kx-btn kx-ghost kx-sm" type="button">Not now</button><button class="kx-btn kx-sm kx-grow kx-main" type="button">Start free trial</button></div></div>',
      'Could not start the trial. You have not been charged.', 'Starting trial…', 'An honest upgrade screen: plan name, a headline, three benefits and the price after the free trial with "Cancel anytime". It has a Not now button and a Start free trial button. It has no fake timers and no words that try to make the user feel guilty.'],
    ['cookie', 'Cookie consent', 'mkt', '<div class="kx-card kx-pad kx-w260"><div class="kx-h kx-title">Cookies</div><p class="kx-p kx-muted kx-small" style="margin:.3em 0 .4em">We use cookies to run the site and, if you agree, to count visits.</p><div class="kx-set"><span>Necessary</span><span class="kx-small kx-muted">Always on</span></div>' + [['Analytics', 0], ['Marketing', 0]].map(([l, on]) => `<div class="kx-set"><span>${l}</span><button class="kx-tog" type="button" role="switch" aria-checked="${!!on}" aria-label="${l} cookies"></button></div>`).join('') + '<div class="kx-row kx-even" style="margin-top:.6em"><button class="kx-btn kx-sm" type="button">Reject all</button><button class="kx-btn kx-sm kx-main" type="button">Accept all</button></div></div>',
      "Couldn't save your choice. We will ask again next time.", 'Saving…', 'A cookie consent panel: one line of why, Necessary (always on), and switches for Analytics and Marketing (off by default). The Reject all and Accept all buttons have equal weight.'],
    ['stats', 'Dashboard', 'web', '<div class="kx-col" style="width:min(100%,300px)"><div class="kx-stats"><div class="kx-card kx-pads"><div class="kx-small kx-muted">Revenue</div><div class="kx-num kx-h">₹4.2L</div><div class="kx-small kx-muted">up 12% this month</div></div><div class="kx-card kx-pads"><div class="kx-small kx-muted">Orders</div><div class="kx-num kx-h">1,284</div><div class="kx-small kx-muted">38 waiting</div></div></div><div class="kx-card kx-pads"><div class="kx-row kx-between kx-small"><span class="kx-h">Weekly sales</span><button class="kx-btn kx-sm kx-main" type="button">Export</button></div><div class="kx-bars">' + [42, 58, 50, 71, 64, 88, 76].map(h => `<i style="--h:${h}%"></i>`).join('') + '</div></div></div>',
      'Export failed. Try a smaller date range.', 'Exporting…', 'A dashboard: two stat tiles (revenue and orders, each with a short trend line), and a weekly sales bar chart with an Export button.'],
    ['inbox', 'Inbox', 'web', '<div class="kx-card kx-w320"><div class="kx-row kx-between kx-pads kx-line"><span class="kx-h">Inbox</span><button class="kx-btn kx-sm kx-main" type="button">Compose</button></div><ul class="kx-rows">'
      + [['AK', 'Asha Kumar', 'Invoice 1042 is ready', '10:24', 1, 0], ['NS', 'Northwind Support', 'Your ticket was answered', '9:02', 1, 1], ['RM', 'Ravi Menon', 'Lunch on Friday?', 'Yesterday', 0, 0], ['PS', 'Priya Shah', 'Design review notes', 'Mon', 0, 0]]
        .map(([i, n, s, t, u, sel]) => `<li class="kx-mail${u ? ' unread' : ''}${sel ? ' sel' : ''}"${sel ? ' aria-current="true"' : ''}>${av(i)}<span class="kx-mid"><b>${n}</b><span class="kx-muted kx-trunc">${s}</span></span><span class="kx-small kx-muted">${t}</span>${u ? '<span class="kx-dot" aria-hidden="true"></span><span class="kx-sr">Unread</span>' : ''}</li>`).join('') + '</ul></div>',
      "Couldn't load new mail. We will try again in 30 seconds.", 'Opening…', 'An inbox: a header with Compose, then message rows with initials avatar, sender, subject preview and time. Unread rows are bold with a dot (not colour alone), and one row is selected.'],
    ['editor', 'Editor', 'web', '<div class="kx-card kx-w320"><div class="kx-row kx-pads kx-line kx-tools" role="toolbar" aria-label="Formatting"><button class="kx-icbtn" type="button" aria-label="Bold"><b>B</b></button><button class="kx-icbtn" type="button" aria-label="Italic"><i>I</i></button><button class="kx-icbtn" type="button" aria-label="Bulleted list">' + ic(I.list) + '</button><button class="kx-icbtn" type="button" aria-label="Link">' + ic(I.link) + '</button><button class="kx-icbtn" type="button" aria-label="Undo">' + ic(I.undo) + '</button></div><div class="kx-pads kx-stack"><div class="kx-h kx-title">Q4 launch plan</div><div class="kx-doc" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Document text">Ship the new checkout by 12 December. Asha owns payments, Ravi owns the email flow.</div><div class="kx-row kx-between"><span class="kx-small kx-muted">17 words, saved</span><button class="kx-btn kx-sm kx-main" type="button">Publish</button></div></div></div>',
      "Couldn't save. Your changes are kept on this device.", 'Publishing…', 'A document editor: a toolbar for text format (bold, italic, list, link, undo, each with an accessible name), a title and an editable text area. Below them, a word count with save status and a Publish button.'],
    ['table', 'Data table', 'web', '<div class="kx-card kx-w320 kx-pads kx-stack"><div class="kx-h">Invoices</div><table class="kx-table"><thead><tr><th scope="col">Invoice</th><th scope="col" class="hide-n">Customer</th><th scope="col">Status</th><th scope="col" class="kx-num-c">Amount</th></tr></thead><tbody>'
      + [['1042', 'Asha Kumar', 'Paid', '₹4,980'], ['1041', 'Ravi Menon', 'Due', '₹1,250'], ['1040', 'Priya Shah', 'Overdue', '₹7,400'], ['1039', 'Meera Iyer', 'Paid', '₹2,160']].map(([n, c, s, a]) => `<tr><td>${n}</td><td class="hide-n">${c}</td><td><span class="kx-status s-${s.toLowerCase()}">${s}</span></td><td class="kx-num-c">${a}</td></tr>`).join('')
      + '</tbody></table><div class="kx-row kx-between"><span class="kx-small kx-muted">1 to 4 of 26</span><span class="kx-row"><button class="kx-btn kx-ghost kx-sm" type="button" disabled>Previous</button><button class="kx-btn kx-sm kx-main" type="button">Next</button></span></div></div>',
      "Couldn't load page 2. Try again.", 'Loading…', 'A data table of invoices: number, customer, status written as text (Paid, Due, Overdue) and amount, with Previous and Next page buttons.'],
    ['settings', 'Settings', 'web', '<div class="kx-card kx-pad kx-w260"><div class="kx-h kx-title" style="margin-bottom:.5em">Notifications</div>' + [['Email updates', 1], ['Push alerts', 0], ['Weekly summary', 1]].map(([l, on]) => `<div class="kx-set"><span>${l}</span><button class="kx-tog" type="button" role="switch" aria-checked="${!!on}" aria-label="${l}"></button></div>`).join('') + '<div class="kx-row kx-end" style="margin-top:.7em"><button class="kx-btn kx-ghost kx-sm" type="button">Cancel</button><button class="kx-btn kx-sm kx-main" type="button">Save</button></div></div>',
      "Couldn't save your settings. Try again.", 'Saving…', 'A settings panel: a heading, three labelled switches, and Cancel and Save buttons.'],
    ['dialog', 'Dialog', 'web', '<div class="kx-behind" aria-hidden="true"><div class="kx-card"><i style="width:40%"></i></div><div class="kx-card"><i style="width:70%"></i><i style="width:50%"></i></div><div class="kx-card"><i style="width:60%"></i><i style="width:35%"></i></div></div><div class="kx-scrim"></div><div class="kx-card kx-pad kx-w260 kx-stack kx-dialog"><div class="kx-h kx-title">Delete this project?</div><p class="kx-p kx-muted">Northwind and its 24 files move to Trash. You can restore them for 30 days.</p><div class="kx-row kx-end"><button class="kx-btn kx-ghost kx-sm" type="button">Cancel</button><button class="kx-btn kx-sm kx-main" type="button">Delete</button></div></div>',
      "Couldn't delete. Check your connection.", 'Deleting…', 'A confirm dialog over a dimmed page: a question naming the thing, one line on what happens, Cancel and Delete.'],
    ['chat', 'Chat', 'web', '<div class="kx-card kx-w320"><div class="kx-row kx-pads kx-line">' + av('AK') + '<span class="kx-mid"><b>Asha Kumar</b><span class="kx-small kx-muted">Online</span></span></div><div class="kx-msgs">'
      + [['them', 'Is the desk lamp back in stock?'], ['me', 'Yes, warm white is back today.'], ['them', 'Great, can you hold one for me?'], ['me', 'Done. It is in your cart for 24 hours.']].map(([w, t]) => `<p class="kx-msg ${w}">${t}</p>`).join('')
      + '</div><div class="kx-row kx-pads kx-line-t"><input class="kx-field kx-grow" aria-label="Message" placeholder="Write a message"><button class="kx-btn kx-sm kx-main" type="button">Send</button></div></div>',
      'Message not sent. Try again.', 'Sending…', 'A chat: a header with the person and their status, message bubbles from both sides, and a message field with Send.'],
    ['signin', 'Sign in', 'app', '<div class="kx-card kx-pad kx-w260 kx-stack"><div class="kx-h kx-title">Sign in</div><label class="kx-lab">Email<input class="kx-field" type="email" value="asha@studio.in" autocomplete="off"></label><label class="kx-lab">Password<input class="kx-field" type="password" value="northwind22" autocomplete="off"></label><span class="kx-small kx-muted">Forgot password?</span><button class="kx-btn kx-full kx-main" type="button">Sign in</button></div>',
      'That password does not match this email.', 'Signing in…', 'A sign in form: email and password fields with labels, a Forgot password link and a Sign in button.'],
    ['social', 'Google / Apple sign in', 'app', '<div class="kx-card kx-pad kx-w260 kx-stack"><div class="kx-h kx-title">Create your account</div><button class="kx-btn kx-ghost kx-full" type="button">Continue with Google</button><button class="kx-btn kx-ghost kx-full" type="button">Continue with Apple</button><div class="kx-or kx-small kx-muted"><span>or</span></div><input class="kx-field" type="email" aria-label="Email" value="asha@studio" autocomplete="off"><button class="kx-btn kx-full kx-main" type="button">Continue with email</button></div>',
      'Enter an email address like name@example.com.', 'Sending link…', 'A create account screen: Continue with Google and Continue with Apple buttons (text labels), an "or" divider, an email field and Continue with email.'],
    ['onboarding', 'Onboarding', 'app', '<div class="kx-card kx-pad kx-w260 kx-stack kx-center"><div class="kx-illus" aria-hidden="true"></div><span class="kx-small kx-muted">Step 2 of 3</span><div class="kx-h kx-title">Track every order</div><p class="kx-p kx-muted">See where each parcel is and get a note when it ships.</p><div class="kx-dots" aria-hidden="true"><i></i><i class="on"></i><i></i></div><div class="kx-row kx-between"><button class="kx-btn kx-ghost kx-sm" type="button">Skip</button><button class="kx-btn kx-sm kx-main" type="button">Next</button></div></div>',
      "Couldn't turn on order tracking. You can do it later in Settings.", 'Loading…', 'An onboarding step: a picture area, "Step 2 of 3" in text, a title, one line of benefit, step dots, and Skip and Next.'],
    ['feed', 'Feed post', 'app', '<div class="kx-card kx-w260"><div class="kx-row kx-pads">' + av('MI') + '<span class="kx-mid"><b>Meera Iyer</b><span class="kx-small kx-muted">2 hours ago</span></span></div><p class="kx-p kx-post">Finished the reading nook. The lamp makes it.</p><div class="kx-img kx-img-s"></div><div class="kx-row kx-pads kx-acts"><button class="kx-act kx-main" type="button" aria-pressed="false">' + ic(I.heart) + '<span>128</span><span class="kx-sr">likes, like this post</span></button><button class="kx-act" type="button">' + ic(I.chat) + '<span>14</span><span class="kx-sr">comments</span></button><button class="kx-act" type="button" aria-label="Share">' + ic(I.share) + '</button></div></div>',
      "Couldn't like this post. Try again.", 'Saving…', 'A social feed post: author avatar, name and time, a short caption, an image, and like, comment and share buttons with counts.'],
    ['search', 'Search', 'app', '<div class="kx-card kx-pads kx-w280 kx-stack"><div class="kx-row"><input class="kx-field kx-grow" type="search" aria-label="Search products" value="desk lamp"><button class="kx-btn kx-sm kx-main" type="button" aria-label="Search">' + ic(I.search) + '</button></div><div class="kx-chips" role="group" aria-label="Filters"><button class="kx-chip" type="button" aria-pressed="true">Under ₹2,000</button><button class="kx-chip" type="button" aria-pressed="true">In stock</button><button class="kx-chip" type="button" aria-pressed="false">Warm white</button></div><ul class="kx-rows kx-res">'
      + [['Desk lamp', '₹1,299', 'Rated 4.6, free delivery'], ['Clip-on reading lamp', '₹849', 'Rated 4.3, arrives Friday'], ['Mini desk lamp', '₹599', 'Rated 4.1, 3 colours']].map(([n, pr, m]) => `<li>${row2('<b>' + n + '</b>', pr)}<span class="kx-small kx-muted">${m}</span></li>`).join('') + '</ul></div>',
      'Nothing matches all three filters. Try removing one.', 'Searching…', 'Search results: a search field with a Search button, filter toggles (pressed state visible), and result rows with name, price and a short detail.'],
    ['profile', 'Profile', 'app', '<div class="kx-card kx-pad kx-w260 kx-stack kx-center">' + av('MI', 1) + '<div><div class="kx-h kx-title">Meera Iyer</div><span class="kx-small kx-muted">@meera, Pune</span></div><div class="kx-trio"><span><b class="kx-h">48</b><span class="kx-small kx-muted">Orders</span></span><span><b class="kx-h">12</b><span class="kx-small kx-muted">Reviews</span></span><span><b class="kx-h">4.9</b><span class="kx-small kx-muted">Rating</span></span></div><div class="kx-row kx-even"><button class="kx-btn kx-sm kx-main" type="button">Edit profile</button><button class="kx-btn kx-ghost kx-sm" type="button">Share</button></div></div>',
      "Couldn't save your photo. Use a JPG or PNG under 5 MB.", 'Saving…', 'A profile: large initials avatar, name and handle, three stats (orders, reviews, rating), and Edit profile and Share buttons.'],
    ['checkout', 'Checkout', 'app', '<div class="kx-card kx-pads kx-w280 kx-stack kx-tight"><div class="kx-h kx-title">Checkout</div>' + row2('Desk lamp × 1', '₹1,299') + row2('Warm bulb × 2', '₹198') + '<hr class="kx-hr">' + row2('<span class="kx-muted">Delivery</span>', '<span class="kx-muted">Free</span>') + row2('<b class="kx-h">Total</b>', '<b class="kx-h">₹1,497</b>') + row2('<span class="kx-small kx-muted">UPI, asha@okbank</span>', '<span class="kx-small kx-muted">Change</span>') + '<button class="kx-btn kx-full kx-main" type="button">Pay ₹1,497</button></div>',
      'Payment declined by your bank. You have not been charged.', 'Paying…', 'A checkout summary: two line items with prices, delivery, the total, the payment method with Change, and a Pay button with the amount on it.'],
    ['empty', 'Empty state', 'app', '<div class="kx-card kx-pad kx-w260 kx-stack kx-center"><span class="kx-bigic">' + ic(I.folder) + '</span><div class="kx-h kx-title">No projects yet</div><p class="kx-p kx-muted">Projects you create or join show up here.</p><button class="kx-btn kx-main" type="button">Create project</button><button class="kx-btn kx-ghost kx-sm" type="button">Import from a file</button></div>',
      "Couldn't create the project. Try again.", 'Creating…', 'An empty state: a simple outline icon, "No projects yet", one line on what goes here, a Create project button and a secondary Import option.'],
    ['notify', 'Notification prompt', 'app', '<div class="kx-card kx-pad kx-w260 kx-stack kx-center"><span class="kx-bigic">' + ic(I.bell) + '</span><div class="kx-h kx-title">Turn on order updates?</div><p class="kx-p kx-muted">We will tell you when an order ships and arrives. Nothing else.</p><div class="kx-row kx-even"><button class="kx-btn kx-ghost kx-sm" type="button">Not now</button><button class="kx-btn kx-sm kx-main" type="button">Allow</button></div></div>',
      "Couldn't turn on notifications. Check your phone settings.", 'Turning on…', 'A notification permission prompt that shows before the system prompt. It has an icon, the question, one honest line on what the user will get, and Not now and Allow.']
  ].map(([id, label, group, html, err, busy, what]) => ({ id, label, group, html, err, busy, what }));
  const GROUPS = [['mkt', 'Marketing'], ['web', 'Web app'], ['app', 'Mobile app']];
  $('#compare')._agent = { styles: NAMES, groups: GROUPS, screens: SCR.map(({ id, label, group, what }) => ({ id, label, group, what })) };
  const STATES = [['', 'Normal'], ['hover', 'Hover'], ['focus', 'Focus'], ['disabled', 'Disabled'], ['error', 'Error'], ['loading', 'Loading']];
  const CARD = { minimal: 'minimal', glass: 'glass', liquid: 'liquidglass', neu: 'neu', nb: 'neobrutal', bru: 'brutal', mat: 'material', flat: 'flat', skeu: 'skeuo', clay: 'clay', dark: 'darkui', retro: 'retro' };
  const tabs = $('#cmp-tabs'), groups = $('#cmp-groups'), panels = $$('.cmpp');
  if (!tabs || panels.length < 2) return;
  let scr = 'pricing';
  const grpOf = id => SCR.find(s => s.id === id).group;
  groups.innerHTML = GROUPS.map(([g, l]) => `<button type="button" data-grp="${g}" aria-pressed="${g === 'mkt'}">${l}<span class="kn">${SCR.filter(s => s.group === g).length}</span></button>`).join('');
  tabs.innerHTML = SCR.map(s => `<button type="button" data-scr="${s.id}" aria-pressed="${s.id === scr}"${s.group !== 'mkt' ? ' hidden' : ''}>${s.label}</button>`).join('');
  const showGroup = g => { $$('button', groups).forEach(b => b.setAttribute('aria-pressed', b.dataset.grp === g)); $$('button', tabs).forEach(b => { b.hidden = grpOf(b.dataset.scr) !== g; }); };

  // Colour maths for the contrast readout. A colour the browser can't read as one flat colour (a gradient) or a see-through one can't be measured honestly, so it says so.
  const probe = document.createElement('i'); probe.style.display = 'none'; document.body.appendChild(probe);
  const rgb = v => { probe.style.color = ''; probe.style.color = v; if (!probe.style.color) return null; const m = getComputedStyle(probe).color.match(/[\d.]+/g); return m ? m.map(Number) : null; };
  const lum = c => { const f = x => (x /= 255) <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const ratio = (fg, bg) => { const a = rgb(fg), b = rgb(bg); if (!a || !b || (b[3] !== undefined && b[3] < 1) || (a[3] !== undefined && a[3] < 1)) return null; const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const grade = r => r === null ? 'see-through, check by eye' : r.toFixed(1) + ':1 ' + (r >= 7 ? 'passes AAA' : r >= 4.5 ? 'passes AA' : r >= 3 ? 'large text only' : 'fails');
  const isFlat = v => !/gradient/.test(v);
  const copyOut = (b, text, back) => { const show = t => { b.textContent = t; announce(t); setTimeout(() => { b.textContent = back; }, 1400); }, done = () => show('Copied'), fail = () => show('Copy failed'); try { navigator.clipboard.writeText(text).then(done, fail); } catch (_) { fail(); } };

  panels.forEach((p, n) => {
    const side = n ? 'Right' : 'Left', sel = $('select', p), st = $('.cmpst', p), mix = $$('.cmpmix select', p), read = $('.cmpread', p), hint = $('.cmphint', p), copy = $('.cmpcopy', p), cprompt = $('.cmpprompt', p), stSel = $('.cmpstate', p);
    sel.innerHTML = Object.keys(T).map(k => `<option value="${k}">${NAMES[k]}</option>`).join('');
    sel.value = n ? 'nb' : 'neu';
    stSel.innerHTML = STATES.map(([v, l]) => `<option value="${v}">${l}</option>`).join('');
    mix.forEach(m => { m.innerHTML = `<option value="">Same as ${side.toLowerCase()} style</option>` + Object.keys(T).map(k => `<option value="${k}">${NAMES[k]}</option>`).join(''); });
    const src = g => { const m = mix.find(x => x.dataset.g === g); return (m && m.value) || sel.value; };
    const tokens = () => { const o = {}; Object.keys(G).forEach(g => Object.assign(o, T[src(g)][g])); return o; };
    const label = () => { const base = sel.value, diff = Object.keys(G).filter(g => src(g) !== base); return diff.length ? NAMES[base] + ' with ' + diff.map(g => GN[g].toLowerCase() + ' from ' + NAMES[src(g)]).join(', ') : NAMES[base]; };
    const tokenCss = () => { const t = tokens(); return `/* ${label()}: tokens from kindofui Compare */\n:root {\n` + Object.keys(G).map(g => `  /* ${GN[g]} */\n` + G[g].map(k => `  --${k}: ${t[k].replace(/--k-/g, '--')};`).join('\n')).join('\n') + '\n}\n'; };
    const applyState = S => {
      const state = stSel.value, main = $('.kx-main', st), field = $('.kx-field', st);
      if (state) st.dataset.state = state; else delete st.dataset.state;
      if (!main) return;
      if (state === 'hover') main.classList.add('is-hover');
      if (state === 'focus') main.classList.add('is-focus');
      if (state === 'disabled') { main.disabled = true; $$('.kx-field', st).forEach(f => { f.disabled = true; }); }
      if (state === 'error') {
        const m = document.createElement(field ? 'span' : 'p'); m.className = 'kx-errtxt'; m.id = st.id + '-err'; m.textContent = S.err; m.setAttribute('role', 'alert');
        if (field) { field.classList.add('is-error'); field.setAttribute('aria-invalid', 'true'); field.setAttribute('aria-describedby', m.id); (field.closest('.kx-row') || field).after(m); }
        else { m.classList.add('kx-errline'); (main.closest('.kx-row') || main).before(m); }
      }
      if (state === 'loading') { main.disabled = true; main.setAttribute('aria-busy', 'true'); main.classList.add('is-busy'); main.innerHTML = '<span class="kx-spin" aria-hidden="true"></span>' + S.busy; }
    };
    /* Some styles (Retro's pixel font) or an added error line can make a screen taller or wider than the stage. Scale the screen's text down in small steps until nothing sticks out. */
    const over = () => { const r = st.getBoundingClientRect(); if (!r.width) return false; return $$('*', st).some(e => { if (e.closest('.kx-behind,.kx-scrim,.kx-sr')) return false; const q = e.getBoundingClientRect(); if (!q.width && !q.height) return false;
      if (q.left < r.left - 1 || q.right > r.right + 1 || q.top < r.top - 1 || q.bottom > r.bottom + 1) return true; const c = e.parentElement && e.parentElement.closest('.kx-card'); if (!c || e.closest('.kx-table')) return false; const k = c.getBoundingClientRect(); return q.right > k.right + 1 || q.left < k.left - 1; }); };
    const fit = () => { st.style.removeProperty('--k-fit'); for (let f = 0.94; f >= 0.75 && over(); f -= 0.06) st.style.setProperty('--k-fit', f.toFixed(2)); };
    const draw = () => {
      const t = tokens(), S = SCR.find(s => s.id === scr);
      st.className = 'cmpst v-' + sel.value;
      st.dataset.type = src('T');
      Object.entries(t).forEach(([k, v]) => st.style.setProperty('--k-' + k, v));
      if (t.blur !== 'none') st.dataset.blur = ''; else delete st.dataset.blur;
      st.innerHTML = S.html; applyState(S); fit();
      const body = ratio(t.fg, t.surface), btn = ratio(t['on-accent'], t.accent);
      read.innerHTML = `<button type="button" class="cmplab" aria-expanded="false">Contrast</button><span class="cmpwhy" hidden>How readable the colors are (WCAG). 4.5:1 is the minimum for normal text (AA). 7:1 is the stricter level (AAA).</span><span data-r="0"><b>Text on card</b> ${grade(body)}</span><span data-r="1"><b>Button text</b> ${grade(btn)}</span>`;
      $$('span[data-r]', read).forEach(s => { const r = s.dataset.r === '1' ? btn : body; s.classList.toggle('fail', r !== null && r < 4.5); });
      const h = [];
      if (/blur/.test(t.blur) && isFlat(t.stage)) h.push('Blur only shows over a busy background. On a plain background, this card only looks faded.');
      if (/color-mix/.test(t.shadow) && rgb(t.surface) && rgb(t.stage) && rgb(t.surface).join() !== rgb(t.stage).join()) h.push('Neumorphic shadows only show when the card is the same color as the background.');
      if (/var\(--k-fg\)/.test(t.shadow) && rgb(t.fg) && lum(rgb(t.fg)) > 0.5) h.push('Hard offset shadows use the text color. With light text, the shadow is light too and hard to see.');
      if (stSel.value === 'disabled') h.push('Contrast rules do not apply to disabled controls. Near a disabled control, tell the user why it is disabled.');
      if (stSel.value === 'error') { const e = ratio(t.danger, t.surface); if (e !== null && e < 4.5) h.push(`The error text is ${e.toFixed(1)}:1 on this card, below 4.5:1. Pick a darker or lighter error color.`); }
      hint.textContent = h.join(' ');
      hint.hidden = !h.length;
    };
    /* DESIGN.md (Google Labs open format, version alpha): tokens from this panel's style or mix, prose from the style cards.
       Only values the spec accepts are written; gradients, spacing and motion are listed under "omitted" with a reason. */
    const designMd = () => {
      const t = tokens(), base = sel.value, used = [...new Set(Object.keys(G).map(src))];
      const col = v => (v && isFlat(v) && !/var\(/.test(v) && rgb(v)) ? v : null;
      const q = v => '"' + String(v).replace(/"/g, '\\"') + '"';
      const fam = String(t.font).split(',')[0].replace(/["']/g, '').trim();
      const sc = parseFloat(t.scale) || 1, rem = x => +(x * sc).toFixed(3) + 'rem';
      const C = [['primary', col(t.accent) || col(t['accent-ink'])], ['on-primary', col(t['on-accent'])], ['secondary', col(t['accent-ink'])], ['neutral', col(t.stage) || col(t['surface-solid'])],
        ['surface', col(t.surface) || col(t['surface-solid'])], ['on-surface', col(t.fg)], ['muted', col(t.muted)], ['outline', col(t.line)], ['field', col(t.field)], ['on-field', col(t['field-ink'])], ['error', col(t.danger)]].filter(x => x[1]);
      const R = [['sm', t['radius-field']], ['md', t['radius-btn']], ['lg', t.radius]].filter(x => /^\d+(\.\d+)?(px|em|rem)$/.test(x[1]));
      const has = k => C.some(x => x[0] === k), rr = k => R.some(x => x[0] === k);
      const notes = [];
      if (!col(t.stage)) notes.push(`The page background is not a single color (\`${t.stage}\`). This note describes it. The neutral token uses the solid surface color instead.`);
      if (!col(t.accent)) notes.push(`The primary action fill is not a single color (\`${t.accent}\`). So \`primary\` uses the accent ink color.`);
      const body = ratio(t.fg, t.surface), btn = ratio(t['on-accent'], t.accent), err = ratio(t.danger, t.surface);
      const card = k => document.getElementById(CARD[k]), facts = k => { const a = card(k); return a ? factsFor(a) : ''; };
      const line = (k, re) => ((facts(k).match(re) || [])[1] || '').trim();
      const y = ['---', 'version: alpha', `name: ${q(label())}`, `description: ${q('Exported from kindofui Compare (' + location.origin + location.pathname + ')')}`,
        'omitted:', '  - section: spacing', '    reason: "kindofui Compare does not set spacing per style"', '  - section: motion', '    reason: "kindofui Compare does not set motion per style"',
        'colors:', ...C.map(([k, v]) => `  ${k}: ${q(v)}`),
        'typography:',
        ...[['headline-md', 1.25, t['head-weight'], 1.2], ['body-md', 1, 400, 1.5], ['label-md', 0.9, t['btn-weight'], 1.2], ['label-sm', 0.85, 400, 1.4]].map(([k, sz, w, lh]) => `  ${k}:\n    fontFamily: ${q(fam)}\n    fontSize: ${rem(sz)}\n    fontWeight: ${parseInt(w, 10) || 400}\n    lineHeight: ${lh}` + (t.track && t.track !== 'normal' ? `\n    letterSpacing: ${String(t.track).replace(/^(-?)\./, '$10.')}` : '')),
        ...(R.length ? ['rounded:', ...R.map(([k, v]) => `  ${k}: ${v}`)] : []),
        'components:',
        '  button-primary:', has('primary') ? '    backgroundColor: "{colors.primary}"' : '', has('on-primary') ? '    textColor: "{colors.on-primary}"' : '', '    typography: "{typography.label-md}"', rr('md') ? '    rounded: "{rounded.md}"' : '',
        '  input-field:', has('field') ? '    backgroundColor: "{colors.field}"' : '', has('on-field') ? '    textColor: "{colors.on-field}"' : '', '    typography: "{typography.body-md}"', rr('sm') ? '    rounded: "{rounded.sm}"' : '',
        '  card:', has('surface') ? '    backgroundColor: "{colors.surface}"' : '', has('on-surface') ? '    textColor: "{colors.on-surface}"' : '', rr('lg') ? '    rounded: "{rounded.lg}"' : '',
        '---'].filter(Boolean).join('\n');
      const grade2 = r => r.toFixed(1) + ':1 (' + (r >= 7 ? 'passes AAA' : r >= 4.5 ? 'passes AA' : r >= 3 ? 'large text only' : 'fails') + ')';
      const and = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : l[0];
      const cx = [['text on the surface', body], ['button text', btn], ['error text', err]], cOk = cx.filter(x => x[1] !== null), cNo = cx.filter(x => x[1] === null).map(x => x[0]);
      const contrast = '- ' + (cOk.length ? `Contrast: ${and(cOk.map(([n, r]) => n + ' ' + grade2(r)))}. ` : '')
        + (cNo.length ? `The site cannot measure the contrast of ${and(cNo)}, because a color there is see-through or a gradient. Check ${cNo.length > 1 ? 'them' : 'it'} by eye. ` : '') + 'Keep body text at 4.5:1 or more.';
      const md = [y, '', `# ${label()}`, '',
        '## Overview', '', ...used.map(k => `**${NAMES[k]}.** ${line(k, /^What it is: (.*)$/m)}`), '', `Good for: ${line(base, /^Good for: (.*)$/m)}`, '',
        '## Colors', '', ...C.map(([k, v]) => `- **${k}** \`${v}\``), ...(notes.length ? ['', ...notes] : []), '',
        '## Typography', '', `One family, **${fam}**${/,/.test(t.font) ? ` (full stack: \`${t.font}\`)` : ''}. Headlines use weight ${parseInt(t['head-weight'], 10) || 400}, buttons ${parseInt(t['btn-weight'], 10) || 400}. Sizes are relative (rem), so they follow the root size.`, '',
        '## Elevation & Depth', '', t.shadow === 'none' ? 'No shadows. Hierarchy comes from color and borders.' : `Cards use \`box-shadow: ${t.shadow}\`.`, t.blur && t.blur !== 'none' ? `Surfaces blur what is behind them: \`backdrop-filter: ${t.blur}\`.` : '', '',
        '## Shapes', '', R.length ? R.map(([k, v]) => `${k === 'sm' ? 'Inputs' : k === 'md' ? 'Buttons' : 'Cards'} use a corner radius of ${v}.`).join(' ') : 'Corners are square.', `Borders: cards ${t.bw}, buttons ${t['btn-bw']}, inputs ${t['field-bw']}.`, '',
        '## Components', '', 'Button, input and card tokens are in the front matter. Every interactive control needs hover, keyboard focus, disabled, error and loading states.', '',
        "## Do's and Don'ts", '', `- Do use it for: ${line(base, /^Good for: (.*)$/m).replace(/\.$/, '')}.`, `- Don't use it where it hurts: ${line(base, /^Watch out: (.*)$/m).replace(/\.$/, '')}.`,
        contrast,
        ...(hint.textContent ? hint.textContent.split(/(?<=\.)\s+/).filter(Boolean).map(h => `- Note: ${h}`) : []), ''].join('\n');
      return md.replace(/\n{3,}/g, '\n\n');
    };
    copy.addEventListener('click', () => copyOut(copy, tokenCss(), 'Copy tokens'));
    read.setAttribute('role', 'status'); read.addEventListener('click', e => { const b = e.target.closest('.cmplab'); if (!b) return; const w = $('.cmpwhy', read), on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on); w.hidden = !on; });
    $('.cmpdmd', p).addEventListener('click', e => { const b = e.currentTarget, u = URL.createObjectURL(new Blob([designMd()], { type: 'text/markdown' })), a = document.createElement('a'); a.href = u; a.download = 'DESIGN.md'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 1000); b.textContent = 'Downloaded'; announce('DESIGN.md downloaded'); setTimeout(() => { b.textContent = 'DESIGN.md'; }, 1400); });
    p._designMd = designMd;
    cprompt.addEventListener('click', () => {
      const S = SCR.find(s => s.id === scr), used = [...new Set(Object.keys(G).map(src))];
      const styleNotes = used.map(k => { const a = document.getElementById(CARD[k]); return a ? `### ${NAMES[k]}\n${factsFor(a)}` : ''; }).filter(Boolean).join('\n\n');
      const txt = `Build this screen: ${S.label}. Style: ${label()}.\n\nThe screen: ${S.what}\n\nStyle notes from kindofui:\n${styleNotes}\n\nUse these design tokens:\n${tokenCss()}\nAlso build these states for the main action: hover, keyboard focus, disabled, error and loading. Example texts: error ("${S.err}") and loading ("${S.busy}").\n\nRequirements:\n` + BASE_RULES.map((r, i) => `${i + 1}. ${r}`).join('\n');
      copyOut(cprompt, txt, 'Copy prompt');
    });
    sel.addEventListener('change', draw); stSel.addEventListener('change', draw); mix.forEach(m => m.addEventListener('change', draw));
    p._draw = draw; draw();
  });
  groups.addEventListener('click', e => { const b = e.target.closest('button[data-grp]'); if (!b) return; showGroup(b.dataset.grp); const first = SCR.find(s => s.group === b.dataset.grp); if (grpOf(scr) !== b.dataset.grp) $(`button[data-scr="${first.id}"]`, tabs).click(); });
  tabs.addEventListener('click', e => { const b = e.target.closest('button[data-scr]'); if (!b) return; scr = b.dataset.scr; showGroup(grpOf(scr)); $$('button', tabs).forEach(x => x.setAttribute('aria-pressed', x === b)); panels.forEach(p => p._draw()); });
  $('#compare').addEventListener('click', e => {
    const t = e.target.closest('.kx-tog'); if (t) { t.setAttribute('aria-checked', t.getAttribute('aria-checked') !== 'true'); return; }
    const c = e.target.closest('.kx-chip, .kx-act[aria-pressed]'); if (c && !c.disabled) c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true');
  });
})();

