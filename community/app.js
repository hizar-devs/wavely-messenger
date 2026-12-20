'use strict';
/* =========================================================
   Wavely Community — live chat on the Claude artifact platform
   Data:  rooms/{roomId}            { type:'channel'|'dm', name, desc, members[], created, last{t,by,text} }
          rooms/{roomId}/msgs/{id}  { by, text, t, replyTo{id,by,text}, reactions{emoji:[ids]}, deleted }
          profiles/{userId}         { about, joined, seen }
          config/app                { notice, banned[], verified[] }
   Admin = artifact owner / Editors (enforced by db rules, not by this page).
   ========================================================= */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const ICONS = {
  logo: '<rect x="2.5" y="2.5" width="19" height="19" rx="6.5"/><path d="M6.5 13.2c1.3-3.4 2.7-3.4 4 0s2.7 3.4 4 0 2.2-2.6 3-1.4"/>',
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 1 1 21 11.5z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/>',
  more: '<circle class="f" cx="12" cy="5" r="1.6"/><circle class="f" cx="12" cy="12" r="1.6"/><circle class="f" cx="12" cy="19" r="1.6"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01" stroke-width="2.6"/>',
  send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/>',
  back: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  close: '<path d="M18 6L6 18M6 6l12 12"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  reply: '<path d="M9 17l-5-5 5-5"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  trash: '<path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  verified: '<path class="f" d="M12 1.5l2.5 2 3.3-.3.9 3.1 2.9 1.6-1.1 3.1 1.1 3.1-2.9 1.6-.9 3.1-3.3-.3-2.5 2-2.5-2-3.3.3-.9-3.1L2.4 15.1l1.1-3.1-1.1-3.1 2.9-1.6.9-3.1 3.3.3z"/><path d="M8.2 12.3l2.6 2.6 5-5.2" stroke="#fff" stroke-width="2.2"/>',
  ban: '<circle cx="12" cy="12" r="9.5"/><path d="M5.3 5.3l13.4 13.4"/>',
  wave: '<path d="M3 10v4M7.5 6v12M12 3v18M16.5 7v10M21 10v4"/>',
  chevdown: '<path d="M6 9l6 6 6-6"/>',
  pin: '<path d="M12 17v5M9 10.76V4h6v6.76l2.5 3.24h-11L9 10.76zM7.5 4h9"/>',
  lock: '<rect x="4" y="11" width="16" height="11" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>'
};
const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;
$$('i[data-i]').forEach(el => { el.outerHTML = icon(el.dataset.i); });

const GRADS = [['#ff8a5b', '#ff3d7f'], ['#8b7bff', '#4f8bff'], ['#1fd6a0', '#0a8f6c'], ['#ffc24a', '#ff7a1a'], ['#38bdf8', '#2563eb'], ['#f472b6', '#a855f7'], ['#84cc16', '#15803d'], ['#fb7185', '#e11d48']];
const QUICK = ['👍', '❤️', '😂', '😮', '😢', '🙏'];
const EMOJI = {
  '😀': '😀😃😄😁😆😅🤣😂🙂🙃😉😊😇🥰😍🤩😘😋😛😜🤪🤗🤭🤫🤔🤨😐😑😶😏😒🙄😬😌😔😪😴😷🤒🥵🥶🤯🤠🥳😎🤓🧐😕😟🙁😮😲😳🥺😢😭😱😩😤😡🤬💀💩🤡👻🤖',
  '👋': '👋🤚✋🖖👌🤌🤏✌️🤞🤟🤘🤙👈👉👆👇☝️👍👎✊👊🤛🤜👏🙌👐🤲🤝🙏✍️💪🦾👀🧠',
  '❤️': '❤️🧡💛💚💙💜🖤🤍🤎💔❣️💕💞💓💗💖💘💝✨⭐🌟💫🔥💥💯✅❌❗❓💤🎵🎶',
  '⚽': '⚽🏀🏈⚾🎾🏐🏏🎯🎮🎲🧩🎨🎬🎤🎧🎸🏆🥇🏅🚗✈️🚀🏠🕌🏝️🎁🎈🎉🎊☕🍕🍔🍟🌮🍰🍫'
};

