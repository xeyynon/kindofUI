/* ---------- The browser: start one that is installed, open one page in it, press keys, close it and remove its profile ----------
   It talks to the browser over a pipe (--remote-debugging-pipe), so no port is open while it runs. No package is needed. */
const TEMP = 'kindofui-check-', KEY_MODES = { Shift: [8, 16], Control: [2, 17] };
const isLocal = host => ['localhost', '127.0.0.1', '[::1]'].includes(host);
class Stop extends Error { }   /* the check cannot go on; the message is for the reader */
const nap = ms => new Promise(ok => setTimeout(ok, ms));
/* wait for a promise, but not longer than ms */
function within(p, ms, what) { let t; p.catch(() => { }); return Promise.race([p, new Promise((_, no) => { t = setTimeout(() => no(new Stop(what)), Math.max(0, ms)); })]).finally(() => clearTimeout(t)); }

/* Edge comes last: when it starts, it connects to Microsoft by itself, and no setting that we found stops that */
function installed() {
  const e = process.env, has = f => { try { return fs.statSync(f).isFile(); } catch (_) { return false; } };
  if (process.platform === 'win32') return ['Google/Chrome/Application/chrome.exe', 'Chromium/Application/chrome.exe', 'Microsoft/Edge/Application/msedge.exe'].flatMap(p => [e.ProgramFiles, e['ProgramFiles(x86)'], e.LOCALAPPDATA].filter(Boolean).map(d => path.join(d, p))).filter(has);
  if (process.platform === 'darwin') return ['Google Chrome', 'Chromium', 'Microsoft Edge'].flatMap(n => ['/Applications', path.join(os.homedir(), 'Applications')].map(d => `${d}/${n}.app/Contents/MacOS/${n}`)).filter(has);
  return ['google-chrome-stable', 'google-chrome', 'chromium', 'chromium-browser', 'microsoft-edge-stable', 'microsoft-edge'].flatMap(n => [...new Set([...(e.PATH || '').split(':').filter(d => d.startsWith('/')), '/usr/bin', '/usr/local/bin', '/snap/bin'])].map(d => path.join(d, n))).filter(has);
}

/* Removes the folder of one check. It takes only a folder that this tool made: directly in the temp folder, with our name. */
const ours = dir => path.dirname(dir) === path.resolve(os.tmpdir()) && new RegExp('^' + TEMP + '[A-Za-z0-9]{6}$').test(path.basename(dir));
async function removeFolder(dir, tries = 60) { if (!ours(dir)) return false; for (let i = 0; i < tries; i++) { try { fs.rmSync(dir, { recursive: true, force: true }); } catch (_) { } if (!fs.existsSync(dir)) return true; await nap(250); } return false; }
const alive = pid => { try { process.kill(pid, 0); return true; } catch (_) { return false; } };
/* A second small process waits until this one ends. When this one was killed, nobody else can close the browser and remove the folder. */
async function cleanUpAfter(dir) {
  let pid = 0, text = ''; process.stdin.on('data', b => { text += b; pid = parseInt(text, 10) || 0; }); process.stdin.on('error', () => { }); await new Promise(ok => { process.stdin.on('end', ok); process.stdin.on('close', ok); });
  if (!ours(dir) || !fs.existsSync(dir)) return; for (let i = 0; i < 20 && pid && alive(pid); i++) await nap(250); if (pid && alive(pid)) killTree(pid); await removeFolder(dir);
}
function killTree(pid) { try { if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(pid), '/T', '/F'], { stdio: 'ignore', windowsHide: true }); else process.kill(pid, 'SIGKILL'); } catch (_) { } }

const open = new Set();   /* the browsers that run now */
const closeAll = () => Promise.all([...open].map(b => b.close()));

