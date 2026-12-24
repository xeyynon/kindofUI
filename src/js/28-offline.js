/* ---------- The site without a network: the worker (sw.js) keeps each page that a visitor opens. "Keep offline" in the footer saves all pages.
   To switch it all off, see sw-off.js ---------- */
(() => {
  const btn = $('#kf-offline'); if (!btn || !('serviceWorker' in navigator) || !window.caches || !/^http/.test(location.protocol)) return;
  let ready = null; const worker = () => ready || (ready = navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch(() => { ready = null; }));
  if (document.readyState === 'complete') worker(); else addEventListener('load', worker);
  btn.hidden = false;
  const HOME = location.origin + '/', NOTE = HOME + 'offline-copy', open = () => caches.open('kui-pages'), day = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const dlg = document.createElement('dialog'); dlg.className = 'agd ofd'; dlg.setAttribute('aria-labelledby', 'of-t');
  dlg.innerHTML = '<h2 id="of-t">Keep kindofui offline</h2><p>This page and the pages that you open already work without a network. Save a copy to have all pattern pages too.</p><p id="of-size"></p>'
    + '<div class="of-run" hidden><progress aria-label="Pages saved"></progress><span aria-hidden="true"></span></div><p id="of-say" role="status"></p>'
    + '<div class="ag-foot"><button type="button" id="of-remove" hidden>Remove the copy</button><button type="button" id="of-save" hidden>Save a copy</button><button type="button" id="of-close">Close</button></div>';
  const size = $('#of-size', dlg), say = $('#of-say', dlg), run = $('.of-run', dlg), save = $('#of-save', dlg), remove = $('#of-remove', dlg);
  let list = null, busy = false, stop = false;
  /* what is on this device, and what the site has now */
  async function look() {
    let note = null; try { note = await (await (await open()).match(NOTE)).json(); } catch (_) { /* no copy */ }
    try { const r = await fetch('/patterns/offline.json', { cache: 'no-cache' }); list = r.ok ? await r.json() : null; } catch (_) { list = null; }
    const old = note && list && note.version !== list.version;
    size.textContent = [note && `You have a copy from ${day(note.date)}: ${note.pages} pages.`, list ? (!note || old ? `${old ? 'The site has a newer version. ' : ''}The copy has ${list.pages.length} pages: about ${list.download} MB to download and ${list.disk} MB on this device.` : 'It is up to date.') : 'The network is off. Connect again to save a copy.'].filter(Boolean).join(' ');
    remove.hidden = !note; save.hidden = !list || (note && !old); save.textContent = old ? 'Update the copy' : 'Save a copy';
  }
  async function fill() {
    const all = list, todo = [...all.pages], bar = $('progress', run); let done = 0; stop = false; bar.max = todo.length; say.textContent = 'Saving. You can close this window and go on.'; run.hidden = false; save.textContent = 'Stop';
    const step = () => { bar.value = done; run.lastChild.textContent = `${done} of ${bar.max}`; }; step();
    try {
      if (!await worker()) throw new Error('worker'); const c = await open();
      await Promise.all([1, 2, 3, 4].map(async () => { while (todo.length && !stop) { const url = HOME + todo.shift(), r = await fetch(url, { cache: 'no-cache' });
        if (!r.ok || !/^text\/html/.test(r.headers.get('content-type'))) throw new Error('page'); await c.put(url === HOME ? url : url.replace(/\/$/, ''), new Response(await r.blob(), { headers: { 'Content-Type': 'text/html; charset=utf-8' } })); done++; step(); } }));
      if (!stop) await c.put(NOTE, new Response(JSON.stringify({ version: all.version, pages: done, date: new Date().toISOString() })));
      return stop ? `Stopped. ${done} of ${bar.max} pages are saved.` : `Done. ${done} pages are saved on this device. The browser can delete them if it needs the room.`;
    } catch (e) { stop = true; return e.name === 'QuotaExceededError' ? 'The copy is not complete. This browser has no more room for it.' : `The copy is not complete: ${done} of ${bar.max} pages are saved. Check the network and save again.`; }
  }
  btn.addEventListener('click', () => { if (!dlg.isConnected) document.body.appendChild(dlg); if (!dlg.open) dlg.showModal(); if (!busy) { say.textContent = ''; look(); } });
  save.addEventListener('click', async () => { if (busy) { stop = true; return; } busy = true; remove.hidden = true; const end = await fill(); busy = false; run.hidden = true; await look(); say.textContent = end; if (dlg.open) { if (save.hidden) $('#of-close', dlg).focus(); } else announce(end); });
  remove.addEventListener('click', async () => { try { const c = await open(); for (const r of await c.keys()) if (r.url !== HOME && !r.url.endsWith('break-it.js')) await c.delete(r); say.textContent = 'The copy is removed. This page still opens without a network.'; } catch (_) { say.textContent = 'The browser did not remove the copy. Try again.'; } const t = say.textContent; await look(); say.textContent = t; if (remove.hidden) (save.hidden ? $('#of-close', dlg) : save).focus(); });
  $('#of-close', dlg).addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
})();