/* ---------------- helpers ---------------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hashStr = s => { let h = 0; for (const ch of String(s)) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0; return h; };
const dayKey = t => new Date(t).toDateString();
const isToday = t => dayKey(t) === dayKey(Date.now());
const fmtTime = t => new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const fmtList = t => !t ? '' : isToday(t) ? fmtTime(t) : (Date.now() - t < 6 * 864e5 ? new Date(t).toLocaleDateString([], { weekday: 'short' }) : new Date(t).toLocaleDateString([], { day: '2-digit', month: '2-digit', year: '2-digit' }));
const fmtDay = t => isToday(t) ? 'Today' : dayKey(t) === dayKey(Date.now() - 864e5) ? 'Yesterday' : new Date(t).toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' });
const initials = n => { const w = String(n).trim().split(/\s+/).map(x => (x.match(/[\p{L}\p{N}]/u) || [''])[0]).filter(Boolean); return ((w[0] || '?') + (w[1] || '')).toUpperCase(); };
const segment = s => window.Intl?.Segmenter ? [...new Intl.Segmenter().segment(s)].map(x => x.segment) : Array.from(s);
const snippet = s => String(s || '').replace(/\s+/g, ' ').slice(0, 90);
function fmtText(s) {
  let h = esc(s);
  h = h.replace(/(https:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
  return h.replace(/(^|\s)\*([^*\n]+)\*(?=\s|$|[.,!?])/g, '$1<b>$2</b>').replace(/(^|\s)_([^_\n]+)_(?=\s|$|[.,!?])/g, '$1<i>$2</i>');
}
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('wavely-c-' + k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('wavely-c-' + k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
};
function toast(text) {
  const el = document.createElement('div');
  el.className = 'toast'; el.textContent = text;
  const box = $('#toasts'); box.appendChild(el);
  while (box.children.length > 3) box.firstChild.remove();
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 2800);
}
function ping() {
  try {
    const a = (ping.ctx ||= new (window.AudioContext || window.webkitAudioContext)());
    [988, 1318].forEach((f, i) => {
      const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + i * .1;
      o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.04, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + .16);
      o.connect(g).connect(a.destination); o.start(t); o.stop(t + .2);
    });
  } catch (e) { /* audio not allowed */ }
}

/* ---------------- state ---------------- */
let db = null, user = null, dict = null;
let me = null, isAdmin = false, canWrite = false;
const rooms = new Map();       // id -> data
const profiles = new Map();    // id -> data
const names = new Map();       // id -> display name
let config = { notice: '', banned: [], verified: [] };
let current = null, msgs = [], unsubMsgs = null, replyTo = null, filter = 'all';
let lastRead = store.get('read', {});
let roomsLoaded = false;

const nameOf = id => id === me ? 'You' : (names.get(id) || 'Someone');
const isBanned = id => (config.banned || []).includes(id);
const isVerified = id => (config.verified || []).includes(id);
const badge = id => isVerified(id) ? icon('verified', 'vbadge') : '';
function avatar(id, label, size = '') {
  const g = GRADS[hashStr(id) % GRADS.length];
  return `<div class="avatar ${size}" style="--g1:${g[0]};--g2:${g[1]}">${label}</div>`;
}
const personAvatar = (id, size) => avatar(id, esc(initials(names.get(id) || '?')), size);
const roomAvatar = (id, r, size) => r.type === 'dm' ? personAvatar(otherOf(r), size) : avatar(id, '<span class="room-hash">#</span>', size);
const otherOf = r => (r.members || []).find(x => x !== me) || me;
const roomTitle = (id, r) => r.type === 'dm' ? (names.get(otherOf(r)) || 'Direct message') : '# ' + (r.name || id);

const pendingNames = new Set();
let nameT = null;
function wantNames(ids) {
  ids.forEach(id => { if (id && !names.has(id)) pendingNames.add(id); });
  if (!pendingNames.size || !user) return;
  clearTimeout(nameT);
  nameT = setTimeout(async () => {
    const ids2 = [...pendingNames]; pendingNames.clear();
    try {
      const ps = await user.profiles(ids2);
      ids2.forEach(id => names.set(id, ps?.[id]?.name || 'Someone'));
    } catch (e) { ids2.forEach(id => names.set(id, 'Someone')); }
    renderRooms(); if (current) { renderHeader(); renderMessages(false); }
    if ($('#view-admin').classList.contains('active')) renderAdmin();
  }, 60);
}

/* ---------------- boot ---------------- */
function gate(html) { $('#gate').innerHTML = html ? `<div class="gate">${html}</div>` : ''; }