async function startBrowser({ browser, allowRemote }) {
  const exe = browser || installed()[0]; if (!exe) throw new Stop('No Chrome, Edge or Chromium was found on this computer. Give the path with --browser.');
  if (!fs.existsSync(exe) || !fs.statSync(exe).isFile()) throw new Stop('There is no browser at the path that --browser gives.');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), TEMP)), me = { dir, closed: false }; open.add(me);
  const helper = spawn(process.execPath, [__filename, 'clean-up', dir], { detached: true, stdio: ['pipe', 'ignore', 'ignore'], windowsHide: true }); helper.on('error', () => { }); helper.stdin.on('error', () => { }); helper.unref(); helper.stdin.unref && helper.stdin.unref();
  let child, gate, dead = null; const wait = new Map(), on = {}; let id = 0;
  const end = why => { if (dead) return; dead = new Stop(why); wait.forEach(x => x.no(dead)); wait.clear(); };
  me.close = () => me.closing || (me.closing = (async () => {
    if (child && child.exitCode === null && child.signalCode === null) { const gone = new Promise(ok => child.once('exit', ok)); send('Browser.close').catch(() => { }); await within(gone, 3000, '').catch(() => { }); if (child.exitCode === null && child.signalCode === null) { killTree(child.pid); await within(gone, 3000, '').catch(() => { }); } }
    end('The browser was closed.'); if (gate) gate.close(); await removeFolder(dir); try { helper.stdin.end(); } catch (_) { } open.delete(me); })());
  /* everything that is not on this computer goes to a door that is always shut, also the browser's own calls home */
  if (!allowRemote) { gate = net.createServer(s => { s.on('error', () => { }); s.destroy(); }); await new Promise((ok, no) => { gate.on('error', no); gate.listen(0, '127.0.0.1', ok); }); gate.unref(); }
  const args = ['--headless=new', '--remote-debugging-pipe', '--user-data-dir=' + path.join(dir, 'profile'), '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-sync', '--disable-background-networking', '--disable-component-update', '--disable-default-apps', '--disable-domain-reliability', '--disable-breakpad', '--disable-background-mode', '--disable-client-side-phishing-detection', '--no-pings', '--metrics-recording-only', '--password-store=basic', '--use-mock-keychain', '--mute-audio', '--hide-scrollbars', '--block-new-web-contents', '--window-size=1280,900', '--force-webrtc-ip-handling-policy=disable_non_proxied_udp', '--disable-features=Translate,MediaRouter,OptimizationHints,AutofillServerCommunication,msEdgeFirstRunExperience', '--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-timer-throttling', ...(gate ? [`--proxy-server=http://127.0.0.1:${gate.address().port}`] : []), 'about:blank'];
  if (me.closing) throw new Stop('The check was stopped.');
  child = spawn(exe, args, { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'], windowsHide: true });
  child.on('error', () => end('The browser did not start.')); child.on('exit', () => end('The browser stopped.')); if (child.pid) try { helper.stdin.write(child.pid + '\n'); } catch (_) { }
  const to = child.stdio[3], from = child.stdio[4]; to.on('error', () => { }); from.on('error', () => { }); let rest = [];
  from.on('data', b => { let i; while ((i = b.indexOf(0)) >= 0) { const m = JSON.parse(Buffer.concat([...rest, b.subarray(0, i)]).toString('utf8')); rest = []; b = b.subarray(i + 1);
    if (m.id) { const x = wait.get(m.id); wait.delete(m.id); if (x) m.error ? x.no(new Error(m.error.message)) : x.ok(m.result); } else (on[m.method] || []).forEach(f => f(m.params, m.sessionId)); } if (b.length) rest.push(b); });
  function send(method, params = {}, sessionId) { if (dead) return Promise.reject(dead); return new Promise((ok, no) => { wait.set(++id, { ok, no }); to.write(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }) + '\0'); }); }
  try {
    const v = await within(send('Browser.getVersion'), 20000, 'The browser did not answer in 20 seconds.'), file = path.basename(exe).toLowerCase(), [product, number] = v.product.split('/');
    me.name = (/edge/.test(file) ? 'Microsoft Edge' : /chromium/.test(file) || !/chrome/i.test(file + product) ? 'Chromium' : 'Chrome') + ' ' + number;
    me.on = (n, f) => (on[n] = on[n] || []).push(f); me.send = send; return me;
  } catch (e) { await me.close(); throw e instanceof Stop && /did not start|stopped/.test(e.message) ? new Stop(`The browser did not start (${path.basename(exe)}).` + (process.platform === 'linux' && process.getuid() === 0 ? ' A browser with its sandbox on does not start for the root user. Use a normal user.' : '')) : e; }
}

