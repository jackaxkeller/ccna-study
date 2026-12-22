{
/* ---------- helpers ---------- */
const $ = id => document.getElementById(id), app = $('app'), dlg = $('dlg');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const clone = o => JSON.parse(JSON.stringify(o));
const isObj = o => o && typeof o === 'object' && !Array.isArray(o);
const merge = (a, b) => { for (const k of Object.keys(b)) a[k] = isObj(a[k]) && isObj(b[k]) ? merge(a[k], b[k]) : b[k]; return a; };
const plural = (n, w) => `${n.toLocaleString()} ${w}${n === 1 ? '' : 's'}`;
// A study day starts at 4 am local time, so late-night sessions count as the same day.
const today = () => { const d = new Date(Date.now() - 4 * 36e5); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5; };
const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

/* ---------- the course ---------- */
const COURSE = { sections: [], vids: [] };
for (const l of COURSE_TEXT.split('\n')) {
  if (!l) continue;
  if (l[0] === '#') { COURSE.sections.push({ name: l.slice(1), vids: [] }); continue; }
  const p = l.split('|');
  if (l[0] === '@') { const n = +p[0].slice(1), v = { n, id: 'v' + String(n).padStart(3, '0'), yt: p[1], sec: +p[2], day: p[3], title: p[4], desc: p[5], cards: [] }; COURSE.vids.push(v); COURSE.sections.at(-1).vids.push(v); }
  else COURSE.vids.at(-1).cards.push(p.map(s => s.replace(/\\n/g, '\n')));
}
const BASE = {}; // the course cards as written, by card id
for (const v of COURSE.vids) v.cards.forEach(([f, b], i) => BASE[v.id + 'x' + i] = { f, b, v, i });

/* ---------- storage ----------
   Documents: d_<id> = {name, limit, at}; c_<id> = {deck, cards:{id:card}} (up to 100 cards each); log = {days:{day:count}};
   exams is described under exams;
   watched = {v:{video:time}}; labs = {done:{lab:time}}. Course decks (v001 to v126) come from course.js; only progress and edits are stored, in c_v001 and so on.
   Private per-person database when hosted on claude.ai, otherwise localStorage. A deleted card is stored as null. */
const KEY = 'simple-flashcards-v1';
let DOCS = {}, index = null, remote = null, ready = false, pending = {}, busy = false, latest = null, saved = new Set(), saveError = false;

function data() {
  if (index) return index;
  const decks = {}, cards = {};
  const add = (id, doc, deck, c, base) => { const n = f => Number(c[f]) || 0; decks[deck].cards.push(cards[id] = { id, doc, deck, f: String(c.f ?? base?.f ?? ''), b: String(c.b ?? base?.b ?? ''), at: base ? base.i - 1e6 : n('at'), s: n('s'), step: n('step'), due: n('due'), day: n('day'), ivl: n('ivl'), ease: n('ease') || 2.5, reps: n('reps'), laps: n('laps'), g: n('g'), first: n('first') }); };
  for (const v of COURSE.vids) { const d = DOCS['d_' + v.id] || {}, custom = d.name && String(d.name); decks[v.id] = { id: v.id, name: custom || `${v.day}: ${v.title}`, custom, limit: Number(d.limit ?? 20) || 0, at: 0, course: v, cards: [] }; }
  for (const [id, b] of Object.entries(BASE)) { const c = DOCS['c_' + b.v.id]?.cards?.[id]; if (c !== null) add(id, 'c_' + b.v.id, b.v.id, c || {}, b); }
  for (const [k, d] of Object.entries(DOCS)) if (k.startsWith('d_') && !decks[k.slice(2)]) decks[k.slice(2)] = { id: k.slice(2), name: String(d.name || 'Untitled'), limit: Number(d.limit ?? 20) || 0, at: Number(d.at) || 0, cards: [] };
  for (const [k, d] of Object.entries(DOCS)) if (k.startsWith('c_') && decks[d.deck]) for (const [id, c] of Object.entries(d.cards || {})) if (c && !BASE[id]) add(id, k, d.deck, c);
  for (const d of Object.values(decks)) d.cards.sort((a, b) => a.at - b.at);
  return index = { decks, cards, days: DOCS.log?.days || {} };
}
function put(id, patch) {
  index = null;
  if (patch === null) delete DOCS[id]; else DOCS[id] = merge(DOCS[id] || {}, clone(patch));
  if (remote) { pending[id] = patch === null ? null : merge(pending[id] || {}, clone(patch)); flush(); }
  else try { localStorage.setItem(KEY, JSON.stringify(DOCS)); } catch { toast('This browser is not saving data. Back up your cards before you leave.'); }
}
async function flush() {
  if (busy) return; busy = true; saveError = false;
  for (let id; (id = Object.keys(pending)[0]);) {
    const p = pending[id]; delete pending[id];
    for (let t = 0; ; t++) try {
      const ref = remote.doc(id);
      if (p === null) { await ref.delete(); saved.delete(id); }
      else if (saved.has(id)) await ref.update(p);
      else { await ref.set(p); saved.add(id); }
      break;
    } catch (e) {
      if (t < 3 && ['unavailable', 'resource_exhausted'].includes(e?.code)) { await new Promise(r => setTimeout(r, 800 * 2 ** t + Math.random() * 400)); continue; }
      if (!(id in pending)) pending[id] = p; else if (p && pending[id]) pending[id] = merge(p, pending[id]);
      saveError = true; busy = false;
      return toast(e?.code === 'quota_exceeded' ? 'Storage is full, so this was not saved.' : 'Your last changes are not saved.', 'Try again', flush, true);
    }
  }
  busy = false;
  if (latest) accept(latest);
}
function accept(snap) {
  latest = snap;
  if (busy || Object.keys(pending).length || snap.metadata.fromCache) return;
  latest = null; DOCS = {}; saved = new Set(); index = null;
  for (const d of snap.docs) { DOCS[d.id] = clone(d.data()); saved.add(d.id); }
  if (!ready) { ready = true; render(); } else refresh();
}
function loadLocal() { try { DOCS = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { DOCS = {}; } index = null; }
async function boot() {
  if (window.claude?.use) {
    const slow = setTimeout(() => { if (!ready) app.innerHTML = '<p class="soft">Still loading. Your progress can’t be reached yet; this page keeps trying.</p>'; }, 10000);
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    const me = db && await user?.id();
    if (me) {
      remote = db.collection('data/users/' + me);
      remote.onSnapshot(s => { if (!s.metadata.fromCache) clearTimeout(slow); accept(s); }, () => { clearTimeout(slow); if (!ready) app.innerHTML = '<p>Your progress couldn’t be opened. Reload the page to try again.</p>'; else toast('Lost the connection to your saved cards. Reload to continue.', '', null, true); });
      return;
    }
    clearTimeout(slow);
  }
  loadLocal(); ready = true; render();
  addEventListener('storage', e => { if (e.key === KEY) { loadLocal(); refresh(); } });
}

/* ---------- scheduling (SM-2, with Anki's default steps) ----------
   s: 0 new, 1 learning, 2 review, 3 relearning. Learning cards use due (ms); review cards use day. */
const MIN = 6e4;
function grade(card, g, now = Date.now(), day = today()) {
  const c = { ...card, g, reps: card.reps + 1, first: card.first || day };
  const learn = (s, step, mins) => Object.assign(c, { s, step, due: now + mins * MIN });
  const review = ivl => Object.assign(c, { s: 2, step: 0, due: 0, ivl: Math.min(36500, ivl), day: day + Math.min(36500, ivl) });
  if (card.s < 2) {
    if (g === 1) return learn(1, 0, 1);
    if (g === 2) return learn(1, card.step, card.step ? 10 : 6);
    if (g === 3) return card.s === 1 && card.step ? review(1) : learn(1, 1, 10);
    return review(4);
  }
  if (card.s === 3) return g === 1 ? learn(3, 0, 10) : g === 2 ? learn(3, 0, 15) : review(Math.max(1, card.ivl) + (g === 4 ? 1 : 0));
  if (g === 1) { c.laps++; c.ease = Math.max(1.3, card.ease - .2); c.ivl = 1; return learn(3, 0, 10); }
  const late = Math.max(0, day - card.day), fuzz = card.ivl < 3 ? 1 : .95 + (hash(card.id + card.reps) % 101) / 1000;
  const hard = Math.max(card.ivl + 1, Math.round(card.ivl * 1.2 * fuzz));
  const good = Math.max(hard + 1, Math.round((card.ivl + late / 2) * card.ease * fuzz));
  const easy = Math.max(good + 1, Math.round((card.ivl + late) * card.ease * 1.3 * fuzz));
  c.ease = Math.max(1.3, card.ease + [0, 0, -.15, 0, .15][g]);
  return review([0, 0, hard, good, easy][g]);
}
// Every deck's reviews together, without unstarted course cards.
const allDeck = () => ({ id: 'all', name: 'All reviews', all: true, cards: Object.values(data().decks).flatMap(d => d.course ? d.cards.filter(c => c.s) : d.cards) });
function queue(deck) {
  if (deck.all) {
    const qs = Object.values(data().decks).map(d => { const q = queue(d); if (d.course) q.fresh = []; return q; }), q = {};
    for (const k of ['learn', 'review', 'fresh']) q[k] = qs.flatMap(x => x[k]);
    q.learn.sort((a, b) => a.due - b.due); q.total = q.learn.length + q.review.length + q.fresh.length;
    q.ready = [...q.learn.filter(c => c.due <= Date.now()), ...q.review, ...q.fresh]; return q;
  }
  const day = today(), q = { learn: [], review: [], fresh: [] };
  let started = 0;
  for (const c of deck.cards) {
    if (c.first === day) started++;
    if (c.s === 0) q.fresh.push(c); else if (c.s === 2) { if (c.day <= day) q.review.push(c); } else q.learn.push(c);
  }
  q.fresh = q.fresh.slice(0, Math.max(0, deck.limit - started));
  q.learn.sort((a, b) => a.due - b.due);
  q.review.sort((a, b) => a.day - b.day || hash(a.id) - hash(b.id));
  q.total = q.learn.length + q.review.length + q.fresh.length;
  q.ready = [...q.learn.filter(c => c.due <= Date.now()), ...q.review, ...q.fresh];
  return q;
}
const NAMES = ['Try again', 'Hard', 'Medium', 'Easy'];
// When a card returns, in ms. Review cards return when their study day starts, at 4 am.
const returns = c => { if (c.s !== 2) return c.due; const d = new Date(c.day * 864e5); return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 4).getTime(); };
function clock(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000)), p = n => String(n).padStart(2, '0'), h = Math.floor(s / 3600);
  return h >= 24 ? `${Math.floor(h / 24)}d ${h % 24}h` : h ? `${h}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}` : `${Math.floor(s / 60)}:${p(s % 60)}`;
}
// For each difficulty, the time until the next card given that grade comes back.
function timers(deck) {
  const now = Date.now();
  return NAMES.map((_, i) => {
    const at = deck.cards.filter(c => c.s && c.g === i + 1).map(returns), later = at.filter(t => t > now);
    return at.length > later.length ? 'Ready' : later.length ? clock(Math.min(...later) - now) : '–';
  });
}
// The first ready card that has not been skipped; once all are skipped, start over.
function pick(q, not) {
  const others = q.ready.filter(c => c.id !== not);
  let c = others.find(c => !session.skip.includes(c.id));
  if (!c && others.length) { session.skip = not ? [not] : []; c = others[0]; }
  return c;
}
const span = d => d < 30 ? `${d}d` : d < 365 ? `${+(d / 30.4).toFixed(1)}mo` : `${+(d / 365).toFixed(1)}y`;
const wait = c => c.s === 2 ? span(c.day - today()) : `${Math.max(1, Math.round((c.due - Date.now()) / MIN))}m`;
const dueLabel = c => c.s === 0 ? 'New' : c.s !== 2 ? 'Learning' : c.day <= today() ? 'Due' : span(c.day - today());
const fields = c => {
  const { id, doc, deck, ...rest } = c, base = BASE[id], old = DOCS[doc]?.cards?.[id];
  if (base) { delete rest.at; if (c.f === base.f && old?.f === undefined) delete rest.f; if (c.b === base.b && old?.b === undefined) delete rest.b; } // unedited course text stays in course.js
  return rest;
};
const saveCard = c => put(c.doc, { deck: c.deck, cards: { [c.id]: fields(c) } });

