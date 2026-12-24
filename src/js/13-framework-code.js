/* ---------- React and Vue in "Code and prompt" ---------- */
/* shared:start (scripts/framework-text.cjs reads this part too, for the pattern pages and the element files) */
const FW = {
  names: ['HTML', 'React', 'Vue'],
  /* the cards with a real React component: the files in src/react/ */
  native: 'accordion autocomplete checkbox dropdown modal radio select switch tabs tooltip'.split(' '),
  tag: id => 'kui-' + id,
  target: id => 'src/kindofui/' + id + '.js',
  command: id => 'npx shadcn add https://kindofui.vercel.app/r/' + id + '.json',
  use: {
    React: id => `import './kindofui/${id}.js';\n\nexport default function App() {\n  return <kui-${id} />;\n}`,
    Vue: id => `<script setup>\nimport './kindofui/${id}.js';\n<\/script>\n\n<template>\n  <component is="kui-${id}" />\n</template>`
  },
  where: 'Run the command in the folder of your project. It adds one file: ',
  note: 'This is a custom element: one file that makes a new HTML tag. The text and data are fixed until you edit the file. The CSS of your page does not style the parts inside it. A value that a person enters does not go out with your form.',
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
  const show = fw => {
    plain.forEach(e => { e.hidden = fw !== 'HTML'; }); say.hidden = fw === 'HTML'; if (say.hidden) return;
    if (why) return say.replaceChildren(line(why));
    const f = document.createElement('a'); f.href = '/parts/' + id + '.js'; f.download = id + '.js'; f.textContent = 'Or download the file.';
    const w = line(FW.where, null), c = document.createElement('code'); c.textContent = FW.target(id); w.append(c, '. ', f);
    say.replaceChildren(...step('Install', 'install command', FW.command(id)), w, ...step('Use in ' + fw, fw + ' code', FW.use[fw](id)), line(FW.note));
  };
  const saved = (() => { try { return localStorage.getItem(FW_KEY); } catch (_) { return null; } })();
  if (saved && saved !== 'HTML' && FW.names.includes(saved)) { $(`input[value="${saved}"]`, pick).checked = true; show(saved); }
  pick.addEventListener('change', e => { show(e.target.value); try { localStorage.setItem(FW_KEY, e.target.value); } catch (_) { /* storage is off: the choice lasts until you leave */ } });
}
