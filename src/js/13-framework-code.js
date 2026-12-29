/* ---------- React and Vue in "Code and prompt" ---------- */
/* shared:start (scripts/framework-text.cjs reads this part too, for the pattern pages and the element files) */
const FW = {
  names: ['HTML', 'React', 'Vue'],
  /* the cards with a real React component: the files in src/react/ */
  native: 'abtest accordion actionsheet aero agentplan agentundo aiaccess aibackground aicontext aifeedback aiimage ailimits aimemory airules aischedule aishare aisteps aisure anchorpick approve aqua artdeco ascii asym aurora auth autocomplete avatar backbutton backtotop badge banner barchart bauhaus bento bottomsheet boxplot brutal bulletchart button calendar candlestick cards carousel charttable chat chathistory checkbox citations clay cmdk collab colorblind columnview comments compareanswers contextmenu cookies crumbs cutlist darkui dashboard datatable datepicker debounce delayspin disclosure dock doublesubmit dropdown duotone editbranch editorial eink empty emptyreason errors errsummary estimate fab facets fatfooter fileupload flat fluent focusafter forecast formlayout frutiger fullscreen funnel gallery gantt glass goalgradient grain grid12 hamburger handover heatmap hero histogram holographic holygrail hovercard hud ia image infinite inlineedit inlinestatus ios jakob journey kinetic labels lastknown lazyload linechart link liquidglass list listbuilder listdetail loaders masonry material mediaplayer mega memphis micro miller minimal missingvalue modal modelpicker monochrome navrail neobrutal neon neu notifications numstep onepage optimistic organic parallax password persona piechart pixel postel pricing promptbox pullquote pulltorefresh radio rangeslider ratings reducedmotion regenerate reserve retro scatter scrim scrolly searchfirst select settings shelf sidebar sidedoc skeleton skeuo slopechart smallbase smallmultiples sparkline spatial splash split splitbtn splitter stackedbar staledata stepper stickynav streaming suggestedit suggestions swipe swiss switch tabbar tabletotal tabs tagchip taginput textarea textinput threed timelimit timeline timepicker toc toolbar toolcall tooltip tour transitions treemap treeview twoaxes validation vaporwave vernacular voice waterfall wheelpick zerobase'.split(' '),
  tag: id => 'kui-' + id,
  target: id => 'src/kindofui/' + id + '.js',
  command: id => 'npx shadcn add https://kindofui.suryapratik.dev/r/' + id + '.json',
  use: {
    React: id => `import './kindofui/${id}.js';\n\nexport default function App() {\n  return <kui-${id} />;\n}`,
    Vue: id => `<script setup>\nimport './kindofui/${id}.js';\n<\/script>\n\n<template>\n  <component is="kui-${id}" />\n</template>`
  },
  where: 'Run the command in the folder of your project. It adds one file: ',
  note: 'This is a custom element: one file that makes a new HTML tag. The text and data are fixed until you edit the file. The CSS of your page does not style the parts inside it. A value that a person enters does not go out with your form.',
  /* the real React components */
  react: {
    command: id => FW.command('react-' + id),
    files: id => ['tsx', 'css'].map(e => ({ name: id + '.' + e, at: '/react/' + id + '.' + e })),
    example: id => '/react/' + id + '.example.tsx',
    where: id => `Run the command in the folder of your project. It adds two files to src/kindofui/react: ${id}.tsx and ${id}.css.`,
    note: 'This is a React 19 component with TypeScript types. It uses only React and plain CSS. The files are yours, so you can change them.',
    wait: 'The code loads…',
    fail: id => 'The code did not load. Try again, or read it on https://kindofui.suryapratik.dev/patterns/' + id,
    /* a card without one says so, and what it offers in its place */
    none(id) {
      const why = { kanban: 'The demo drags with a library, and our React components use only React.', dragdrop: 'The demo drags with a library, and our React components use only React.', bubblemenu: 'The demo changes text on the page by itself. In a React app, a text editor package does that.' }[id];
      return (why ? 'This card has no React component. ' + why : 'This card has no React component yet.') + ' The file below is a custom element, and you can use it in a React app.';
    }
  },
  /* where an element makes no sense: the reason, else an empty string */
  parts: ['kanban', 'carousel', 'shelf', 'timeline', 'pricing', 'listdetail'],
  why(id, section, compares) {
    if (section === 'styles') return 'An element makes no sense for a visual style. A style is for all of your app, and an element keeps its CSS to itself. Copy the CSS from the HTML choice.';
    if (section === 'layouts' && !this.parts.includes(id)) return 'An element makes no sense for a page layout. A layout holds your own parts, and an element has fixed content. Copy the HTML and CSS from the HTML choice.';
    if (section === 'laws' || section === 'access' || section === 'approaches') return 'An element makes no sense for this card. The demo explains an idea and is not a part for your app. Use the prompt, or read the code in the HTML choice.';
    if (compares) return 'An element makes no sense for this card. The demo shows a mistake next to the good version. Copy only the good version from the HTML choice.';
    return '';
  }
};
/* shared:end */
const FW_KEY = 'kui-code';
function frameworkChoice(box, a) {
  const bar = $('.code-bar', box), plain = [bar, $('pre', box)], id = a.id, sec = secOf(a).id, name = 'fw-' + id;
  const why = FW.why(id, sec, sec !== 'ai' && !!pairNote(id));
  const pick = document.createElement('fieldset'); pick.className = 'fw-pick';
  pick.innerHTML = '<legend>Code for</legend>' + FW.names.map((n, i) => `<label><input type="radio" name="${name}" value="${n}"${i ? '' : ' checked'}><span>${n}</span></label>`).join('');
  bar.before(pick);
  const say = document.createElement('div'); say.className = 'fw-body'; say.hidden = true; box.append(say);
  const copyBtn = (label, text) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Copy'; b.setAttribute('aria-label', 'Copy ' + label);
    const done = t => { b.textContent = t; announce(t); setTimeout(() => { b.textContent = 'Copy'; }, 1500); };
    b.addEventListener('click', () => { try { navigator.clipboard.writeText(text).then(() => done('Copied'), () => done('Copy failed')); } catch (_) { done('Copy failed'); } }); return b; };
  const step = (title, label, text) => { const h = document.createElement('div'), t = document.createElement('span'), p = document.createElement('pre'), c = document.createElement('code');
    h.className = 'code-bar'; t.textContent = title; h.append(t, copyBtn(label, text)); p.tabIndex = 0; p.setAttribute('role', 'region'); p.setAttribute('aria-label', title); c.textContent = text; p.append(c); return [h, p]; };
  const line = (text, link) => { const p = document.createElement('p'); p.textContent = text; if (link) p.append(link); return p; };
  /* the component text is not on this page: it comes when somebody picks React */
  const component = () => {
    const code = document.createElement('div'), files = FW.react.files(id), get = u => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); });
    const load = () => { const p = line(FW.react.wait); p.setAttribute('role', 'status'); code.replaceChildren(p);
      Promise.all([FW.react.example(id), ...files.map(f => f.at)].map(get)).then(([use, ...texts]) => code.replaceChildren(...step('Example', 'example', use), ...files.flatMap((f, i) => step(f.name, f.name, texts[i])), line(FW.react.note)),
        () => { const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.addEventListener('click', () => { load(); $('input:checked', pick).focus(); }); p.textContent = FW.react.fail(id) + ' '; p.append(b); }); };
    load(); return [...step('Install', 'install command', FW.react.command(id)), line(FW.react.where(id)), code];
  };
  const show = fw => {
    plain.forEach(e => { e.hidden = fw !== 'HTML'; }); say.hidden = fw === 'HTML'; if (say.hidden) return;
    if (fw === 'React' && FW.native.includes(id)) return say.replaceChildren(...component());
    if (why) return say.replaceChildren(line(why));
    const f = document.createElement('a'); f.href = '/parts/' + id + '.js'; f.download = id + '.js'; f.textContent = 'Or download the file.';
    const w = line(FW.where, null), c = document.createElement('code'); c.textContent = FW.target(id); w.append(c, '. ', f);
    say.replaceChildren(...(fw === 'React' ? [line(FW.react.none(id))] : []), ...step('Install', 'install command', FW.command(id)), w, ...step('Use in ' + fw, 'the lines for ' + fw, FW.use[fw](id)), line(FW.note));
  };
  const saved = (() => { try { return localStorage.getItem(FW_KEY); } catch (_) { return null; } })();
  if (saved && saved !== 'HTML' && FW.names.includes(saved)) { $(`input[value="${saved}"]`, pick).checked = true; show(saved); }
  pick.addEventListener('change', e => { show(e.target.value); try { localStorage.setItem(FW_KEY, e.target.value); } catch (_) { /* storage is off: the choice lasts until you leave */ } });
}