async function boot() {
  if (!window.claude?.use) {
    gate('<b>Open this page on claude.ai</b>Live chat works when the page is opened from its claude.ai link.');
    $('#roomList').innerHTML = '<li class="empty">Not connected</li>';
    return;
  }
  [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
  if (!db) {
    gate('<b>Sign in to join</b>Sign in to claude.ai and open the link your community admin shared with you.');
    $('#roomList').innerHTML = '<li class="empty">Not connected</li>';
    return;
  }
  me = user ? await user.id() : null;
  isAdmin = user ? !!(await user.canEdit()) : false;
  const cw = user ? await user.can('data.write') : null;
  canWrite = cw !== false;
  if (!canWrite) gate('<b>Read-only access</b>You can read the community. Ask the admin to share it with you as a <b>Contributor</b> so you can post.');
  $('#adminRailBtn').hidden = !isAdmin;
  $('#newChannelBtn').hidden = !isAdmin;
  if (me) names.set(me, 'You');
  if (me) wantNames([me]);

  /* resolve my real name for the profile/admin panel */
  if (user && me) user.me?.().then(p => { if (p?.name) { myRealName = p.name; } }).catch(() => {});

  claude.use('dictation').then(d => { dict = d; $('#dictBtn').hidden = !d; setupDictation(); });

  subscribeConfig();
  subscribeRooms();
  subscribeProfiles();
  touchProfile();
}
let myRealName = '';

function subscribeConfig() {
  db.doc('config/app').onSnapshot(s => {
    config = { notice: '', banned: [], verified: [], ...(s.exists ? s.data() : {}) };
    renderNotice(); renderRooms(); updateComposer();
    if (current) renderMessages(false);
    if ($('#view-admin').classList.contains('active')) renderAdmin();
  }, () => {});
}

function subscribeRooms() {
  const timer = setTimeout(() => { if (!roomsLoaded) $('#roomList').innerHTML = '<li class="empty">Chats can\'t be reached yet — check your connection.</li>'; }, 10000);
  db.collection('rooms').onSnapshot(snap => {
    if (!snap.metadata.fromCache) { clearTimeout(timer); roomsLoaded = true; }
    const first = !rooms.size;
    snap.docChanges().forEach(ch => {
      if (ch.type === 'removed') { rooms.delete(ch.doc.id); if (current === ch.doc.id) closeChat(); return; }
      const d = ch.doc.data();
      const prev = rooms.get(ch.doc.id);
      rooms.set(ch.doc.id, d);
      if (!first && roomsLoaded && d.last && d.last.by !== me && (!prev?.last || prev.last.t !== d.last.t) && visibleRoom(d)) {
        if (ch.doc.id !== current || document.hidden) {
          ping();
          toast(`${roomTitle(ch.doc.id, d)} · ${nameOf(d.last.by)}: ${d.last.text}`);
        }
      }
    });
    const ids = [];
    rooms.forEach(r => { (r.members || []).forEach(x => ids.push(x)); if (r.last?.by) ids.push(r.last.by); });
    wantNames(ids);
    renderRooms();
    if (current && rooms.has(current)) renderHeader();
  }, () => { clearTimeout(timer); $('#roomList').innerHTML = '<li class="empty">Chats are unavailable right now.</li>'; });
}

function subscribeProfiles() {
  db.collection('profiles').onSnapshot(snap => {
    profiles.clear();
    snap.docs.forEach(d => profiles.set(d.id, d.data()));
    wantNames([...profiles.keys()]);
    if ($('#view-admin').classList.contains('active')) renderAdmin();
  }, () => {});
}

async function touchProfile() {
  if (!me || !canWrite) return;
  try {
    const ref = db.doc('profiles/' + me);
    const s = await ref.get();
    if (s.exists) await ref.update({ seen: Date.now() });
    else await ref.set({ about: 'Hey there! I am on Wavely.', joined: Date.now(), seen: Date.now() });
  } catch (e) { if (e?.code === 'invalid_argument') { canWrite = false; updateComposer(); } }
}

/* ---------------- room list ---------------- */
const visibleRoom = r => r.type !== 'dm' || (r.members || []).includes(me);
const isUnread = (id, r) => r.last && r.last.by !== me && r.last.t > (lastRead[id] || 0);

function renderRooms() {
  const q = $('#roomSearch').value.trim().toLowerCase();
  let list = [...rooms.entries()].filter(([, r]) => visibleRoom(r));
  if (filter === 'unread') list = list.filter(([id, r]) => isUnread(id, r));
  if (filter === 'channel') list = list.filter(([, r]) => r.type !== 'dm');
  if (filter === 'dm') list = list.filter(([, r]) => r.type === 'dm');
  if (q) list = list.filter(([id, r]) => roomTitle(id, r).toLowerCase().includes(q));
  list.sort((a, b) => (b[0] === 'announcements') - (a[0] === 'announcements') || (b[1].last?.t || b[1].created || 0) - (a[1].last?.t || a[1].created || 0));
  const ul = $('#roomList');
  if (!list.length) {
    ul.innerHTML = `<li class="empty">${icon('chat')}${!roomsLoaded ? 'Loading chats…' : q ? 'No chats found' : rooms.size ? 'Nothing here' : isAdmin ? 'No channels yet — create one with the + button' : 'No channels yet'}</li>`;
  } else {
    ul.innerHTML = list.map(([id, r]) => {
      const unread = isUnread(id, r);
      const pv = r.last ? `${r.last.by === me ? 'You' : esc(nameOf(r.last.by))}: ${esc(r.last.text)}` : esc(r.desc || (r.type === 'dm' ? 'Say hello 👋' : 'No messages yet'));
      return `<li class="chat-item ${id === current ? 'active' : ''} ${unread ? 'has-unread' : ''}" data-id="${esc(id)}">
        ${roomAvatar(id, r)}
        <div class="ci-body">
          <div class="ci-top"><span class="ci-name">${esc(roomTitle(id, r))}${r.type === 'dm' ? badge(otherOf(r)) : ''}</span><span class="ci-time">${fmtList(r.last?.t)}</span></div>
          <div class="ci-bottom"><span class="ci-preview"><span style="overflow:hidden;text-overflow:ellipsis">${pv}</span></span><span class="ci-badges">${id === 'announcements' ? icon('pin') : ''}${unread ? '<span class="unread-dot"></span>' : ''}</span></div>
        </div></li>`;
    }).join('');
  }
  const n = [...rooms.entries()].filter(([id, r]) => visibleRoom(r) && isUnread(id, r)).length;
  $('#railUnread').hidden = !n; $('#railUnread').textContent = n;
  document.title = n ? `(${n}) Wavely Community` : 'Wavely Community';
}

/* ---------------- open chat ---------------- */
function openChat(id) {
  if (!rooms.has(id)) return;
  current = id;
  replyTo = null; $('#replyBar').hidden = true;
  $('#welcome').hidden = true; $('#chat').hidden = false;
  $('#app').classList.add('show-chat');
  renderHeader(); renderNotice(); updateComposer();
  markRead();
  msgs = [];
  $('#messages').innerHTML = '<div class="loading-line">Loading messages…</div>';
  unsubMsgs?.();
  const roomId = id;
  const timer = setTimeout(() => { if (current === roomId && !msgs.length) $('#messages').innerHTML = '<div class="loading-line">Messages can\'t be reached yet.</div>'; }, 10000);
  let firstLoad = true;
  unsubMsgs = db.collection(`rooms/${id}/msgs`).orderBy('t', 'desc').limit(200).onSnapshot(snap => {
    if (current !== roomId) return;
    if (!snap.metadata.fromCache) clearTimeout(timer);
    msgs = snap.docs.map(d => ({ id: d.id, ...d.data() })).reverse();
    const ids = new Set();
    msgs.forEach(m => { ids.add(m.by); if (m.replyTo?.by) ids.add(m.replyTo.by); Object.values(m.reactions || {}).flat().forEach(x => ids.add(x)); });
    wantNames([...ids]);
    renderMessages(firstLoad);
    firstLoad = false;
    markRead();
  }, () => { clearTimeout(timer); $('#messages').innerHTML = '<div class="loading-line">Messages are unavailable right now.</div>'; });
  renderRooms();
  if (window.innerWidth > 860) setTimeout(() => $('#msgInput').focus(), 50);
}
function closeChat() {
  unsubMsgs?.(); unsubMsgs = null;
  current = null;
  $('#app').classList.remove('show-chat');
  setTimeout(() => { if (!current) { $('#chat').hidden = true; $('#welcome').hidden = false; } }, window.innerWidth <= 860 ? 300 : 0);
  renderRooms();
}
function markRead() {
  const r = rooms.get(current);
  if (!r) return;
  lastRead[current] = Math.max(Date.now(), r.last?.t || 0);
  store.set('read', lastRead);
  renderRooms();
}
function renderHeader() {
  const r = rooms.get(current); if (!r) return;
  $('#chatAvatar').innerHTML = roomAvatar(current, r, 'md');
  $('#chatName').innerHTML = esc(roomTitle(current, r)) + (r.type === 'dm' ? badge(otherOf(r)) : '');
  const sub = r.type === 'dm'
    ? (profiles.get(otherOf(r))?.about || 'Direct message')
    : (r.desc || (current === 'announcements' ? 'Only admins can post here' : 'Community channel'));
  $('#chatSub').textContent = sub;
}
function renderNotice() {
  const bar = $('#noticeBar');
  bar.hidden = !config.notice || !current;
  if (config.notice) bar.innerHTML = `${icon('pin')}<div><b>Pinned by admin · </b>${esc(config.notice)}</div>`;
}
function updateComposer() {
  if (!current) return;
  let why = '';
  if (!canWrite) why = 'You have read-only access. Ask the admin to make you a Contributor to post.';
  else if (me && isBanned(me)) why = 'An admin has removed your ability to post here.';
  else if (current === 'announcements' && !isAdmin) why = '📢 Only admins can post in announcements.';
  $('#readonlyBar').hidden = !why; $('#readonlyBar').textContent = why;
  $('#inputRow').hidden = !!why;
}

/* ---------------- messages ---------------- */
function renderMessages(jump) {
  const box = $('#messages');
  const near = box.scrollHeight - box.scrollTop - box.clientHeight < 200;
  const r = rooms.get(current) || {};
  let html = r.type === 'dm' ? `<div class="dm-warn">${icon('lock')} Direct messages aren't end-to-end encrypted — don't share passwords or private details.</div>` : '';
  if (!msgs.length) html += `<div class="loading-line">No messages yet — say hello 👋</div>`;
  let prev = null;
  for (const m of msgs) {
    if (!prev || dayKey(prev.t) !== dayKey(m.t)) html += `<div class="day-sep">${fmtDay(m.t)}</div>`;
    const cont = prev && prev.by === m.by && m.t - prev.t < 5 * 6e4 && dayKey(prev.t) === dayKey(m.t);
    html += msgHTML(m, cont, r);
    prev = m;
  }
  box.innerHTML = html;
  if (jump || near) box.scrollTop = box.scrollHeight;
  $('#scrollDown').hidden = box.scrollHeight - box.scrollTop - box.clientHeight < 300;
}
function msgHTML(m, cont, r) {
  const mine = m.by === me;
  const hidden = m.deleted || isBanned(m.by);
  const who = !mine && !cont && r.type !== 'dm' ? `<div class="who" style="color:${GRADS[hashStr(m.by) % GRADS.length][0]}">${esc(nameOf(m.by))}${badge(m.by)}</div>` : '';
  const quote = m.replyTo && !hidden ? `<div class="quote" data-jump="${esc(m.replyTo.id)}"><b>${esc(nameOf(m.replyTo.by))}</b><span>${esc(m.replyTo.text)}</span></div>` : '';
  const body = hidden
    ? `<span class="deleted-txt">${icon('ban')} ${m.deleted ? (m.deletedBy && m.deletedBy !== m.by ? 'Removed by an admin' : 'This message was deleted') : 'Hidden by an admin'}</span>`
    : `<span class="text">${fmtText(m.text)}</span>`;
  const jumbo = !hidden && /^(?:\p{Extended_Pictographic}|\p{Emoji_Component}|\u200d|\ufe0f|\s)+$/u.test(m.text || '') && !/[\p{L}\d]/u.test(m.text || '') && segment((m.text || '').replace(/\s/g, '')).length <= 3;
  const reacts = Object.entries(hidden ? {} : (m.reactions || {})).filter(([, ids]) => ids?.length);
  return `<div class="msg ${mine ? 'out' : 'in'} ${cont ? 'cont' : ''}" data-id="${esc(m.id)}">
    <div class="bubble ${jumbo ? 'jumbo' : ''}">${who}${quote}${body}<span class="meta">${fmtTime(m.t)}</span>${hidden ? '' : `<button class="msg-more" title="Options">${icon('chevdown')}</button>`}</div>
    ${reacts.length ? `<div class="reacts">${reacts.map(([e, ids]) => `<button data-react="${esc(e)}" class="${ids.includes(me) ? 'mine' : ''}" title="${esc(ids.map(nameOf).join(', '))}">${esc(e)}<small>${ids.length}</small></button>`).join('')}</div>` : ''}
  </div>`;
}

async function send() {
  const input = $('#msgInput');
  const text = input.value.trim();
  if (!text || !current || !db) return;
  if (dictActive) { try { await dict.stop(); } catch (e) { /* ignore */ } }
  const roomId = current;
  const body = { by: me, text: text.slice(0, 2000), t: Date.now() };
  if (replyTo) body.replyTo = replyTo;
  input.value = ''; autosize(); dictBase = '';
  replyTo = null; $('#replyBar').hidden = true;
  try {
    await db.collection(`rooms/${roomId}/msgs`).add(body);
    await db.doc('rooms/' + roomId).update({ last: { t: body.t, by: me, text: snippet(text) } });
  } catch (e) {
    if (e?.code === 'invalid_argument') { toast("You don't have permission to post here"); }
    else if (e?.code === 'quota_exceeded') toast('The community storage is full — ask the admin to clear old messages');
    else toast('Message not sent — check your connection');
    input.value = text; autosize();
  }
}

async function react(m, e) {
  const reactions = JSON.parse(JSON.stringify(m.reactions || {}));
  const list = reactions[e] || [];
  reactions[e] = list.includes(me) ? list.filter(x => x !== me) : [...list, me];
  try { await db.doc(`rooms/${current}/msgs/${m.id}`).update({ reactions }); } catch (err) { toast('Could not react'); }
}
async function deleteMsg(m) {
  try { await db.doc(`rooms/${current}/msgs/${m.id}`).update({ deleted: true, text: '', deletedBy: me, reactions: {} }); }
  catch (e) { toast('Could not delete message'); }
}

/* ---------------- menus & modals ---------------- */
function showMenu(x, y, items, onReact) {
  const el = $('#ctxMenu');
  el.innerHTML = (onReact ? `<div class="ctx-react">${QUICK.map(e => `<button data-r="${e}">${e}</button>`).join('')}</div>` : '') +
    items.map((it, i) => it === '-' ? '<hr>' : `<button class="ctx-item ${it.danger ? 'danger' : ''}" data-k="${i}">${icon(it.icon)}<span>${esc(it.label)}</span></button>`).join('');
  el.hidden = false; el.style.left = '0px'; el.style.top = '0px';
  const r = el.getBoundingClientRect();
  el.style.left = Math.max(8, Math.min(x, innerWidth - r.width - 8)) + 'px';
  el.style.top = Math.max(8, Math.min(y, innerHeight - r.height - 8)) + 'px';
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    el.hidden = true;
    if (b.dataset.r) onReact(b.dataset.r); else items[b.dataset.k].fn();
  };
}
function msgMenu(id, x, y) {
  const m = msgs.find(v => v.id === id);
  if (!m || m.deleted) return;
  const canPost = canWrite && !isBanned(me) && (current !== 'announcements' || isAdmin);
  const items = [];
  if (canPost) items.push({ icon: 'reply', label: 'Reply', fn: () => setReply(m) });
  items.push({ icon: 'copy', label: 'Copy text', fn: () => navigator.clipboard?.writeText(m.text).then(() => toast('Copied'), () => toast('Copy failed')) });
  if (m.by === me || isAdmin) items.push('-', { icon: 'trash', label: m.by === me ? 'Delete message' : 'Remove (admin)', danger: true, fn: () => deleteMsg(m) });
  showMenu(x, y, items, canWrite && !isBanned(me) ? e => react(m, e) : null);
}
function setReply(m) {
  replyTo = { id: m.id, by: m.by, text: snippet(m.text) };
  $('#replyPreview').innerHTML = `<b>${esc(nameOf(m.by))}</b><span>${esc(replyTo.text)}</span>`;
  $('#replyBar').hidden = false;
  $('#msgInput').focus();
}
function openModal(title, body, foot = '') {
  $('#modalCard').innerHTML = `<div class="m-head"><h3>${esc(title)}</h3><button class="icon-btn" data-close title="Close">${icon('close')}</button></div><div class="m-body">${body}</div>${foot ? `<div class="m-foot">${foot}</div>` : ''}`;
  $('#modal').hidden = false;
}
const closeModal = () => { $('#modal').hidden = true; $('#modalCard').innerHTML = ''; };

