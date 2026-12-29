/* ---------- Tools: style finder, which should I use, brief builder, UX audit ---------- */
(() => {
  const root = $('#tools'); if (!root) return;
  const card = id => document.getElementById(id);
  const title = id => { const a = card(id); return a ? $('h3', a).firstChild.textContent.trim() : id; };
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const SECN = { styles: 'Visual style', layouts: 'Layout', navigation: 'Navigation', interaction: 'Component', ai: 'AI pattern', honest: 'Honest data', charts: 'Chart', laws: 'UX law', access: 'Accessibility', approaches: 'Process' };
  const kind = id => SECN[secOf(card(id)).id];
  const copy = (b, text, label) => { const done = () => { b.textContent = 'Copied'; announce('Copied'); setTimeout(() => { b.textContent = label; }, 1500); };
    try { navigator.clipboard.writeText(text).then(done, () => { b.textContent = 'Copy failed'; announce('Copy failed'); setTimeout(() => { b.textContent = label; }, 1500); }); } catch (_) { b.textContent = 'Copy failed'; } };
  const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (_) { return null; } };
  const isSaved = id => { const b = $('.savebtn', card(id)); return b && b.getAttribute('aria-pressed') === 'true'; };
  const saveIds = ids => ids.forEach(id => { if (!isSaved(id)) $('.savebtn', card(id)).click(); });
  const row = (id, extra) => `<li class="tl-item"><a href="#${id}">${esc(title(id))}</a><span class="tl-kind">${kind(id)}</span>${extra || (UA[id] ? `<p><b>Good for:</b> ${esc(UA[id][0])}</p><p><b>Watch out:</b> ${esc(UA[id][1])}</p>` : '')}</li>`;

  /* Tabs */
  const TOOLS = [['finder', 'Style finder', 'Four questions, then the styles and patterns that fit'], ['which', 'Which should I use?', 'Settle a this or that choice in a few questions'], ['brief', 'Brief builder', 'Turn your saved cards into one brief for AI'], ['audit', 'UX audit', 'Check your own product against core UX rules'], ['look', 'Check my page', 'Paste a page to find access faults and the AI look']];
  const tabs = $('#tools-tabs');
  tabs.innerHTML = TOOLS.map((t, i) => `<button type="button" data-tool="${t[0]}" aria-pressed="${!i}">${t[1]}<span class="tl-tabd">${t[2]}</span></button>`).join('');
  const show = id => { $$('button', tabs).forEach(b => b.setAttribute('aria-pressed', b.dataset.tool === id)); $$('.tl-panel', root).forEach(p => { p.hidden = p.dataset.tool !== id; }); if (id === 'brief') drawBrief(); };
  tabs.addEventListener('click', e => { const b = e.target.closest('button[data-tool]'); if (b) show(b.dataset.tool); });
  root._show = show;

  /* ===== 1. Style finder =====
     Tags are kindofui's own reading of each card's notes, not survey data. Score: what you build 3, mood 3, users 2. Theme rules out dark-only or light-only styles. */
  const Q = [
    ['build', 'What are you building?', [['landing', 'Marketing or landing page'], ['saas', 'SaaS app or admin dashboard'], ['shop', 'Online shop'], ['app', 'Mobile app'], ['reading', 'Blog, docs or reading'], ['game', 'Game or entertainment'], ['portfolio', 'Portfolio or creative work'], ['ai', 'AI assistant or chat']]],
    ['users', 'Who uses it most?', [['public', 'The general public'], ['pro', 'Professionals, every day at work'], ['dev', 'Developers and power users'], ['kids', 'Kids or learners'], ['young', 'A young, trend-led crowd']]],
    ['mood', 'How should it feel?', [['calm', 'Calm and trustworthy'], ['bold', 'Playful and bold'], ['premium', 'Premium and elegant'], ['future', 'Futuristic'], ['warm', 'Warm and natural'], ['retro', 'Nostalgic']]],
    ['theme', 'Light or dark?', [['light', 'Light'], ['dark', 'Dark'], ['any', 'Either']]]
  ];
  const ST = {
    minimal: ['reading saas shop ai portfolio', 'public pro dev', 'calm premium', ''], material: ['saas app', 'public pro', 'calm', ''], flat: ['saas app landing', 'public kids', 'calm bold', 'l'],
    darkui: ['saas game ai', 'dev pro', 'future premium', 'd'], glass: ['landing app', 'public young', 'future premium', ''], liquidglass: ['app landing', 'public', 'future premium', ''],
    neobrutal: ['landing saas portfolio', 'young dev', 'bold', 'l'], brutal: ['portfolio', 'young', 'bold', 'l'], editorial: ['reading landing portfolio', 'public', 'premium calm', ''],
    swiss: ['portfolio reading landing', 'pro public', 'calm premium', 'l'], clay: ['app landing', 'kids', 'bold warm', 'l'], illus: ['landing app', 'kids public', 'warm bold', ''],
    skeuo: ['game app', 'kids', 'retro warm', ''], retro: ['game', 'young', 'retro bold', ''], pixel: ['game', 'young kids', 'retro bold', ''], neon: ['game landing', 'young', 'future', 'd'],
    hud: ['game saas', 'dev', 'future', 'd'], aurora: ['landing ai', 'public young', 'future premium', ''], organic: ['landing shop reading', 'public', 'warm calm', 'l'],
    monochrome: ['shop portfolio', 'public', 'premium', ''], artdeco: ['shop landing', 'public', 'premium retro', ''], eink: ['reading', 'pro public', 'calm', 'l'],
    ios: ['app', 'public', 'calm', ''], fluent: ['saas app', 'pro', 'calm', ''], bento: ['landing portfolio saas', 'public dev', 'premium calm', ''],
    ascii: ['portfolio reading', 'dev', 'retro future', 'd'], genz: ['shop landing', 'young', 'bold', ''], memphis: ['landing', 'young kids', 'bold retro', 'l']
  };
  const LAY = { landing: ['hero', 'stickynav', 'fullscreen', 'pricing'], saas: ['dashboard', 'sidebar', 'cmdk', 'listdetail'], shop: ['cards', 'searchfirst', 'mega', 'crumbs'], app: ['tabbar', 'listdetail', 'fab', 'split'],
    reading: ['holygrail', 'toc', 'crumbs', 'backtotop'], game: ['fullscreen', 'dock', 'shelf', 'tabbar'], portfolio: ['masonry', 'asym', 'hero', 'carousel'], ai: ['split', 'sidebar', 'listdetail', 'cmdk'] };
  const PAT = { landing: ['micro', 'lazyload', 'empty'], saas: ['datatable', 'lastknown', 'notifications', 'settings'], shop: ['facets', 'doublesubmit', 'ratings', 'autocomplete', 'reserve'], app: ['swipe', 'pulltorefresh', 'password', 'optimistic', 'labels'],
    reading: ['lazyload', 'empty', 'errors'], game: ['micro', 'loaders', 'settings'], portfolio: ['lazyload', 'micro'], ai: ['promptbox', 'streaming', 'suggestions', 'citations'] };
  const LAWS = { landing: ['vonrestorff', 'jakob', 'aesthetic'], saas: ['hick', 'doherty', 'miller'], shop: ['jakob', 'hick', 'fitts'], app: ['fitts', 'doherty', 'jakob'],
    reading: ['gestalt', 'aesthetic', 'miller'], game: ['doherty', 'fitts', 'aesthetic'], portfolio: ['aesthetic', 'vonrestorff', 'gestalt'], ai: ['doherty', 'tesler', 'nielsen'] };
  const USERX = { kids: ['empty', 'micro'], dev: ['cmdk'], pro: ['datatable'], public: ['validation'], young: ['micro', 'swipe'] };
  const fin = $('.tl-finder', root);
  fin.innerHTML = '<form class="tl-quiz">' + Q.map(([k, q, opts]) => `<fieldset><legend>${q}</legend><div class="tl-opts">` + opts.map(([v, l]) => `<label><input type="radio" name="tf-${k}" value="${v}"${k === 'theme' && v === 'any' ? ' checked' : ''}><span>${l}</span></label>`).join('') + '</div></fieldset>').join('')
    + '<div class="tl-actions"><button type="submit" class="tl-btn tl-primary">Show what fits</button><span class="tl-note" aria-live="polite"></span></div></form><div class="tl-out" hidden></div>';
  const quiz = $('.tl-quiz', fin), fout = $('.tl-out', fin);
  let lastPicks = [];
  quiz.addEventListener('submit', e => {
    e.preventDefault(); const val = k => (quiz.querySelector(`input[name="tf-${k}"]:checked`) || {}).value;
    const a = { build: val('build'), users: val('users'), mood: val('mood'), theme: val('theme') || 'any' };
    const miss = Q.filter(q => !a[q[0]]).map(q => q[1].toLowerCase().replace('?', ''));
    if (miss.length) { $('.tl-note', quiz).textContent = 'Answer these first: ' + miss.map(m => m[0].toUpperCase() + m.slice(1) + '?').join(' '); fout.hidden = true; return; }
    $('.tl-note', quiz).textContent = '';
    const scored = Object.entries(ST).filter(([, t]) => !(a.theme === 'dark' && t[3] === 'l') && !(a.theme === 'light' && t[3] === 'd'))
      .map(([id, t], i) => [id, (t[0].split(' ').includes(a.build) ? 3 : 0) + (t[2].split(' ').includes(a.mood) ? 3 : 0) + (t[1].split(' ').includes(a.users) ? 2 : 0), i])
      .filter(x => x[1] > 0 && card(x[0])).sort((x, y) => y[1] - x[1] || x[2] - y[2]).slice(0, 3).map(x => x[0]);
    const styles = scored.length ? scored : ['minimal'];
    const lay = LAY[a.build], pat = [...new Set([...PAT[a.build], ...(USERX[a.users] || [])])].slice(0, 5), laws = [...LAWS[a.build], 'a11y', 'focus'];
    lastPicks = [...styles, ...lay, ...pat, ...laws].filter(card);
    const group = (h, ids) => `<h3>${h}</h3><ul class="tl-list">${ids.filter(card).map(id => row(id)).join('')}</ul>`;
    fout.innerHTML = `<p class="tl-src">kindofui matches these from its notes on each card (what it is good for and where to watch out). It does not use user research data. Open any card to try it.</p>`
      + group('Visual styles', styles) + group('Layout and navigation', lay) + group('Patterns to use', pat) + group('Rules to keep', laws)
      + '<div class="tl-actions"><button type="button" class="tl-btn tl-primary" data-act="save">Save all ' + lastPicks.length + ' and open Brief builder</button><button type="button" class="tl-btn" data-act="restart">Start over</button></div>';
    fout.hidden = false; fout.querySelector('h3').setAttribute('tabindex', '-1'); fout.querySelector('h3').focus();
  });
  fout.addEventListener('click', e => { const b = e.target.closest('button[data-act]'); if (!b) return;
    if (b.dataset.act === 'save') { saveIds(lastPicks); show('brief'); $('#tools').scrollIntoView({ block: 'start' }); $('#tools-tabs button[data-tool="brief"]').focus({ preventScroll: true }); }
    else { quiz.reset(); fout.hidden = true; quiz.querySelector('input').focus(); } });

  /* ===== 2. Which should I use? ===== */
  /* id: the card whose demo shows this advice. With ~ in front, no demo shows it, and this card is only the closest one. */
  const R = (pick, id, why) => id && id[0] === '~' ? { pick, id: null, near: id.slice(1), why } : { pick, id, near: null, why };
  const N = (q, yes, no, yl, nl) => ({ q, a: [[yl || 'Yes', yes], [nl || 'No', no]] });
  const TOPICS = [
    ['overlay', 'Modal, drawer, popover, tooltip or toast?', N('Must the person respond to it before anything else?',
      N('Is it a short decision, like a delete confirmation?', R('Modal dialog', 'modal', 'It blocks the page on purpose, so keep it to one clear question with two buttons. Esc and Cancel must close it, and focus returns to what opened it.'),
        R('Drawer (side sheet)', 'sidebar', 'Longer forms and details fit in a panel that slides in, keeps the page visible behind it, and closes back to where they were.')),
      N('Does it only tell them that something already happened?', R('Toast', 'modal', 'A short message at the edge that disappears by itself. Add Undo for anything destructive. Never let a toast be the only place where important information appears.'),
        N('Is it attached to one button or item on the page?', N('Will they click things inside it?', R('Popover', 'tooltip', 'Opens on click, can hold links and controls, and closes with Esc or a click outside.'),
          R('Tooltip', 'tooltip', 'A short label on hover and keyboard focus. Touch screens have no hover. If people need the information to finish the task, never put it only in a tooltip.')),
          R('Inline message or banner', 'errors', 'Show the message in the page, at the place where it applies. It stays until someone solves the problem, and it blocks nothing.'))))],
    ['views', 'Tabs, segmented control, accordion or stepper?', N('Must people complete the parts in a fixed order?',
      R('Stepper / wizard', 'stepper', 'Shows where they are and what is left. Use it for checkout and sign-up. Let people return to a step. Keep what they typed.'),
      N('Do people need to see more than one part at once, or is the screen narrow with long content?', R('Accordion', 'accordion', 'Sections stack and open in place, which suits phones and FAQs. Write headings people can scan while everything is closed.'),
        N('Are the options different views of the same data, like List and Grid or Day, Week and Month?', R('Segmented control', 'tabs', 'A compact switch between 2 to 5 views of the same thing. The content stays the same. Only its presentation changes.'),
          R('Tabs', 'tabs', 'Separate panels of related content on one page. Keep labels short. Use only as many tabs as fit on one line.'))))],
    ['paging', 'Pagination, infinite scroll or Load more?', N('Do people need to find an item again, share their place, or reach the footer?',
      R('Pagination', 'infinite', 'Numbered pages give a sense of place and size, work with the Back button, and keep the footer reachable. Best for search results and catalogs.'),
      N('Is it a casual feed people scroll without a goal?', R('Infinite scroll', 'infinite', 'Loads more as they reach the bottom, which suits social and media feeds. Keep their place when they return. Do not hide important links in a footer that they can never reach.'),
        R('Load more button', '~infinite', 'A middle ground: the list grows only when they ask, so they stay in control and the footer stays reachable.')))],
    ['nav', 'Which main navigation?', N('Will people use it mostly on phones?',
      N('Are there 3 to 5 main sections people switch between often?', R('Bottom tab bar', 'tabbar', 'The main sections stay one thumb tap away and always visible. Use icons with text labels.'),
        N('Is there one main action, like Compose or Add?', R('Floating action button', 'fab', 'One clear button for the most common action, in easy reach. It can open a short menu of related actions, such as three kinds of note. Do not make it a menu of everything. Source for the menu: Material Design, FAB menus.'),
          R('Hamburger menu', 'hamburger', 'Fine for secondary links. But people use hidden menus less, so keep the most used sections visible on screen. Source: NN/g on hidden navigation (2016).'))),
      N('Is it a website people read, or an app people work in?', N('Hundreds of categories, like a big shop or news site?', R('Mega menu', 'mega', 'Shows many categories at once in a grouped panel. Make it work with the keyboard and on click, not only on hover.'),
          R('Top navbar (sticky header)', 'stickynav', 'The standard most sites use, so people know it already. Keep it short so it does not eat small screens.'), 'Yes', 'No'),
        N('More than 7 places to go, or nested sections?', R('Sidebar', 'sidebar', 'Room for many sections, including sections inside sections. Let it collapse on smaller screens. Add a command palette for power users.'),
          R('Navigation rail', 'navrail', 'A slim bar for 3 to 7 destinations that leaves room for the work. Always show labels.')), 'Website', 'App'))],
    ['loading', 'Spinner, skeleton, progress bar or last known value?', N('Is there already data on screen from before, like numbers on a dashboard or an inbox list?',
      R('Keep the last known value', 'lastknown', 'Leave the old data on screen. Add a small "Updating" note and the time of the last update. Then change the values in place, with no movement on the screen. People can read all the time, and a wait that keeps you busy feels shorter than an empty one. Only the very first load, when there is nothing to show yet, needs a skeleton. Source for the wait: NN/g on progress indicators (2014).'),
      N('Does it usually finish in under about one second?',
      R('No loader, just feedback at once', 'doherty', 'Under a second, a loader only flashes and distracts. Respond to the click at once, for example with a pressed state or an optimistic update. Source: NN/g on progress indicators (2014).'),
      N('Can you tell how far along it is, like a percentage, steps or file size?', R('Progress bar', 'loaders', 'Real progress makes a wait easier and tells people whether to wait. For long jobs, show the steps or the time left. Let people cancel.'),
        N('Do you load a page or list whose layout you already know?', R('Skeleton screen', 'skeleton', 'Grey shapes in the final layout show what will come and stop jumps when content arrives. They may make the wait feel shorter, but tests do not agree on this. A common rule of thumb: wait about 300 ms before you show it. After it appears, keep it about 500 ms, so fast loads never flash. Source for the layout: NN/g on skeleton screens (2023).'),
          R('Spinner', 'loaders', 'Fine for short, unknown waits on one action. Wait about 300 ms before you show it, so fast actions never flash (a rule of thumb). If it can take more than about 10 seconds, show a progress message instead. Let people cancel. Source for the 10 seconds: NN/g on progress indicators (2014).')))))],
    ['confirm', 'Confirm dialog or Undo?', N('Is the action common, and can people undo it?',
      R('Do it, then offer Undo', 'modal', 'If you ask "Are you sure?" for every action, people learn to click Yes and not read the question. Act at once and show a toast with Undo. Source: Apple HIG, Alerts.'),
      N('Is the loss big, like the deletion of an account, a payment, or a message to many people?', R('Confirm dialog that names the thing', 'modal', 'Say exactly what will happen ("Delete Northwind and its 24 files?"). Label the button with the action, not OK. For the biggest losses, ask them to type the name. If you can keep the data for a short time, offer Undo too, and say for how long.'),
        R('Do it, then say what happened', 'inlinestatus', 'For a small loss, a question only makes people slower. Do it at once. Show a short message near the button that says what changed. If you can add an Undo later, that is better still. Sources for the question: Primer, ConfirmationDialog; Microsoft, Confirmations.')))],    ['errtime', 'When should a form show errors?', N('Is the field hard to get right the first time, like a new password or a username that someone may already have?',
      R('Show progress as they type, errors after they leave', 'password', 'Mark each rule as done when the input meets it. Do not show errors while people still type. Show a real error only after they leave the field. Source: Baymard on inline validation (2024).'),
      N('Did the person just submit the whole form?', R('Error summary on top plus a message at each field', 'errsummary', 'List every problem at the top. Link each one to its field. Move focus to the list. Keep the message next to each field too. Source: GOV.UK Design System, Error summary.'),
        R('Check each field when they leave it', 'validation', 'After the person leaves the field, say what is wrong. Remove the message on the keystroke that fixes the problem. The research is mixed. A 2009 test (Wroblewski) favoured a check after each field. A 2007 study (Bargas-Avila et al.) favoured a check at the end of the form. Test with your own users.'), 'Yes, they pressed Submit', 'No, they are still on the form'))],
    ['choice', 'Switch, checkbox or radio buttons?', N('Does the change apply at once, with no Save button?',
      R('Switch', 'switch', 'A switch takes effect at once, like a light switch. Never put switches in a form that waits for Save. Source: NN/g on toggle switches (2018).'),
      N('Is it a single yes or no inside a form that people submit?', R('One checkbox', 'checkbox', 'Use it for one yes or no that applies when people send the form, like "Email me the receipt". Write the label so that a tick means yes. Source: NN/g on checkboxes and radio buttons (2004).'),
        N('Can people pick more than one option?', R('Checkboxes', 'checkbox', 'Each option is independent, like filters. Show all of them. People can tick any number. Source: NN/g on checkboxes and radio buttons (2004).'),
          R('Radio buttons', 'radio', 'Exactly one choice from a short list. Show every option. Preselect one, or offer an explicit "None". Source: NN/g on checkboxes and radio buttons (2004).'), 'Yes, any number', 'No, exactly one')))],
    ['pick', 'Radio buttons, dropdown or autocomplete?', N('Could you ask a simpler question that needs fewer options?',
      R('Ask the simpler question first', null, 'Fewer options beat any control. Rewrite the question, split it, or use what you already know about the person.'),
      N('Do people already know their answer, like their country, city or company?', R('Autocomplete', 'autocomplete', 'People type and then pick from the matches. It handles long lists that a dropdown makes painful.'),
        N('Do all the options fit on screen?', R('Radio buttons', 'radio', 'Every choice is visible at once, easy to compare and easy to tap. Source: NN/g on checkboxes and radio buttons (2004).'),
          R('Dropdown, as a last resort', 'select', 'Only for a medium list people browse when space is tight. In GOV.UK tests, people struggled to close dropdowns, tried to type in them and missed that they scroll. No study gives a reliable option count to switch at.'))))],
    ['filters', 'Filters: update live or use an Apply button?', N('Is this a filter sheet on a phone?',
      R('Apply button', '~facets', 'On phones, let people set several filters in the sheet before one Apply. Then the page does not reload under their thumb. Source: NN/g on applying filters (2016).'),
      N('Do results update almost at once, well under a second?', N('Do people explore, rather than know exactly what they want?',
          R('Update live', 'facets', 'Results that update at once let people see what each filter does and explore. Dim the results briefly while they update. Source: NN/g on applying filters (2016).'),
          R('Apply button', '~facets', 'When people know several criteria at the start, one Apply means that they do not watch the page reload after every tick. Source: NN/g on applying filters (2016).'), 'They explore', 'They know what they want'),
        R('Apply button', '~facets', 'When results take a while, live filters freeze the page between every tick. Let people set all of them before one Apply. Source: NN/g on applying filters (2016).')))],
    ['message', 'Toast, inline message, banner or dialog?', N('Is it an error the person has to fix?',
      R('Inline message', 'inlinestatus', 'Put it next to the field or button that it is about. Keep it until the person fixes the problem. Never use a toast for errors. Screen readers must announce the message. Sources: NN/g on notifications (2024); WCAG 2.2 Status Messages, for screen readers.'),
      N('Does it block progress or need a decision?', R('Dialog', 'modal', 'Stop the page on purpose for a decision, with buttons named after the action. Return focus to where the person was when it closes.'),
        N('Is it about the whole page or app, like a lost connection or the end of a trial?', R('Banner', 'errors', 'A bar at the top that stays until the situation changes, with what to do next.'),
          R('Toast, with care', 'modal', 'Fine for a small confirmation of something the person just did, ideally with Undo. Keep it on screen long enough to read. Announce it as a status. Some people miss a toast however long it stays, so show the result in another place too. Adrian Roselli advises against toasts with a timer. Source: Adrian Roselli on toast messages (2020).'))))],
    /* R10-2. Wording checked on 2026-12-15 against the GOV.UK Design System Dates pattern and Date input component, the GDS blog post on
       input type number (2020) and Discussion #2375 (2022). No date card exists, so no answer links a card (R-03: the labels card does not cover date fields). */
    ['date', 'Date fields or a calendar picker?', N('Do people choose from dates that you offer, like an appointment or a delivery slot?',
      R('Calendar picker, with a text field too', 'datepicker', 'A calendar helps when people need a date in the near future or recent past. It also helps when they need the day of the week, or need to see dates next to each other. Never make it the only way in: people must be able to type the date, even when JavaScript fails. Source: GOV.UK Design System, Dates pattern. In GOV.UK Discussion #2375 (2022), service teams reported that weeks that start on Monday or on Sunday confused a user. They also reported a calendar that did not fit small phones.'),
      N('Do people know the exact date, or can they find it easily, like a date of birth?',
        N('Do they copy it from a document or card, like a passport or a bank card?',
          R('Fields that match the document', '~datepicker', 'Use the same order and format for the fields as the date on the document. Then people can copy it accurately. Source: GOV.UK Design System, Dates pattern.'),
          R('Three text fields: day, month and year', '~datepicker', 'Group them in a fieldset whose legend asks the question, with a visible label on each field. Use type="text" with inputmode="numeric" for the number keypad. GOV.UK stopped the use of type="number" after it found problems with Dragon, NVDA and browsers that changed the value. The fields must accept month names like "jan" and must never move focus by themselves. For a date of birth, add autocomplete="bday-day", "bday-month" and "bday-year". Sources: GOV.UK Design System, Date input; GDS blog on input type number (2020).'), 'Yes, from a document', 'No, they remember it'),
        N('Is it relative to today or another date, like a reminder?',
          R('Relative choices', '~datepicker', 'Let people enter or pick dates like "tomorrow" or "1 day before". Show the day of the week if it matters. Source: GOV.UK Design System, Dates pattern.'),
          R('Allow an approximate date', '~datepicker', 'When people may not know or remember, accept something like "December 2017" instead of an exact day. In GOV.UK Discussion #2375 (2022), one service asked only for a year and added a "This date is approximate" checkbox, which reassured people in tests. Sources: GOV.UK Design System, Dates pattern; Discussion #2375.'))))]
  ];
  /* More guides, and for every answer what the other choice costs: src/js/15-guides.js */
  root._guides(TOPICS, R, N); root._guideSources(TOPICS);
  const wh = $('.tl-which', root), wide = matchMedia('(min-width: 901px)');
  wh.innerHTML = `<details class="tl-guides"><summary><b></b><span>Choose from ${TOPICS.length} guides</span></summary><div class="tl-topics" role="group" aria-label="Pick a question">` + TOPICS.map((t, i) => `<button type="button" class="tl-topic" data-i="${i}" data-g="${t[0]}" aria-pressed="${!i}">${t[1]}</button>`).join('') + '</div></details><div class="tl-side"><div class="tl-flow" aria-live="polite"></div><p class="tl-src tl-rule">Some answers name their sources, which open in a new tab. A line with no source is our opinion.</p></div>';
  const flow = $('.tl-flow', wh), pickList = $('.tl-guides', wh), pickName = $('summary b', wh);
  const fold = () => { pickList.open = wide.matches; }; wide.addEventListener('change', fold); fold();
  /* past: the last answer and the replies that led to it, so a changed reply can show what it changed */
  let path = [], topic = 0, past = null;
  const walk = () => { let node = TOPICS[topic][2]; const trail = []; path.forEach(i => { trail.push([node.q, node.a[i][0]]); node = node.a[i][1]; }); return { node, trail }; };
  const before = q => past && past.trail.find(x => x[0] === q);
  const changes = trail => trail.map(([q, a]) => { const p = before(q); return p && p[1] !== a ? `You changed "${esc(q)}" from ${esc(p[1])} to ${esc(a)}.` : ''; }).filter(Boolean).join(' ');
  const drawWhich = () => {
    const { node, trail } = walk(), diff = past && !node.q ? changes(trail) : '', was = node.q && before(node.q), [why, loss, when, cite] = node.q ? [] : root._guideCite(node, esc); pickName.textContent = TOPICS[topic][1];
    const done = trail.map(([q, a], i) => `<li><span>${esc(q)}</span> <b>${esc(a)}</b> <button type="button" class="tl-link" data-back="${i}" aria-label="Change your answer: ${esc(q)}">Change</button></li>`).join('');
    flow.innerHTML = (done ? `<ol class="tl-trail">${done}</ol>` : '') + (node.q
      ? `<p class="tl-q">${esc(node.q)}</p>${was ? `<p class="tl-src">Before, you said <b>${esc(was[1])}</b>.</p>` : ''}<div class="tl-actions">${node.a.map((x, i) => `<button type="button" class="tl-btn" data-ans="${i}">${esc(x[0])}</button>`).join('')}</div>`
      : `<div class="tl-answer"><p class="tl-pick" tabindex="-1">Use: <b>${esc(node.pick)}</b></p>${diff ? `<p class="tl-diff">${past.pick === node.pick ? 'The answer is the same as before.' : `Before, the answer was <b>${esc(past.pick)}</b>.`} ${diff}</p>` : ''}<p>${why}</p>${node.alt ? `<p class="tl-loss"><b>If you pick ${esc(node.alt)} instead:</b> ${loss}</p><p class="tl-flip"><b>Pick ${esc(node.alt)} if</b> ${when}</p>` : ''}${cite ? `<p class="tl-src tl-from">${cite}</p>` : ''}${node.near ? `<p class="tl-near">We have no demo of this. Closest: <a href="#${node.near}">${esc(title(node.near))}</a></p>` : ''}<div class="tl-actions">${node.id ? `<a class="tl-btn tl-primary" href="#${node.id}">See ${esc(title(node.id))}</a>` : ''}<button type="button" class="tl-btn" data-back="0" data-fresh>Start over</button></div></div>`);
  };
  const open = i => { topic = i; path = []; past = null; $$('.tl-topic', wh).forEach((b, k) => b.setAttribute('aria-pressed', k === i)); drawWhich(); fold(); };
  wh.addEventListener('click', e => {
    const t = e.target.closest('.tl-topic'); if (t) { open(+t.dataset.i); $('.tl-flow [data-ans]', wh).focus({ preventScroll: true }); if (!wide.matches) wh.scrollIntoView({ block: 'start' }); return; }
    /* R-05: focus goes to the next question, the answer's card link, or (no card) the answer line, so it never drops to the page */
    const a = e.target.closest('[data-ans]'); if (a) {
      path.push(+a.dataset.ans);
      /* A reply is kept when its question comes up again */
      for (let w = walk(); w.node.q; w = walk()) { const p = before(w.node.q), i = p ? w.node.a.findIndex(x => x[0] === p[1]) : -1; if (i < 0) break; path.push(i); }
      drawWhich(); const f = $('.tl-flow [data-ans], .tl-answer .tl-pick', wh); if (f) f.focus(); return; }
    const b = e.target.closest('[data-back]'); if (b) { const w = walk(); if (!w.node.q) past = { pick: w.node.pick, trail: w.trail }; if ('fresh' in b.dataset) past = null;
      path = path.slice(0, +b.dataset.back); drawWhich(); const f = $('.tl-flow [data-ans]', wh); if (f) f.focus(); }
  });
  /* for the demo of a guide (25-guide-demos.js): the open guide with its replies, the answer that they lead to, and a way to give all the replies at once */
  root._which = { at: () => [TOPICS[topic][0], path], node: () => walk().node, go: p => { const w = walk(); if (!w.node.q) past = { pick: w.node.pick, trail: w.trail }; path = p; drawWhich(); },
    /* for a link to a guide: opens it, and the focus stays where it is. False: there is no guide with this name */
    open: id => { const i = TOPICS.findIndex(t => t[0] === id.toLowerCase()); if (i >= 0) open(i); return i >= 0; } };
  drawWhich();

  /* ===== 3. Brief builder: Saved cards become one brief for Claude ===== */
  const br = $('.tl-brief', root);
  const TARGETS = ['All major browsers (safest)', 'Current major browsers only', 'Newest Chrome only'], TARGET_TERM = ['Baseline Widely available', 'Baseline Newly available', ''];
  const STACKS = ['Match my existing stack', 'React + Tailwind CSS', 'Next.js', 'Vue', 'Svelte', 'Plain HTML, CSS and JavaScript', 'Flutter', 'SwiftUI'];
  br.innerHTML = '<p class="tl-src">Your answers stay in this browser, so you can return to them. The Clear the form button removes them. The brief uses the four levels that Park et al. (CHI 2026) found in UI generation guides. Which cards go in which level is kindofui\'s own choice. The brief asks for the states of the components it lists under Components.</p><div class="tl-form"><label>Project name<input id="tb-name" maxlength="80" placeholder="Northwind shop"></label>'
    + '<label>What it is<textarea id="tb-what" rows="1" maxlength="400" placeholder="An online shop for handmade lamps"></textarea></label>'
    + '<label>Who it is for<input id="tb-who" maxlength="160" placeholder="Shoppers on phones, 25 to 45"></label>'
    + '<label>Stack<select id="tb-stack">' + STACKS.map(s => `<option>${s}</option>`).join('') + '</select></label>'
    + '<label>Browsers<select id="tb-target">' + TARGETS.map(t => `<option>${t}</option>`).join('') + '</select></label>'
    + '<label class="tl-check"><input type="checkbox" id="tb-code" checked> Include each card\'s reference code</label></div>'
    + '<div class="tl-picked"></div><div class="tl-actions"><button type="button" class="tl-btn tl-primary" id="tb-copy">Copy brief</button><button type="button" class="tl-btn" id="tb-reset">Clear the form</button><button type="button" class="tl-btn" id="tb-dl">Download .md</button><span class="tl-note" id="tb-size"></span></div>'
    + '<details class="tl-preview"><summary>Preview the brief</summary><pre id="tb-out" tabindex="0"></pre></details>';
  const f = id => $('#' + id, br);
  const saved = () => $$('article.demo').filter(a => isSaved(a.id)).map(a => a.id);
  /* R10-3: the brief is laid out in the four levels Park et al. 2026 (CHI '26) found in UI generation guides: Product, Design system,
     Feature, Component. Which card section goes in which level is kindofui's own mapping. Laws, accessibility and process are not in
     their four levels, so they follow as rules for every level. */
  const LEVELS = [['1. Product', 'What it is for and who uses it.', []], ['2. Design system', 'The look every screen shares.', [['styles', 'Visual style']]],
    ['3. Features', 'The layout of each screen and how people move between screens.', [['layouts', 'Layout'], ['navigation', 'Navigation']]],
    ['4. Components', 'Each part: what it does when people use it, its states and its content.', [['interaction', 'Components and patterns'], ['ai', 'AI patterns'], ['honest', 'Honest data'], ['charts', 'Charts']]]];
  const RULES = [['laws', 'UX laws to respect'], ['access', 'Accessibility and motion'], ['approaches', 'Process']];
  const STATES = 'States to specify: normal, hover, focus, disabled, loading, empty, error. Build the ones that apply to this component. Tell me which ones you did not build, and why.';
  const brief = () => {
    const ids = saved(), by = s => ids.filter(id => secOf(card(id)).id === s), name = f('tb-name').value.trim() || 'my project';
    let t = `# Build brief: ${name}\n\nThis brief has four levels: product, design system, features and components. Park et al. (CHI 2026) found these levels in the guides of six UI generation services.\n\n`;
    const what = f('tb-what').value.trim(), who = f('tb-who').value.trim();
    t += 'Build this interface with the choices below. If two choices conflict, follow the visual style and the UX rules first. Tell me what you changed.\n';
    const cards = (s, h, states) => { const list = by(s); if (!list.length) return ''; return `\n### ${h}\n` + list.map(id => `\n#### ${title(id)}\n${factsFor(card(id))}\n${states ? STATES + '\n' : ''}`).join(''); };
    LEVELS.forEach(([h, about, secs], li) => {
      t += `\n## ${h}\n${about}\n`;
      if (!li) t += '\n' + (what ? `What it is: ${what}\n` : '') + (who ? `Who it is for: ${who}\n` : '') + `Stack: ${f('tb-stack').value}.\nTarget browsers: ${f('tb-target').value}${TARGET_TERM[f('tb-target').selectedIndex] ? ' (' + TARGET_TERM[f('tb-target').selectedIndex] + ')' : ''}. If a pattern uses web features newer than that (see its Browser support line), use a fallback.\n`;
      const body = secs.map(([s, sh]) => cards(s, sh, li === 3)).join('');
      t += li ? (body || '\nNo saved cards at this level. Keep to my existing ones, or ask me.\n') : body;
    });
    const rules = RULES.map(([s, h]) => cards(s, h, false)).join('');
    if (rules) t += '\n## Rules for every level\n' + rules;
    t += '\n## Quality bar\n' + BASE_RULES.slice(0, -1).map((r, i) => `${i + 1}. ${r}`).join('\n') + '\n';
    if (f('tb-code').checked) { t += '\n## Reference code from kindofui\nAdapt these to my project. Do not paste them as they are.\n'; ids.forEach(id => { t += `\n### ${title(id)}\n\`\`\`html\n${codeFor($('.stage', card(id)))}\n\`\`\`\n`; }); }
    return t;
  };
  function drawBrief() {
    const ids = saved();
    $('.tl-picked', br).innerHTML = ids.length ? `<p class="tl-src">${ids.length} saved card${ids.length > 1 ? 's' : ''} go into the brief. Change the list with Save on any card.</p><ul class="tl-chips">${ids.map(id => `<li><a href="#${id}">${esc(title(id))}</a> <span class="tl-kind">${kind(id)}</span></li>`).join('')}</ul>`
      : '<p class="tl-empty">No cards saved yet. Press Save on the cards that you want. You can also <button type="button" class="tl-link" data-go="finder">answer four questions in the Style finder</button> and save what fits.</p>';
    f('tb-copy').disabled = f('tb-dl').disabled = !ids.length;
    const t = ids.length ? brief() : ''; f('tb-out').textContent = t; f('tb-size').textContent = ids.length ? Math.round(t.length / 1000) + 'k characters' : '';
    store('kui-brief', { n: f('tb-name').value, w: f('tb-what').value, u: f('tb-who').value, s: f('tb-stack').value, b: f('tb-target').value, c: f('tb-code').checked });
  }
  const prev = store('kui-brief');
  if (prev) { f('tb-name').value = prev.n || ''; f('tb-what').value = prev.w || ''; f('tb-who').value = prev.u || ''; if (STACKS.includes(prev.s)) f('tb-stack').value = prev.s; if (TARGETS.includes(prev.b)) f('tb-target').value = prev.b; f('tb-code').checked = prev.c !== false; }
  br.addEventListener('input', drawBrief); br.addEventListener('change', drawBrief);
  br.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) { show(g.dataset.go); $(`#tools-tabs button[data-tool="${g.dataset.go}"]`).focus(); } });
  document.addEventListener('click', e => { if (e.target.closest('.savebtn') && !br.closest('.tl-panel').hidden) setTimeout(drawBrief, 0); });
  f('tb-copy').addEventListener('click', e => copy(e.currentTarget, brief(), 'Copy brief'));
  f('tb-reset').addEventListener('click', () => { try { localStorage.removeItem('kui-brief'); } catch (_) {} ['tb-name', 'tb-what', 'tb-who'].forEach(id => { f(id).value = ''; }); f('tb-stack').selectedIndex = 0; f('tb-target').selectedIndex = 0; f('tb-code').checked = true; drawBrief(); try { localStorage.removeItem('kui-brief'); } catch (_) {} announce('Form cleared'); });
  f('tb-dl').addEventListener('click', () => { const name = (f('tb-name').value.trim() || 'project').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'project';
    const u = URL.createObjectURL(new Blob([brief()], { type: 'text/markdown' })), a = document.createElement('a'); a.href = u; a.download = name + '-brief.md'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 1000); });
  drawBrief();

  /* ===== 4. UX audit ===== */
  const AUD = [
    ['Usability', [['fitts', 'Main buttons are big (at least 44 by 44 px on touch) and close to where the hand or pointer already is.'], ['hick', 'Clear categories group the choices, and the common ones are easy to find.'],
      ['jakob', 'Navigation, search, cart and forms work the way people know from other sites.'], ['miller', 'Long numbers, codes and lists appear in small groups.'],
      ['gestalt', 'Related things sit close together or in a shared box, and unrelated things sit apart.'], ['vonrestorff', 'Only one thing on each screen looks different from the rest: the main action.'],
      ['tesler', 'Smart defaults handle the hard parts, so the user does not have to.'], ['nielsen', 'People can always see what the system does, undo mistakes, and read words they use themselves.']]],
    ['Feedback and errors', [['doherty', 'Every action responds within about 400 ms, or shows feedback at once while it works.'], ['loaders', 'Anything slower than a second shows progress.'], ['lastknown', 'Screens that already show data keep that data visible while they refresh, with the time of the last update.'],
      ['errors', 'Error messages say what went wrong and how to fix it, in plain words.'], ['validation', 'Forms check fields as people go, not only after Submit.'],
      ['empty', 'Empty screens explain what goes there and offer the first step.'], ['darkpat', 'No dark patterns: no pre-ticked boxes, hidden costs or guilt-trip wording.'],
      ['errsummary', 'A failed submit lists every error at the top, with links to the fields.'], ['labels', 'Field labels stay visible above the fields, not only as placeholders.'],
      ['doublesubmit', 'If someone clicks Pay or Submit twice, the site creates only one order.'], ['reserve', 'Nothing on the page jumps as images, ads or banners load.']]],
    ['Accessibility', [['a11y', 'Body text contrast is at least 4.5:1, and the page still works at 200% zoom.'], ['aria', 'The page uses real buttons, links and labels, and icon-only buttons have a name.'],
      ['focus', 'Every control shows a clear focus ring when people use the keyboard.'], ['colorblind', 'Color is never the only signal. Status also has text or an icon.']]],
    ['Motion', [['reducedmotion', 'Animation becomes calmer or stops when the system asks for reduced motion.'], ['easing', 'Motion is short and eases out when things enter.'], ['transitions', 'Transitions show where content came from and went.']]],
    /* R10-1: checks automated tools miss. Item shape stays [cardId, text] for the agent export; a third element is the answer key,
       because two of these link to a card another check already uses (aria), and five have no card that explains them (cardId null).
       R-03: keyboard, reflow and between-widths were unlinked because their cards (focusafter, responsive) do not explain the check. */
    ['Check by hand', [[null, 'With only the keyboard (Tab, Shift+Tab, Enter, Space, arrow keys, Esc), you can finish every task on the screen. Tab goes to every control in order, and you can always move focus out of each part.', 'hand-keyboard'],
      [null, 'At 320 px wide (the same as 400% zoom on a 1280 px screen), everything fits with no sideways scroll. Only parts that need two directions, like a data table or a map, can scroll sideways.', 'hand-reflow'],
      ['aria', 'Each button, link and image name says what it is or does, even when a screen reader reads it alone. No name is only "Click here", "Read more" or "image".', 'hand-names'],
      ['aria', 'Every image that carries meaning has alt text that says what it shows. Decorative images have an empty alt.', 'hand-alt'],
      [null, 'With a very long name (for example 60 characters, no spaces) in a field, list or card, nothing overlaps or spills. With an empty value, nothing collapses.', 'hand-content'],
      [null, 'Drag the window slowly from 320 to 1280 px wide. At every width, not only at your breakpoints, no part overlaps another, goes outside its box or scrolls sideways.', 'hand-between'],
      [null, 'Side by side with the design, the build matches on position, size, colour, font and text, and no part is missing.', 'hand-design']]]
  ].map(([g, items]) => [g, items.filter(x => !x[0] || card(x[0]))]);
  root._agent = { topics: TOPICS, audit: AUD };
  const HAND_SRC = 'Automated checkers find only part of what goes wrong, so these need a person. Based on: UK GDS accessibility monitoring 2022 to 2024 found contrast, focus and keyboard failures on most of the sites it tested. WCAG 2.2 Reflow (320 px) sets the 320 px check, and Walsh et al. 2017 found layouts that failed in narrow width ranges. Calò et al. 2026 found that alt="image" passed automated checks in one study of generated UIs. Liu et al. 2020 (Owl Eyes) found that real content broke screens. Moran et al. 2018 found design and build differences in one small Android study.';
  const au = $('.tl-audit', root); let ans = store('kui-audit') || {};
  const key = x => x[2] || x[0];
  au.innerHTML = '<p class="tl-src">Answer for your own product. Some checks link to the card that explains them. Answers stay in this browser. Do you review a screen with another person? Use the <button type="button" class="tl-link" id="au-gocrit">critique template</button> below the checks.</p><div class="tl-score" aria-live="polite"></div>'
    + AUD.map(([g, items]) => `<fieldset class="tl-group"><legend>${g}</legend>` + (g === 'Check by hand' ? `<p class="tl-src tl-groupsrc">${esc(HAND_SRC)}</p>` : '') + items.map(x => { const id = x[0], k = key(x), q = x[1]; return `<div class="tl-check-row" data-id="${k}"><p>${esc(q)}${id ? ` <a href="#${id}">${esc(title(id))}</a>` : ''}</p><div class="tl-seg" role="radiogroup" aria-label="${esc(q)}">`
      + [['y', 'Yes'], ['n', 'No'], ['x', 'N/A']].map(([v, l]) => `<label><input type="radio" name="au-${k}" value="${v}"${ans[k] === v ? ' checked' : ''}><span>${l}</span></label>`).join('') + '</div></div>'; }).join('') + '</fieldset>').join('')
    + '<div class="tl-actions"><button type="button" class="tl-btn tl-primary" id="au-todo">Copy to-do list</button><button type="button" class="tl-btn" id="au-ai">Copy AI review prompt</button><button type="button" class="tl-btn" id="au-reset">Reset answers</button></div>'
    + '<div class="tl-crit"><h3 id="au-crit" tabindex="-1">Critique template</h3><p class="tl-src">Use it to review your own screen, or a classmate\'s or a colleague\'s. Based on Yuan et al. 2016 and Ngoon et al. 2018 (CritiqueKit). In Yuan et al., students with a list of principles gave feedback that its receivers rated about as helpful as feedback from experts. In Ngoon et al., good comments were specific, actionable and justified, but a fixed list of tips on its own did not improve feedback. The template stays fixed because it asks for the reason. Yuan et al. found a reason more often in top expert notes than in student notes.</p>'
    + '<pre class="tl-critpre" id="au-critout" tabindex="0"></pre><div class="tl-actions"><button type="button" class="tl-btn" id="au-critcopy">Copy critique template</button></div></div>';
  /* rows: [group, answer key, text, cardId or null] */
  const ALL = AUD.flatMap(([g, items]) => items.map(x => [g, key(x), x[1], x[0]]));
  const score = () => { const y = ALL.filter(x => ans[x[1]] === 'y').length, n = ALL.filter(x => ans[x[1]] === 'n').length, open = ALL.filter(x => !ans[x[1]]).length, rel = y + n;
    $('.tl-score', au).innerHTML = `<b>${rel ? Math.round(y / rel * 100) + '%' : 'Not started'}</b> <span>${y} pass · ${n} to fix · ${open} not answered · ${ALL.length - rel - open} not relevant</span>`;
    $('#au-todo').disabled = $('#au-ai').disabled = !(n + open); };
  au.addEventListener('change', e => { const r = e.target.closest('input[type=radio]'); if (!r) return; ans[r.name.slice(3)] = r.value; store('kui-audit', ans); score(); });
  const todo = () => ALL.filter(x => ans[x[1]] !== 'y' && ans[x[1]] !== 'x');
  $('#au-todo').addEventListener('click', e => copy(e.currentTarget, '# UX to-do\n\n' + todo().map(x => `- [ ] ${x[2]} (${x[0]}; ${ans[x[1]] === 'n' ? 'fails' : 'not checked yet'})${x[3] ? ' ' + linkOf(x[3]) : ''}`).join('\n') + '\n', 'Copy to-do list'));
  $('#au-ai').addEventListener('click', e => copy(e.currentTarget, 'Review my UI against these checks. For each check that fails, show me the exact element. Explain why it matters to the user. Suggest the smallest fix. When I tell you, apply the fixes in code. Keep my existing styles.\n\n'
    + todo().map((x, i) => `${i + 1}. ${x[2]}${x[3] ? ` (${title(x[3])})` : ''}`).join('\n') + '\n\nI will share screenshots or code next.', 'Copy AI review prompt'));
  $('#au-reset').addEventListener('click', () => { ans = {}; store('kui-audit', ans); $$('input[type=radio]', au).forEach(r => { r.checked = false; }); score(); });
  const linkOf = id => location.origin + location.pathname + '#' + id;
  /* R10-4: critique template. Static and short on purpose (see the source line above). */
  const critText = () => '# Critique: [screen name]\n\nWrite one note for each problem. Write all five lines. The reason matters most.\n\n'
    + `What: [the element, for example "the Pay button"]\nWhere: [the screen and the place on it, for example "Checkout, under the order summary"]\nPrinciple: [the rule it breaks, with a link, for example Fitts\'s law ${linkOf('fitts')}]\nBecause: [why it matters to the person using it] (required)\nTry instead: [one concrete change to test]\n`;
  $('#au-critout').textContent = critText();
  $('#au-critcopy').addEventListener('click', e => copy(e.currentTarget, critText(), 'Copy critique template'));
  $('#au-gocrit').addEventListener('click', () => { const h = $('#au-crit'); h.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); h.focus({ preventScroll: true }); });
  score();

  /* ===== 5. Check my page =====
     Two groups: Access (15-check-page.js) and AI look (below).
     Rules ported from the kindofui author's own lint script (check-ai-look.sh). A hit is a prompt to look, not proof.
     Runs in this browser only: the pasted code is never sent or stored. */
  const LOOK = [
    ['stripe', 'Accent side stripes', /border-(left|inline-start)(-width)?\s*:\s*([3-9]|\d{2,})px|borderLeft\s*:\s*['"]([3-9]|\d{2,})px/, 'fix', null, 'A thick colored bar down one side of a card or callout is one of the most common marks of generated UI. Use spacing, a heading or a plain border.'],
    ['gradient', 'Gradients and gradient text', /linear-gradient|radial-gradient|conic-gradient|background-clip:\s*text/, 'fix', 'aurora', 'Gradient backgrounds and gradient text are the default look of generated landing pages. Use one flat brand color unless the gradient is the idea.'],
    ['glass', 'Glass and blur panels', /backdrop-filter|backdropFilter|blur\(/, 'fix', 'glass', 'Frosted panels only make sense over a busy photo or video. On a plain page they read as decoration.'],
    ['glow', 'Glows', /(text-shadow|box-shadow)\s*:[^;]*\b0(px)?\s+0(px)?\s+([1-9]\d+)px|drop-shadow\(\s*0(px)?\s+0(px)?\s+([1-9]\d+)px/, 'fix', 'neon', 'Colored glows around buttons and text add noise, not depth. Use a small neutral shadow or none.'],
    ['loop', 'Animation that never stops', /^(?![^]*(spin|load|rotat|progress|skeleton|shimmer))[^]*(animation[^;]*infinite|repeat:\s*Infinity)/i, 'fix', 'reducedmotion', 'Anything that moves forever pulls the eye from the task and can make some people feel sick. Animate once, on a change.'],
    ['easein', 'Ease-in on UI motion', /ease-in[^-]|easeIn[^O]/, 'fix', 'easing', 'Ease-in starts slowly, so the interface feels late. Use ease-out for things that appear.'],
    ['bounce', 'Bounce or elastic easing', /bounce|elastic/i, 'fix', 'easing', 'Bouncy motion feels playful once and tiring by the tenth time. Keep UI motion short and calm.'],
    ['offset', 'Hard offset shadows', /box-shadow:\s*-?[4-9]\d*px\s+-?[4-9]\d*px\s+0(\s|;)/, 'fix', 'neobrutal', 'Hard offset shadows are the neo-brutalist look. They are fine when you choose that style on purpose. Otherwise they look templated.'],
    ['justify', 'Justified text', /text-align:\s*justify/, 'fix', null, 'Justified text leaves uneven gaps between words, worst on narrow screens. Align text to the left.'],
    ['clip', 'Complex clip-path shapes', /clip-path:\s*(path\(|polygon\(([^,]*,){7,})/, 'fix', null, 'Cut corners and blob shapes are a common generated flourish, and they clip focus rings and shadows.'],
    ['track', 'Tight negative letter-spacing', /letter-spacing:\s*-0?\.(0[6-9]|[1-9])/, 'fix', null, 'Squeezed headings are a trend that makes text harder to read. Keep letter-spacing close to zero.'],
    ['marquee', 'Marquee', /<marquee/i, 'fix', null, 'People cannot read moving text at their own pace, and marquee is not a standard element any more.'],
    ['words', 'Buzzword copy', /\b(streamline|empower|supercharge|cutting-edge|unleash|revolutioni[sz]e)/i, 'fix', null, 'Generated copy leans on these words. Say plainly what the product does for the person.'],
    ['bidi', 'Invisible or direction-changing characters', /[​-‏‪-‮⁦-⁩﻿]/, 'fix', null, 'Hidden Unicode characters can make code do something other than what it shows (an attack known as Trojan Source). Remove them.'],
    ['colours', 'Literal colors outside tokens', /#[0-9a-fA-F]{3,8}\b|rgba?\(/, 'check', 'tokens', 'Fine inside your tokens file (one shared list of colors and sizes). In many components, literal colors drift apart and break dark mode.'],
    ['hover', 'Hover without a hover media query', /:hover/, 'check', null, 'Touch screens have no hover. Wrap hover-only effects in @media (hover: hover) so taps do not leave things stuck.'],
    ['fonts', 'Overused fonts', /(font-family|fontFamily)[^;]*(Inter|Roboto|Fraunces|Geist|Space Grotesk)/, 'check', null, 'Good fonts, but the default of most generated UI. Pick one with a reason.']
  ].filter(r => !r[4] || card(r[4]));
  /* Page-level rule: several sections built from the same icon, title and paragraph card. Reads the structure with DOMParser, which runs no scripts and loads nothing. */
  const PAGE = [['samecards', 'Same card in every section', 'check', 'bento', 'Several sections are each a row of the same icon, title and paragraph card. This is one of the most common shapes of generated pages. Give each section a shape that fits its content. For example, use a list, a table, a split with an image, or one strong example.'], ['spacing', 'Section spacing without a scale', 'check', 'tokens', '']].filter(r => !r[3] || card(r[3]));
  const cardGroups = (src, lines) => {
    let doc; try { doc = new DOMParser().parseFromString(src, 'text/html'); } catch (_) { return []; }
    const tok = el => { const t = el.tagName.toLowerCase(), c = String(el.getAttribute('class') || el.getAttribute('classname') || '');
      if (/^(svg|img|i|picture)$/.test(t) || /icon/i.test(c) || (!el.children.length && /^[^\w\s]{1,2}$/u.test(el.textContent.trim()))) return 'I';
      if (/^h[1-6]$/.test(t) || ((t === 'strong' || t === 'b') && !el.closest('p'))) return 'H';
      return t === 'p' ? 'P' : ''; };
    const shape = el => { const s = []; el.querySelectorAll('*').forEach(d => { const v = d.closest('svg'); if (v && v !== d) return; const k = tok(d); if (k && s[s.length - 1] !== k) s.push(k); }); return s.join(''); };
    const groups = [];
    doc.body.querySelectorAll('*').forEach(par => {
      const kids = [...par.children]; if (kids.length < 3) return;
      const sh = kids.map(shape), n = {}; sh.forEach(x => { n[x] = (n[x] || 0) + 1; });
      const [top, count] = Object.entries(n).sort((a, b) => b[1] - a[1])[0];
      if (count >= 3 && /I/.test(top) && /H/.test(top) && /P/.test(top) && kids.every(k => k.textContent.length < 400)) groups.push({ count, kid: kids[sh.indexOf(top)] });
    });
    if (groups.length < 2) return [];
    return groups.map(g => { const h = g.kid.querySelector('h1,h2,h3,h4,h5,h6,strong,b'), txt = h ? h.textContent.trim() : '', i = txt ? lines.findIndex(l => l.includes(txt)) : -1;
      return [i + 1, `${g.count} cards with an icon, a title and a paragraph${txt ? ', starting with "' + txt + '"' : ''}`]; });
  };
  /* Page-level rule: section spacing that drifts (64, 72, 80 px) instead of coming from one scale. The code is rendered in a hidden
     sandboxed frame (no scripts) behind a Content Security Policy that blocks every request, so nothing runs and nothing loads.
     Tailwind spacing classes are read from the default scale (n x 4 px), since the Tailwind CSS is not in the paste. */
  const twTop = cls => { const BP = { '': 0, sm: 1, md: 2, lg: 3, xl: 4 }, best = { p: [-1, 0], m: [-1, 0] };
    String(cls).split(/\s+/).forEach(c => { const m = c.match(/^(?:(sm|md|lg|xl):)?([pm])([yt]?)-(\[\d+(?:\.\d+)?px\]|\d+(?:\.5)?|px)$/); if (!m) return;
      const key = BP[m[1] || ''] * 3 + (m[3] === 't' ? 2 : m[3] === 'y' ? 1 : 0), v = m[4] === 'px' ? 1 : m[4][0] === '[' ? parseFloat(m[4].slice(1)) : parseFloat(m[4]) * 4;
      if (key >= best[m[2]][0]) best[m[2]] = [key, v]; });
    return best.p[1] + best.m[1]; };
  const sectionSpacing = src => new Promise(res => {
    const f = document.createElement('iframe'); f.setAttribute('sandbox', 'allow-same-origin'); f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1;
    f.style.cssText = 'position:fixed;left:-20000px;top:0;width:1280px;height:900px;border:0;visibility:hidden';
    const done = v => { clearTimeout(t); f.remove(); res(v); }, t = setTimeout(() => done([]), 3000);
    f.onload = () => { try {
      const d = f.contentDocument, W = d.defaultView, body = d.body; if (!body) return done([]);
      let secs = [...body.querySelectorAll('section,header,footer')].filter(e => !e.parentElement.closest('section,header,footer'));
      if (secs.length < 3) secs = [...(body.querySelector('main') || body).children].filter(e => !/^(script|style|link|meta|template|noscript)$/i.test(e.tagName));
      done(secs.map(e => { const c = W.getComputedStyle(e), css = parseFloat(c.paddingTop) + Math.max(0, parseFloat(c.marginTop)), cls = e.getAttribute('class') || e.getAttribute('classname') || '', tw = twTop(cls);
        return { v: Math.round(css || tw), tw: !css && !!tw, tag: e.tagName.toLowerCase(), cls: cls.split(/\s+/)[0] || '', id: e.id }; }).filter(x => x.v > 0));
    } catch (_) { done([]); } };
    f.srcdoc = '<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; font-src data:">' + src.replace(/<meta[^>]*http-equiv\s*=\s*["']?refresh[^>]*>/gi, '');
    document.body.appendChild(f);
  });
  const spacingDrift = (secs, lines) => {
    if (secs.length < 3) return null;
    let d = [...new Set(secs.map(x => x.v))].sort((a, b) => a - b);
    if (d.length >= 2 && secs.filter(x => x.v === d[d.length - 1]).length === 1 && d[d.length - 1] >= 1.5 * d[d.length - 2]) d = d.slice(0, -1); // one deliberate jump, like a tall hero
    const close = d.some((v, i) => i && v - d[i - 1] < 16), off = d.filter(v => v % 4); /* 64/80/96 are steps of one scale; 64/72 is drift */
    if (!((d.length >= 3 && close) || off.length)) return null;
    const and = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : String(a[0]);
    const why = `Sections start with ${and(d)} px of space${close && d.length >= 3 ? ', several of them close but not equal' : ''}${off.length ? `. ${and(off)} px ${off.length > 1 ? 'are' : 'is'} off a 4 px grid` : ''}. It looks like someone picked the space for one section at a time. Choose a few steps from one scale, for example 32, 64 and 128 px. Use only those steps.`;
    const hits = secs.map(x => { const i = lines.findIndex(l => (x.id && l.includes('id="' + x.id + '"')) || (x.cls && l.includes(x.cls)));
      return [i + 1, `${x.tag}${x.cls ? '.' + x.cls : ''}: ${x.v} px at the top${x.tw ? ' (from its class names)' : ''}`]; });
    return { why, hits };
  };
  const SAMPLE = '<section class="hero">\n  <h1 class="title">Supercharge your workflow</h1>\n  <p>Empower your team with cutting-edge AI.</p>\n  <a class="cta" href="#">Get started</a>\n</section>\n<div class="callout">Unleash your productivity.</div>\n<section class="features">\n  <div class="card"><span class="icon">⚡</span><h3>Fast</h3><p>Built for speed.</p></div>\n  <div class="card"><span class="icon">✦</span><h3>Smart</h3><p>AI that understands you.</p></div>\n  <div class="card"><span class="icon">◆</span><h3>Simple</h3><p>Set up in minutes.</p></div>\n</section>\n<section class="why">\n  <div class="card"><svg class="icon"></svg><h3>Secure</h3><p>Your data stays yours.</p></div>\n  <div class="card"><svg class="icon"></svg><h3>Reliable</h3><p>Always on.</p></div>\n  <div class="card"><svg class="icon"></svg><h3>Loved</h3><p>Teams around the world use it.</p></div>\n</section>\n<style>\n.hero { padding: 96px 24px; background: linear-gradient(135deg, #6366f1, #a855f7); font-family: Inter, sans-serif; }\n.features { padding: 72px 24px; }\n.why { padding: 80px 24px; }\n.title { letter-spacing: -0.06em; background-clip: text; }\n.cta { box-shadow: 0 0 24px rgba(168, 85, 247, 0.6); animation: pulse 2s infinite; }\n.cta:hover { transform: scale(1.05); transition: transform .3s ease-in; }\n.callout { border-left: 4px solid #6366f1; background: rgba(255, 255, 255, 0.1); backdrop-filter: blur(12px); }\n</style>';
  const lk = $('.tl-look', root);
  lk.innerHTML = '<p class="tl-src">Paste the HTML and CSS of a page or component. You get two lists. Access shows the faults that the open-source checker axe finds, such as text with low contrast or a field without a label. AI look shows the design habits that make an interface read as AI-made. It also reads JSX. The AI look rules are kindofui\'s own list of habits common in generated interfaces, not the result of a study. Your code stays in this browser. The site does not send or save it.</p>'
    + '<div class="tl-form tl-lookform"><label>Your code<textarea id="lk-in" rows="8" spellcheck="false" autocomplete="off" placeholder="Paste HTML and CSS here"></textarea></label></div>'
    + '<div class="tl-actions"><button type="button" class="tl-btn tl-primary" id="lk-run">Check</button><button type="button" class="tl-btn" id="lk-ex">Load an example</button><button type="button" class="tl-btn" id="lk-ai" disabled>Copy fix prompt</button></div>'
    + '<p class="tl-src tl-bm">Do you want to check a live site? Drag <a class="tl-bmlink" href="#">Copy page for kindofui</a> to your bookmarks bar. On any page, click that bookmark. It copies the HTML and readable CSS of the page to your clipboard and opens this check, where you paste it. The bookmark sends nothing anywhere. Sites with strict security settings may block it.</p>'
    + '<div class="tl-lookout"></div>';
  const lin = $('#lk-in', lk), lout = $('.tl-lookout', lk);
  /* Bookmarklet: runs on the page the person is visiting, copies its HTML plus the CSS rules the browser lets it read
     (cross-origin sheets are skipped), and opens this check. The copy stays on the clipboard; nothing is uploaded. */
  function kuiCopyPage() {
    let no = 0;
    const css = [...document.styleSheets].map(sh => { try { return [...sh.cssRules].map(r => r.cssText).join('\n'); } catch (e) { if (!/font/i.test(sh.href)) no++; return ''; } }).filter(Boolean).join('\n');
    const t = '<!-- copied from ' + location.hostname + ' for the kindofui page check' + (no ? ', ' + no + ' style sheets not readable' : '') + ' -->\n' + document.documentElement.outerHTML + '\n<style>\n' + css + '\n</style>';
    const done = () => { alert('Page copied (' + Math.round(t.length / 1000) + 'k characters). Paste it into Check my page, which opens now.'); window.open('https://kindofui.suryapratik.dev/?tool=look', '_blank'); };
    const fallback = () => { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); done(); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(done, fallback); else fallback();
  }
  const bm = $('.tl-bmlink', lk); bm.href = 'javascript:' + encodeURIComponent('(' + kuiCopyPage.toString() + ')()');
  bm.addEventListener('click', e => { e.preventDefault(); announce('Drag this link to your bookmarks bar. Then click the bookmark on the page that you want to check.'); bm.textContent = 'Drag me to your bookmarks bar'; setTimeout(() => { bm.textContent = 'Copy page for kindofui'; }, 2500); });
  let found = [], acc = { found: [], fix: 0, check: 0, state: '' };
  /* show the part of a long line that matched, not only its start */
  const snip = (t, re) => { t = t.trim(); const m = t.match(re), k = /^\^/.test(re.source) ? t.search(/animation|repeat/i) : m ? m.index : 0; return k > 40 ? '…' + t.slice(k - 24) : t; };
  let runId = 0;
  const runLook = async () => {
    const me = ++runId; PageCheck.stop('new'); acc = { found: [], fix: 0, check: 0, state: '' }; delete lout.dataset.stale;
    const full = lin.value.length, src = lin.value.slice(0, PageCheck.LIMIT), lines = src.split(/\r?\n/), hoverOk = /@media[^{]*\(\s*hover\s*:\s*hover\s*\)/.test(src);
    found = LOOK.filter(r => !(r[0] === 'hover' && hoverOk)).map(r => ({ r, hits: lines.map((t, i) => r[2].test(t) ? [i + 1, snip(t, r[2])] : null).filter(Boolean) })).filter(x => x.hits.length)
      .concat(PAGE.map(r => ({ r: [r[0], r[1], null, r[2], r[3], r[4]], hits: r[0] === 'samecards' ? cardGroups(src, lines) : [] })).filter(x => x.hits.length));
    $('#lk-ai', lk).disabled = !found.length;
    if (!src.trim()) { lout.innerHTML = '<p class="tl-empty">Paste some code first, or load the example.</p>'; return; }
    const sp = PAGE.some(r => r[0] === 'spacing') ? spacingDrift(await sectionSpacing(src), lines) : null; if (me !== runId) return;
    if (sp) { const r = PAGE.find(r => r[0] === 'spacing'); found.push({ r: [r[0], r[1], null, r[2], r[3], sp.why], hits: sp.hits }); }
    $('#lk-ai', lk).disabled = !found.length;
    const fix = found.filter(x => x.r[3] === 'fix').length, chk = found.length - fix;
    const clip = t => esc(t.length > 90 ? t.slice(0, 90) + '…' : t);
    lout.innerHTML = '<div class="tl-score"><b></b> <span></span></div>'
      + (full > src.length ? `<p class="tl-note cp-line">This code has ${full.toLocaleString('en')} characters. The check read only the first ${src.length.toLocaleString('en')}.</p>` : '')
      + `<h3>Access</h3><div class="cp-access"></div><h3>AI look</h3><p class="cp-line">${found.length ? fix + ' to fix, ' + chk + ' to check' : 'Nothing found'}. ${LOOK.length + PAGE.length} rules.</p>`
      + (found.length ? '<ul class="tl-looklist">' + found.map(({ r, hits }) => `<li class="tl-item"><p class="tl-lookh"><b>${esc(r[1])}</b> <span class="tl-kind">${r[3] === 'fix' ? 'Fix' : 'Check'} · ${hits.length} ${r[2] ? 'line' : 'section'}${hits.length > 1 ? 's' : ''}</span></p><p>${esc(r[5])}${r[4] ? ` <a href="#${r[4]}">See ${esc(title(r[4]))}</a>` : ''}</p>`
        + `<ol class="tl-lines">${hits.slice(0, 5).map(([n, t]) => `<li><span>${n ? 'Line ' + n : 'Page'}</span> <code>${clip(t)}</code></li>`).join('')}</ol>${hits.length > 5 ? `<p>And ${hits.length - 5} more.</p>` : ''}</li>`).join('') + '</ul>' : '')
      + `<p class="tl-src tl-lookfoot">${found.length ? 'A hit is a prompt to look, not proof: glass over a photo or a gradient chosen on purpose can be right.' : 'None of these patterns appear in the code. That does not prove the design looks right: the checker reads code, not the rendered page.'}</p>`;
    const top = $('.tl-score', lout), box = $('.cp-access', lout), read = `${lines.length.toLocaleString('en')} line${lines.length > 1 ? 's' : ''} read`;
    const total = busy => { const f = fix + acc.fix, c = chk + acc.check; $('b', top).textContent = f + c ? f + ' to fix' : busy ? 'Checking' : 'Nothing found';
      $('span', top).textContent = (f + c ? c + ' to check · ' : '') + read + (busy ? ' · access check runs now' : acc.state === 'none' || acc.state === 'fail' ? ' · AI look only' : acc.state === 'part' ? ' · access check not complete' : ''); };
    total(true); box.addEventListener('cp-lost', () => { top.tabIndex = -1; top.focus({ preventScroll: true }); });
    PageCheck.run(src, full === src.length, box, r => { if (me !== runId) return; acc = r; total(false); $('#lk-ai', lk).disabled = !!lout.dataset.stale || !(found.length + acc.found.length);
      announce(`Check done. ${$('b', top).textContent}, ${$('span', top).textContent}. Access: ${acc.fix + acc.check}. AI look: ${found.length}.`); });
  };
  const runAndFocus = () => runLook().then(() => { const s = lout.firstElementChild; if (s) { s.tabIndex = -1; s.focus({ preventScroll: true }); s.scrollIntoView({ block: 'nearest' }); } });
  $('#lk-run', lk).addEventListener('click', runAndFocus);
  $('#lk-ex', lk).addEventListener('click', () => { lin.value = SAMPLE; runAndFocus(); });
  /* F4: results go stale when the code changes; say so instead of showing old hits */
  lin.addEventListener('input', () => { if (!lout.firstElementChild || lout.dataset.stale) return; PageCheck.stop(); lout.dataset.stale = '1'; $('#lk-ai', lk).disabled = true;
    lout.insertAdjacentHTML('afterbegin', '<p class="tl-note tl-stale">The code changed. Press Check to update these results.</p>'); });
  $('#lk-ai', lk).addEventListener('click', e => copy(e.currentTarget, (acc.found.length ? 'My page has access faults that axe-core found. Fix each one below in my code. Keep the look, content and behaviour. Use native HTML before ARIA. Tell me what you changed.\n\n' + PageCheck.prompt(acc.found) + '\n\n' : '')
    + (found.length ? 'My UI has design habits that make it look AI-made. Fix each one below in my code. Keep the layout, content and behaviour. Change only the styles or the copy that each item names. Tell me what you changed.\n\n' : '')
    + found.map((x, i) => `${i + 1}. ${x.r[1]} (lines ${x.hits.map(h => h[0]).slice(0, 12).join(', ')}${x.hits.length > 12 ? ', and more' : ''}): ${x.r[5]}${x.r[4] ? ' ' + linkOf(x.r[4]) : ''}`).join('\n') + '\n', 'Copy fix prompt'));
})();