/* ---------- keys ---------- */
const NAMED = { Enter: [13, '\r'], Escape: [27], Tab: [9], Backspace: [8], ArrowLeft: [37], ArrowUp: [38], ArrowRight: [39], ArrowDown: [40], Home: [36], End: [35], PageUp: [33], PageDown: [34], Space: [32, ' '], ContextMenu: [93], F10: [121] };
const MAC = { Backspace: 'deleteBackward', ArrowLeft: 'moveLeft', ArrowRight: 'moveRight', ArrowUp: 'moveUp', ArrowDown: 'moveDown', Home: 'scrollToBeginningOfDocument', End: 'scrollToEndOfDocument', PageUp: 'scrollPageUp', PageDown: 'scrollPageDown' };
function keyOf(k) {
  if (NAMED[k]) return { key: k === 'Space' ? ' ' : k, code: k, windowsVirtualKeyCode: NAMED[k][0], text: NAMED[k][1], ...(process.platform === 'darwin' && MAC[k] ? { commands: [MAC[k]] } : {}) };
  if ([...k].length !== 1) throw new Stop(`This tool does not know the key "${k}".`);
  const up = k.toUpperCase(), code = /[A-Z]/.test(up) ? 'Key' + up : /\d/.test(k) ? 'Digit' + k : { '*': 'Digit8', ',': 'Comma' }[k] || '';
  return { key: k, code, windowsVirtualKeyCode: /[A-Z0-9]/.test(up) ? up.charCodeAt(0) : { '*': 56, ',': 188 }[k] || 0, text: k };
}