function newDmModal() {
  if (!db) return toast('Not connected');
  const people = [...profiles.keys()].filter(id => id !== me);
  wantNames(people);
  openModal('New direct message', people.length
    ? `<p>Members who have opened the community:</p>${people.map(id => `<button class="contact-row" data-id="${esc(id)}">${personAvatar(id, 'md')}<div><b>${esc(nameOf(id))}${badge(id)}</b><small>${esc(profiles.get(id)?.about || '')}</small></div></button>`).join('')}`
    : '<p>No other members yet. Share the page with your community — people appear here once they open it.</p>');
  $('#modalCard .m-body').onclick = async e => {
    const b = e.target.closest('[data-id]'); if (!b) return;
    const other = b.dataset.id;
    const id = 'dm_' + [me, other].sort().join('_');
    closeModal();
    if (!rooms.has(id)) {
      if (!canWrite) return toast('Read-only access — you cannot start chats');
      try { await db.doc('rooms/' + id).set({ type: 'dm', members: [me, other].sort(), created: Date.now(), last: null }); rooms.set(id, { type: 'dm', members: [me, other], created: Date.now() }); }
      catch (err) { return toast('Could not start the chat'); }
    }
    openChat(id);
  };
}
function channelModal() {
  openModal('New channel', `
    <div class="field"><label for="chName">Channel name</label><input id="chName" maxlength="30" placeholder="e.g. general, events, help"></div>
    <div class="field"><label for="chDesc">Description</label><input id="chDesc" maxlength="100" placeholder="What is this channel for?"></div>`,
    `<button class="btn ghost" data-close>Cancel</button><button class="btn" id="chCreate">Create channel</button>`);
  $('#chName').focus();
  $('#chCreate').onclick = async () => {
    const name = $('#chName').value.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30);
    if (!name) return $('#chName').focus();
    if (rooms.has(name)) return toast('That channel already exists');
    try {
      await db.doc('rooms/' + name).set({ type: 'channel', name, desc: $('#chDesc').value.trim(), created: Date.now(), by: me, last: null });
      closeModal(); toast(`#${name} created`);
    } catch (e) { toast('Only admins can create channels'); }
  };
}
function profileModal() {
  const p = profiles.get(me) || {};
  openModal('My profile', `
    <div class="profile-card">${me ? personAvatar(me, 'lg') : ''}<div class="pc-fields"><b class="pc-name">${esc(myRealName || 'You')}</b><small>Your name comes from your Claude account${isAdmin ? ' · <b>Admin</b>' : ''}</small></div></div>
    <div class="field"><label for="pfAbout">About</label><input id="pfAbout" maxlength="80" value="${esc(p.about || '')}"></div>`,
    `<button class="btn ghost" data-close>Close</button>${canWrite && me ? '<button class="btn" id="pfSave">Save</button>' : ''}`);
  $('#pfSave')?.addEventListener('click', async () => {
    try { await db.doc('profiles/' + me).update({ about: $('#pfAbout').value.trim() }); closeModal(); toast('Profile saved'); }
    catch (e) { toast('Could not save profile'); }
  });
}

