// Conversational UI, from kindofui: https://kindofui.suryapratik.dev/patterns/chat
// SPDX-License-Identifier: MIT-0
// Use it as <kui-chat></kui-chat>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-chat">
    <div class="hd"><i></i>Support assistant</div>
    <div class="log" id="chat-log" role="log" aria-label="Messages" tabindex="0">
      <div class="m b"><span class="vh">Assistant: </span>Hi! What can I help you with today?</div>
      <div class="m u"><span class="vh">You: </span>Where is my order?</div>
      <div class="m b"><span class="vh">Assistant: </span>Order #48213 left the warehouse today and should arrive Monday.</div>
      <div class="qr"><button>Track package</button><button>Change address</button></div>
    </div>
    <form id="chat-form"><input id="chat-in" placeholder="Type a message" aria-label="Message"><button type="submit">Send</button></form>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
/* the tag styles of your page do not change this demo */
.s-chat :where(button, input, form, i) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-chat, .s-chat *, .s-chat *::before, .s-chat *::after { box-sizing: border-box; }
.s-chat { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-chat button { font: inherit; cursor: pointer; }
.s-chat { background: #fff; display: grid; grid-template-rows: auto 1fr auto; grid-template-columns: minmax(0,1fr); font-size: 12px; color: #1f2430; }
.s-chat .hd { padding: 9px 12px; border-bottom: 1px solid #eef0f3; display: flex; gap: 8px; align-items: center; font-weight: 600; }
.s-chat .hd i { width: 22px; height: 22px; border-radius: 50%; background: linear-gradient(135deg,#3557e0,#22c1c3); }
.s-chat .log { overflow-y: auto; padding: 10px 12px; display: flex; flex-direction: column; gap: 7px; }
.s-chat .m { max-width: 78%; padding: 7px 10px; border-radius: 14px; line-height: 1.35; overflow-wrap: anywhere; }
.s-chat .log:focus-visible { outline: 2px solid #3557e0; outline-offset: -4px; }
.s-chat .m.u { align-self: flex-end; background: #3557e0; color: #fff; border-bottom-right-radius: 4px; }
.s-chat .m.b { align-self: flex-start; background: #eef0f4; border-bottom-left-radius: 4px; }
.s-chat .qr { display: flex; gap: 5px; flex-wrap: wrap; }
.s-chat .qr button { border: 1px solid #3557e0; color: #3557e0; background: #fff; border-radius: 999px; padding: 3px 9px; font-size: 11px; }
.s-chat form { display: flex; gap: 6px; padding: 8px; border-top: 1px solid #eef0f3; }
.s-chat input { flex: 1; min-width: 0; border: 1px solid #d6dae1; border-radius: 999px; padding: 6px 12px; font: inherit; }
.s-chat form button { border: 0; background: #3557e0; color: #fff; border-radius: 999px; padding: 0 14px; }
.s-chat .vh { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document, setTimeout) {
document.querySelectorAll('.s-chat:not([data-started])').forEach(demo => {
  // An id can be on a page only one time. The second copy gets "-copy2" after each id, the third "-copy3".
  let copy = 1; while (document.querySelector(`.s-chat[data-started="${copy}"]`)) copy++;
  demo.dataset.started = copy;
  const end = copy > 1 ? '-copy' + copy : '';
  const own = id => id.endsWith(end) ? id : id + end;
  demo.querySelectorAll('[id]').forEach(el => { el.id = own(el.id); });
  const $ = (s, r = demo) => r.querySelector(s.replace(/#[\w-]+/g, own)), $$ = (s, r = demo) => [...r.querySelectorAll(s.replace(/#[\w-]+/g, own))];

  // chat
  const log=$('#chat-log'),cf=$('#chat-form'),cin=$('#chat-in');
  function say(t,who){const d=document.createElement('div');d.className='m '+who;const w=document.createElement('span');w.className='vh';w.textContent=who==='u'?'You: ':'Assistant: ';d.append(w,t);log.appendChild(d);log.scrollTop=log.scrollHeight}
  const replies=['Thanks! I have passed that to the delivery team.','Sure. Your package is in Nagpur and on schedule.','Done. You will get an SMS with the new address.'];let ri=0;
  cf.addEventListener('submit',e=>{e.preventDefault();const t=cin.value.trim();if(!t)return;say(t,'u');cin.value='';setTimeout(()=>say(replies[ri++%3],'b'),600)});
  $$('#chat-log .qr button').forEach(b=>b.addEventListener('click',e=>{if(e.detail>1)return;say(b.textContent,'u');setTimeout(()=>say(replies[ri++%3],'b'),600)}));
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  const timeouts = new Set(); signal.addEventListener('abort', () => timeouts.forEach(clearTimeout));
  return [
    {
      querySelector: s => root.querySelector(s),
      querySelectorAll: s => root.querySelectorAll(s),
      createElement: tag => document.createElement(tag)
    },
    (...a) => { const id = signal.aborted ? 0 : setTimeout(...a); timeouts.add(id); return id; }
  ];
}

class KuiChat extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-chat')) customElements.define('kui-chat', KuiChat);
}
