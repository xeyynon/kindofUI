// Command palette, from kindofui: https://kindofui.suryapratik.dev/patterns/cmdk
// SPDX-License-Identifier: MIT-0
// Use it as <kui-cmdk></kui-cmdk>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-cmd">
    <div class="bgui"><div class="ln"></div><div class="ln" style="width:70%"></div><div class="ln" style="width:85%"></div><div class="ln" style="width:50%"></div></div>
    <div class="pal">
      <input id="cmd-input" placeholder="Type a command or search…" aria-label="Command search" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-autocomplete="list">
      <ul id="cmd-list" role="listbox" aria-label="Commands"></ul>
      <p class="ran" id="cmd-ran" role="status">Use ↑ and ↓, then press Enter.</p>
      <span class="vh" id="cmd-n" role="status"></span>
    </div>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --mono: "JetBrains Mono",ui-monospace,monospace; }
/* fonts used (all on Google Fonts): JetBrains Mono */
/* the tag styles of your page do not change this demo */
.s-cmd :where(input, p, ul, li, kbd) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-cmd, .s-cmd *, .s-cmd *::before, .s-cmd *::after { box-sizing: border-box; }
.s-cmd { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-cmd button { font: inherit; cursor: pointer; }
[hidden] { display: none !important; }
.ln { height: 6px; border-radius: 3px; background: #d6dbe4; }
.s-cmd { overflow-wrap: anywhere; background: #1f2430; display: grid; place-items: center; padding: 14px; }
.s-cmd .bgui { position: absolute; inset: 0; padding: 14px; display: grid; gap: 8px; align-content: start; opacity: .35; }
.s-cmd .bgui .ln { background: #4a5266; }
.s-cmd .pal { position: relative; width: min(100%,330px); background: #fff; border-radius: 12px; box-shadow: 0 20px 50px rgba(0,0,0,.5); overflow: hidden; color: #1b1d22; font-size: 13px; }
.s-cmd input { width: 100%; border: 0; border-bottom: 1px solid #eee; padding: 12px 14px; font: inherit; outline: none; }
.s-cmd input:focus-visible { box-shadow: inset 0 -2px 0 #3557e0; }
.s-cmd ul { position: relative; list-style: none; margin: 0; padding: 6px; max-height: 170px; overflow: auto; }
.s-cmd li { display: flex; justify-content: space-between; padding: 7px 8px; border-radius: 6px; }
.s-cmd li.on { background: #eef1ff; }
.s-cmd kbd { direction: ltr; font: 11px var(--mono); color: #666; background: #f2f3f5; border-radius: 4px; padding: 1px 5px; }
.s-cmd li { cursor: pointer; }
.s-cmd .ran { margin: 0; min-height: 30px; padding: 6px 14px; border-top: 1px solid #eee; font-size: 12px; color: #5b6475; }
.s-cmd .empty { cursor: default; padding: 10px 14px; color: #6e6e6e; }
.s-cmd .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-cmd:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-cmd[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id], [aria-controls]').forEach(el => {
    for (const name of ['id', 'aria-controls']) if (el.hasAttribute(name)) el.setAttribute(name, el.getAttribute(name).split(' ').map(own).join(' '));
  });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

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
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s)
    }
  ];
}

class KuiCmdk extends (globalThis.HTMLElement || class {}) {
  #life = null;
  connectedCallback() {
    if (this.#life) return;   // it was only moved
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), { signal } = this.#life = new AbortController();
    root.innerHTML = '<style>' + css + '</style>' + html;
    start(...own(root, signal));
  }
  disconnectedCallback() {
    queueMicrotask(() => { if (!this.isConnected && this.#life) { this.#life.abort(); this.#life = null; } });
  }
}
if (globalThis.customElements && !customElements.get('kui-cmdk')) customElements.define('kui-cmdk', KuiCmdk);
}