/* ---------------- admin ---------------- */
function renderAdmin() {
  if (!isAdmin) return;
  const members = [...profiles.keys()];
  const channels = [...rooms.entries()].filter(([, r]) => r.type !== 'dm');
  const dms = [...rooms.values()].filter(r => r.type === 'dm').length;
  $('#adminBody').innerHTML = `
    <div class="stat-grid">
      <div class="stat">${icon('users')}<b>${members.length}</b><small>Members</small></div>
      <div class="stat">${icon('chat')}<b>${channels.length}</b><small>Channels</small></div>
      <div class="stat">${icon('lock')}<b>${dms}</b><small>Direct chats</small></div>
    </div>
    <div class="set-group"><h4>Pinned notice</h4>
      <div class="admin-box"><textarea id="adNotice" maxlength="300" placeholder="Shown at the top of every chat">${esc(config.notice || '')}</textarea>
      <div class="row"><span>Everyone sees this</span><button class="btn sm" id="adNoticeSave">Save notice</button></div></div>
    </div>
    <div class="set-group"><h4>Channels</h4>
      ${channels.map(([id, r]) => `<div class="user-row" data-room="${esc(id)}">${roomAvatar(id, r, 'sm')}<div><b># ${esc(r.name || id)}</b><small>${esc(r.desc || '')}</small></div><button class="icon-btn danger" data-admin="delroom" title="Delete channel">${icon('trash')}</button></div>`).join('') || '<p class="muted" style="padding:6px 14px">No channels yet</p>'}
      <button class="set-row" id="adNewCh">${icon('plus')}<span>New channel</span></button>
    </div>
    <div class="set-group"><h4>Members</h4>
      ${members.map(id => `<div class="user-row" data-uid="${esc(id)}">${personAvatar(id, 'sm')}
        <div><b>${esc(nameOf(id))}${badge(id)}<span class="pill ${isBanned(id) ? 'off' : ''}">${isBanned(id) ? 'Banned' : 'Active'}</span></b><small>${esc(profiles.get(id)?.about || '')}</small></div>
        ${id === me ? '' : `<button class="icon-btn ${isVerified(id) ? 'on' : ''}" data-admin="verify" title="${isVerified(id) ? 'Remove verification' : 'Verify member'}">${icon('verified')}</button>
        <button class="icon-btn ${isBanned(id) ? 'on' : ''}" data-admin="ban" title="${isBanned(id) ? 'Allow posting' : 'Ban from posting'}">${icon('ban')}</button>`}</div>`).join('') || '<p class="muted" style="padding:6px 14px">Members appear once they open the page</p>'}
    </div>
    <div class="set-group"><h4>Access</h4>
      <p class="muted" style="padding:4px 14px 10px;line-height:1.55">Invite people from the <b>Share</b> menu on this page. Give members <b>Contributor</b> so they can post; Editors become admins. Bans hide a member's messages and composer on this page.</p>
    </div>`;
}
async function saveConfig(patch) {
  const next = { notice: config.notice || '', banned: config.banned || [], verified: config.verified || [], ...patch };
  try { await db.doc('config/app').set(next); return true; }
  catch (e) { toast('Only admins can change this'); return false; }
}

/* ---------------- dictation (voice typing) ---------------- */
let dictActive = false, dictBase = '';
function setupDictation() {
  if (!dict) return;
  dict.onPartial(({ text }) => { $('#msgInput').value = dictBase + text; autosize(); });
  dict.onFinal(({ text }) => { dictBase += text + ' '; $('#msgInput').value = dictBase; autosize(); });
  dict.onState(({ state }) => {
    dictActive = state === 'listening';
    $('#dictBtn').classList.toggle('listening', dictActive);
    $('#inputRow').classList.toggle('listening', dictActive);
    $('#msgInput').placeholder = dictActive ? 'Listening… speak now' : 'Type a message';
  });
}

/* ---------------- composer ---------------- */
function autosize() { const t = $('#msgInput'); t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 150) + 'px'; }
let emojiTab = Object.keys(EMOJI)[0];
function renderEmoji() {
  $('#emojiTabs').innerHTML = Object.keys(EMOJI).map(k => `<button data-tab="${k}" class="${k === emojiTab ? 'active' : ''}">${k}</button>`).join('');
  $('#emojiGrid').innerHTML = segment(EMOJI[emojiTab]).filter(x => x.trim()).map(e => `<button data-e="${e}">${e}</button>`).join('');
}
function toggleEmoji(force) {
  const p = $('#emojiPanel'), show = force ?? p.hidden;
  p.hidden = !show; $('#emojiBtn').classList.toggle('active', show);
  if (show) renderEmoji();
}

/* ---------------- events ---------------- */
$$('[data-view]').forEach(b => b.addEventListener('click', () => {
  const v = b.dataset.view;
  $$('.view').forEach(x => x.classList.toggle('active', x.id === 'view-' + v));
  $$('.rail-btn[data-view]').forEach(x => x.classList.toggle('active', x.dataset.view === v));
  if (v === 'admin') renderAdmin();
  if (window.innerWidth <= 860 && current) closeChat();
}));
$('#roomSearch').addEventListener('input', renderRooms);
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('[data-filter]'); if (!b) return;
  filter = b.dataset.filter;
  $$('#filters .chip').forEach(c => c.classList.toggle('active', c === b));
  renderRooms();
});
$('#roomList').addEventListener('click', e => { const li = e.target.closest('.chat-item'); if (li) openChat(li.dataset.id); });
$('#newDmBtn').addEventListener('click', newDmModal);
$('#newChannelBtn').addEventListener('click', channelModal);
$('#profileBtn').addEventListener('click', profileModal);
$('#backBtn').addEventListener('click', closeChat);
$('#chatMenuBtn').addEventListener('click', e => {
  const r = e.currentTarget.getBoundingClientRect(), room = rooms.get(current);
  const items = [{ icon: 'bell', label: 'Mark as read', fn: markRead }, { icon: 'close', label: 'Close chat', fn: closeChat }];
  if (isAdmin && room?.type !== 'dm') items.push('-', { icon: 'trash', label: 'Delete channel', danger: true, fn: () => confirmDeleteRoom(current) });
  showMenu(r.left - 170, r.bottom + 6, items);
});
function confirmDeleteRoom(id) {
  openModal('Delete channel?', `<p>#${esc(rooms.get(id)?.name || id)} will disappear for everyone.</p>`, `<button class="btn ghost" data-close>Cancel</button><button class="btn danger" id="delOk">Delete</button>`);
  $('#delOk').onclick = async () => {
    closeModal();
    try { await db.doc('rooms/' + id).delete(); toast('Channel deleted'); } catch (e) { toast('Could not delete channel'); }
  };
}

