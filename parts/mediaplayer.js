// Media player, from kindofui: https://kindofui.suryapratik.dev/patterns/mediaplayer
// SPDX-License-Identifier: MIT-0
// Use it as <kui-mediaplayer></kui-mediaplayer>. To change the text or the look, edit "html" and "css" below, then reload the page.
{
const html = `
<div class="stage s-mpl">
    <b class="t">Bells of Hill Street</b><p class="by">A short tune, 24 seconds</p>
    <div class="seekbar"><input type="range" class="pos" min="0" max="24" step="1" value="0" aria-label="Position" aria-valuetext="0 seconds of 24"><span class="tm">0:00 / 0:24</span></div>
    <div class="r"><button type="button" class="play"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"></path></svg><span>Play</span></button><button type="button" class="bk">Back 5 s</button><button type="button" class="fw">Forward 5 s</button><button type="button" class="mu" aria-pressed="false">Mute</button><label>Speed <select><option value=".75">0.75</option><option value="1" selected="">Normal</option><option value="1.5">1.5</option></select></label></div>
    <ol class="tx" aria-label="What you hear"><li><button type="button" data-at="0">0:00</button><span>Three low bells, slow</span></li><li><button type="button" data-at="8">0:08</button><span>A tune that goes up</span></li><li><button type="button" data-at="16">0:16</button><span>The same tune, down again</span></li></ol>
    <p class="st" role="status"></p>
  </div>
`;

const css = `
:host { display: block; }
:host([hidden]) { display: none; }
:host { --body: "Figtree",system-ui,sans-serif; }
/* fonts used (all on Google Fonts): Figtree */
/* the tag styles of your page do not change this demo */
.s-mpl :where(button, input, select, label, p, ol, li, b) { all: revert; }
/* base styles the site gives every demo (scoped to this demo) */
.s-mpl, .s-mpl *, .s-mpl *::before, .s-mpl *::after { box-sizing: border-box; }
.s-mpl { position: relative; height: 290px; border-bottom: 1px solid transparent; overflow: hidden auto; overflow-wrap: break-word; font: 15px/1.55 system-ui, sans-serif; color: #1f2430; color-scheme: light; }
.s-mpl button { font: inherit; cursor: pointer; }
.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm { height: auto; min-height: 290px; background: #fff; color: #1f2430; font-size: 13px; overflow-wrap: anywhere; }
.s-gal .cl,.s-gal .bt button,.s-cmt .fm button,.s-ied button,.s-cok button,.s-mpl .r button,.s-tlm button { border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: #1f2430; font: 600 12.5px var(--body); min-height: 32px; padding: 3px 11px; cursor: pointer; }
.s-gal .cl:hover,.s-gal .bt button:hover,.s-cmt .fm button:hover,.s-ied button:hover,.s-cok button:hover,.s-mpl .r button:hover,.s-tlm button:hover { background: #eef1f6; }
:is(.s-ctx,.s-hov,.s-tim,.s-cal,.s-gal,.s-cmt,.s-ied,.s-cok,.s-mpl,.s-tlm) :is(p,ul,ol,dl,dd) { margin: 0; padding: 0; list-style: none; }
.s-mpl { padding: 18px 20px; }
.s-mpl .t { font-size: 16px; }
.s-mpl .by,.s-mpl .tm { color: #475063; }
.s-mpl .seekbar { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 12px; margin: 10px 0; }
.s-mpl .pos { flex: 1 1 150px; min-width: 0; height: 24px; margin: 0; accent-color: #1d4ed8; cursor: pointer; }
.s-mpl .tm { font-variant-numeric: tabular-nums; }
.s-mpl .r { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; }
.s-mpl .r .play { display: flex; align-items: center; justify-content: center; gap: 6px; min-width: 84px; border-color: #1f2430; background: #1f2430; color: #fff; }
.s-mpl .r .play:hover { background: #3a4152; }
.s-mpl .play svg { width: 14px; height: 14px; }
.s-mpl .r [aria-pressed="true"] { background: #dfe4ec; border-color: #1f2430; }
.s-mpl label { display: flex; align-items: center; gap: 6px; }
.s-mpl select { height: 2.5em; border: 1px solid #868e9c; border-radius: 7px; background: #fff; color: #1f2430; font: 13px var(--body); }
.s-mpl .tx { margin-top: 12px; border-top: 1px solid #e3e6ec; }
.s-mpl .tx li { display: flex; gap: 10px; align-items: baseline; padding: 3px 0; }
.s-mpl .tx button { min-height: 26px; padding: 0 3px; border: 0; background: none; color: #1d4ed8; font: 13px var(--body); font-variant-numeric: tabular-nums; text-decoration: underline; text-underline-offset: 2px; white-space: nowrap; flex: none; cursor: pointer; }
.s-mpl .tx .now span { font-weight: 600; }
`;

// The script of the pattern, the same as on its page. Here, "document" is only this copy.
function start(document) {
document.querySelectorAll('.s-mpl:not([data-started])').forEach(demo => {
  demo.dataset.started = '';
  const $ = (s, r = demo) => r.querySelector(s), $$ = (s, r = demo) => [...r.querySelectorAll(s)];

  // media player: the script writes the tune into a sound file in the memory of the browser; it starts only after a press on Play
  (() => { const s = demo; const au = new Audio(), pos = $('.pos', s), play = $('.play', s), tm = $('.tm', s), st = $('.st', s), rate = 8000, len = 24;
    const tune = [[0, 196], [2.6, 196], [5.2, 196], [8, 262], [9.5, 294], [11, 330], [12.5, 392], [16, 392], [17.5, 330], [19, 294], [20.5, 262]];
    const file = () => { const d = new Uint8Array(44 + rate * len).fill(128), v = new DataView(d.buffer), w = (o, t) => [...t].forEach((c, i) => { d[o + i] = c.charCodeAt(0); }); w(0, 'RIFF'); v.setUint32(4, 36 + rate * len, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, rate, true); v.setUint32(28, rate, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, rate * len, true);
      tune.forEach(([t, hz]) => { for (let i = 0; i < rate * 3 && t * rate + i < rate * len; i++) { const x = i / rate; d[44 + Math.round(t * rate) + i] += 30 * Math.exp(-1.6 * x) * Math.min(1, x * 200) * (Math.sin(6.2832 * hz * x) + .5 * Math.sin(6.2832 * hz * 2.76 * x)); } }); return URL.createObjectURL(new Blob([d], { type: 'audio/wav' })); };
    const paint = t => { t = Math.min(len, Math.floor(t)); pos.value = t; pos.setAttribute('aria-valuetext', `${t} seconds of ${len}`); tm.textContent = `0:${String(t).padStart(2, '0')} / 0:${len}`; $$('.tx li', s).forEach((li, i) => li.classList.toggle('now', t >= i * 8 && t < i * 8 + 8 && (t > 0 || !au.paused))); };
    const go = t => { if (!au.src) au.src = file(); au.currentTime = Math.max(0, Math.min(len, t)); paint(au.currentTime); }, look = () => { const on = !au.paused; $('span', play).textContent = on ? 'Pause' : 'Play'; $('path', play).setAttribute('d', on ? 'M4 2.5h3v11H4zM9 2.5h3v11H9z' : 'M4 2.5v11l9-5.5z'); };
    play.addEventListener('click', () => { if (!au.paused) return au.pause(); if (!au.src || au.ended) go(+pos.value >= len ? 0 : +pos.value); st.textContent = ''; au.play().catch(() => { st.textContent = 'This browser did not start the sound. Press Play again.'; look(); }); });
    ['play', 'pause', 'ended'].forEach(k => au.addEventListener(k, () => { look(); paint(au.currentTime); })); au.addEventListener('timeupdate', () => paint(au.currentTime));
    pos.addEventListener('input', () => go(+pos.value)); $('.bk', s).addEventListener('click', () => go(+pos.value - 5)); $('.fw', s).addEventListener('click', () => go(+pos.value + 5)); $$('.tx button', s).forEach(b => b.addEventListener('click', () => go(+b.dataset.at)));
    $('.mu', s).addEventListener('click', e => { au.muted = !au.muted; e.currentTarget.setAttribute('aria-pressed', au.muted); }); $('select', s).addEventListener('change', e => { au.defaultPlaybackRate = au.playbackRate = +e.target.value; });
  })();
});
}

// What the script gets. All of it stops when "signal" stops.
function own(root, signal) {
  return [
    {
      querySelectorAll: s => root.querySelectorAll(s)
    }
  ];
}

class KuiMediaplayer extends (globalThis.HTMLElement || class {}) {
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
if (globalThis.customElements && !customElements.get('kui-mediaplayer')) customElements.define('kui-mediaplayer', KuiMediaplayer);
}