/* ---------- one page ---------- */
async function openPage(b, { url, root, allowRemote }) {
  const { targetInfos } = await b.send('Target.getTargets'), t = targetInfos.find(x => x.type === 'page') || await b.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await b.send('Target.attachToTarget', { targetId: t.targetId, flatten: true }), S = (m, p) => b.send(m, p, sessionId);
  const mine = f => (p, s) => { if (s === sessionId) f(p); }, main = t.targetId, blocked = new Set(); let world = null, ready = false, errors = 0, crashed = false, rootNow = root;
  b.on('Page.frameNavigated', mine(p => { if (p.frame.id === main) { world = null; } })); b.on('Page.frameStartedLoading', mine(p => { if (p.frameId === main) ready = false; }));
  b.on('Page.domContentEventFired', mine(() => { ready = 'dom'; })); b.on('Page.loadEventFired', mine(() => { ready = 'load'; })); b.on('Page.frameStoppedLoading', mine(p => { if (p.frameId === main) ready = 'load'; }));
  b.on('Page.javascriptDialogOpening', mine(p => { S('Page.handleJavaScriptDialog', { accept: p.type === 'beforeunload' }).catch(() => { }); }));
  b.on('Runtime.exceptionThrown', mine(() => { errors++; })); b.on('Inspector.targetCrashed', mine(() => { crashed = true; world = null; }));
  b.on('Network.requestWillBeSent', mine(p => { try { const u = new URL(p.request.url); if (!allowRemote && /^(https?|wss?):$/.test(u.protocol) && !isLocal(u.hostname)) blocked.add(u.hostname); } catch (_) { } }));
  b.on('Network.webSocketCreated', mine(p => { try { const u = new URL(p.url); if (!allowRemote && !isLocal(u.hostname)) blocked.add(u.hostname); } catch (_) { } }));
  await Promise.all([S('Page.enable'), S('Network.enable'), S('Runtime.enable'), S('Emulation.setFocusEmulationEnabled', { enabled: true }), S('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false }), b.send('Browser.setDownloadBehavior', { behavior: 'deny' }),
    ...(!allowRemote ? [S('Security.setIgnoreCertificateErrors', { ignore: true })] : [])]);   /* a test server on this computer often has a certificate of its own */
  const settle = async ms => { const stop = Date.now() + ms; while (!ready && Date.now() < stop) await nap(20); };
  async function go() { ready = false; world = null; const late = 'The page did not finish loading in 15 seconds.', stop = Date.now() + 15000, r = await within(S('Page.navigate', { url }), 15000, late);
    if (r.errorText) throw new Stop(`The page could not be opened (${r.errorText}).`); while (!ready) { if (Date.now() > stop) throw new Stop(late); await nap(20); } for (const s = Date.now(); ready !== 'load' && Date.now() - s < 3000;) await nap(20); await within(evaluate('1'), stop - Date.now(), late); await nap(300); }
  /* our reader runs in a world of its own: the page's scripts cannot see it or change it */
  async function evaluate(expression) { for (let i = 0; ; i++) { try {
      if (crashed) throw new Stop('The page crashed.'); if (!world) { await settle(5000); const w = await S('Page.createIsolatedWorld', { frameId: main, worldName: 'kindofui' }); world = w.executionContextId; await S('Runtime.evaluate', { contextId: world, expression: `globalThis.__keys = (${makeReader})(${JSON.stringify(rootNow || null)}); globalThis.__make = ${makeReader}; globalThis.__parts = ${findParts}; 0` }); }
      const r = await S('Runtime.evaluate', { contextId: world, expression, returnByValue: true }); if (r.exceptionDetails) throw new Error('The page could not be read'); return r.result.value; }
    catch (e) { if (e instanceof Stop || i > 4 || !/context|navigat|frame/i.test(e.message)) throw e; world = null; await nap(50); } } }
  const ask = (n, ...a) => evaluate(`globalThis.__keys[${JSON.stringify(n)}](...${JSON.stringify(a)})`);
  const stroke = async (k, modifiers = 0) => { const { text, commands, ...key } = keyOf(k); await S('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', modifiers, ...key, ...(text ? { text, unmodifiedText: text } : {}), ...(commands ? { commands } : {}) }); await S('Input.dispatchKeyEvent', { type: 'keyUp', modifiers, ...key }); };
  const hold = (key, down) => S('Input.dispatchKeyEvent', { type: down ? 'rawKeyDown' : 'keyUp', key, code: key + 'Left', location: 1, windowsVirtualKeyCode: KEY_MODES[key][1], modifiers: down ? KEY_MODES[key][0] : 0 });
  /* what the page says about itself is only text: keep the few words that the check compares, and remember the rest so that a message can mark it */
  const heard = new Set(), word = v => typeof v === 'string' && !/^[a-z]{1,16}$/i.test(v) ? 'other' : v, hear = s => { if (s && typeof s === 'object') { [s.name, s.value].forEach(x => x && heard.add(x)); if (s.role) s.role = word(s.role); ['expanded', 'selected', 'pressed', 'checked', 'popup', 'sort', 'current'].forEach(n => { if (n in s) s[n] = word(s[n]); }); } return s; };
  const d = { wait: nap, async press(key) { const k = key === '*' ? 'Shift+*' : key, held = Object.keys(KEY_MODES).find(m => k.startsWith(m + '+')); if (held) await hold(held, true); await stroke(held ? k.slice(held.length + 1) : k, held ? KEY_MODES[held][0] : 0); if (held) await hold(held, false); }, async type(text) { for (const c of text) { await stroke(c); await nap(5); } } };
  ['find', 'active', 'state', 'contains', 'focus', 'text', 'url', 'describedBy', 'clicks'].forEach(n => { d[n] = async (...a) => { const r = await ask(n, ...a); return Array.isArray(r) ? r.map(hear) : hear(r); }; });
  /* for the check of the whole page: stop a move to another page while "guard" is set, ask which events a part listens to, and take a picture of the window */
  let onAway = null, want = null; b.on('Fetch.requestPaused', mine(p => { const stop = onAway && p.frameId === main; S(stop ? 'Fetch.failRequest' : 'Fetch.continueRequest', { requestId: p.requestId, ...(stop ? { errorReason: 'Aborted' } : {}) }).catch(() => { }); if (stop) onAway(); }));
  b.on('Page.screencastFrame', mine(p => { S('Page.screencastFrameAck', { sessionId: p.sessionId }).catch(() => { }); if (want) { want(p.data); want = null; } }));
  /* the first frame of a new screencast is the window as it is now. A normal screenshot can wait longer, and it can move the page */
  const picture = async () => { const f = new Promise(ok => { want = ok; }); await S('Page.startScreencast', { format: 'png' }); try { return await within(f, 3000, ''); } catch (_) { return null; } finally { want = null; await S('Page.stopScreencast').catch(() => { }); } };
  const listeners = async expression => { await evaluate('0'); const o = await S('Runtime.evaluate', { contextId: world, expression }); if (!o.result.objectId) return []; const n = await S('DOM.describeNode', { objectId: o.result.objectId }), m = await S('DOM.resolveNode', { backendNodeId: n.node.backendNodeId }); return (await S('DOMDebugger.getEventListeners', { objectId: m.object.objectId })).listeners.map(l => l.type); };
  return { d, go, evaluate, heard, blocked, raw: S, guard: f => { onAway = f; }, picture, listeners, errors: () => errors, setRoot: r => { rootNow = r; world = null; } };
}