const box = $('#messages');
box.addEventListener('scroll', () => { $('#scrollDown').hidden = box.scrollHeight - box.scrollTop - box.clientHeight < 300; }, { passive: true });
$('#scrollDown').addEventListener('click', () => box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' }));
box.addEventListener('click', e => {
  const msgEl = e.target.closest('.msg');
  const more = e.target.closest('.msg-more');
  if (more) { const r = more.getBoundingClientRect(); return msgMenu(msgEl.dataset.id, r.left, r.bottom + 4); }
  const rb = e.target.closest('[data-react]');
  if (rb && canWrite && !isBanned(me)) { const m = msgs.find(v => v.id === msgEl.dataset.id); if (m) react(m, rb.dataset.react); return; }
  const q = e.target.closest('[data-jump]');
  if (q) { const t = $(`.msg[data-id="${CSS.escape(q.dataset.jump)}"]`); if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); t.classList.remove('flash'); void t.offsetWidth; t.classList.add('flash'); } }
});
box.addEventListener('contextmenu', e => {
  const msgEl = e.target.closest('.msg'); if (!msgEl || e.target.closest('a')) return;
  e.preventDefault(); msgMenu(msgEl.dataset.id, e.clientX, e.clientY);
});
box.addEventListener('dblclick', e => {
  const msgEl = e.target.closest('.msg'); if (!msgEl || !canWrite || isBanned(me)) return;
  const m = msgs.find(v => v.id === msgEl.dataset.id); if (m && !m.deleted) react(m, '❤️');
});