function addCards(deck, list) {
  const now = Date.now(), patches = {}, room = {};
  for (const [k, d] of Object.entries(DOCS)) if (k.startsWith('c_') && d.deck === deck) room[k] = { n: Object.keys(d.cards || {}).length, size: JSON.stringify(d).length };
  list.forEach(([f, b], i) => {
    const size = f.length + b.length + 200;
    let k = Object.keys(room).find(k => room[k].n < 100 && room[k].size + size < 6e4);
    if (!k) { k = 'c_' + uid(); room[k] = { n: 0, size: 0 }; }
    room[k].n++; room[k].size += size;
    (patches[k] ||= { deck, cards: {} }).cards[uid() + i.toString(36)] = { f, b, at: now + i / 1000, s: 0, step: 0, due: 0, day: 0, ivl: 0, ease: 2.5, reps: 0, laps: 0, g: 0, first: 0 };
  });
  for (const k in patches) put(k, patches[k]);
}
function addDeck(name) { const id = uid(); put('d_' + id, { name, limit: 20, at: Date.now() }); return id; }

/* ---------- import ---------- */
function parse(text) {
  text = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const head = {};
  for (let m; (m = text.match(/^#([\w ]+):(.*)(\n|$)/)); text = text.slice(m[0].length)) head[m[1].trim().toLowerCase()] = m[2].trim();
  const line = text.split('\n').find(l => l.trim()) || '';
  const named = { tab: '\t', comma: ',', semicolon: ';', pipe: '|', colon: ':', space: ' ' }, s = head.separator;
  const sep = s ? named[s.toLowerCase()] || s : line.includes('\t') ? '\t' : line.includes(';') ? ';' : ',';
  const rows = []; let row = [], cur = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c !== '"') cur += c; else if (text[i + 1] === '"') { cur += '"'; i++; } else quoted = false; }
    else if (c === '"' && !cur.trim()) { quoted = true; cur = ''; }
    else if (c === sep) { row.push(cur); cur = ''; }
    else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
    else cur += c;
  }
  row.push(cur); rows.push(row);
  const skip = new Set(Object.keys(head).filter(k => k.endsWith(' column')).map(k => head[k] - 1));
  const plain = v => head.html !== 'true' ? v.trim() : new DOMParser().parseFromString(v.replace(/<br\s*\/?>|<\/(div|p|li)>/gi, '\n'), 'text/html').body.textContent.trim();
  let bad = 0; const cards = [];
  for (const r of rows) {
    const [f, ...rest] = r.filter((_, i) => !skip.has(i)).map(plain), b = rest.filter(Boolean).join(sep === ',' ? ', ' : '\n');
    if (f && b) cards.push([f, b]); else if (r.some(x => x.trim())) bad++;
  }
  return { cards, bad };
}
function restore(obj) {
  if (!isObj(obj?.docs)) throw 0;
  let n = 0;
  for (const [k, d] of Object.entries(obj.docs)) if (/^([dc]_[a-z0-9]+|log|watched|labs|exams|games)$/.test(k) && isObj(d)) { put(k, d); if (k[0] === 'c') n += Object.values(d.cards || {}).filter(Boolean).length; }
  return n;
}
async function save(filename, text) {
  if (window.claude?.use) {
    const dl = await claude.use('downloads');
    if (dl) { try { await dl.save({ filename, data: text }); } catch { toast('The file was not saved.'); } return; }
    try { await navigator.clipboard.writeText(text); toast('Copied. Paste it into a text file to keep it.'); } catch { toast('Files can’t be saved from here.'); }
    return;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text])); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

