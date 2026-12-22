/* Short games. GAMES.mount(game, el, best, onEnd) draws one; it returns a function that stops it.
   Each play(box, end, on) runs one round: end(score, message, missed) finishes, on.tick(ms, fn) and on.key(fn) are cleaned up for you. */
{
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const rnd = n => Math.floor(Math.random() * n), pick = a => a[rnd(a.length)];
const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const PORTS = [['FTP control', 'TCP 21'], ['SSH', 'TCP 22'], ['Telnet', 'TCP 23'], ['SMTP', 'TCP 25'], ['DNS', 'UDP 53'], ['DHCP server', 'UDP 67'], ['TFTP', 'UDP 69'], ['HTTP', 'TCP 80'], ['NTP', 'UDP 123'], ['SNMP', 'UDP 161'], ['HTTPS', 'TCP 443'], ['Syslog', 'UDP 514']];

/* a round against the clock: next(right) counts a point */
function timed(box, end, on, secs, missed) {
  let score = 0; const stop = Date.now() + secs * 1000;
  box.innerHTML = '<p class="hud"><span>Score <b id="gs">0</b></span><span><b id="gt"></b> seconds left</span></p><div id="gb"></div>';
  const t = () => { const s = Math.max(0, Math.ceil((stop - Date.now()) / 1000)), el = box.querySelector('#gt'); if (el) el.textContent = s; if (!s) end(score, '', missed()); };
  t(); on.tick(200, t);
  return { body: box.querySelector('#gb'), point: () => { box.querySelector('#gs').textContent = ++score; } };
}

function pairs(box, end) {
  const set = mix(PORTS).slice(0, 6), cards = mix(set.flatMap(([a, b], i) => [{ i, t: a }, { i, t: b }])); let open = [], moves = 0, found = 0, wait;
  box.innerHTML = `<p class="hud"><span>Turns <b id="gs">0</b></span><span><b id="gf">0</b> of 6 pairs</span></p><div class="gpairs">${cards.map((c, n) => `<button data-n="${n}" aria-label="Card ${n + 1}, face down"></button>`).join('')}</div><p id="gm" class="gmsg" role="status"></p>`;
  const el = n => box.querySelector(`[data-n="${n}"]`), show = (n, up) => { const b = el(n); b.textContent = up ? cards[n].t : ''; b.classList.toggle('up', up); b.setAttribute('aria-label', up ? cards[n].t : `Card ${n + 1}, face down`); };
  const close = () => { clearTimeout(wait); wait = 0; open.forEach(n => show(n, false)); open = []; };
  box.querySelector('.gpairs').onclick = e => {
    const n = e.target.dataset.n; if (n === undefined) return; if (wait) close(); if (open.includes(n) || el(n).classList.contains('got')) return;
    show(n, true); open.push(n); if (open.length < 2) return;
    box.querySelector('#gs').textContent = ++moves; const [a, b] = open.map(x => cards[x]);
    if (a.i === b.i) { open.forEach(x => { el(x).classList.add('got'); }); open = []; box.querySelector('#gf').textContent = ++found; box.querySelector('#gm').textContent = `${set[a.i][0]} uses ${set[a.i][1]}.`; if (found === 6) setTimeout(() => end(moves, '', set.map(([x, y]) => `${x}: ${y}`)), 700); }
    else { box.querySelector('#gm').textContent = 'Not a pair.'; wait = setTimeout(close, 1100); }
  };
}

function bits(box, end, on) {
  const g = timed(box, end, on, 60, () => []), masks = [128, 192, 224, 240, 248, 252, 254, 255]; let target, on8, last = 0;
  const next = () => {
    do target = rnd(3) ? 1 + rnd(255) : pick(masks); while (target === last); last = target; on8 = 0;
    g.body.innerHTML = `<p class="gbig">Make <b>${target}</b></p><div class="gbits">${[7, 6, 5, 4, 3, 2, 1, 0].map(b => `<button data-b="${b}" aria-pressed="false"><small>${1 << b}</small><b>0</b></button>`).join('')}</div><p class="gmsg">Your total: <b id="gsum">0</b></p><button class="quiet" id="gskip">Skip</button>`;
  };
  g.body.onclick = e => {
    if (e.target.id === 'gskip') return next();
    const b = e.target.closest('[data-b]'); if (!b || on8 === target) return; on8 ^= 1 << b.dataset.b; const v = on8 >> b.dataset.b & 1;
    b.setAttribute('aria-pressed', !!v); b.lastChild.textContent = v; g.body.querySelector('#gsum').textContent = on8;
    if (on8 === target) { g.point(); g.body.querySelector('.gbig').textContent = 'Yes!'; setTimeout(() => { if (g.body.isConnected) next(); }, 350); }
  };
  next();
}

const LAYERS = [[7, 'Application'], [4, 'Transport'], [3, 'Network'], [2, 'Data link'], [1, 'Physical']];
const THINGS = [['Cat 6 cable', 1], ['Fiber optic cable', 1], ['Hub', 1], ['RJ-45 connector', 1], ['Electrical signals', 1], ['MAC address', 2], ['Ethernet frame', 2], ['802.1Q VLAN tag', 2], ['Spanning Tree Protocol', 2], ['Switch forwarding by MAC address', 2], ['IP address', 3], ['Packet', 3], ['TTL', 3], ['ICMP', 3], ['Router choosing a route', 3], ['TCP', 4], ['UDP', 4], ['Port number', 4], ['Segment', 4], ['Three-way handshake', 4], ['HTTP', 7], ['DNS', 7], ['SSH', 7], ['DHCP', 7], ['SMTP', 7]];
function layers(box, end, on) {
  const miss = new Set(), g = timed(box, end, on, 60, () => [...miss]); let bag = [], cur;
  g.body.innerHTML = `<p class="gbig" id="gi" aria-live="polite"></p><div class="glayers">${LAYERS.map(([n, t]) => `<button class="line" data-l="${n}">${n} · ${t}</button>`).join('')}</div><p class="gmsg" id="gm" role="status"></p>`;
  const next = () => { if (!bag.length) bag = mix(THINGS); cur = bag.pop(); g.body.querySelector('#gi').textContent = cur[0]; };
  g.body.onclick = e => {
    const l = +e.target.dataset.l; if (!l) return; const name = LAYERS.find(x => x[0] === cur[1]);
    if (l === cur[1]) { g.point(); g.body.querySelector('#gm').textContent = 'Right.'; } else { const t = `${cur[0]}: layer ${name[0]}, ${name[1].toLowerCase()}`; miss.add(t); g.body.querySelector('#gm').textContent = t + '.'; }
    next();
  };
  next();
}

const NODES = { R1: [9, 50], R2: [35, 14], R3: [35, 86], R4: [66, 14], R5: [66, 86], R6: [91, 50] }, EDGES = ['R1R2', 'R1R3', 'R2R3', 'R2R4', 'R2R5', 'R3R5', 'R4R5', 'R4R6', 'R5R6'];
function cheapest(cost) { // every path from R1 to R6 without loops: the map is small
  let best = null; const link = (a, b) => cost[a + b] ?? cost[b + a];
  const walk = (p, sum) => { const at = p.at(-1); if (at === 'R6') { if (!best || sum < best.sum) best = { p, sum }; return; } for (const n in NODES) if (!p.includes(n) && link(at, n)) walk([...p, n], sum + link(at, n)); };
  walk(['R1'], 0); return best;
}
function paths(box, end) {
  let round = 0, score = 0, cost, p, done; const miss = [], link = (a, b) => cost[a + b] ?? cost[b + a];
  const total = () => p.slice(1).reduce((s, n, i) => s + link(p[i], n), 0), uses = (path, e) => path.some((n, i) => i && (path[i - 1] + n === e || n + path[i - 1] === e));
  const draw = best => {
    box.innerHTML = `<p class="hud"><span>Round <b>${round}</b> of 5</span><span>Score <b>${score}</b></span></p>
    <div class="gmap"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${EDGES.map(e => { const [a, b] = [NODES[e.slice(0, 2)], NODES[e.slice(2)]]; return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="${best && uses(best.p, e) ? 'best' : uses(p, e) ? 'mine' : ''}"/>`; }).join('')}</svg>
    ${EDGES.map(e => { const [a, b] = [NODES[e.slice(0, 2)], NODES[e.slice(2)]]; return `<span style="left:${(a[0] + b[0]) / 2}%;top:${(a[1] + b[1]) / 2}%">${cost[e]}</span>`; }).join('')}
    ${Object.entries(NODES).map(([n, [x, y]]) => { const c = link(p.at(-1), n), can = !done && !p.includes(n) && c; return `<button style="left:${x}%;top:${y}%" data-r="${n}" class="${p.includes(n) ? 'in' : ''}"${can ? ` aria-label="Go to ${n}, cost ${c}"` : ' disabled'}>${n}</button>`; }).join('')}</div>
    <p class="gmsg" role="status">${done ? esc(done) : `Path: ${p.join(' → ')} · total cost <b>${total()}</b>`}</p><div class="row">${done ? `<button class="main" id="gn">${round < 5 ? 'Next round' : 'See score'}</button>` : `<button class="line" id="gu"${p.length > 1 ? '' : ' disabled'}>Undo step</button>`}</div>`;
    if (done) box.querySelector('#gn').focus({ preventScroll: true });
  };
  const next = () => { if (round === 5) return end(score, '', miss); round++; cost = Object.fromEntries(EDGES.map(e => [e, 1 + rnd(pick([5, 20]))])); p = ['R1']; done = ''; draw(); };
  box.onclick = e => {
    const r = e.target.dataset.r;
    if (e.target.id === 'gn') return next(); if (e.target.id === 'gu') { p.pop(); return draw(); } if (!r || done) return;
    p.push(r); if (r !== 'R6') return draw();
    const best = cheapest(cost), mine = total();
    if (mine === best.sum) { score++; done = `Right! ${mine} is the lowest possible cost.`; } else { done = `Your path costs ${mine}. ${best.p.join(' → ')} costs only ${best.sum}.`; miss.push(`Round ${round}: ${best.p.join(' → ')} cost ${best.sum}; yours cost ${mine}`); }
    draw(best);
  };
  next();
}

const TERMS = [['ROUTER', 'Forwards packets between networks'], ['SWITCH', 'Forwards frames using MAC addresses'], ['GATEWAY', 'Where a PC sends traffic for other networks'], ['BROADCAST', 'A message to every device on the local network'], ['SUBNET', 'A smaller network cut from a larger one'], ['TRUNK', 'A link that carries many VLANs'], ['ETHERCHANNEL', 'Several links acting as one'], ['LOOPBACK', 'A virtual interface that never goes down by itself'], ['MULTICAST', 'One sender, a group of receivers'], ['UNICAST', 'One sender, one receiver'], ['ANYCAST', 'One address on many devices; the nearest one answers'], ['WILDCARD', 'The inverse mask used by OSPF and ACLs'], ['PORTFAST', 'Lets a PC’s switch port start forwarding at once'], ['HYPERVISOR', 'Runs virtual machines'], ['CONTAINER', 'A light package that shares the host’s OS kernel'], ['PHISHING', 'Fake messages that trick people into giving up secrets'], ['FIREWALL', 'Allows or blocks traffic by rules'], ['LATENCY', 'How long data takes to arrive'], ['JITTER', 'Variation in delay'], ['ENCRYPTION', 'Makes data unreadable without a key'], ['ANSIBLE', 'Agentless automation tool that uses playbooks'], ['TERRAFORM', 'Builds infrastructure from code'], ['OVERLAY', 'A virtual network on top of a physical one'], ['STRATUM', 'How far an NTP device is from the reference clock'], ['SYSLOG', 'Sends log messages with a severity from 0 to 7'], ['TRACEROUTE', 'Lists the routers along a path']];
function words(box, end, on) {
  const list = mix(TERMS).slice(0, 5), miss = []; let n = -1, score = 0, used, wrong, over;
  const draw = () => {
    const [w, clue] = list[n];
    box.innerHTML = `<p class="hud"><span>Word <b>${n + 1}</b> of 5</span><span>Score <b>${score}</b></span></p><p class="gclue">${esc(clue)}</p><p class="gword" aria-label="${[...w].map(c => used.has(c) || over ? c : 'blank').join(' ')}">${[...w].map(c => `<span class="${over && !used.has(c) ? 'red' : ''}">${used.has(c) || over ? c : ''}</span>`).join('')}</p>
    <p class="gmsg" role="status">${over ? over : `${6 - wrong} wrong guesses left`}</p>${over ? `<button class="main" id="gn">${n < 4 ? 'Next word' : 'See score'}</button>` : `<div class="gkeys">${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c => `<button data-c="${c}"${used.has(c) ? ' disabled' : ''} class="${used.has(c) ? w.includes(c) ? 'hit' : 'no' : ''}">${c}</button>`).join('')}</div>`}`;
    if (over) box.querySelector('#gn').focus({ preventScroll: true });
  };
  const next = () => { if (++n === 5) return end(score, '', miss); used = new Set(); wrong = 0; over = ''; draw(); };
  const guess = c => { if (over || used.has(c)) return; const w = list[n][0]; used.add(c); if (!w.includes(c)) wrong++; if ([...w].every(x => used.has(x))) { score++; over = 'Got it!'; } else if (wrong === 6) { over = `The answer was ${w}.`; miss.push(`${w}: ${list[n][1]}`); } draw(); };
  box.onclick = e => { if (e.target.id === 'gn') next(); else if (e.target.dataset.c) guess(e.target.dataset.c); };
  on.key(e => { if (/^[a-z]$/i.test(e.key)) guess(e.key.toUpperCase()); });
  next();
}

/* firewall: ok(packet) says whether the rule allows it */
function makeRule() {
  const web = p => [80, 443].includes(p.port), k = rnd(6), n = 1 + rnd(200), half = pick([0, 128]);
  return [
    { t: 'Allow only web traffic: HTTP and HTTPS', ok: web, why: 'HTTP is port 80 and HTTPS is 443' },
    { t: 'Block Telnet and FTP. Allow everything else', ok: p => ![21, 23].includes(p.port), why: 'FTP is port 21 and Telnet is 23' },
    { t: 'Allow only SSH', ok: p => p.port === 22, why: 'SSH is port 22' },
    { t: 'Allow only DNS and NTP', ok: p => [53, 123].includes(p.port), why: 'DNS is port 53 and NTP is 123' },
    { t: `Allow only sources in 10.0.${n}.0/24`, ok: p => p.src[2] === n, src: () => [10, 0, rnd(2) ? n : pick([n + 1, n - 1, n + 10]), 1 + rnd(254)], why: `the /24 covers only 10.0.${n}.x` },
    { t: `Block sources in 192.168.${n}.${half}/25. Allow everything else`, ok: p => !(p.src[3] >= half && p.src[3] < half + 128), src: () => [192, 168, n, 1 + rnd(254)], why: `the /25 covers .${half} to .${half + 127}` }][k];
}
function makePacket(rule) {
  const want = rnd(2) === 1;
  for (let i = 0; ; i++) { const [, port] = pick(PORTS), p = { l4: port.slice(0, 3), port: +port.slice(4), src: rule.src ? rule.src() : [10, rnd(9), rnd(250), 1 + rnd(254)] }; if (rule.ok(p) === want || i > 200) return p; }
}
function firewall(box, end, on) {
  let score = 0, lives = 3, n = 0, rule, p, born, life, hold = 0; const miss = new Set();
  box.innerHTML = '<p class="hud"><span>Score <b id="gs">0</b></span><span>Lives <b id="gl">3</b></span></p><div class="grule"><small>Current rule</small><b id="gr" aria-live="polite"></b></div><div class="glane"><div id="gp"></div><i></i></div><div class="row gfire"><button class="line" data-y="1">Allow (A)</button><button class="line" data-y="0">Block (B)</button></div><p class="gmsg" id="gm" role="status"></p>';
  const q = s => box.querySelector(s);
  const next = () => {
    if (n % 6 === 0) { const old = rule?.t; do rule = makeRule(); while (rule.t === old); q('#gr').textContent = rule.t; q('.grule').classList.remove('new'); void q('.grule').offsetWidth; q('.grule').classList.add('new'); }
    p = makePacket(rule); life = Math.max(3000, 8000 - n * 130) + (n % 6 === 0 ? 2500 : 0); n++; born = Date.now(); q('#gp').innerHTML = `<b>${p.l4} ${p.port}</b><br>from ${p.src.join('.')}`; q('#gp').style.left = '0'; q('#gp').className = '';
  };
  const answer = y => {
    if (hold || !p) return; const ok = rule.ok(p), right = y === ok;
    if (right) { q('#gs').textContent = ++score; q('#gm').textContent = 'Right.'; }
    else { q('#gl').textContent = --lives; const t = `${p.l4} ${p.port} from ${p.src.join('.')} should be ${ok ? 'allowed' : 'blocked'}: ${rule.why}`; miss.add(t); q('#gm').textContent = (y === null ? 'Too slow. ' : '') + t + '.'; }
    q('#gp').className = right ? 'good' : 'bad'; hold = Date.now() + (right ? 350 : 2200);
  };
  box.onclick = e => { const y = e.target.dataset.y; if (y) answer(y === '1'); };
  on.key(e => { const k = e.key.toLowerCase(); if (k === 'a') answer(true); else if (k === 'b') answer(false); });
  on.tick(50, () => {
    if (hold) { if (Date.now() < hold) return; hold = 0; if (!lives) return end(score, '', [...miss]); if (n >= 40) return end(score, 'You got through all 40 packets.', [...miss]); return next(); }
    const f = (Date.now() - born) / life; if (f >= 1) return answer(null); const w = q('.glane').clientWidth - q('#gp').offsetWidth - 14; q('#gp').style.left = f * w + 'px';
  });
  next();
}

const list = [
  { id: 'port-pairs', title: 'Port pairs', about: 'Flip cards to match each protocol with its port.', how: 'Turn over two cards at a time. Match all six protocols with their port numbers in as few turns as you can.', unit: 'turns', low: true, v: [61, 85, 87], play: pairs },
  { id: 'binary-blitz', title: 'Binary blitz', about: 'Switch bits on to build numbers before time runs out.', how: 'Tap bits to turn them on until they add up to the target. You have 60 seconds. Some targets are subnet mask values, so they’re worth remembering.', unit: 'numbers', v: [13, 25], play: bits },
  { id: 'layer-sort', title: 'Layer sort', about: 'Send each item to the right OSI layer.', how: 'An item appears. Tap the OSI layer it belongs to. Sort as many as you can in 60 seconds.', unit: 'sorted', v: [6, 7], play: layers },
  { id: 'cheapest-path', title: 'Cheapest path', about: 'Route traffic the way OSPF would.', how: 'Get from R1 to R6 with the lowest total cost, router by router. The shortest-looking path isn’t always the cheapest. Five rounds.', unit: 'of 5 right', v: [53, 55], play: paths },
  { id: 'firewall-rush', title: 'Firewall rush', about: 'Allow or block packets before they get through.', how: 'Read the rule, then allow or block each packet before it reaches the end. The rule changes every six packets, and they get faster. Three mistakes and it’s over.', unit: 'packets', v: [69, 71, 61], play: firewall },
  { id: 'name-that-term', title: 'Name that term', about: 'Guess the networking word from its clue.', how: 'Guess letters to reveal the word. Six wrong letters and you lose it. Five words a game; you can use your keyboard.', unit: 'of 5 words', v: [1, 10, 40, 109], play: words }];

function mount(g, el, best, onEnd) {
  let clean = [];
  const stop = () => { clean.forEach(f => f()); clean = []; };
  const run = () => {
    stop(); let over = false; el.innerHTML = '<div class="game"></div>'; const box = el.firstChild;
    const on = {
      tick: (ms, f) => { const t = setInterval(() => box.isConnected ? f() : stop(), ms); clean.push(() => clearInterval(t)); },
      key: f => { const h = e => { if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return; f(e); }; document.addEventListener('keydown', h); clean.push(() => document.removeEventListener('keydown', h)); } };
    g.play(box, (score, msg, missed) => {
      if (over || !box.isConnected) return; over = true; stop();
      const record = score > 0 && (best === undefined || (g.low ? score < best : score > best)), was = best; if (record) best = score; onEnd(score, record);
      el.innerHTML = `<div class="game gend"><h2 tabindex="-1">${score} ${g.unit}</h2><p>${msg ? esc(msg) + ' ' : ''}${record ? was === undefined ? 'That’s your first score to beat.' : 'New best!' : best !== undefined ? `Your best is ${best}.` : ''}</p>${missed.length ? `<h3>${g.low ? 'Worth remembering' : 'Worth another look'}</h3><ul>${missed.map(m => `<li>${esc(m)}</li>`).join('')}</ul>` : ''}<div class="row"><button class="main" id="gagain">Play again</button><a class="btn line" href="#games">All games</a></div></div>`;
      el.querySelector('#gagain').onclick = run; el.querySelector('h2').focus({ preventScroll: true });
    }, on);
  };
  el.innerHTML = `<div class="game"><p>${esc(g.how)}</p>${best !== undefined ? `<p class="soft" style="margin-top:8px">Your best: ${best} ${g.unit}</p>` : ''}<button class="main" id="gstart" style="margin-top:20px">Start</button></div>`;
  el.querySelector('#gstart').onclick = run;
  return stop;
}
window.GAMES = { list, mount, THINGS, TERMS, PORTS, cheapest, makeRule, makePacket, EDGES };
}