const input = $('#msgInput');
input.addEventListener('input', () => { autosize(); if (!dictActive) dictBase = input.value ? input.value.replace(/\s*$/, ' ') : ''; });
input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(); } });
$('#sendBtn').addEventListener('click', send);
$('#cancelReply').addEventListener('click', () => { replyTo = null; $('#replyBar').hidden = true; });
$('#dictBtn').addEventListener('click', () => {
  if (!dict) return;
  if (dictActive) { dict.stop().catch(() => {}); return; }
  dictBase = input.value ? input.value.replace(/\s*$/, ' ') : '';
  dict.start().catch(err => {
    const code = err?.code || err?.message || '';
    if (String(code).includes('not_granted')) { toast('Voice typing was not allowed'); $('#dictBtn').hidden = true; }
    else toast('Voice typing could not start');
  });
});
$('#emojiBtn').addEventListener('click', () => toggleEmoji());
$('#emojiTabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) { emojiTab = b.dataset.tab; renderEmoji(); } });
$('#emojiGrid').addEventListener('click', e => {
  const b = e.target.closest('[data-e]'); if (!b) return;
  const s = input.selectionStart ?? input.value.length;
  input.value = input.value.slice(0, s) + b.dataset.e + input.value.slice(input.selectionEnd ?? s);
  input.selectionStart = input.selectionEnd = s + b.dataset.e.length;
  dictBase = input.value; input.focus();
});

$('#adminBody').addEventListener('click', async e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.id === 'adNoticeSave') { if (await saveConfig({ notice: $('#adNotice').value.trim() })) toast('Notice saved'); return; }
  if (t.id === 'adNewCh') return channelModal();
  const act = t.dataset.admin;
  if (act === 'delroom') return confirmDeleteRoom(t.closest('[data-room]').dataset.room);
  const uid = t.closest('[data-uid]')?.dataset.uid;
  if (!uid) return;
  if (act === 'verify') {
    const v = new Set(config.verified || []); v.has(uid) ? v.delete(uid) : v.add(uid);
    if (await saveConfig({ verified: [...v] })) toast(v.has(uid) ? 'Member verified' : 'Verification removed');
  }
  if (act === 'ban') {
    const b = new Set(config.banned || []); b.has(uid) ? b.delete(uid) : b.add(uid);
    if (await saveConfig({ banned: [...b] })) toast(b.has(uid) ? 'Member banned from posting' : 'Member can post again');
  }
});

$('#modal').addEventListener('click', e => { if (e.target.id === 'modal' || e.target.closest('[data-close]')) closeModal(); });
document.addEventListener('pointerdown', e => {
  if (!e.target.closest('#ctxMenu')) $('#ctxMenu').hidden = true;
  if (!e.target.closest('#emojiPanel, #emojiBtn') && !$('#emojiPanel').hidden) toggleEmoji(false);
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (!$('#ctxMenu').hidden) { $('#ctxMenu').hidden = true; return; }
  if (!$('#modal').hidden) return closeModal();
  if (!$('#emojiPanel').hidden) return toggleEmoji(false);
  if (replyTo) { replyTo = null; $('#replyBar').hidden = true; return; }
  if (current) closeChat();
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && current) markRead(); });

boot().catch(() => gate('<b>Something went wrong</b>Reload the page to try again.'));
}