/* ---------- views ---------- */
let shown = false, session = { deck: '', done: 0, undo: [], skip: [] }, current = null, find = '', max = 200, draft = {};
const route = () => {
  const m = location.hash.match(/^#(deck|study|lab|game|videos)-([a-z0-9-]+)$/), page = location.hash.slice(1);
  if (m?.[1] === 'videos') return { view: 'videos', part: m[2] };
  if (m?.[1] === 'lab') { const lab = LABS.list.find(l => l.id === m[2]); return lab ? { view: 'lab', lab } : { view: 'labs' }; }
  if (m?.[1] === 'game') { const game = GAMES.list.find(g => g.id === m[2]); return game ? { view: 'game', game } : { view: 'games' }; }
  if (m?.[1] === 'study' && m[2] === 'all') return { view: 'study', deck: allDeck() };
  if (m) return data().decks[m[2]] ? { view: m[1], deck: data().decks[m[2]] } : { view: 'cards' };
  return { view: ['videos', 'cards', 'labs', 'games', 'exams', 'resources'].includes(page) ? page : 'home' };
};
const go = h => { if (location.hash === h || (!h && !location.hash)) render(); else location.hash = h; };

function render() {
  if (!ready) return;
  const r = route(); stopGame(); stopGame = () => {};
  const tab = { deck: 'cards', study: 'cards', lab: 'labs', game: 'games' }[r.view] || r.view;
  document.body.dataset.view = r.view; document.querySelectorAll('#nav a').forEach(a => a.hash === '#' + tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const cur = document.querySelector('#nav [aria-current]'); if (cur) cur.parentNode.scrollLeft = cur.offsetLeft - cur.parentNode.offsetLeft - 60;
  ({ home, videos, cards: cardsPage, labs: labsPage, exams: examPage, games: gamesPage, game: () => gameView(r.game), resources, lab: () => labView(r.lab), deck: () => deckView(r.deck), study: () => study(r.deck) })[r.view]();
  if (r.part) $('sec' + r.part)?.scrollIntoView();
}
function refresh() { // data changed elsewhere: leave whatever is being typed or read alone
  if (dlg.open) return;
  const r = route();
  if (r.view === 'home') home(); else if (r.view === 'cards') cardsPage(); else if (r.view === 'labs') labsPage(); else if (r.view === 'games') gamesPage(); else if (r.view === 'videos' && $('vfind')) syncVideos(); else if (r.view === 'deck' && $('list')) list(r.deck); else if (r.view === 'study' && !(current && data().cards[current])) study(r.deck);
}
/* ---------- site pages ---------- */
const EXAM_END = Date.UTC(2027, 1, 2) / 864e5; // last day to take v1.1, from Cisco's CCNA page
const watched = () => DOCS.watched?.v || {}, labsDone = () => DOCS.labs?.done || {};
const time = s => s >= 3600 ? `${Math.floor(s / 3600)} h ${Math.round(s % 3600 / 60)} min` : `${Math.round(s / 60)} min`;
const yt = v => `https://www.youtube.com/watch?v=${v.yt}&list=PLxbwE86jKRgMpuZuLBivzlM8s2Dk5lXBQ`;
const out = (href, text, cls = '') => `<a href="${href}" target="_blank" rel="noopener"${cls ? ` class="${cls}"` : ''}>${text}</a>`;
const labsFor = v => LABS.list.filter(l => l.v.includes(v.n));
const nextVideo = () => COURSE.vids.find(v => !watched()[v.id]);
// Course cards count as due only once you have started them, so 126 decks don't all pile up on day one.
const dueCount = d => { const q = queue(d); return d.course ? q.learn.length + q.review.length : q.total; };
const deckState = d => { const n = dueCount(d); if (n) return `<span class="red">${n} due</span>`; if (!d.cards.length) return '<span class="soft">Empty</span>'; const fresh = d.cards.filter(c => c.s === 0).length; return `<span class="soft">${fresh ? fresh + ' new' : 'Done'}</span>`; };

function home() {
  const w = watched(), v = nextVideo(), left = EXAM_END - Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5), rest = COURSE.vids.filter(x => !w[x.id]).reduce((a, x) => a + x.sec, 0), due = queue(allDeck()).total, seen = COURSE.vids.length - COURSE.vids.filter(x => !w[x.id]).length;
  const labs = v ? labsFor(v) : [], done = labsDone(), u = nextUnit();
  app.innerHTML = `${running() ? '<p class="xresume">You have an exam in progress. <a href="#exams">Go back to it</a></p>' : ''}<section class="next-up">${u ? `<p class="soft">${u.topic ? 'You finished this topic' : `You finished ${u.vids.length > 1 ? `these ${u.vids.length} videos` : 'this video'}`} · Next: ${u.topic ? 'topic review' : 'checkpoint'}</p><h1>${esc(u.name)}</h1><p class="lead">${plural(u.n, 'question')}: ${esc(covers(u))}.</p><div class="row"><button class="main" data-a="xunit" data-id="${u.id}">Take the exam</button>${v ? out(yt(v), `Watch ${esc(v.day)} first`, 'btn line') : ''}<button class="quiet" data-a="xskip" data-id="${u.id}">Skip it</button></div>` : v ? `<p class="soft">Next video · ${esc(v.day)} · ${time(v.sec)}</p><h1>${esc(v.title)}</h1><p class="lead">${esc(v.desc)}</p><div class="row">${out(yt(v), 'Watch on YouTube', 'btn main')}<button class="line" data-a="study" data-id="${v.id}">Study its ${v.cards.length} cards</button>${labs.length ? `<a class="btn line" href="#lab-${labs[0].id}">Do the lab</a>` : ''}<button class="quiet" data-a="watch" data-id="${v.id}">Mark as watched</button></div>` : '<h1>You’ve watched every video</h1><p class="lead">Keep up with your reviews, finish the labs and take practice exams.</p><div class="row"><a class="btn main" href="#exams">Take a practice exam</a></div>'}</section>
  <section class="figures"><div><b>${due}</b><span>${due === 1 ? 'card' : 'cards'} due today</span>${due ? '<button class="line" data-a="study" data-id="all">Review now</button>' : ''}</div><div><b>${seen}<small> of ${COURSE.vids.length}</small></b><span>videos watched</span></div><div><b>${LABS.list.filter(l => done[l.id]).length}<small> of ${LABS.list.length}</small></b><span>labs complete</span></div></section>
  <section><h2>Course map</h2><p class="soft small">Each square is a video. Filled squares are watched.</p><div class="map">${COURSE.sections.map((s, i) => `<div><a href="#videos-${i + 1}">${esc(s.name)}</a><p>${s.vids.map(x => `<a class="${w[x.id] ? 'on' : ''}${x === v ? ' now' : ''}" href="#videos-${i + 1}" title="${esc(x.day + ': ' + x.title)}" aria-label="${esc(x.day + ': ' + x.title)}${w[x.id] ? ', watched' : ''}"></a>`).join('')}</p></div>`).join('')}</div></section>
  <section class="note"><h2>${left >= 0 ? `${plural(left, 'day')} left to take the current exam` : 'The CCNA exam has changed'}</h2><p>${left >= 0 ? `This course covers CCNA v1.1. Cisco’s last test date for it is February 2, 2027, and v2.0 starts the next day.${left > 0 && rest ? ` Finishing the remaining ${time(rest)} of video by then means about ${time(rest / left)} a day, plus time for cards and labs.` : ''}` : 'CCNA v1.1 ended on February 2, 2027. This course was made for v1.1, so compare it with Cisco’s v2.0 topics.'} <a href="#resources">See what changes</a></p></section>`;
}
let vfind = '', hideSeen = false;
function videos() {
  app.innerHTML = `<h1>Course videos</h1><p class="lead">All ${COURSE.vids.length} videos of Jeremy’s IT Lab’s free CCNA course, in order: ${Math.round(COURSE.vids.reduce((a, v) => a + v.sec, 0) / 3600)} hours in total. Watch one, study its cards, then do the lab. Take a checkpoint exam after every 5 videos and a review at the end of each topic.</p>
  <div class="row tools"><input id="vfind" type="search" placeholder="Search videos, such as VLAN" aria-label="Search videos"><label class="check"><input type="checkbox" id="hide">Hide watched</label></div>
  <nav class="jump" aria-label="Sections">${COURSE.sections.map((s, i) => `<a href="#videos-${i + 1}">${esc(s.name)}</a>`).join('')}</nav>
  ${COURSE.sections.map((s, i) => `<section class="vsec" id="sec${i + 1}"><h2>${esc(s.name)} <small class="soft"></small></h2>${s.vids.map(v => `<article id="${v.id}"><input type="checkbox" data-w="${v.id}" aria-label="Watched: ${esc(v.day + ', ' + v.title)}"><div><p class="soft small">${esc(v.day)} · ${time(v.sec)}</p><h3>${out(yt(v), esc(v.title))}</h3><p>${esc(v.desc)}</p><div class="row links"><button class="line" data-a="study" data-id="${v.id}">Study ${v.cards.length} cards</button>${labsFor(v).map(l => `<a href="#lab-${l.id}">Lab: ${esc(l.title)}</a>`).join('')}</div></div></article>${s.checks.filter(c => c.vids.at(-1) === v).map(unitRow).join('')}`).join('')}${unitRow(s.review)}</section>`).join('')}<p class="soft" id="none" hidden>No videos match.</p>`;
  $('vfind').value = vfind; $('hide').checked = hideSeen; syncVideos();
}
function syncVideos() {
  const w = watched(), t = vfind.trim().toLowerCase(); let any = false;
  COURSE.sections.forEach((s, i) => {
    let some = false;
    for (const v of s.vids) { const el = $(v.id), show = (!t || (v.day + ' ' + v.title + ' ' + v.desc).toLowerCase().includes(t)) && !(hideSeen && w[v.id]); el.hidden = !show; el.classList.toggle('seen', !!w[v.id]); el.querySelector('[data-w]').checked = !!w[v.id]; some ||= show; }
    $('sec' + (i + 1)).hidden = !some; $('sec' + (i + 1)).querySelector('h2 small').textContent = `${s.vids.filter(v => w[v.id]).length} of ${s.vids.length} watched`; any ||= some;
  });
  app.querySelectorAll('.xunit').forEach(el => { el.hidden = !!t || hideSeen; const s = el.querySelector('[data-u]'); s.textContent = unitState(UNITS[s.dataset.u]); });
  $('none').hidden = any;
}
const openSecs = new Set(); let cardsSeen = false;
function cardsPage() {
  const { decks, days } = data(), own = Object.values(decks).filter(d => !d.course).sort((a, b) => a.name.localeCompare(b.name)), day = today(), done = days[day] || 0, sum = queue(allDeck()).total; let streak = 0;
  for (let d = done ? day : day - 1; days[d] > 0; d--) streak++;
  if (!cardsSeen) { cardsSeen = true; const v = nextVideo(); if (v) openSecs.add(COURSE.sections.findIndex(s => s.vids.includes(v))); }
  const row = (d, label) => `<li><button class="deck" data-a="${queue(d).total ? 'study' : 'open'}" data-id="${d.id}"><span>${label}</span>${deckState(d)}</button><button class="quiet" data-a="open" data-id="${d.id}" aria-label="Cards in ${esc(d.name)}">Cards</button></li>`;
  app.innerHTML = `<header class="row"><h1>${sum ? plural(sum, 'card') + ' due' : 'Nothing due right now'}</h1><span class="push"></span>${sum ? '<button class="main" data-a="study" data-id="all">Review all due</button>' : ''}</header>
  <p class="soft" style="margin-top:8px">${done} reviewed today${streak > 1 ? ` · ${streak}-day streak` : ''}. Cards from a video join your reviews once you’ve studied them.</p>
  <div class="row" style="margin-top:36px"><h2 style="margin:0">Your decks</h2><span class="push"></span><button class="quiet" data-a="import">Import</button><button class="quiet" data-a="backup">Back up</button><button class="line" data-a="newdeck">New deck</button></div>
  ${own.length ? `<ul style="margin-top:12px">${own.map(d => row(d, esc(d.name))).join('')}</ul>` : '<p class="soft" style="margin-top:8px">Decks you make or import appear here.</p>'}
  <h2 style="margin-top:36px">Decks for each video</h2>
  ${COURSE.sections.map((s, i) => { const n = s.vids.reduce((a, v) => a + dueCount(decks[v.id]), 0); return `<details class="group" data-s="${i}"${openSecs.has(i) ? ' open' : ''}><summary>${esc(s.name)} <span class="${n ? 'red' : 'soft'}">${n ? n + ' due' : s.vids.length + ' decks'}</span></summary><ul>${s.vids.map(v => row(decks[v.id], `<small class="soft">${esc(v.day)}</small> ${esc(decks[v.id].custom || v.title)}`)).join('')}</ul></details>`; }).join('')}`;
}
app.addEventListener('toggle', e => { const s = e.target.dataset?.s; if (s !== undefined) e.target.open ? openSecs.add(+s) : openSecs.delete(+s); }, true);

const KINDS = [['cli', 'Configure it', 'Type real Cisco commands into a simulated router or switch. Each task is checked as you go.'], ['ticket', 'Helpdesk tickets', 'A user has a problem. Run checks, then name the cause.'], ['sim', 'Drills', 'Quick decisions with instant explanations. Questions change every time.']];
function labsPage() {
  const done = labsDone();
  app.innerHTML = `<h1>Labs</h1><p class="lead">Practice on problems you could meet at work. Everything runs on this page, so you can’t break anything.</p>${KINDS.map(([k, name, text]) => `<section class="labsec"><h2>${name}</h2><p class="soft">${text}</p><div class="labgrid">${LABS.list.filter(l => l.kind === k).map(l => `<a href="#lab-${l.id}"><b>${esc(l.title)}</b><span>${esc(l.about)}</span><small class="${done[l.id] ? 'red' : 'soft'}">${done[l.id] ? 'Complete' : videoDays(l)}</small></a>`).join('')}</div></section>`).join('')}
  <section class="note"><h2>Going further</h2><p>These simulations cover the commands each lab needs, not everything a real device can do. For full networks, use Cisco Packet Tracer with the course’s own lab files. <a href="#resources">Get both</a></p></section>`;
}
const videoDays = l => { const d = [...new Set(l.v.map(n => +(COURSE.vids[n - 1].day.match(/\d+/) || [0])[0]))].sort((a, b) => a - b); return `Goes with ${d.length > 1 ? 'days' : 'day'} ${d.join(', ')}`; };
function labView(l) {
  app.innerHTML = `<div class="row"><a class="btn quiet flush" href="#labs">← Labs</a></div><h1 style="margin-top:12px">${esc(l.title)}</h1><div id="lab"></div><footer class="small"><p class="soft">Learn this in: ${l.v.map(n => COURSE.vids[n - 1]).map(v => out(yt(v), esc(v.day + ', ' + v.title))).join(' · ')}</p></footer>`;
  LABS.mount(l, $('lab'), () => { if (!labsDone()[l.id]) put('labs', { done: { [l.id]: Date.now() } }); });
}

const RES = [
  ['Start here', [
    ['https://jitl.jp/ccna-files', 'Course lab files and flashcards', 'Free', 'The Packet Tracer labs and Anki decks made for these videos. The link is from the course’s own video description.'],
    ['https://www.netacad.com/resources/lab-downloads', 'Cisco Packet Tracer', 'Free', 'Cisco’s network simulator, used in the course’s labs. You need a free Networking Academy account.'],
    ['https://learningnetwork.cisco.com/s/ccna-exam-topics', 'Official exam topics', 'Free', 'Cisco’s list of what the exam can ask. Use it as your checklist.'],
    ['https://courses.jeremysitlab.com/', 'JITL Academy', 'Free and paid', 'Jeremy’s own site: the course without ads, plus quizzes.']]],
  ['Practice exams', [
    ['#exams', 'Practice exams', 'On this site', 'Timed, original questions with every answer explained, plus checkpoints and topic reviews.'],
    ['https://www.boson.com/practice-exam/200-301-cisco-ccna-practice-exam', 'Boson ExSim-Max', 'Paid', 'Widely recommended practice exams with detailed explanations. Save them for the last few weeks.']]],
  ['Subnetting practice', [
    ['https://subnettingpractice.com/', 'subnettingpractice.com', 'Free', 'Unlimited random questions. Aim for under a minute each.'],
    ['https://www.practicalnetworking.net/stand-alone/subnetting-mastery/', 'Subnetting Mastery', 'Free', 'A video series from Practical Networking that teaches a fast method.'],
    ['#lab-subnetting', 'Subnetting trainer', 'On this site', 'Questions with worked answers.']]],
  ['Books', [
    ['https://www.ciscopress.com/store/ccna-200-301-official-cert-guide-library-9780138221393', 'CCNA Official Cert Guide Library, 2nd Edition', 'Paid', 'Wendell Odom’s two-volume set from Cisco Press. Thorough; best as a reference beside the videos.'],
    ['https://jitl.jp/books-az', 'Acing the CCNA Exam, Volumes 1 and 2', 'Paid', 'Jeremy McDowell’s own books, matching his teaching style.']]],
  ['More hands-on practice', [
    ['https://www.boson.com/netsim-cisco-network-simulator', 'Boson NetSim', 'Paid', 'More than 100 guided labs.'],
    ['https://developer.cisco.com/modeling-labs/', 'Cisco Modeling Labs', 'Free tier and paid', 'Runs real Cisco software. Needs a fairly powerful PC.'],
    ['https://www.gns3.com/', 'GNS3', 'Free', 'Another network emulator. You supply the Cisco images yourself.'],
    ['https://www.wireshark.org/', 'Wireshark', 'Free', 'See the real packets on your own network.']]],
  ['Community and extra help', [
    ['https://www.reddit.com/r/ccna/', 'r/ccna', 'Free', 'Study questions, exam experiences and encouragement.'],
    ['https://learningnetwork.cisco.com/s/ccna', 'Cisco Learning Network', 'Free', 'Cisco’s official study community.'],
    ['https://www.practicalnetworking.net/', 'Practical Networking', 'Free', 'Clear articles on how networks really work.'],
    ['https://apps.ankiweb.net/', 'Anki', 'Free on computers', 'The flashcard app the course uses. Export any deck here to use it there.']]],
  ['Booking the exam', [
    ['https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html', 'Cisco’s CCNA page', 'Official', 'Current version, dates and price.'],
    ['https://home.pearsonvue.com/cisco', 'Pearson VUE', 'Official', 'Where you book, at a test center or online.']]]];
function resources() {
  const dom = [['Network fundamentals', 20], ['Network access', 20], ['IP connectivity', 25], ['IP services', 10], ['Security fundamentals', 15], ['Automation and programmability', 10]];
  app.innerHTML = `<h1>Exam resources</h1><p class="lead">What people commonly use to prepare. You don’t need all of it: the course, the labs, regular subnetting and one good set of practice exams are enough for many people.</p>
  <section class="facts"><div><h2>The exam: CCNA 200-301 v1.1</h2><p>120 minutes. US$300 plus tax. Cisco doesn’t publish the passing score.</p><div class="bars">${dom.map(([n, p]) => `<p><span>${n}</span><i style="width:${p * 2.4}%"></i><b>${p}%</b></p>`).join('')}</div></div>
  <div><h2>A new version is coming</h2><p>Cisco’s last day to test on v1.1 is <b>February 2, 2027</b>. Version 2.0 starts on February 3. A certification earned on v1.1 before then is still a CCNA.</p><p>One published comparison says v2.0 adds more on AI, OSPF for IPv6 and troubleshooting, and drops several topics, including REST APIs, JSON and QoS details. ${out('https://computingforgeeks.com/ccna-v2-changes/', 'Read the comparison')}, and check it against Cisco’s official topics.</p><p>If you can’t be ready by February 2, don’t rush. Most basics here carry over; plan for v2.0 and look for updated practice exams.</p></div></section>
  ${RES.map(([h, items]) => `<section class="res"><h2>${h}</h2><div>${items.map(([u, n, p, t]) => `<article><h3>${u[0] === '#' ? `<a href="${u}">${n}</a>` : out(u, n)}</h3><small class="soft">${p}</small><p>${t}</p></article>`).join('')}</div></section>`).join('')}
  <section class="note"><h2>Avoid exam dumps</h2><p>Sites selling “real exam questions” break Cisco’s rules. Using them can cost you the certification, and they are often wrong. Practice exams from known publishers are fine.</p></section>
  <p class="soft small" style="margin-top:28px">Links and exam details checked December 22, 2026. Exam weights come from published guides; confirm them in Cisco’s exam topics. This is an independent study site, not affiliated with Cisco or Jeremy’s IT Lab. The jitl.jp links are Jeremy’s own and may earn him a commission.</p>`;
}

function deckView(d) {
  app.innerHTML = `<div class="row"><button class="quiet flush" data-a="home">← Flashcards</button><span class="push"></span><button class="quiet" data-a="import">Import</button><button class="quiet" data-a="settings">Settings</button></div>
  <header class="row" style="margin-top:12px"><h1>${esc(d.name)}</h1><span class="push"></span><button class="main" data-a="study" data-id="${d.id}" id="go"></button></header>
  <form class="add" id="add"><label>Front<textarea id="front" rows="2" maxlength="5000" dir="auto"></textarea></label><label>Back<textarea id="back" rows="2" maxlength="5000" dir="auto"></textarea></label>
  <div class="row"><button class="line" title="Ctrl+Enter">Add card</button><label class="check"><input type="checkbox" id="reverse">Also add the reverse</label></div></form>
  <label style="margin-top:28px"><span id="count"></span><input id="find" type="search" placeholder="Search cards" aria-label="Search cards"></label><ul id="list" style="margin-top:12px"></ul>`;
  $('front').value = draft.front || ''; $('back').value = draft.back || ''; $('reverse').checked = !!draft.reverse; $('find').value = find;
  list(d);
}
function list(d) {
  const t = find.trim().toLowerCase(), hits = d.cards.filter(c => !t || (c.f + '\n' + c.b).toLowerCase().includes(t)).reverse(), due = queue(d).total;
  $('go').textContent = due ? `Study ${due}` : 'Nothing due'; $('go').disabled = !due;
  $('count').textContent = t ? `${hits.length} of ${plural(d.cards.length, 'card')}` : plural(d.cards.length, 'card');
  $('list').innerHTML = hits.slice(0, max).map(c => `<li><button class="cardrow" data-a="edit" data-id="${c.id}"><span dir="auto">${esc(c.f)}</span><span dir="auto">${esc(c.b)}</span><span>${dueLabel(c)}</span></button></li>`).join('') + (hits.length > max ? `<li><button data-a="more">Show more</button></li>` : '') || `<li class="soft" style="padding:16px 0">${t ? 'No cards match.' : 'No cards yet. Add one above.'}</li>`;
}
function study(d) {
  if (session.deck !== d.id) session = { deck: d.id, done: 0, undo: [], skip: [] };
  const q = queue(d), keep = current && data().cards[current]; // keep the card on screen if it is still there
  const c = keep && (d.all || keep.deck === d.id) ? keep : pick(q);
  if (current !== c?.id) shown = false;
  current = c?.id || null;
  const top = `<div class="row"><button class="quiet flush" data-a="open" data-id="${d.id}">← ${d.all ? 'Flashcards' : esc(d.name)}</button><span class="push"></span>${session.undo.length ? '<button class="quiet" data-a="undo" title="Z">Undo</button>' : ''}${c ? `<button class="quiet" data-a="edit" data-id="${c.id}" title="E">Edit</button>` : ''}</div>`;
  const strip = `<div class="timers">${timers(d).map((t, i) => `<div><span>${NAMES[i]}</span><b data-t="${i}" role="timer" aria-live="off">${t}</b></div>`).join('')}</div>`;
  if (!c && q.learn.length) {
    app.innerHTML = top + `<p class="soft small" style="margin-top:20px">Time until cards come back</p>${strip}<section class="face"><p class="soft">Next card in</p><div id="wait" role="timer" aria-live="off">${clock(q.learn[0].due - Date.now())}</div></section><button class="main wide" data-a="next" title="N">Next</button>`;
    return;
  }
  if (!c) {
    const next = Math.min(...d.cards.filter(c => c.s === 2).map(c => c.day)), fresh = d.cards.some(c => c.s === 0), days = fresh ? 1 : next - today();
    app.innerHTML = top + `<section class="empty"><h1>Done for today</h1><p class="soft">${session.done ? `You reviewed ${plural(session.done, 'card')}. ` : ''}${isFinite(days) ? `More cards ${days <= 1 ? 'tomorrow' : `in ${days} days`}.` : ''}</p><div class="row"><button class="main" data-a="home">Back to decks</button>${d.course ? `<a class="btn line" href="#videos-${COURSE.sections.findIndex(s => s.vids.includes(d.course)) + 1}">Back to videos</a>` : ''}</div></section>`;
    return;
  }
  const size = s => s.length > 140 ? 'long' : '';
  app.innerHTML = top + `<div class="bar" role="progressbar" aria-label="Session progress" aria-valuenow="${session.done}" aria-valuemax="${session.done + q.total}"><i style="width:${100 * session.done / (session.done + q.total || 1)}%"></i></div>
  <p class="soft small" style="margin-top:8px">${q.fresh.length} new · ${q.learn.length} learning · ${q.review.length} to review</p>${strip}
  <section class="face" aria-live="polite"><div class="${size(c.f)}" dir="auto">${esc(c.f)}</div>${shown ? `<hr><div class="${size(c.b)}" dir="auto">${esc(c.b)}</div>` : ''}</section>
  ${shown ? `<div class="grades">${NAMES.map((n, i) => `<button data-a="grade" data-id="${i + 1}" title="Press ${i + 1}">${n}<small>${wait(grade(c, i + 1))}</small></button>`).join('')}</div>` : '<button class="main wide" data-a="show" title="Space">Show answer</button>'}
  <button class="line wide next" data-a="next" title="N"${q.ready.some(x => x.id !== c.id) || q.learn.some(x => x.id !== c.id) ? '' : ' disabled'}>Next</button>`;
}
let toastTimer, toastAct;
function toast(msg, label, act, stay) {
  clearTimeout(toastTimer); toastAct = act;
  $('toast').innerHTML = `<span>${esc(msg)}</span>${label ? `<button data-a="toast">${esc(label)}</button>` : ''}`; $('toast').hidden = false;
  if (!stay) toastTimer = setTimeout(() => $('toast').hidden = true, 6000);
}
let onSubmit;
function dialog(html, submit) { onSubmit = submit; dlg.innerHTML = `<form>${html}</form>`; dlg.showModal(); }
const buttons = (ok, extra = '') => `<div class="row">${extra}<span class="push"></span><button type="button" class="quiet" data-a="close">Cancel</button><button class="main">${ok}</button></div>`;

/* ---------- actions ---------- */
const act = {
  home: () => go('#cards'),
  watch: id => { put('watched', { v: { [id]: watched()[id] ? null : Date.now() } }); const u = watched()[id] && nextUnit(); if (route().view === 'videos') { syncVideos(); if (u?.vids.some(v => v.id === id)) toast(u.topic ? 'That finishes the topic.' : `That finishes ${plural(u.vids.length, 'video')}.`, u.topic ? 'Take the topic review' : 'Take the checkpoint', () => act.xunit(u.id), true); } else { render(); toast('Marked as watched.', 'Undo', () => act.watch(id)); } }, toast: () => { $('toast').hidden = true; toastAct?.(); }, close: () => dlg.close(),
  open: id => { find = ''; max = 200; go(id === 'all' ? '#cards' : '#deck-' + id); },
  study: id => { session = { deck: id, done: 0, undo: [], skip: [] }; current = null; shown = false; go('#study-' + id); },
  more: () => { max += 200; list(route().deck); },
  show: () => { shown = true; render(); },
  grade: g => {
    const c = data().cards[current]; if (!c || !shown) return;
    const day = today(), n = data().days[day] || 0;
    session.undo.push({ c: { ...c }, day }); session.done++;
    saveCard(grade(c, +g)); put('log', { days: { [day]: n + 1 } });
    current = null; shown = false; render();
  },
  next: () => { // move on without grading; the card on screen stays due
    const d = route().deck, q = queue(d), c = pick(q, current) || q.learn.find(c => c.id !== current);
    if (!c) return;
    if (current) session.skip.push(current);
    current = c.id; shown = false; study(d);
  },
  undo: () => {
    const u = session.undo.pop(); if (!u) return;
    if (data().cards[u.c.id]) { const now = data().cards[u.c.id]; saveCard({ ...u.c, f: now.f, b: now.b }); put('log', { days: { [u.day]: Math.max(0, (data().days[u.day] || 0) - 1) } }); session.done--; current = u.c.id; shown = true; }
    const r = route(); if (r.deck) { const s = shown; study(r.deck); if (s && !shown) { shown = true; study(r.deck); } }
  },
  newdeck: () => dialog(`<h2>New deck</h2><label>Name<input id="name" required maxlength="100" autocomplete="off"></label>${buttons('Create deck')}`, () => { const n = $('name').value.trim(); if (!n) return false; act.open(addDeck(n)); }),
  settings: () => {
    const d = route().deck;
    dialog(`<h2>Deck settings</h2><label>Name<input id="name" required maxlength="100" value="${esc(d.name)}"></label><label>New cards per day<input id="limit" type="number" min="0" max="9999" required value="${d.limit}"></label>
    <div class="row"><button type="button" class="line" data-a="exportdeck">Export cards</button><button type="button" class="red" data-a="deldeck">${d.course ? 'Reset progress' : 'Delete deck'}</button></div>${buttons('Save')}`, () => { const n = $('name').value.trim(); if (!n) return false; put('d_' + d.id, { name: n, limit: Math.max(0, Math.floor(+$('limit').value)) }); });
  },
  deldeck: () => {
    const d = route().deck; dlg.close();
    if (d.course) return dialog(`<h2>Reset this deck?</h2><p>This erases your progress and edits on its original cards. Cards you added stay.</p>${buttons('Reset progress')}`, () => {
      const extra = Object.entries(DOCS['c_' + d.id]?.cards || {}).filter(([id, c]) => c && !BASE[id]); put('c_' + d.id, null);
      if (extra.length) put('c_' + uid(), { deck: d.id, cards: Object.fromEntries(extra) });
    });
    dialog(`<h2>Delete “${esc(d.name)}”?</h2><p>This permanently deletes the deck and its ${plural(d.cards.length, 'card')}, with all progress.</p>${buttons('Delete deck')}`, () => {
      for (const k of Object.keys(DOCS)) if (k.startsWith('c_') && DOCS[k].deck === d.id) put(k, null);
      put('d_' + d.id, null); go('#cards');
    });
  },
  exportdeck: () => { const d = route().deck, q = s => /["\t\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; save(d.name.replace(/[^\p{L}\p{N} _-]/gu, '').trim().slice(0, 60) + ' cards.txt', '#separator:tab\n#html:false\n' + d.cards.map(c => q(c.f) + '\t' + q(c.b)).join('\n')); },
  backup: () => { const d = new Date(); save(`flashcards-backup-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, 0)}-${String(d.getDate()).padStart(2, 0)}.json`, JSON.stringify({ app: KEY, docs: DOCS })); },
  edit: id => {
    const c = data().cards[id]; if (!c) return;
    dialog(`<h2>Edit card</h2><label>Front<textarea id="ef" rows="3" maxlength="5000" dir="auto" required>${'\n' + esc(c.f)}</textarea></label><label>Back<textarea id="eb" rows="4" maxlength="5000" dir="auto" required>${'\n' + esc(c.b)}</textarea></label>${buttons('Save', `<button type="button" class="red" data-a="delcard" data-id="${id}">Delete</button>`)}`, () => {
      const f = $('ef').value.trim(), b = $('eb').value.trim(), now = data().cards[id]; if (!f || !b || !now) return false; saveCard({ ...now, f, b });
    });
  },
  delcard: id => { const c = data().cards[id]; put(c.doc, { cards: { [id]: null } }); dlg.close(); toast('Card deleted.', 'Undo', () => { if (DOCS[c.doc]) { saveCard(c); render(); } }); render(); },
  import: () => {
    const { decks } = data(), here = route().deck?.id;
    dialog(`<h2>Import cards</h2><p class="soft small">One card per line: front, then a tab, semicolon or comma, then back. Also reads Anki’s “Notes in Plain Text” export and backups made here.</p>
    <label>File<input id="file" type="file" accept=".txt,.csv,.tsv,.json"></label><label>Or paste cards<textarea id="paste" rows="5" placeholder="hola; hello"></textarea></label>
    <label>Add to<select id="into"><option value="">New deck</option>${Object.values(decks).sort((a, b) => !!a.course - !!b.course).map(d => `<option value="${d.id}"${d.id === here ? ' selected' : ''}>${esc(d.name)}</option>`).join('')}</select></label><p id="err" class="red" role="alert" hidden></p>${buttons('Import')}`, () => { doImport(); return false; });
  }
};
async function doImport() {
  const fail = m => { $('err').textContent = m; $('err').hidden = false; }, file = $('file').files[0], into = $('into').value;
  const text = file ? await file.text() : $('paste').value;
  if (!text.trim()) return fail('Choose a file or paste some cards first.');
  if (file?.name.toLowerCase().endsWith('.json')) {
    try { const n = restore(JSON.parse(text)); dlg.close(); toast(`Restored ${plural(n, 'card')}.`); render(); } catch { fail('That file isn’t a backup from this app.'); }
    return;
  }
  const { cards, bad } = parse(text), seen = new Set(into ? data().decks[into].cards.map(c => c.f + '\t' + c.b) : []);
  const list = cards.map(p => p.map(s => s.slice(0, 5000))).filter(p => { const k = p.join('\t'); return !seen.has(k) && seen.add(k); }), dup = cards.length - list.length;
  if (!list.length) return fail(dup ? 'All of those cards are already in this deck.' : 'No cards found. Each line needs a front and a back.');
  const id = into || addDeck(file ? file.name.replace(/\.\w+$/, '').slice(0, 100) : 'Imported cards');
  addCards(id, list); dlg.close(); act.open(id);
  toast(`Added ${plural(list.length, 'card')}.${dup ? ` Skipped ${plural(dup, 'duplicate')}.` : ''}${bad ? ` Skipped ${plural(bad, 'incomplete line')}.` : ''}`);
}

/* ---------- games ---------- best scores: games = {best:{game:score}} */
let stopGame = () => {};
const bests = () => DOCS.games?.best || {};
function gamesPage() {
  const b = bests();
  app.innerHTML = `<h1>Games</h1><p class="lead">Quick rounds that drill the facts you need to know instantly. Most take a minute or two.</p><div class="labgrid" style="margin-top:28px">${GAMES.list.map(g => `<a href="#game-${g.id}"><b>${esc(g.title)}</b><span>${esc(g.about)}</span><small class="${b[g.id] === undefined ? 'soft' : 'red'}">${b[g.id] === undefined ? videoDays(g) : `Best: ${b[g.id]} ${esc(g.unit)}`}</small></a>`).join('')}</div>`;
}
function gameView(g) {
  app.innerHTML = `<div class="row"><a class="btn quiet flush" href="#games">← Games</a></div><h1 style="margin-top:12px">${esc(g.title)}</h1><div id="game"></div><footer class="small"><p class="soft">Learn this in: ${g.v.map(n => COURSE.vids[n - 1]).map(v => out(yt(v), esc(v.day + ', ' + v.title))).join(' · ')}</p></footer>`;
  stopGame = GAMES.mount(g, $('game'), bests()[g.id], (score, record) => { if (record) put('games', { best: { [g.id]: score } }); });
}

/* ---------- exams ----------
   Three kinds: the practice exam (question bank), checkpoints (flashcard questions from up to 5 videos) and topic reviews (both).
   The exam in progress (or the last result) lives in localStorage so a reload doesn't lose it.
   Finished exams: exams = {r:{time:{n, c, u, sec, min, seen, miss, re, k}}, skip:{unit:1}}; c is right, u is unanswered, k is the
   checkpoint or topic, and seen and miss are question ids joined by spaces. Ids below 1000 are bank questions; video * 1000 + card are flashcard questions. */
const DOMAINS = [['Network fundamentals', 20], ['Network access', 20], ['IP connectivity', 25], ['IP services', 10], ['Security fundamentals', 15], ['Automation and programmability', 10]];
const BANK = [], CARDQ = {};
for (const l of EXAM_TEXT.split('\n')) {
  const p = l.slice(1).split('|');
  if (l[0] === '?') { const [text, exhibit] = p.slice(2).join('|').split('~'); BANK.push({ id: BANK.length + 1, dom: +p[0] - 1, vid: COURSE.vids[p[1] - 1], text, exhibit: (exhibit || '').replace(/\\n/g, '\n'), opts: [] }); }
  else if (l) BANK.at(-1).opts.push({ t: p[0], why: p[1], ok: l[0] === '+' });
}
for (const l of QUIZ_TEXT.split('\n')) {
  const [key, good, a, b, c, text] = l.split('|'), [n, i] = key.split('.').map(Number), vid = COURSE.vids[n - 1], card = vid?.cards[i - 1]; if (!card) continue;
  CARDQ[n * 1000 + i] = { id: n * 1000 + i, vid, text: text || card[0], exhibit: '', opts: [{ t: good || card[1], why: good && good !== card[1].replace(/\.$/, '') ? card[1] : '', ok: true }, ...[a, b, c].map(t => ({ t, why: '', ok: false }))] };
}
const quest = id => id < 1000 ? BANK[id - 1] : CARDQ[id];
// Checkpoints cover 5 videos each, or what is left of a topic. The final topic is one video, so it only gets a review, which covers the whole course.
const UNITS = {};
COURSE.sections.forEach((s, i) => {
  const last = i === COURSE.sections.length - 1; s.checks = [];
  for (let k = 0; !last && k < s.vids.length; k += 5) { const vids = s.vids.slice(k, k + 5), u = { id: `c${i + 1}-${k / 5 + 1}`, sec: s, vids, title: `Checkpoint ${k / 5 + 1}`, name: `${s.name}: checkpoint ${k / 5 + 1}`, n: 0 }; s.checks.push(UNITS[u.id] = u); }
  s.review = UNITS['t' + (i + 1)] = { id: 't' + (i + 1), topic: true, last, sec: s, vids: s.vids, title: last ? 'Final review exam' : 'Topic review exam', name: last ? 'Final review exam' : `${s.name}: topic review`, n: last ? 40 : 30 };
});
const cardQs = vids => Object.values(CARDQ).filter(q => vids.includes(q.vid)).map(q => q.id);
for (const u of Object.values(UNITS)) if (!u.topic) u.n = cardQs(u.vids).length;
const covers = u => u.last ? 'questions from every topic in the course' : u.topic ? `flashcard questions and practice exam questions on ${u.sec.name}` : u.vids.length > 1 ? `flashcard questions from ${u.vids[0].day} to ${u.vids.at(-1).day}` : `flashcard questions from ${u.vids[0].day}`;

const EKEY = 'ccna-practice-exam', PACE = 1.2; // minutes per question: 120 minutes for 100
let ex = null; try { ex = JSON.parse(localStorage.getItem(EKEY)); if (!ex?.q?.every(q => quest(q.id))) ex = null; } catch {}
const keep = () => { try { ex ? localStorage.setItem(EKEY, JSON.stringify(ex)) : localStorage.removeItem(EKEY); } catch {} };
const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const past = () => Object.entries(DOCS.exams?.r || {}).filter(([, r]) => r).sort((a, b) => b[0] - a[0]);
const ids = s => String(s || '').split(' ').filter(Boolean).map(Number).filter(quest);
const need = q => quest(q.id).opts.filter(o => o.ok).length;
const right = q => quest(q.id).opts.every((x, i) => x.ok === q.a.includes(i));
// The only place a score is worked out: one point for each question answered correctly, nothing for a wrong or empty one.
const tally = qs => { const c = qs.filter(right).length, u = qs.filter(q => !q.a.length).length; return { n: qs.length, c, u, w: qs.length - c - u, pct: qs.length ? Math.round(c / qs.length * 100) : 0 }; };
const running = () => ex && !ex.done;
const seenCount = () => { const seen = {}; for (const [, r] of past()) for (const i of ids(r.seen)) seen[i] = (seen[i] || 0) + 1; return seen; };

// Questions follow the official topic weights. Ones you've seen least come first.
function pickExam(n) {
  const seen = seenCount(), want = DOMAINS.map(([, w], i) => ({ i, n: Math.floor(n * w / 100), rest: n * w / 100 % 1 }));
  let left = n - want.reduce((a, w) => a + w.n, 0); for (const w of [...want].sort((a, b) => b.rest - a.rest)) if (left-- > 0) w.n++;
  return want.flatMap(w => mix(BANK.filter(q => q.dom === w.i)).sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0)).slice(0, w.n).map(q => q.id));
}
// A checkpoint asks every flashcard question from its videos. A topic review takes up to half from the bank, and spreads the rest over the topic's videos.
function pickUnit(u) {
  const cards = cardQs(u.vids); if (!u.topic) return cards;
  if (u.last) return [...cards, ...pickExam(u.n - cards.length)];
  const seen = seenCount(), bank = mix(BANK.filter(q => u.vids.includes(q.vid)).map(q => q.id)).sort((a, b) => (seen[a] || 0) - (seen[b] || 0)).slice(0, u.n / 2);
  const turn = {}, rank = {}; for (const id of mix(cards.slice()).sort((a, b) => (seen[a] || 0) - (seen[b] || 0))) { const v = Math.floor(id / 1000); rank[id] = turn[v] = (turn[v] || 0) + 1; }
  return [...bank, ...mix(cards.slice()).sort((a, b) => rank[a] - rank[b]).slice(0, u.n - bank.length)];
}
function startExam(list, min, { oneWay, re, live, k } = {}) {
  ex = { q: mix(list.slice()).map(id => ({ id, a: [], o: mix(quest(id).opts.map((_, i) => i)) })), at: 0, start: Date.now(), min, end: min ? Date.now() + min * 6e4 : 0, oneWay: !!oneWay, re: !!re, live: !!live, k: k || '' };
  keep(); scrollTo(0, 0); go('#exams');
}
function finishExam() {
  if (!running()) return;
  const now = ex.end ? Math.min(Date.now(), ex.end) : Date.now(), t = tally(ex.q);
  ex.done = now; ex.late = !!ex.end && now >= ex.end; ex.sec = Math.round((now - ex.start) / 1000); keep();
  put('exams', { r: { [now]: { n: t.n, c: t.c, u: t.u, sec: ex.sec, min: ex.min, re: ex.re ? 1 : 0, k: ex.k || '', seen: ex.q.map(q => q.id).join(' '), miss: ex.q.filter(q => !right(q)).map(q => q.id).join(' ') } } });
  if (dlg.open) dlg.close();
  if (route().view === 'exams') { scrollTo(0, 0); examPage(); } else toast('Time’s up. Your exam has been scored.', 'See results', () => go('#exams'), true);
}
const left = () => { const s = Math.max(0, Math.ceil((ex.end - Date.now()) / 1000)), p = n => String(n).padStart(2, '0'); return `${s >= 3600 ? Math.floor(s / 3600) + ':' : ''}${p(Math.floor(s % 3600 / 60))}:${p(s % 60)}`; };
const spent = s => s < 60 ? `${s} sec` : time(s);
const minutes = v => Math.min(600, Math.max(1, Math.round(+v) || 0));

const taken = u => past().some(([, r]) => r.k === u.id);
const bestOf = u => Math.max(-1, ...past().filter(([, r]) => r.k === u.id && !r.re).map(([, r]) => Math.round(r.c / r.n * 100)));
const watchedAll = u => u.vids.every(v => watched()[v.id]);
// The checkpoint or topic review to take before the next video, if there is one.
function nextUnit() {
  const skip = DOCS.exams?.skip || {};
  for (const s of COURSE.sections) for (const u of [...s.checks, s.review]) { if (!watchedAll(u)) return null; if (!skip[u.id] && !taken(u)) return u; }
  return null;
}
const unitState = u => { const b = bestOf(u); return b >= 0 ? `Best: ${b}%` : watchedAll(u) ? 'Ready to take' : `${plural(u.n, 'question')}`; };
const unitRow = u => `<div class="xunit${u.topic ? ' topic' : ''}"><div><h3>${u.title}</h3><p class="soft">${plural(u.n, 'question')}: ${covers(u)}.</p></div><span data-u="${u.id}">${unitState(u)}</span><button class="line" data-a="xunit" data-id="${u.id}">Take exam</button></div>`;

function examPage() { running() ? examRun() : ex ? examResult() : examSetup(); }
function examSetup() {
  const rows = past(), up = nextUnit(), v = nextVideo(), at = COURSE.sections.findIndex(s => up ? s === up.sec : s.vids.includes(v));
  app.innerHTML = `<h1>Practice exam</h1><p class="lead">Original questions in the style of the CCNA, spread across topics by the official exam weights. Every answer is explained at the end.</p>
  <form id="xform"><fieldset><legend>Number of questions</legend><div class="choices">${[[20, 'Quick check'], [50, 'Half exam'], [100, 'Full exam'], [120, 'Long exam']].map(([n, t]) => `<label class="opt"><input type="radio" name="xn" value="${n}"${n === 100 ? ' checked' : ''}><span><b>${n}</b> ${t}</span></label>`).join('')}</div></fieldset>
  <div class="row"><label for="xm">Time limit in minutes</label><input id="xm" type="number" min="1" max="600" value="120" inputmode="numeric"><label class="check"><input type="checkbox" id="xnone">No time limit</label></div>
  <div><label class="check"><input type="checkbox" id="xlive" checked>Show my score as I go. Each answer locks when I press Next</label>
  <label class="check"><input type="checkbox" id="xone">Don’t let me go back to earlier questions, like the real exam</label></div>
  <button class="main">Start exam</button></form>
  <p class="soft small">The real exam lasts 120 minutes. Cisco doesn’t publish an exact number of questions; about 100 is commonly reported. The real exam also has hands-on lab questions, so practice those in <a href="#labs">Labs</a>.</p>
  <section><h2>Checkpoints and topic reviews</h2><p class="soft">Take a checkpoint after every 5 videos and a review at the end of each topic.</p><div style="margin-top:14px">${COURSE.sections.map((s, i) => { const all = [...s.checks, s.review], d = all.filter(taken).length; return `<details class="group"${i === at ? ' open' : ''}><summary>${esc(s.name)} <span class="soft">${d} of ${all.length} taken</span></summary>${all.map(unitRow).join('')}</details>`; }).join('')}</div></section>
  ${rows.length ? `<section><h2>Past exams</h2><ul>${rows.slice(0, 20).map(([t, r]) => { const m = ids(r.miss).length, wrong = r.n - r.c - (r.u || 0); return `<li class="xpast"><b>${Math.round(r.c / r.n * 100)}%</b><span>${esc(UNITS[r.k]?.name || 'Practice exam')}${r.re ? ', retake' : ''}<br><small class="soft">${r.c} right, ${r.u === undefined ? `${wrong} wrong or unanswered` : `${wrong} wrong${r.u ? `, ${r.u} unanswered` : ''}`} · ${new Date(+t).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })} · ${spent(r.sec)}</small></span>${m ? `<button class="line" data-a="xretake" data-id="${t}">Retake ${m} missed</button>` : ''}</li>`; }).join('')}</ul></section>` : ''}
  <section class="note"><h2>Where the questions come from</h2><p>They were written for this site, not copied from real exams. Cisco keeps its exam questions confidential, and using leaked ones can cost you the certification. The practice exam has ${BANK.length} questions, enough for three full exams before any repeat. Checkpoints use ${Object.keys(CARDQ).length} more, made from the flashcards. For a second opinion before you book, use a <a href="#resources">commercial practice exam</a>.</p></section>`;
}
function examRun() {
  const i = ex.at, q = ex.q[i], b = quest(q.id), two = need(q), last = i === ex.q.length - 1, full = two > 1 && q.a.length >= two, s = tally(ex.q.filter(x => x.k));
  app.innerHTML = `${ex.k ? `<p class="soft small">${esc(UNITS[ex.k]?.name || '')}${ex.re ? ', retake' : ''}</p>` : ''}<div class="row xbar"><span>Question ${i + 1} of ${ex.q.length}</span>${ex.live ? `<span id="xscore">Score: <b>${s.c}</b> right, ${s.w} wrong</span>` : ''}<span class="push"></span>${ex.end ? `<span id="xleft" role="timer" aria-label="Time left">${left()}</span>` : '<span class="soft">No time limit</span>'}<button class="quiet" data-a="xend">End exam</button></div>
  ${ex.live ? `<progress max="${ex.q.length}" value="${s.c}" aria-label="Right answers so far" title="Fills only when you get a question right"></progress>` : '<hr class="xline">'}
  <fieldset class="xq"><legend tabindex="-1" id="xt">${esc(b.text)}</legend>${b.exhibit ? `<div class="scroll"><pre>${esc(b.exhibit)}</pre></div>` : ''}${q.o.map(k => `<label class="opt"><input type="${two > 1 ? 'checkbox' : 'radio'}" name="xo" value="${k}"${q.a.includes(k) ? ' checked' : ''}${q.k || (full && !q.a.includes(k)) ? ' disabled' : ''}><span>${esc(b.opts[k].t)}</span></label>`).join('')}${q.k ? `<p class="${right(q) ? 'soft' : 'red'}">${right(q) ? 'You got this one right.' : 'You got this one wrong.'} The explanation comes at the end.</p>` : ''}</fieldset>
  <div class="row">${ex.oneWay ? '' : `<button class="line" data-a="xgo" data-id="${i - 1}"${i ? '' : ' disabled'}>Previous</button>`}${last ? '<button class="main" data-a="xend">Finish exam</button>' : `<button class="main" data-a="xgo" data-id="${i + 1}">Next</button>`}${ex.oneWay ? '' : `<button class="quiet" data-a="xflag" aria-pressed="${!!q.f}">${q.f ? 'Remove flag' : 'Flag for later'}</button>`}</div>
  ${ex.oneWay ? '' : `<details class="xmap"${ex.map ? ' open' : ''}><summary>All questions</summary><p class="soft small">Filled means answered, right or wrong. A red outline means flagged.</p><div>${ex.q.map((x, n) => `<button data-a="xgo" data-id="${n}" class="${x.a.length ? 'on' : ''}${x.f ? ' flag' : ''}"${n === i ? ' aria-current="true"' : ''} aria-label="Question ${n + 1}${x.a.length ? ', answered' : ', not answered'}${x.f ? ', flagged' : ''}">${n + 1}</button>`).join('')}</div></details>`}`;
  tickExam();
}
function review(q, n) {
  const b = quest(q.id), line = k => { const o = b.opts[k]; return `<li><b>${esc(o.t)}</b>${o.why ? `<br>${esc(o.why)}` : ''}</li>`; }, good = b.opts.flatMap((o, k) => o.ok ? k : []), rest = b.opts.flatMap((o, k) => o.ok || q.a.includes(k) || !o.why ? [] : k);
  const ok = right(q);
  return `<article class="xrev"><p class="soft small">Question ${n + 1} · ${b.dom === undefined ? 'From the flashcards' : DOMAINS[b.dom][0]}</p><h3>${esc(b.text)}</h3>${b.exhibit ? `<div class="scroll"><pre>${esc(b.exhibit)}</pre></div>` : ''}
  ${ok ? '' : `<h4 class="red">Your answer${q.a.length > 1 ? 's' : ''}</h4>${q.a.length ? `<ul>${q.a.map(k => b.opts[k].ok ? `<li><b>${esc(b.opts[k].t)}</b><br>This one is correct, but the question needs both.</li>` : line(k)).join('')}</ul>` : '<p>You didn’t answer this one.</p>'}`}
  <h4>Correct answer${good.length > 1 ? 's' : ''}</h4><ul>${good.map(line).join('')}</ul>
  ${rest.length ? `<details><summary>Why the other choices are wrong</summary><ul>${rest.map(line).join('')}</ul></details>` : ''}
  <div class="row links">${out(yt(b.vid), `Watch ${esc(b.vid.day)}: ${esc(b.vid.title)}`)}<a href="#study-${b.vid.id}">Study its cards</a></div></article>`;
}
function examResult() {
  const all = ex.q.map((q, n) => [q, n]), bad = all.filter(([q]) => !right(q)), good = all.filter(([q]) => right(q)), t = tally(ex.q), u = UNITS[ex.k], up = nextUnit();
  const groups = u && !u.last ? u.vids.map(v => [`${v.day}: ${v.title}`, ex.q.filter(q => quest(q.id).vid === v)]) : DOMAINS.map(([name], d) => [name, ex.q.filter(q => quest(q.id).dom === d)]);
  const bars = groups.filter(([, qs]) => qs.length).map(([name, qs]) => ({ name, ...tally(qs) }));
  app.innerHTML = `<p class="soft">${u ? esc(u.name) + (ex.re ? ', retake' : '') + ' · ' : ''}${ex.late ? 'Time ran out' : 'Exam finished'} · ${spent(ex.sec)}${ex.min ? ` of ${ex.min} min` : ''}</p><h1 id="xt" tabindex="-1">You scored ${t.pct}%</h1><p class="lead">${t.c} right out of ${t.n}. ${bad.length ? 'Read why you missed each of the others, then retake just those.' : 'You got every question right.'}</p>
  <section class="figures xfig"><div><b>${t.c}</b><span>right</span></div><div><b>${t.w}</b><span>wrong</span></div><div><b>${t.u}</b><span>unanswered</span></div></section><p class="soft small" style="margin-top:10px">Each right answer adds one point. Wrong and unanswered questions add nothing.</p>
  <div class="row xacts">${bad.length ? `<button class="main" data-a="xretake">Retake the ${bad.length} you missed</button>` : ''}${up ? `<button class="${bad.length ? 'line' : 'main'}" data-a="xunit" data-id="${up.id}">Next: ${esc(up.title.toLowerCase())}</button>` : u ? `<a class="btn ${bad.length ? 'line' : 'main'}" href="#home">Continue the course</a>` : ''}<button class="quiet" data-a="xnew">All exams</button></div>
  ${bars.length ? `<section><h2>Score by ${u && !u.last ? 'video' : 'topic'}</h2><div class="bars xdom">${bars.map(d => `<p><span>${esc(d.name)}</span><i><u style="width:${d.c / d.n * 100}%"></u></i><b>${d.c}/${d.n}</b></p>`).join('')}</div><p class="soft small">${u ? 'The shortest bars show what to review.' : 'Cisco doesn’t publish a passing score, so this page can’t tell you whether you’d pass. Use the topics with the shortest bars to choose what to review.'}</p></section>` : ''}
  ${bad.length ? `<section><h2>Questions you missed</h2>${bad.map(([q, n]) => review(q, n)).join('')}</section>` : ''}
  ${good.length ? `<section><details class="group"><summary>Questions you got right <span class="soft">${good.length}</span></summary>${good.map(([q, n]) => review(q, n)).join('')}</details></section>` : ''}`;
}
const timeFields = n => `<label>Time limit in minutes<input id="xrm" type="number" min="1" max="600" value="${Math.max(1, Math.ceil(n * PACE))}" inputmode="numeric"></label><label class="check"><input type="checkbox" id="xrn">No time limit</label><label class="check"><input type="checkbox" id="xrl" checked>Show my score as I go</label>`;
const timeSet = () => $('xrn').checked ? 0 : minutes($('xrm').value);
const replaces = () => running() ? '<p class="red">You have another exam in progress. Starting this one ends it without a score.</p>' : '';
Object.assign(act, {
  xgo: n => {
    if (!running() || !ex.q[n] || (ex.oneWay && +n < ex.at)) return; const q = ex.q[ex.at]; ex.map = !!app.querySelector('.xmap')?.open;
    if (ex.live && q.a.length >= need(q)) q.k = 1; // leaving a fully answered question scores it
    ex.at = +n; keep(); examRun(); scrollTo(0, 0); $('xt').focus({ preventScroll: true });
  },
  xflag: () => { const q = ex.q[ex.at]; q.f = !q.f; ex.map = !!app.querySelector('.xmap')?.open; keep(); examRun(); app.querySelector('[data-a=xflag]').focus(); },
  xend: () => { const n = ex.q.filter(q => !q.a.length).length; dialog(`<h2>Finish the exam?</h2><p>${n ? `${plural(n, 'question')} ${n === 1 ? 'has' : 'have'} no answer and won’t add to your score.` : 'You’ve answered every question.'} You’ll see your score and explanations.</p>${buttons('Finish exam')}`, finishExam); },
  xnew: () => { ex = null; keep(); scrollTo(0, 0); examPage(); },
  xunit: id => { const u = UNITS[id]; if (u) dialog(`<h2>${esc(u.name)}</h2><p class="soft">${plural(u.n, 'question')}: ${esc(covers(u))}.</p>${replaces()}${timeFields(u.n)}${buttons('Start exam')}`, () => startExam(pickUnit(u), timeSet(), { live: $('xrl').checked, k: u.id })); },
  xskip: id => { put('exams', { skip: { [id]: 1 } }); render(); toast('Skipped. You can take it any time from Practice exams.'); },
  xretake: t => {
    const r = t && DOCS.exams?.r?.[t], list = t ? ids(r?.miss) : ex.q.filter(q => !right(q)).map(q => q.id), k = t ? r?.k : ex.k; if (!list.length) return;
    dialog(`<h2>Retake ${plural(list.length, 'missed question')}</h2><p class="soft">Questions and answers will be in a new order.</p>${replaces()}${timeFields(list.length)}${buttons('Start retake')}`, () => startExam(list, timeSet(), { re: true, live: $('xrl').checked, k }));
  }
});
app.addEventListener('submit', e => { if (e.target.id === 'xform') startExam(pickExam(+e.target.elements.xn.value), $('xnone').checked ? 0 : minutes($('xm').value), { oneWay: $('xone').checked, live: $('xlive').checked }); });
for (const el of [app, dlg]) el.addEventListener('change', e => { if (e.target.id === 'xrn') $('xrm').disabled = e.target.checked; });
app.addEventListener('change', e => {
  const t = e.target;
  if (t.name === 'xn') $('xm').value = Math.round(t.value * PACE);
  else if (t.id === 'xnone') $('xm').disabled = t.checked;
  else if (t.name === 'xo' && running()) {
    const q = ex.q[ex.at], boxes = [...app.querySelectorAll('[name=xo]')], max = need(q); if (q.k) return;
    q.a = boxes.filter(b => b.checked).map(b => +b.value); if (max > 1) boxes.forEach(b => b.disabled = !b.checked && q.a.length >= max);
    keep(); app.querySelector('.xmap [aria-current]')?.classList.toggle('on', !!q.a.length);
  }
});
function tickExam() {
  if (!ready || !running() || !ex.end) return;
  if (Date.now() >= ex.end) return finishExam();
  const el = $('xleft'); if (el) { el.textContent = left(); el.classList.toggle('red', ex.end - Date.now() < 3e5); }
}
setInterval(tickExam, 500);

/* ---------- events ---------- */
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) act[b.dataset.a](b.dataset.id); });
dlg.addEventListener('submit', e => { e.preventDefault(); if (onSubmit() !== false) { dlg.close(); render(); } });
app.addEventListener('submit', e => {
  e.preventDefault(); if (!$('front')) return;
  const f = $('front').value.trim(), b = $('back').value.trim(), d = route().deck;
  if (!f || !b) return $(f ? 'back' : 'front').focus();
  addCards(d.id, $('reverse').checked ? [[f, b], [b, f]] : [[f, b]]);
  draft = { reverse: $('reverse').checked }; $('front').value = $('back').value = ''; $('front').focus(); list(route().deck);
});
app.addEventListener('input', e => {
  if (e.target.id === 'find') { find = e.target.value; max = 200; list(route().deck); }
  else if (e.target.id === 'vfind') { vfind = e.target.value; syncVideos(); }
  else if (e.target.id === 'hide') { hideSeen = e.target.checked; syncVideos(); }
  else if (e.target.dataset.w) act.watch(e.target.dataset.w);
  else if ($('front')) draft = { front: $('front').value, back: $('back').value, reverse: $('reverse').checked };
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && e.target.form) { e.preventDefault(); return e.target.form.requestSubmit(); }
  if (dlg.open || !ready || route().view !== 'study' || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.altKey) return;
  const k = e.key.toLowerCase();
  if (k === 'z') { e.preventDefault(); return act.undo(); }
  if (e.ctrlKey || e.metaKey || e.repeat) return;
  if (k === 'escape') act.open(route().deck.id);
  else if (k === 'e' && current) { e.preventDefault(); act.edit(current); }
  else if ((k === ' ' || k === 'enter') && e.target.tagName !== 'BUTTON' && current) { e.preventDefault(); shown ? act.grade(3) : act.show(); }
  else if (k === 'n' || k === 'arrowright') { e.preventDefault(); act.next(); }
  else if (/^[1-4]$/.test(k)) act.grade(k);
});
addEventListener('hashchange', () => { if (dlg.open) dlg.close(); if (route().view !== 'study') { current = null; shown = false; } scrollTo(0, 0); render(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && ready) refresh(); });
addEventListener('claude:export', e => { const d = ready && route(); if (d?.view === 'deck') e.detail.setRows('#list', d.deck.cards.map(c => ({ Front: c.f, Back: c.b, Due: dueLabel(c) }))); });

setInterval(() => {
  if (!ready || document.hidden || dlg.open) return;
  const { view, deck } = route(); if (view !== 'study') return;
  if ($('wait')) { const q = queue(deck); if (q.ready.length || !q.learn.length) return study(deck); $('wait').textContent = clock(q.learn[0].due - Date.now()); }
  const t = timers(deck); app.querySelectorAll('[data-t]').forEach(b => { if (b.textContent !== t[b.dataset.t]) b.textContent = t[b.dataset.t]; });
}, 1000);

/* ---------- start ---------- */
const hot = window.claude?.hot, start = s => { draft = s?.draft || {}; find = s?.find || ''; vfind = s?.vfind || ''; if (s?.session) { session = { skip: [], ...s.session }; current = s.current; shown = !!s.shown; } boot(); };
hot?.snapshot?.(() => ({ draft, find, vfind, session, current, shown }));
if (hot?.ready) hot.ready(start); else start(hot?.data);
}
