/* ---------- Check my page: the access half ----------
   axe-core (axe/axe.min.js, MPL-2.0, not changed) reads the visitor's page inside a sealed frame:
   - sandbox="allow-scripts" without allow-same-origin, so the frame has no origin and cannot touch this page;
   - a Content Security Policy that blocks every request and lets only our two scripts run (nonce);
   - the frame parses the paste with DOMParser, which runs nothing, takes scripts, event attributes and addresses out, and then moves the
     cleaned nodes into its document. The markup is never written and parsed a second time, so no trick can come back to life there;
   - the frame sends plain data back. This page checks who sent it and its shape, and shows every string as text.
   The file axe.min.js loads on the first Check, not before. */
const PageCheck = (() => {
  const LIMIT = 500000, SECONDS = 20;
  const PLURAL = (n, one, many) => `${n} ${n === 1 ? one : many || one + 's'}`;
  /* Rules that need a whole page. A copied component leaves them out. */
  const PAGE_RULES = ['document-title', 'html-has-lang', 'landmark-one-main', 'page-has-heading-one', 'region', 'bypass', 'skip-link'];
  /* Rules that measure colour or size. They are wrong when a style sheet is missing. */
  const LOOK_RULES = ['color-contrast', 'target-size', 'link-in-text-block', 'scrollable-region-focusable'];
  /* id: what is wrong, how to fix it, the card that explains it. All other rules use the words of axe. */
  const WORDS = {
    'image-alt': ['Picture without a text alternative', 'Add alt text that says what the picture shows. Use alt="" when the picture is only decoration.', 'aria'],
    'svg-img-alt': ['Drawing without a text alternative', 'Give the svg an aria-label or a title element. Add aria-hidden="true" when it is only decoration.', 'aria'],
    'role-img-alt': ['Picture without a text alternative', 'Add an aria-label that says what the picture shows.', 'aria'],
    'input-image-alt': ['Picture button without a name', 'Add alt text that says what the button does.', 'aria'],
    'label': ['Field without a label', 'Add a label element whose for attribute matches the id of the field. A placeholder is not a label.', 'labels'],
    'select-name': ['Select without a label', 'Add a label element whose for attribute matches the id of the select.', 'labels'],
    'form-field-multiple-labels': ['Field with more than one label', 'Keep one label for each field.', 'labels'],
    'label-title-only': ['Field with a label only in a title or description', 'Add a label that people can see.', 'labels'],
    'label-content-name-mismatch': ['Hidden name differs from the text on the control', 'Start the aria-label with the same words that people see, or remove the aria-label.', 'aria'],
    'color-contrast': ['Text with low contrast', 'Make the text darker or the background lighter, or the reverse. Text needs a contrast of 4.5:1. Large text needs 3:1.', 'a11y'],
    'link-in-text-block': ['Link that only its color sets apart', 'Underline links inside text.', 'colorblind'],
    'button-name': ['Button without a name', 'Put text in the button. For a button with only an icon, add an aria-label that says what it does.', 'aria'],
    'input-button-name': ['Button without a name', 'Give the button a value that says what it does.', 'aria'],
    'link-name': ['Link without a name', 'Put text in the link that says where it goes. For a link around a picture, use the alt text.', 'aria'],
    'aria-command-name': ['Control without a name', 'Put text in the control, or add an aria-label that says what it does.', 'aria'],
    'aria-input-field-name': ['Field without a name', 'Point aria-labelledby to the visible label, or add an aria-label.', 'aria'],
    'aria-toggle-field-name': ['Switch or checkbox without a name', 'Put text in the control, or point aria-labelledby to its label.', 'aria'],
    'aria-dialog-name': ['Dialog without a name', 'Point aria-labelledby to the heading of the dialog.', 'modal'],
    'aria-roles': ['Role that does not exist', 'Use a role from the ARIA standard, or remove the role and use the right HTML element.', 'aria'],
    'aria-allowed-role': ['Role that does not fit its element', 'Remove the role, or use an element that can have it.', 'aria'],
    'aria-valid-attr': ['ARIA attribute that does not exist', 'Correct the spelling of the attribute, or remove it.', 'aria'],
    'aria-valid-attr-value': ['ARIA attribute with a wrong value', 'Use a value that the attribute allows. An id in the value must exist on the page.', 'aria'],
    'aria-allowed-attr': ['ARIA attribute that its role does not allow', 'Remove the attribute, or use a role that supports it.', 'aria'],
    'aria-prohibited-attr': ['ARIA name on an element that cannot have one', 'Give the element a role that can have a name, or write the words as text.', 'aria'],
    'aria-required-attr': ['Role with a missing ARIA attribute', 'Add the attributes that the role needs, or use the native HTML element.', 'aria'],
    'aria-required-children': ['Role with the wrong parts inside', 'Put only the child roles inside that this role allows, or remove the role.', 'aria'],
    'aria-required-parent': ['Role outside its parent', 'Put the element inside the parent role that it needs.', 'aria'],
    'aria-hidden-focus': ['Hidden part that still gets keyboard focus', 'Take the controls inside out of the Tab order, or remove aria-hidden.', 'aria'],
    'aria-hidden-body': ['The whole page is hidden from screen readers', 'Remove aria-hidden from the body element.', 'aria'],
    'nested-interactive': ['Control inside another control', 'Move the inner button or link out of the outer one.', 'aria'],
    'duplicate-id-aria': ['Two parts share one id that a label or ARIA uses', 'Give each part its own id. Then point the label or the ARIA attribute to the right one.', 'aria'],
    'html-has-lang': ['Page without a language', 'Add the language to the html element, for example lang="en".'],
    'html-lang-valid': ['Page with an unknown language code', 'Use a valid code in the lang attribute, for example "en" or "pt-BR".'],
    'valid-lang': ['Part with an unknown language code', 'Use a valid code in the lang attribute, for example "fr".'],
    'document-title': ['Page without a title', 'Add a title element in the head that names the page.'],
    'frame-title': ['Frame without a title', 'Add a title attribute that says what the frame shows.'],
    'list': ['List with wrong parts inside', 'Put only li elements directly inside ul and ol.'],
    'listitem': ['List item outside a list', 'Put the li element inside a ul or ol.'],
    'definition-list': ['Description list with wrong parts inside', 'Put only dt and dd groups directly inside the dl.'],
    'dlitem': ['Term or description outside its list', 'Put the dt and dd elements inside a dl.'],
    'target-size': ['Small target', 'Make the target at least 24 by 24 pixels, or leave more space around it.', 'fitts'],
    'tabindex': ['Tab order set by hand', 'Remove the positive tabindex. Put the elements in the right order in the HTML.'],
    'heading-order': ['Heading level that jumps', 'Use the next level down, for example h3 after h2. Set the size with CSS.'],
    'empty-heading': ['Empty heading', 'Put text in the heading, or remove it.'],
    'page-has-heading-one': ['Page without a main heading', 'Add one h1 that says what the page is about.'],
    'landmark-one-main': ['Page without a main part', 'Put the main content in one main element.'],
    'region': ['Content outside the page landmarks', 'Put the content in header, nav, main or footer.'],
    'bypass': ['No way to skip the repeated part', 'Add a main element, headings or a link that skips to the content.'],
    'meta-viewport': ['Zoom is blocked', 'Remove user-scalable=no and maximum-scale from the viewport meta element.'],
    'meta-refresh': ['Page that reloads or moves by itself', 'Remove the meta refresh. Let people start the reload.'],
    'scrollable-region-focusable': ['Scroll area that the keyboard cannot reach', 'Add tabindex="0", a role and a name to the scroll area.'],
    'empty-table-header': ['Empty table header', 'Put text in the header cell, or use td when the cell is not a header.'],
    'td-headers-attr': ['Table cell that points to a wrong header', 'Use only ids of th cells from the same table in the headers attribute.'],
    'th-has-data-cells': ['Table header without cells', 'Give each th the cells that it describes, or use td.'],
    'scope-attr-valid': ['Wrong scope on a table header', 'Use scope only on th, with the value "col" or "row".'],
    'autocomplete-valid': ['Wrong autocomplete value', 'Use a value from the HTML standard, for example "email".'],
    'summary-name': ['Details element without a name', 'Put text in the summary element.']
  };

  /* Runs INSIDE the sealed frame, as text. It can use nothing from this page. */
  function inFrame(J) {
    const post = m => { m.k = J.k; parent.postMessage(m, '*'); };
    const s = (t, n) => String(t == null ? '' : t).replace(/\s+/g, ' ').trim().slice(0, n);
    const wait = ms => new Promise(r => setTimeout(r, ms));
    /* the line and the start tag of every element, read from the pasted text */
    const places = doc => {
      const src = J.src, low = src.toLowerCase(), tags = {}, els = {}, at = new Map(); let i = 0, line = 1, seen = 0;
      const lineAt = p => { for (let x; (x = src.indexOf('\n', seen)) >= 0 && x < p; seen = x + 1) line++; return line; };
      while ((i = src.indexOf('<', i)) >= 0) {
        if (src.startsWith('<!--', i)) { const e = src.indexOf('-->', i + 4); if (e < 0) break; i = e + 3; continue; }
        if (!/[a-z]/i.test(src[i + 1] || '')) { i++; continue; }
        let j = i + 1; while (j < src.length && !/[\s\/>]/.test(src[j])) j++;
        const name = low.slice(i + 1, j);
        while (j < src.length && src[j] !== '>') { if (src[j] === '=') { j++; while (/\s/.test(src[j] || '')) j++; if (src[j] === '"' || src[j] === "'") { const e = src.indexOf(src[j], j + 1); if (e < 0) { j = src.length; break; } j = e + 1; } } else j++; }
        if (j >= src.length) break;
        (tags[name] = tags[name] || []).push({ n: lineAt(i), t: src.slice(i, Math.min(j + 1, i + 600)) });
        i = j + 1;
        if (/^(script|style|textarea|title|template|iframe|xmp)$/.test(name)) { const e = low.indexOf('</' + name, i); if (e >= 0) i = e; }
      }
      doc.querySelectorAll('*').forEach(e => { const t = e.localName.toLowerCase(); (els[t] = els[t] || []).push(e); });
      const fits = (e, t) => (!e.id || t.includes(e.id)) && (e.getAttribute('class') || '').split(/\s+/).every(c => t.includes(c)) && [...e.attributes].every(a => t.toLowerCase().includes(a.name.toLowerCase()));
      for (const t in els) { const T = tags[t] || [];
        if (T.length === els[t].length) els[t].forEach((e, n) => { if (fits(e, T[n].t)) at.set(e, T[n]); });
        else els[t].forEach(e => { if (!e.id) return; const m = T.filter(x => fits(e, x.t)); if (m.length === 1) at.set(e, m[0]); }); }
      return at;
    };
    const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
    const clean = (doc, at) => {
      doc.querySelectorAll('script,link,base,object,embed,applet,noscript,template,portal,fencedframe,param,animate,set,animateTransform,animateMotion,meta[http-equiv]').forEach(e => e.remove());
      doc.querySelectorAll('iframe,frame').forEach(f => { // an empty stand-in, so that a missing title is still a fault
        const n = doc.createElement(f.localName); n.setAttribute('sandbox', '');
        [...f.attributes].forEach(a => { if (/^(id|class|style|title|role|tabindex|width|height|hidden|aria-[a-z]+)$/.test(a.name)) n.setAttribute(a.name, a.value); });
        if (at.has(f)) at.set(n, at.get(f)); f.replaceWith(n); });
      doc.querySelectorAll('style').forEach(e => { e.textContent = e.textContent.replace(/@import[^;]*;?/gi, '').replace(/url\(\s*(["']?)(?!["']?(?:data:|#))[^)]*\)/gi, 'url("data:,")'); });
      doc.querySelectorAll('*').forEach(e => [...e.attributes].forEach(a => {
        const n = a.name.toLowerCase(), v = a.value.replace(/[\u0000-\u0020]/g, '').toLowerCase(), data = /^data:image\//.test(v);
        if (/^on/.test(n) || /^(autofocus|ping|nonce|srcset|imagesrcset|srcdoc|action|formaction|background|poster|manifest|codebase|classid|data|http-equiv|attributionsrc)$/.test(n)) e.removeAttribute(a.name);
        else if (n === 'src') { if (!data) { if (/^(img|input)$/.test(e.localName) && v) e.setAttribute('src', BLANK); else e.removeAttribute(a.name); } }
        else if (n === 'href' || n === 'xlink:href') { if (/^(a|area)$/.test(e.localName)) { if (/^(javascript|data|vbscript|blob):/.test(v)) e.setAttribute(a.name, '#'); } else if (v[0] !== '#' && !data) e.removeAttribute(a.name); }
        else if (n === 'style' && /url\(/i.test(a.value)) e.setAttribute('style', a.value.replace(/url\(\s*(["']?)(?!["']?(?:data:|#))[^)]*\)/gi, 'url("data:,")'));
        else if (n === 'name' && a.value in document) e.removeAttribute(a.name); // <img name="querySelectorAll"> would hide the method of the document
      }));
    };
    (async () => {
      const doc = new DOMParser().parseFromString(J.src, 'text/html'), at = places(doc), extra = [];
      const place = (e, sel, note) => { const p = at.get(e) || {}; return { line: p.n || 0, sel: s(sel, 200), tag: s(p.t || (e && e.cloneNode ? e.cloneNode(false).outerHTML : ''), 200), note: s(note, 120) }; };
      doc.querySelectorAll('meta[http-equiv="refresh" i]').forEach(m => { const t = parseFloat(m.getAttribute('content')); if (t > 0 && t <= 72000) extra.push(place(m, 'meta[http-equiv="refresh"]')); });
      if (doc.body && J.css) { [...doc.body.childNodes].forEach(n => { if (n.nodeType === 3 && new RegExp(J.raw).test(n.data)) n.remove(); }); const st = doc.createElement('style'); st.textContent = J.css; doc.head.append(st); }
      clean(doc, at);
      if (!doc.body || !(doc.body.textContent.trim() || doc.body.querySelector('img,input,button,select,textarea,svg,iframe,video,canvas,a,[role]'))) return post({ t: 'empty' });
      document.replaceChild(document.adoptNode(doc.documentElement), document.documentElement);
      await wait(60);
      document.getAnimations().forEach(a => { try { a.finish(); } catch (_) { a.pause(); } }); // measure the end of an entrance, not its first frame
      const ids = axe.getRules().filter(r => !(r.tags || []).some(t => /^(wcag2+aaa|experimental|deprecated)$/.test(t))).map(r => r.ruleId), bad = { 'duplicate-id-aria': 1 }; // axe asks for a second look at a double id, but the double id itself is sure
      const slow = ['color-contrast', 'target-size'], use = ids.filter(id => !J.skip.includes(id)), rest = use.filter(id => !slow.includes(id)), sets = [];
      /* Chrome gives this frame its own process. Other browsers can run it on the thread of our page, so short runs let our page answer between them. */
      for (let i = 0; i < rest.length; i += 20) sets.push(rest.slice(i, i + 20));
      slow.forEach(id => { if (use.includes(id)) sets.push([id]); });
      if (extra.length) post({ t: 'part', v: [{ id: 'meta-refresh', help: 'Delayed refresh under 20 hours must not be used', fix: '', wcag: ['wcag221'], n: extra.length, places: extra.slice(0, 5) }], i: [], bad: 0 });
      const top = /^(listitem|dlitem|aria-required-parent)$/;
      const pack = r => { const nodes = r.nodes.filter(n => !(J.piece && top.test(r.id) && n.element && n.element.parentElement === document.body)); if (!nodes.length) return null;
        const c0 = [...nodes[0].any, ...nodes[0].all, ...nodes[0].none][0];
        return { id: r.id, help: s(r.help, 200), fix: s(c0 && c0.message, 300), wcag: r.tags.filter(t => /^wcag\d+$/.test(t)).slice(0, 4), best: r.tags.includes('best-practice'), n: nodes.length,
          places: nodes.slice(0, 5).map(n => { const c = [...n.any, ...n.all, ...n.none][0], d = (c && c.data) || {}, rel = r.id === 'td-headers-attr' && c && c.relatedNodes && c.relatedNodes[0], sel = [].concat((rel || n).target).flat().join(' '); // axe names the table; the wrong cell helps more
            return place(rel ? document.querySelector(sel) : n.element, sel, r.id === 'color-contrast' && d.contrastRatio ? `${d.contrastRatio}:1, needs ${String(d.expectedContrastRatio).replace(/:1$/, '')}:1` : r.id === 'target-size' && d.width ? `${Math.round(d.width)} by ${Math.round(d.height)} pixels` : ''); }) }; };
      for (const set of sets) {
        await wait(0);
        try { const r = await axe.run(document, { runOnly: { type: 'rule', values: set }, resultTypes: ['violations', 'incomplete'], iframes: false, preload: false, elementRef: true });
          post({ t: 'part', v: r.violations.concat(r.incomplete.filter(x => bad[x.id])).map(pack).filter(Boolean), i: r.incomplete.filter(x => !bad[x.id]).map(pack).filter(Boolean), bad: 0 });
        } catch (e) { post({ t: 'part', v: [], i: [], bad: set.length }); }
      }
      post({ t: 'done' });
    })().catch(e => post({ t: 'error', m: s(e && e.message, 200) }));
  }

  /* The data from the frame: take only known fields, of a known type and length. Anything else stops the message. */
  const str = (v, n) => { if (typeof v !== 'string') throw 0; return v.slice(0, n); };
  const num = v => { if (!Number.isInteger(v) || v < 0 || v > 1e6) throw 0; return v; };
  const arr = (v, n, f) => { if (!Array.isArray(v) || v.length > n) throw 0; return v.map(f); };
  const finding = r => { const id = str(r.id, 60); if (!/^[a-z][a-z0-9-]*$/.test(id)) throw 0;
    return { id, help: str(r.help, 200), fix: str(r.fix, 300), best: r.best === true, n: num(r.n), wcag: arr(r.wcag, 4, w => { const m = str(w, 12).match(/^wcag(\d)(\d)(\d+)$/); if (!m) throw 0; return `${m[1]}.${m[2]}.${m[3]}`; }),
      places: arr(r.places, 5, p => ({ line: num(p.line), sel: str(p.sel, 200), tag: str(p.tag, 200), note: str(p.note, 120) })) }; };

  let file = null, live = null; // the text of axe.min.js; the check that runs now
  const load = () => file || (file = fetch(new URL('axe/axe.min.js', document.baseURI)).then(r => { if (!r.ok) throw 0; return r.text(); })
    .then(t => { if (!/^\/\*! axe v/.test(t) || /<\/script|<!--/i.test(t)) throw 0; return t; }).catch(e => { file = null; throw e; }));

  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids.filter(k => k != null)); return e; }; // strings become text nodes, never HTML
  const link = (href, text) => { const a = el('a', '', text); a.href = href; if (/^https:/.test(href)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } return a; };
  const cardName = id => { const h = document.querySelector('#' + id + ' h3'); return h ? h.firstChild.textContent.trim() : ''; };
  const help = id => 'https://dequeuniversity.com/rules/axe/4.14/' + id;
  const cut = (t, n) => t.length > n ? t.slice(0, n) + '…' : t;

  /* What kind of paste is this? DOMParser reads it here without running or loading anything. */
  const RAW = '[^{}]*\\{[^{}]*:[^{}]*\\}'; // a CSS rule that stands in the text, outside a style element
  const look = (paste, whole) => {
    /* The Copy button of our cards, and many people, put the CSS and the JavaScript as plain text after the HTML */
    const [front] = paste.split(/^\/\* JS \*\/\s*$/m), [src, ...more] = front.split(/^\/\* CSS \*\/\s*$/m);
    const doc = new DOMParser().parseFromString(src, 'text/html'), raw = [...doc.body.childNodes].filter(n => n.nodeType === 3 && new RegExp(RAW).test(n.data)).map(n => n.data), css = more.concat(raw).join('\n');
    const all = [...doc.body.querySelectorAll('*'), ...doc.head.querySelectorAll('*')];
    const piece = !/<(!doctype|html|head|body)\b/i.test(src), copied = src.slice(0, 300).match(/^<!-- copied from \S+ for the kindofui [^>]*?(?:, (\d+) style sheets? not readable)? -->/);
    const parts = all.filter(e => !/^(style|script|link|meta|title)$/.test(e.localName));
    const jsx = parts.some(e => [...e.attributes].some(a => a.name === 'classname' || a.name === 'htmlfor' || (a.value[0] === '{' && /^(class|style|on[a-z]+|src|href|key|alt|disabled|value)$/.test(a.name))));
    const styles = !!css.trim() || all.some(e => e.localName === 'style' || e.hasAttribute('style'));
    const outside = [...doc.querySelectorAll('link[rel~="stylesheet" i][href]')].some(l => !/font/i.test(l.getAttribute('href')));
    const noStyle = !whole ? 'the code was cut' : copied && copied[1] ? 'the bookmark could not read a style sheet' : outside && !(copied && /page check/.test(copied[0])) ? 'the code points to a style sheet that is not in it' : !styles && all.some(e => e.hasAttribute('class')) ? 'the code has classes but no styles' : '';
    return { src, css, parts: parts.length, piece, jsx, noStyle };
  };

  const LOOKNOTE = () => { const p = el('p', 'tl-src cp-note', 'A script finds only part of the faults. In a ', link('https://alphagov.github.io/accessibility-tool-audit/', 'UK government test in 2018'), ', axe found 29% of 142 planted barriers. This check cannot see keyboard use, focus order, outside style sheets and pictures, or parts that a script draws later. The bookmark copies the page after it loads, so the copy has more of those parts.'); return p; };

  const item = r => { const w = WORDS[r.id] || [], card = w[2] && cardName(w[2]);
    const li = el('li', 'tl-item'), h = el('p', 'cp-h', el('b', '', w[0] || r.help), ' ', el('span', 'tl-kind', `${r.best ? 'Check' : 'Fix'} · ${PLURAL(r.n, 'place')}${r.wcag.length ? ' · WCAG ' + r.wcag.join(', ') : ''}`));
    const p = el('p', '', w[1] || r.fix || 'Read the help page of axe for this rule.', ' ', link(help(r.id), 'Help from axe'));
    p.lastChild.setAttribute('aria-label', 'Help from axe: ' + (w[0] || r.help)); if (card) p.append(' ', link('#' + w[2], 'See ' + card));
    li.append(h, p, el('ol', 'cp-places', ...r.places.map(x => el('li', '', el('span', '', x.line ? 'Line ' + x.line : 'Page'), el('div', '', el('code', 'cp-sel', cut(x.sel, 90)), x.note ? el('span', 'cp-why', x.note) : null, el('code', 'cp-tag', cut(x.tag, 120)))))));
    if (r.n > r.places.length) li.append(el('p', '', `And ${r.n - r.places.length} more.`));
    return li; };

  const stop = why => { if (live) live.end(why || 'stopped'); };

  /* Fills box, and calls done({ fix, check, state }) one time. state: ok, part, none or fail */
  const run = (src, whole, box, done) => {
    stop('new'); const k = [...crypto.getRandomValues(new Uint32Array(4))].map(x => x.toString(36)).join(''), info = look(src, whole), found = [], unsure = []; let bad = 0, frame = null, timer = 0;
    const say = t => box.replaceChildren(el('p', 'tl-empty', t));
    const none = t => { say(t); done({ found: [], fix: 0, check: 0, state: 'none' }); };
    if (!info.parts) return none('The access check did not run, because this code has no HTML. Paste the HTML with its CSS.');
    if (info.jsx) return none('The access check did not run, because this code looks like JSX. It needs the finished HTML. Open your page and use the bookmark above.');
    const btn = el('button', 'tl-btn', 'Stop'); btn.type = 'button'; btn.id = 'lk-stop'; btn.addEventListener('click', () => stop());
    box.replaceChildren(el('div', 'cp-wait', el('p', 'tl-empty', 'axe reads the page now.'), btn));
    const skip = ['no-autoplay-audio', 'css-orientation-lock', 'frame-tested', 'frame-focusable-content', 'meta-refresh'].concat(info.piece ? PAGE_RULES : [], info.noStyle ? LOOK_RULES : []);
    const end = why => {
      if (!live || live.k !== k) return; live = null; clearTimeout(timer); removeEventListener('message', hear); if (frame) frame.remove();
      if (why === 'new') return;
      const had = box.contains(document.activeElement);
      const WHY = { stopped: 'You stopped the access check.', time: frame ? `The access check stopped after ${SECONDS} seconds, because this page is too large for it. Check one part of the page at a time.` : `The access check stopped after ${SECONDS} seconds, because its checker file had not loaded yet. Press Check again.`,
        load: 'The access check did not run, because its checker file did not load. Look at your connection and press Check again.', empty: 'The access check did not run, because this code shows nothing without its scripts. Open the page and use the bookmark above.', error: 'The access check stopped, because axe had an error with this code.' };
      if (why === 'load' || why === 'empty') { say(WHY[why]); if (had) box.dispatchEvent(new CustomEvent('cp-lost')); return done({ found: [], fix: 0, check: 0, state: why === 'empty' ? 'none' : 'fail' }); }
      found.sort((a, b) => a.best - b.best || b.n - a.n); const out = [], rules = [];
      if (WHY[why]) out.push(el('p', 'cp-line', WHY[why] + (found.length ? ' It found these faults before that.' : '')));
      if (found.length) out.push(el('p', 'cp-line', `${found.filter(r => !r.best).length} to fix, ${found.filter(r => r.best).length} to check.`), el('ul', 'tl-looklist', ...found.map(item))); else if (!WHY[why]) out.push(el('p', 'cp-line', 'No faults found by this check.'));
      if (unsure.length) { const n = unsure.reduce((a, r) => a + r.n, 0);
        out.push(el('details', 'cp-unsure', el('summary', '', `axe could not decide (${PLURAL(n, 'place')})`), el('ul', '', ...unsure.map(r => { const x = r.places[0]; return el('li', '', r.help + ': ' + PLURAL(r.n, 'place') + (x && x.line ? ', first at line ' + x.line : '') + '. ', link(help(r.id), 'Help from axe')); })))); }
      if (info.piece) rules.push('This code is a part of a page. The check left out the rules for a whole page: title, language, main part, main heading, landmarks and skip link.');
      if (info.noStyle) rules.push(`The check left out color contrast, target size, links in text and scroll areas, because ${info.noStyle}.`);
      if (bad) rules.push(`${PLURAL(bad, 'rule')} could not run on this code.`);
      rules.forEach(t => out.push(el('p', 'tl-src cp-left', t))); out.push(LOOKNOTE());
      box.replaceChildren(...out); if (had) box.dispatchEvent(new CustomEvent('cp-lost'));
      done({ found, fix: found.filter(r => !r.best).length, check: found.filter(r => r.best).length, state: why === 'done' && !bad ? 'ok' : 'part' });
    };
    const add = (to, rs) => rs.forEach(r => { const o = to.find(x => x.id === r.id); if (!o) return to.push(r); o.n += r.n; o.places = o.places.concat(r.places).slice(0, 5); }); // one rule can come in several parts
    const hear = e => { if (!frame || e.source !== frame.contentWindow || e.origin !== 'null') return; const m = e.data; if (!m || typeof m !== 'object' || m.k !== k) return;
      try { if (m.t === 'part') { const v = arr(m.v, 120, finding), i = arr(m.i, 120, finding), b = num(m.bad); add(found, v); add(unsure, i); bad += b; } else if (m.t === 'done' || m.t === 'empty' || m.t === 'error') end(m.t); } catch (_) { bad++; } };
    live = { k, end }; timer = setTimeout(() => end('time'), SECONDS * 1000); addEventListener('message', hear);
    load().then(axe => { if (!live || live.k !== k) return;
      const n = [...crypto.getRandomValues(new Uint32Array(4))].map(x => x.toString(16)).join(''), TAG = `\x3cscript nonce="${n}">`, END = '\x3c/script>';
      const f = document.createElement('iframe'); f.setAttribute('sandbox', 'allow-scripts'); f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1; f.title = 'Sealed check';
      f.style.cssText = 'position:fixed;left:-20000px;top:0;width:1280px;height:900px;border:0;visibility:hidden';
      f.srcdoc = `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-${n}'; style-src 'unsafe-inline'; img-src data:; font-src data:; form-action 'none'; base-uri 'none'">`
        + TAG + axe + END + TAG + '(' + inFrame.toString() + ')(' + JSON.stringify({ k, src: info.src, css: info.css, raw: RAW, piece: info.piece, skip }).replace(/</g, '\\u003c') + ')' + END;
      frame = f; document.body.appendChild(f);
    }, () => end('load'));
  };

  const prompt = found => found.map((r, i) => { const w = WORDS[r.id] || []; return `${i + 1}. ${w[0] || r.help}${r.wcag.length ? ' (WCAG ' + r.wcag.join(', ') + ')' : ''}: ${w[1] || r.fix}\n`
    + r.places.map(p => `   - ${p.line ? 'Line ' + p.line + ': ' : ''}${p.sel}${p.note ? ' (' + p.note + ')' : ''}`).join('\n') + (r.n > r.places.length ? `\n   - and ${r.n - r.places.length} more places` : '') + `\n   ${help(r.id)}`; }).join('\n');

  return { run, stop, prompt, LIMIT };
})();
