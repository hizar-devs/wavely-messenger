'use strict';
/* =========================================================
   Wavely — Messenger
   Vanilla JS · no frameworks · data stored in localStorage
   ========================================================= */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------------- Icons ---------------- */
const ICONS = {
  logo: '<rect x="2.5" y="2.5" width="19" height="19" rx="6.5"/><path d="M6.5 13.2c1.3-3.4 2.7-3.4 4 0s2.7 3.4 4 0 2.2-2.6 3-1.4"/>',
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 1 1 21 11.5z"/>',
  status: '<circle cx="12" cy="12" r="9.2" stroke-dasharray="4.2 2.6"/><circle cx="12" cy="12" r="4.2"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  video: '<path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="3"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/>',
  more: '<circle class="f" cx="12" cy="5" r="1.6"/><circle class="f" cx="12" cy="12" r="1.6"/><circle class="f" cx="12" cy="19" r="1.6"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01" stroke-width="2.6"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4M8 22h8"/>',
  micoff: '<path d="M1 1l22 22M9 9v2a3 3 0 0 0 5.12 2.12M15 9.34V5a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 11v-1m14 0v1a7 7 0 0 1-.11 1.23M12 18v4M8 22h8"/>',
  send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/>',
  back: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  close: '<path d="M18 6L6 18M6 6l12 12"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  location: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  speaker: '<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  sun: '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>',
  star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
  reply: '<path d="M9 17l-5-5 5-5"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>',
  forward: '<path d="M15 17l5-5-5-5"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  trash: '<path d="M3 6h18M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  pin: '<path d="M12 17v5M9 10.76V4h6v6.76l2.5 3.24h-11L9 10.76zM7.5 4h9"/>',
  play: '<path class="f" d="M7 4.5v15a1 1 0 0 0 1.5.87l13-7.5a1 1 0 0 0 0-1.74l-13-7.5A1 1 0 0 0 7 4.5z"/>',
  pause: '<rect class="f" x="5.5" y="4" width="4.5" height="16" rx="1.2"/><rect class="f" x="14" y="4" width="4.5" height="16" rx="1.2"/>',
  lock: '<rect x="4" y="11" width="16" height="11" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  belloff: '<path d="M13.73 21a2 2 0 0 1-3.46 0M18.63 13A17.89 17.89 0 0 1 18 8M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14M18 8a6 6 0 0 0-9.33-5M1 1l22 22"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2a10 10 0 0 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A5.6 5.6 0 0 0 22 9.8C22 5.5 17.5 2 12 2z"/>',
  arrowin: '<path d="M17 7L7 17M17 17H7V7"/>',
  arrowout: '<path d="M7 17L17 7M7 7h10v10"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  wave: '<path d="M3 10v4M7.5 6v12M12 3v18M16.5 7v10M21 10v4"/>',
  check: '<path d="M4.5 12.5l4.5 4.5L19.5 6.5"/>',
  dcheck: '<path d="M1.5 12.5l4.5 4.5L16.5 6.5"/><path d="M11.5 15.5l1.5 1.5L23.5 6.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chevdown: '<path d="M6 9l6 6 6-6"/>',
  chevleft: '<path d="M15 18l-6-6 6-6"/>',
  chevright: '<path d="M9 18l6-6-6-6"/>',
  ban: '<circle cx="12" cy="12" r="9.5"/><path d="M5.3 5.3l13.4 13.4"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  keyboard: '<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M18 13h.01M8 16h8M10 13h4" stroke-width="2.2"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  refresh: '<path d="M23 4v6h-6"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
  type: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
  heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  check2: '<path d="M20 6L9 17l-5-5"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  verified: '<path class="f" d="M12 1.5l2.5 2 3.3-.3.9 3.1 2.9 1.6-1.1 3.1 1.1 3.1-2.9 1.6-.9 3.1-3.3-.3-2.5 2-2.5-2-3.3.3-.9-3.1L2.4 15.1l1.1-3.1-1.1-3.1 2.9-1.6.9-3.1 3.3.3z"/><path d="M8.2 12.3l2.6 2.6 5-5.2" stroke="#fff" stroke-width="2.2"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M22 7l-10 6L2 7"/>'
};
const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;
function hydrateIcons(root = document) { $$('i[data-i]', root).forEach(el => { el.outerHTML = icon(el.dataset.i); }); }

/* ---------------- Constants ---------------- */
const MIN = 6e4, HOUR = 36e5, DAY = 864e5;
const GRADS = [
  ['#ff8a5b', '#ff3d7f'], ['#8b7bff', '#4f8bff'], ['#1fd6a0', '#0a8f6c'], ['#ffc24a', '#ff7a1a'],
  ['#38bdf8', '#2563eb'], ['#f472b6', '#a855f7'], ['#84cc16', '#15803d'], ['#fb7185', '#e11d48']
];
const NAME_COLORS = ['#ff7a59', '#8b7bff', '#1fb88a', '#e5a01a', '#38a3f8', '#e45bb0', '#6aa516', '#ef4b6b'];
const ACCENTS = ['#1fd6a0', '#8b7bff', '#ff6b81', '#ffb020', '#38bdf8', '#a3e635'];
const WALLS = ['Dots', 'Grid', 'Lines', 'Aurora', 'Plain'];
const STATUS_BGS = [
  'linear-gradient(135deg,#8b7bff,#ff3d7f)', 'linear-gradient(135deg,#0ea5a4,#1fd6a0)',
  'linear-gradient(135deg,#ff8a5b,#ffc24a)', 'linear-gradient(135deg,#2563eb,#38bdf8)',
  'linear-gradient(135deg,#111827,#374151)', 'linear-gradient(135deg,#be185d,#f472b6)'
];
const LANGS = [
  ['en-US', 'English (US)'], ['en-GB', 'English (UK)'], ['ur-PK', 'اردو — Urdu'], ['hi-IN', 'हिन्दी — Hindi'],
  ['ar-SA', 'العربية — Arabic'], ['es-ES', 'Español'], ['fr-FR', 'Français'], ['de-DE', 'Deutsch'], ['tr-TR', 'Türkçe']
];
const QUICK_REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '🙏'];
const EMOJI = {
  '😀': ['Smileys', '😀😃😄😁😆😅🤣😂🙂🙃😉😊😇🥰😍🤩😘😗😚😙😋😛😜🤪😝🤑🤗🤭🤫🤔🤐🤨😐😑😶😏😒🙄😬🤥😌😔😪🤤😴😷🤒🤕🤢🤮🥵🥶🥴😵🤯🤠🥳😎🤓🧐😕😟🙁😮😯😲😳🥺😦😧😨😰😥😢😭😱😖😣😞😓😩😫🥱😤😡😠🤬😈👿💀💩🤡👻👽🤖'],
  '👋': ['Gestures', '👋🤚🖐️✋🖖👌🤌🤏✌️🤞🤟🤘🤙👈👉👆👇☝️👍👎✊👊🤛🤜👏🙌👐🤲🤝🙏✍️💅💪🦾🦵🦶👂👃🧠👀👅👄'],
  '❤️': ['Hearts & symbols', '❤️🧡💛💚💙💜🖤🤍🤎💔❣️💕💞💓💗💖💘💝💟✨⭐🌟💫🔥💥💯✅❌❗❓💤🎵🎶➕➖✔️'],
  '🐶': ['Nature', '🐶🐱🐭🐹🐰🦊🐻🐼🐨🐯🦁🐮🐷🐸🐵🙈🙉🙊🐔🐧🐦🐤🦆🦅🦉🦄🐝🦋🐌🐞🐢🐍🐙🐬🐳🦈🌸🌹🌺🌻🌼🌷🌱🌿🍀🍁🌴🌵🌈☀️🌙⛅❄️🌊'],
  '🍔': ['Food & drink', '🍏🍎🍐🍊🍋🍌🍉🍇🍓🫐🍒🍑🥭🍍🥥🥝🍅🥑🥦🌽🥕🥐🍞🧀🥚🍳🥞🍗🍖🌭🍔🍟🍕🥪🌮🌯🥗🍝🍜🍲🍛🍣🍱🥟🍦🍩🍪🎂🍰🧁🍫🍬🍭☕🍵🧃🥤'],
  '⚽': ['Activities & travel', '⚽🏀🏈⚾🎾🏐🏉🎱🏓🏸🏏🥊🎯🎮🕹️🎲🧩🎨🎬🎤🎧🎹🥁🎸🎺🏆🥇🥈🥉🏅🎟️🚗🚕🚌🏎️🚓🚑✈️🚀🛸🚁⛵🚢🏠🏡🏢🏥🏫🕌🗼🏝️🏔️'],
  '💡': ['Objects', '⌚📱💻⌨️🖥️🖨️🖱️💾📷📸📹🎥📞☎️📺📻⏰⌛💡🔦🕯️💸💵💰💳💎🔧🔨⚙️🛡️🔮💊💉🧬🎁🎈🎉🎊✉️📩📦📝📁📅📌📎✂️🔒🔑']
};

/* ---------------- Helpers ---------------- */
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
const pick = a => a[Math.floor(Math.random() * a.length)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const segment = str => (window.Intl && Intl.Segmenter) ? [...new Intl.Segmenter().segment(str)].map(s => s.segment) : Array.from(str);
const dayKey = t => new Date(t).toDateString();
const isToday = t => dayKey(t) === dayKey(Date.now());
const isYesterday = t => dayKey(t) === dayKey(Date.now() - DAY);
const fmtTime = t => new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
function fmtDur(s) {
  s = Math.max(0, Math.round(s || 0));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
}
function fmtSize(b) {
  if (!b && b !== 0) return '';
  if (b < 1024) return b + ' B';
  if (b < 1048576) return (b / 1024).toFixed(1) + ' KB';
  return (b / 1048576).toFixed(1) + ' MB';
}
function fmtDay(t) {
  if (isToday(t)) return 'Today';
  if (isYesterday(t)) return 'Yesterday';
  if (Date.now() - t < 6 * DAY) return new Date(t).toLocaleDateString([], { weekday: 'long' });
  return new Date(t).toLocaleDateString([], { day: 'numeric', month: 'long', year: 'numeric' });
}
function fmtListTime(t) {
  if (isToday(t)) return fmtTime(t);
  if (isYesterday(t)) return 'Yesterday';
  if (Date.now() - t < 6 * DAY) return new Date(t).toLocaleDateString([], { weekday: 'short' });
  return new Date(t).toLocaleDateString([], { day: '2-digit', month: '2-digit', year: '2-digit' });
}
function fmtAgo(t) {
  const d = Date.now() - t;
  if (d < MIN) return 'Just now';
  if (d < HOUR) return `${Math.floor(d / MIN)} min ago`;
  if (isToday(t)) return `Today, ${fmtTime(t)}`;
  if (isYesterday(t)) return `Yesterday, ${fmtTime(t)}`;
  return `${fmtDay(t)}, ${fmtTime(t)}`;
}
function lastSeen(t) {
  if (!t) return 'last seen recently';
  if (isToday(t)) return `last seen today at ${fmtTime(t)}`;
  if (isYesterday(t)) return `last seen yesterday at ${fmtTime(t)}`;
  return `last seen ${new Date(t).toLocaleDateString()}`;
}
function hashStr(s) { let h = 0; for (const ch of String(s)) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0; return h; }
const nameColor = n => NAME_COLORS[hashStr(n) % NAME_COLORS.length];
function initials(name) {
  const words = String(name).trim().split(/\s+/).map(w => (w.match(/[\p{L}\p{N}]/u) || [''])[0]).filter(Boolean);
  return ((words[0] || '?') + (words[1] || '')).toUpperCase();
}
function isJumbo(t) {
  if (!t || /[\p{L}\d]/u.test(t)) return false;
  if (!/^(?:\p{Extended_Pictographic}|\p{Emoji_Component}|\u200d|\ufe0f|\s)+$/u.test(t)) return false;
  return segment(t.replace(/\s/g, '')).length <= 3;
}

/* ---------------- State ---------------- */
const LS_KEY = 'wavely-state-v2';
let S;
let current = null;          // open chat id
let filter = 'all';
let replyTo = null;
let searchTerm = '';
const typing = {};           // chatId -> author name | true
const replyTimers = {};

function seed() {
  const n = Date.now();
  const contacts = [
    { id: 'c1', verified: true, name: 'Ahmed Raza', about: 'Design is intelligence made visible ✨', phone: '+92 300 1234567', online: true, color: 0 },
    { id: 'c2', name: 'Bilal Ahmed', about: 'At the gym 💪', phone: '+92 321 7654321', lastSeen: n - 25 * MIN, color: 1 },
    { id: 'c3', name: 'Design Team', group: true, members: ['Ahmed', 'Hamza', 'Omar', 'You'], about: 'Product design squad — ship fast, ship beautiful.', color: 5 },
    { id: 'c4', name: 'Hamza Malik', about: 'Coffee first ☕', phone: '+92 333 9988776', online: true, color: 3 },
    { id: 'c5', name: 'Omar Farooq', about: 'Available', phone: '+92 345 1122334', lastSeen: n - 3 * HOUR, color: 4 },
    { id: 'c6', name: 'Family ❤️', group: true, members: ['Abbu', 'Bhai Jaan', 'Chacha', 'You'], about: 'Ghar ki baatein 🏡', color: 7 },
    { id: 'c7', name: 'Usman Tariq', about: 'Busy', phone: '+92 312 5566778', lastSeen: n - DAY, color: 6 },
    { id: 'c8', name: 'Zain Ali', about: 'Hey there! I am using Wavely.', phone: '+92 301 4455667', lastSeen: n - 2 * DAY, color: 2 }
  ];
  const mk = (from, text, ago, extra = {}) => ({ id: uid(), from, type: 'text', text, time: n - ago, status: 3, ...extra });
  const chats = {
    c1: { unread: 2, pinned: true, fav: true, messages: [
      mk('c1', 'Hey! Did you see the new mockups? 🎨', 55 * MIN),
      mk('me', 'Yes! They look amazing, especially the dark mode 🔥', 52 * MIN),
      mk('c1', 'Thank you 😊 I spent the whole weekend on the colour system', 50 * MIN),
      mk('me', 'It shows. The *typography* feels really premium too', 49 * MIN),
      mk('c1', '😍', 47 * MIN),
      mk('c1', 'Can we hop on a quick call later?', 7 * MIN),
      mk('c1', 'Need your thoughts on the onboarding flow', 6 * MIN)
    ] },
    c2: { unread: 0, messages: [
      mk('me', 'Are we still on for football tomorrow?', DAY + 3 * HOUR),
      mk('c2', 'Yes bro, 7am sharp ⚽', DAY + 2.9 * HOUR),
      mk('me', 'Perfect 👍', 2 * HOUR, { reaction: '🔥' })
    ] },
    c3: { unread: 3, fav: true, messages: [
      mk('me', 'Morning team! 👋', 3 * HOUR),
      mk('c3', 'Standup moved to 11:30 ⏰', 41 * MIN, { author: 'Hamza' }),
      mk('c3', 'Noted 👍', 40 * MIN, { author: 'Omar' }),
      mk('c3', "I've uploaded the final files to the drive. Please review before EOD 🙏", 22 * MIN, { author: 'Ahmed' })
    ] },
    c4: { unread: 0, messages: [
      mk('c4', 'Coffee at 5? ☕', 2 * HOUR),
      mk('me', 'Make it 5:30 😄', 1.9 * HOUR),
      mk('c4', 'Deal!', 1.8 * HOUR)
    ] },
    c5: { unread: 0, messages: [
      mk('me', 'Sent you the invoice, check your email 📩', DAY + 5 * HOUR),
      mk('c5', 'Got it, thanks! Will process it today.', DAY + 4 * HOUR)
    ] },
    c6: { unread: 1, muted: true, messages: [
      mk('c6', 'Sab log Sunday ko ghar aa rahe ho na? 🏡', 4 * HOUR, { author: 'Abbu' }),
      mk('me', 'Ji Abbu, InshaAllah 🤍', 3.5 * HOUR),
      mk('c6', 'Khana tayar hai, jaldi aao 😄', 35 * MIN, { author: 'Bhai Jaan' })
    ] },
    c7: { unread: 0, messages: [
      mk('c7', 'Happy birthday!! 🎉🎂', 2 * DAY + HOUR),
      mk('me', 'Thank you so much Usman bhai! 🤝🔥', 2 * DAY)
    ] },
    c8: { unread: 0, messages: [
      mk('me', "Let me know when you're free", 4 * DAY)
    ] }
  };
  return {
    me: { name: 'You', about: 'Building something beautiful ✨' },
    contacts, chats,
    calls: [
      { cid: 'c1', video: true, dir: 'out', time: n - HOUR, duration: 754 },
      { cid: 'c2', video: false, dir: 'missed', time: n - DAY - 2 * HOUR, duration: 0 },
      { cid: 'c4', video: false, dir: 'in', time: n - 2 * DAY, duration: 192 },
      { cid: 'c3', video: false, dir: 'out', time: n - 3 * DAY, duration: 1320 }
    ],
    statuses: [
      { cid: 'c1', seen: 0, items: [
        { text: 'New design system dropping soon ✨', bg: STATUS_BGS[0], time: n - 2 * HOUR },
        { text: 'Weekend mode 🌿', bg: STATUS_BGS[1], time: n - HOUR }
      ] },
      { cid: 'c4', seen: 0, items: [{ text: '☕ + 💻 = ❤️', bg: STATUS_BGS[2], time: n - 3 * HOUR }] },
      { cid: 'c2', seen: 0, items: [{ text: 'Leg day. Pray for me 🦵😅', bg: STATUS_BGS[3], time: n - 5 * HOUR }] },
      { cid: 'c5', seen: 1, items: [{ text: 'Alhamdulillah for everything 🤍', bg: STATUS_BGS[4], time: n - 8 * HOUR }] }
    ],
    myStatus: [],
    recentEmoji: [],
    audit: [],
    settings: { theme: 'dark', accent: ACCENTS[0], wallpaper: 0, sounds: true, enterSend: true, desktop: false, lang: 'en-US' }
  };
}

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) { S = JSON.parse(raw); return; }
  } catch (e) { /* ignore */ }
  S = seed();
}
let saveT;
function save() {
  clearTimeout(saveT);
  saveT = setTimeout(() => {
    try { localStorage.setItem(LS_KEY, JSON.stringify(S)); }
    catch (e) { toast('Storage is full — some media may not be saved'); }
  }, 250);
}

const contact = id => S.contacts.find(c => c.id === id);
const meContact = () => ({ id: 'me', name: S.me.name, color: 2 });
const ensureChat = id => (S.chats[id] ||= { messages: [], unread: 0 });
const findMsg = (cid, id) => S.chats[cid]?.messages.find(m => m.id === id);

/* ---------------- Rendering helpers ---------------- */
function avatarHTML(c, size = '', showOnline = false) {
  const g = GRADS[(c.color ?? hashStr(c.name)) % GRADS.length];
  const inner = c.group ? icon('users') : esc(initials(c.name));
  return `<div class="avatar ${size}" style="--g1:${g[0]};--g2:${g[1]}">${inner}${showOnline && c.online && !c.group ? '<i class="dot"></i>' : ''}</div>`;
}
function ticksHTML(st) {
  const ic = st === 0 ? 'clock' : st === 1 ? 'check' : 'dcheck';
  return `<span class="ticks ${st === 3 ? 'read' : ''}">${icon(ic)}</span>`;
}
function preview(m) {
  if (m.deleted) return '🚫 This message was deleted';
  switch (m.type) {
    case 'image': return '📷 ' + (m.text || 'Photo');
    case 'audio': return `🎤 Voice message (${fmtDur(m.duration)})`;
    case 'file': return `📄 ${m.name}`;
    case 'location': return '📍 Location';
    case 'contact': return `👤 ${m.name}`;
    case 'call': return `${m.dir === 'missed' ? '❌ Missed' : '📞'} ${m.video ? 'video' : 'voice'} call`;
    default: return m.text || '';
  }
}
const senderName = m => m.from === 'me' ? 'You' : (m.author || contact(m.from)?.name || 'Unknown');

function fmtText(s) {
  let h = esc(s);
  h = h.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
  h = h.replace(/(^|\s)\*([^*\n]+)\*(?=\s|$|[.,!?])/g, '$1<b>$2</b>')
       .replace(/(^|\s)_([^_\n]+)_(?=\s|$|[.,!?])/g, '$1<i>$2</i>')
       .replace(/(^|\s)~([^~\n]+)~(?=\s|$|[.,!?])/g, '$1<s>$2</s>');
  if (searchTerm) {
    const re = new RegExp(searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    h = h.replace(/(^|>)([^<]*)/g, (_, a, txt) => a + txt.replace(re, '<mark>$&</mark>'));
  }
  return h;
}
function bars(id, n = 32) {
  let h = hashStr(id) || 1, out = '';
  for (let i = 0; i < n; i++) {
    h = (Math.imul(h, 1103515245) + 12345) >>> 0;
    const v = 18 + ((h >>> 8) % 82);
    out += `<span style="--h:${v}%;--i:${i}"></span>`;
  }
  return out;
}

/* ---------------- Chat list ---------------- */
function renderChatList() {
  const q = $('#chatSearch').value.trim().toLowerCase();
  let list = S.contacts.filter(c => S.chats[c.id] && !S.chats[c.id].hidden);
  if (filter === 'unread') list = list.filter(c => S.chats[c.id].unread > 0);
  if (filter === 'fav') list = list.filter(c => S.chats[c.id].fav);
  if (filter === 'groups') list = list.filter(c => c.group);
  if (q) list = list.filter(c => c.name.toLowerCase().includes(q) ||
    S.chats[c.id].messages.some(m => m.type === 'text' && !m.deleted && m.text.toLowerCase().includes(q)));
  const last = c => { const ms = S.chats[c.id].messages; return ms.length ? ms[ms.length - 1].time : 0; };
  list.sort((a, b) => (!!S.chats[b.id].pinned - !!S.chats[a.id].pinned) || last(b) - last(a));

  const ul = $('#chatList');
  if (!list.length) {
    ul.innerHTML = `<li class="empty">${icon(q ? 'search' : 'chat')}${q ? 'No chats or messages found' : filter === 'unread' ? "You're all caught up 🎉" : 'Nothing here yet'}</li>`;
  } else {
    ul.innerHTML = list.map(c => {
      const ch = S.chats[c.id];
      const m = ch.messages[ch.messages.length - 1];
      let pv;
      if (typing[c.id]) pv = `<span class="typing-txt">${c.group && typing[c.id] !== true ? esc(typing[c.id]) + ' is ' : ''}typing…</span>`;
      else if (!m) pv = 'Tap to start chatting';
      else {
        const prefix = m.from === 'me' && !['call', 'system'].includes(m.type) && !m.deleted
          ? ticksHTML(m.status)
          : (c.group && m.author ? `<b>${esc(m.author)}:</b>` : '');
        pv = `${prefix}<span style="overflow:hidden;text-overflow:ellipsis">${esc(preview(m))}</span>`;
      }
      return `<li class="chat-item ${c.id === current ? 'active' : ''} ${ch.unread ? 'has-unread' : ''}" data-id="${c.id}">
        ${avatarHTML(c, '', true)}
        <div class="ci-body">
          <div class="ci-top"><span class="ci-name">${esc(c.name)}${c.verified ? icon('verified', 'vbadge') : ''}</span><span class="ci-time">${m ? fmtListTime(m.time) : ''}</span></div>
          <div class="ci-bottom"><span class="ci-preview">${pv}</span>
            <span class="ci-badges">${ch.muted ? icon('belloff') : ''}${ch.pinned ? icon('pin') : ''}${ch.unread ? `<span class="badge ${ch.muted ? 'muted' : ''}">${ch.unread}</span>` : ''}<button class="ci-more" data-more="${c.id}" title="Options">${icon('chevdown')}</button></span>
          </div>
        </div></li>`;
    }).join('');
  }
  updateBadges();
}

function updateBadges() {
  const total = Object.entries(S.chats).reduce((a, [id, ch]) => a + (ch.hidden || ch.muted ? 0 : ch.unread || 0), 0);
  const b = $('#railUnread');
  b.hidden = !total; b.textContent = total > 99 ? '99+' : total;
  document.title = total ? `(${total}) Wavely` : 'Wavely — Messenger';
  $('#railStatusDot').hidden = !S.statuses.some(s => s.seen < s.items.length);
}

function chatItemMenu(id, x, y) {
  const ch = S.chats[id], c = contact(id);
  showMenu(x, y, [
    { icon: 'pin', label: ch.pinned ? 'Unpin chat' : 'Pin chat', fn: () => {
      if (!ch.pinned && Object.values(S.chats).filter(x => x.pinned).length >= 3) return toast('You can only pin up to 3 chats');
      ch.pinned = !ch.pinned; renderChatList(); save();
    } },
    { icon: 'heart', label: ch.fav ? 'Remove from favourites' : 'Add to favourites', fn: () => { ch.fav = !ch.fav; renderChatList(); renderCalls(); save(); } },
    { icon: ch.muted ? 'bell' : 'belloff', label: ch.muted ? 'Unmute notifications' : 'Mute notifications', fn: () => { ch.muted = !ch.muted; renderChatList(); if (current === id) renderInfo(); save(); } },
    { icon: 'check2', label: ch.unread ? 'Mark as read' : 'Mark as unread', fn: () => { ch.unread = ch.unread ? 0 : 1; renderChatList(); save(); } },
    '-',
    { icon: 'trash', label: 'Delete chat', danger: true, fn: () => confirmModal('Delete this chat?', `Messages with <b>${esc(c.name)}</b> will be removed from this device.`, 'Delete chat', () => deleteChat(id)) }
  ]);
}

/* ---------------- Open chat ---------------- */
function openChat(id) {
  const c = contact(id); if (!c) return;
  stopAllVoice();
  if (recog) { recog.onresult = null; recog.abort(); }
  const ch = ensureChat(id);
  ch.hidden = false;
  const unread = ch.unread || 0;
  ch.unread = 0;
  current = id;
  $('#welcome').hidden = true;
  $('#chat').hidden = false;
  $('#app').classList.add('show-chat');
  closeChatSearch(true);
  clearReply();
  toggleEmoji(false);
  updateHeader();
  updateComposer();
  renderMessages(unread);
  renderChatList();
  if ($('#app').classList.contains('info-open')) renderInfo();
  save();
  if (window.innerWidth > 860) setTimeout(() => $('#msgInput').focus(), 50);
}
function closeChat() {
  stopAllVoice();
  current = null;
  $('#app').classList.remove('show-chat', 'info-open');
  setTimeout(() => { if (!current) { $('#chat').hidden = true; $('#welcome').hidden = false; } }, window.innerWidth <= 860 ? 300 : 0);
  renderChatList();
}

function updateHeader() {
  if (!current) return;
  const c = contact(current);
  $('#chatAvatar').innerHTML = avatarHTML(c, 'md', true);
  $('#chatName').innerHTML = esc(c.name) + (c.verified ? icon('verified', 'vbadge') : '');
  const p = $('#chatStatus');
  let st, cls = '';
  if (typing[current]) { st = (c.group && typing[current] !== true ? typing[current] + ' is ' : '') + 'typing…'; cls = 'typing'; }
  else if (c.group) st = c.members.join(', ');
  else if (c.blocked) st = 'Blocked';
  else if (c.online) { st = 'online'; cls = 'online'; }
  else st = lastSeen(c.lastSeen);
  p.textContent = st;
  p.className = cls;
}
function updateComposer() {
  const c = contact(current);
  $('#blockedBar').hidden = !c?.blocked;
  $('#inputRow').hidden = !!c?.blocked;
}

/* ---------------- Messages ---------------- */
function isCont(prev, m) {
  return prev && !['system', 'call'].includes(prev.type) && !['system', 'call'].includes(m.type) &&
    prev.from === m.from && prev.author === m.author && m.time - prev.time < 5 * MIN && dayKey(prev.time) === dayKey(m.time);
}
const sepHTML = (prev, m) => (!prev || dayKey(prev.time) !== dayKey(m.time)) ? `<div class="day-sep">${fmtDay(m.time)}</div>` : '';
const typingHTML = () => `<div class="msg in typing-msg" id="typingBubble"><div class="bubble"><span class="dots"><i></i><i></i><i></i></span></div></div>`;

function quoteHTML(m) {
  if (m.quote) return `<div class="quote"><b>${esc(m.quote.name)}</b><span>${esc(m.quote.text)}</span></div>`;
  if (!m.replyTo) return '';
  const r = findMsg(current, m.replyTo);
  if (!r) return `<div class="quote"><span>Original message was removed</span></div>`;
  return `<div class="quote" data-jump="${r.id}"><b>${esc(senderName(r))}</b><span>${esc(preview(r))}</span></div>`;
}

function msgHTML(m, prev) {
  if (m.type === 'system') return `<div class="sys-msg" data-id="${m.id}">${esc(m.text)}</div>`;
  const mine = m.from === 'me';
  const c = contact(current);
  const cont = isCont(prev, m);
  let body = '', bcls = '';
  if (m.deleted) {
    body = `<span class="deleted-txt">${icon('ban')} ${mine ? 'You deleted this message' : 'This message was deleted'}</span>`;
  } else {
    switch (m.type) {
      case 'text':
        if (isJumbo(m.text)) bcls = 'jumbo';
        body = `<span class="text">${fmtText(m.text)}</span>`;
        break;
      case 'image':
        bcls = 'media';
        body = `<img class="msg-img" src="${m.src}" alt="Photo" loading="lazy">${m.text ? `<span class="text">${fmtText(m.text)}</span>` : ''}`;
        break;
      case 'audio': {
        const who = mine ? meContact() : (m.author ? { name: m.author, color: hashStr(m.author) } : c);
        body = `<div class="voice"><button class="vplay" title="Play">${icon('play')}</button><div class="v-main"><div class="vbars">${bars(m.id)}</div><div class="v-foot"><span class="vdur">${fmtDur(m.duration)}</span><button class="vspeed" title="Playback speed">${voiceRate}×</button></div></div><div class="v-av">${avatarHTML(who, 'md')}<span class="v-mic ${m.played || mine ? 'played' : ''}">${icon('mic')}</span></div></div>`;
        break;
      }
      case 'file':
        body = `<a class="file-card" ${m.src ? `href="${m.src}" download="${esc(m.name)}"` : ''}><span class="fic">${esc(m.ext)}</span><span class="fmeta"><b>${esc(m.name)}</b><small>${fmtSize(m.size)} · ${esc(m.ext)}</small></span>${m.src ? icon('download') : ''}</a>`;
        break;
      case 'location':
        body = `<a class="loc-card" href="https://www.google.com/maps?q=${m.lat},${m.lng}" target="_blank" rel="noopener"><div class="map"><span class="pin">${icon('location')}</span></div><div class="loc-meta"><b>Current location</b><small>${(+m.lat).toFixed(4)}, ${(+m.lng).toFixed(4)} · Open in Maps</small></div></a>`;
        break;
      case 'contact': {
        const cc = contact(m.cid) || { name: m.name, color: 1 };
        body = `<div class="contact-card">${avatarHTML(cc, 'md')}<div><b>${esc(m.name)}</b><small>${esc(m.phone || '')}</small></div></div><button class="btn sm ghost" data-open="${m.cid}" style="width:100%">Message</button>`;
        break;
      }
      case 'call': {
        const missed = m.dir === 'missed';
        body = `<div class="call-card ${missed ? 'missed' : ''}" data-callback="${m.video ? 1 : 0}"><span class="cc-ic">${icon(m.video ? 'video' : 'phone')}</span><span><b>${missed ? 'Missed ' : ''}${m.video ? 'Video' : 'Voice'} call</b><small>${m.duration ? fmtDur(m.duration) : missed ? 'Tap to call back' : 'No answer'}</small></span></div>`;
        break;
      }
    }
  }
  const author = (!mine && c?.group && !cont && m.author) ? `<div class="author" style="color:${nameColor(m.author)}">${esc(m.author)}</div>` : '';
  const fwd = (m.forwarded && !m.deleted ? `<div class="fwd">${icon('forward')} Forwarded</div>` : '') + (m.broadcast && !m.deleted ? `<div class="bc-tag">${icon('shield')} ADMIN ANNOUNCEMENT</div>` : '');
  const meta = `<span class="meta">${m.starred ? icon('star', 'star-ic') : ''}${fmtTime(m.time)}${mine && !m.deleted && m.type !== 'call' ? ticksHTML(m.status) : ''}</span>`;
  const more = m.deleted ? '' : `<button class="msg-more" title="Options">${icon('chevdown')}</button>`;
  return `<div class="msg ${mine ? 'out' : 'in'} ${cont ? 'cont' : ''}" data-id="${m.id}"><div class="bubble ${bcls}">${author}${fwd}${m.deleted ? '' : quoteHTML(m)}${body}${meta}${more}</div>${m.reaction ? `<button class="reaction" title="Remove reaction">${m.reaction}</button>` : ''}</div>`;
}

function renderMessages(unreadCount = 0) {
  const box = $('#messages');
  const msgs = S.chats[current].messages;
  let html = `<div class="notice">${icon('lock')}Messages and calls stay in this browser. Wavely is a front-end demo — contacts reply automatically.</div>`;
  let prev = null;
  const unreadIdx = unreadCount ? msgs.length - unreadCount : -1;
  msgs.forEach((m, i) => {
    html += sepHTML(prev, m);
    if (i === unreadIdx) html += `<div class="unread-sep" id="unreadSep">${unreadCount} unread message${unreadCount > 1 ? 's' : ''}</div>`;
    html += msgHTML(m, prev);
    prev = m;
  });
  if (typing[current]) html += typingHTML();
  box.innerHTML = html;
  const sep = $('#unreadSep');
  if (sep) box.scrollTop = sep.offsetTop - 80; else box.scrollTop = box.scrollHeight;
  updateScrollBtn();
}

function appendMsg(m) {
  const box = $('#messages');
  const msgs = S.chats[current].messages;
  const prev = msgs[msgs.length - 2];
  const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 180;
  $('#typingBubble')?.remove();
  box.insertAdjacentHTML('beforeend', sepHTML(prev, m) + msgHTML(m, prev));
  if (typing[current]) box.insertAdjacentHTML('beforeend', typingHTML());
  if (nearBottom || m.from === 'me') scrollBottom(true);
  else updateScrollBtn();
}

function rerenderMsg(m) {
  const el = $(`.msg[data-id="${m.id}"]`);
  if (!el) return;
  const msgs = S.chats[current].messages;
  const i = msgs.indexOf(m);
  el.outerHTML = msgHTML(m, msgs[i - 1]);
}
function refreshTick(m) {
  const el = $(`.msg[data-id="${m.id}"] .ticks`);
  if (el) el.outerHTML = ticksHTML(m.status);
}
function scrollBottom(smooth) {
  const box = $('#messages');
  box.scrollTo({ top: box.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
}
function updateScrollBtn() {
  const box = $('#messages');
  $('#scrollDown').hidden = box.scrollHeight - box.scrollTop - box.clientHeight < 300;
}
function jumpTo(id) {
  const el = $(`.msg[data-id="${id}"]`);
  if (!el) return toast('Message not found');
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
}

/* ---------------- Sending ---------------- */
function addMessage(cid, m) {
  const ch = ensureChat(cid);
  ch.hidden = false;
  ch.messages.push(m);
  if (cid === current) appendMsg(m);
  else if (m.from !== 'me' && m.type !== 'system') ch.unread = (ch.unread || 0) + 1;
  renderChatList();
  if (cid === current && $('#app').classList.contains('info-open') && m.type === 'image') renderInfo();
  save();
}

function send(type, data = {}, cid = current) {
  if (!cid) return;
  const m = { id: uid(), from: 'me', type, time: Date.now(), status: 0, ...data };
  if (replyTo && cid === current) { m.replyTo = replyTo; clearReply(); }
  addMessage(cid, m);
  simulateDelivery(cid, m);
  if (S.settings.sounds) beep(1200, .06, .03);
}

function sendText() {
  const input = $('#msgInput');
  const text = input.value.trim();
  if (!text) return;
  if (recog) { recog.onresult = null; recog.abort(); }
  send('text', { text });
  input.value = '';
  autosize();
  updateSendBtn();
  input.focus();
}

function setStatus(cid, m, st) {
  if (m.status >= st) return;
  m.status = st;
  if (cid === current) refreshTick(m);
  renderChatList();
  save();
}

/* ---------------- Simulated contacts ---------------- */
const REPLIES = {
  greet: ['Hey! 👋 How are you?', 'Hello hello! 😄', "Hiii! What's up?"],
  salam: ['Walaikum Assalam! 😊 Kaise ho?', 'Walaikum Salam! How are you doing?'],
  how: ["I'm doing great, thanks for asking! What about you? 😊", 'All good here, just busy with work 💼', 'Alhamdulillah, all good! 🤍'],
  thanks: ['Anytime! 😊', 'No problem at all 🙌', 'Happy to help!'],
  bye: ['Bye! Talk soon 👋', 'Take care! 🤍', 'Good night 🌙'],
  call: ["Sure, call me whenever you're free 📞", 'Give me 10 mins, then call 🙏'],
  question: ['Hmm, let me think about it 🤔', 'Yes, absolutely! 💯', "Not sure yet — let's discuss on a call?", 'I think so, yeah 👍'],
  love: ['Aww ❤️', '😍😍', 'That made my day 🥹'],
  laugh: ['😂😂😂', "Hahaha that's hilarious 🤣", 'LOL 😆'],
  generic: ['Sounds good 👍', 'Haha nice 😄', 'Okay, noted ✅', 'Interesting… tell me more!', 'Perfect 🔥', 'Got it 👌', 'Totally agree!', "Let's do it 🚀"]
};
function replyFor(m) {
  switch (m.type) {
    case 'image': return pick(['Wow, nice pic! 😍', 'Love this 🔥', 'Looking great! 📸']);
    case 'audio': return pick(['Got your voice note 🎧', 'Just listened — makes sense! 👍']);
    case 'file': return "Thanks, I'll check the document 📄";
    case 'location': return 'Got your location, on my way 🚗';
    case 'contact': return 'Thanks for sharing the contact 🙌';
  }
  const t = (m.text || '').toLowerCase();
  if (/\b(salam|assalam|aoa|asalam)/.test(t)) return pick(REPLIES.salam);
  if (/\b(hi+|hello|hey|yo)\b/.test(t)) return pick(REPLIES.greet);
  if (/how are (you|u)|kaise ho|kese ho|kya haal|what'?s up/.test(t)) return pick(REPLIES.how);
  if (/thank|thx|shukriya/.test(t)) return pick(REPLIES.thanks);
  if (/\b(bye|good ?night|gn|allah hafiz|khuda hafiz)\b/.test(t)) return pick(REPLIES.bye);
  if (/call/.test(t)) return pick(REPLIES.call);
  if (/love|❤|😍|🥰/.test(t)) return pick(REPLIES.love);
  if (/haha|lol|😂|🤣/.test(t)) return pick(REPLIES.laugh);
  if (t.includes('?')) return pick(REPLIES.question);
  return pick(REPLIES.generic);
}

function simulateDelivery(cid, m) {
  const c = contact(cid);
  setTimeout(() => setStatus(cid, m, 1), 350);
  if (!c || c.blocked) return;
  setTimeout(() => setStatus(cid, m, 2), 950);
  const prev = replyTimers[cid];
  if (prev) { clearTimeout(prev.a); clearTimeout(prev.b); }
  const author = c.group ? pick(c.members.filter(x => x !== 'You')) : null;
  const a = setTimeout(() => {
    S.chats[cid]?.messages.forEach(x => { if (x.from === 'me' && x.status < 3) { x.status = 3; if (cid === current) refreshTick(x); } });
    c.online = true;
    startTyping(cid, author || true);
  }, 1500 + Math.random() * 1200);
  const b = setTimeout(() => {
    stopTyping(cid);
    if (!S.chats[cid]) return;
    const r = { id: uid(), from: cid, type: 'text', text: replyFor(m), time: Date.now() };
    if (author) r.author = author;
    if (Math.random() < .25 && m.type === 'text') { m.reaction = pick(['❤️', '👍', '😂', '🔥']); if (cid === current) rerenderMsg(m); }
    addMessage(cid, r);
    incomingAlert(cid, r);
    setTimeout(() => {
      c.online = Math.random() < .5;
      if (!c.online) c.lastSeen = Date.now();
      if (cid === current) updateHeader();
      renderChatList(); save();
    }, 40000);
  }, 3900 + Math.random() * 2200);
  replyTimers[cid] = { a, b };
}

function startTyping(cid, who) {
  typing[cid] = who;
  if (cid === current) {
    updateHeader();
    if (!$('#typingBubble')) {
      const box = $('#messages');
      const near = box.scrollHeight - box.scrollTop - box.clientHeight < 180;
      box.insertAdjacentHTML('beforeend', typingHTML());
      if (near) scrollBottom(true);
    }
  }
  renderChatList();
}
function stopTyping(cid) {
  delete typing[cid];
  if (cid === current) { updateHeader(); $('#typingBubble')?.remove(); }
  renderChatList();
}

function incomingAlert(cid, m) {
  const ch = S.chats[cid], c = contact(cid);
  if (ch.muted) return;
  if (cid === current && !document.hidden) { if (S.settings.sounds) beep(880, .08, .03); return; }
  if (S.settings.sounds) notifySound();
  if (document.hidden && S.settings.desktop && 'Notification' in window && Notification.permission === 'granted') {
    try { new Notification(c.name, { body: (m.author ? m.author + ': ' : '') + preview(m) }); } catch (e) { /* ignore */ }
  }
  if (cid !== current) {
    const el = toast(`${avatarHTML(c, 'sm')}<div><b>${esc(c.name)}</b><small>${esc((m.author ? m.author + ': ' : '') + preview(m))}</small></div>`, { html: true, cls: 'msg', time: 4200 });
    el.onclick = () => { openChat(cid); showView('chats'); el.remove(); };
  }
}

/* ---------------- Message menu & actions ---------------- */
function msgMenu(id, x, y) {
  const m = findMsg(current, id);
  if (!m || m.type === 'system') return;
  const items = [];
  if (!m.deleted) {
    items.push({ icon: 'reply', label: 'Reply', fn: () => setReply(m) });
    if (m.type === 'text') items.push({ icon: 'copy', label: 'Copy', fn: () => { navigator.clipboard?.writeText(m.text).then(() => toast('Message copied'), () => toast('Copy failed')); } });
    items.push({ icon: 'star', label: m.starred ? 'Unstar' : 'Star', fn: () => { m.starred = !m.starred; rerenderMsg(m); renderInfo(); save(); toast(m.starred ? 'Message starred ⭐' : 'Message unstarred'); } });
    if (m.type !== 'call') items.push({ icon: 'forward', label: 'Forward', fn: () => forwardModal(m) });
    if (m.type === 'image') items.push({ icon: 'download', label: 'Save photo', fn: () => downloadURL(m.src, `wavely-${m.id}.jpg`) });
    if (m.type === 'audio' && m.src) items.push({ icon: 'download', label: 'Save voice note', fn: () => downloadURL(m.src, `voice-${m.id}.webm`) });
  }
  items.push('-');
  items.push({ icon: 'trash', label: m.from === 'me' && !m.deleted ? 'Delete for everyone' : 'Delete for me', danger: true, fn: () => deleteMsg(m) });
  showMenu(x, y, items, m.deleted ? null : r => { m.reaction = m.reaction === r ? null : r; rerenderMsg(m); save(); });
}

function deleteMsg(m) {
  const ch = S.chats[current];
  if (m.from === 'me' && !m.deleted) {
    m.deleted = true; m.reaction = null; m.starred = false;
    delete m.src;
  } else {
    ch.messages.splice(ch.messages.indexOf(m), 1);
  }
  renderMessages(); renderChatList(); renderInfo(); save();
}

function setReply(m) {
  replyTo = m.id;
  $('#replyPreview').innerHTML = `<b>${esc(senderName(m))}</b><span>${esc(preview(m))}</span>`;
  $('#replyBar').hidden = false;
  $('#msgInput').focus();
}
function clearReply() { replyTo = null; $('#replyBar').hidden = true; }

function downloadURL(url, name) {
  const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
}

/* ---------------- Context menu ---------------- */
function showMenu(x, y, items, onReact) {
  const el = $('#ctxMenu');
  el.innerHTML = (onReact ? `<div class="ctx-react">${QUICK_REACTIONS.map(e => `<button data-r="${e}">${e}</button>`).join('')}</div>` : '') +
    items.map((it, i) => it === '-' ? '<hr>' : `<button class="ctx-item ${it.danger ? 'danger' : ''}" data-k="${i}">${icon(it.icon)}<span>${it.label}</span></button>`).join('');
  el.hidden = false;
  el.style.left = '0px'; el.style.top = '0px';
  const r = el.getBoundingClientRect();
  el.style.left = Math.max(8, Math.min(x, innerWidth - r.width - 8)) + 'px';
  el.style.top = Math.max(8, Math.min(y, innerHeight - r.height - 8)) + 'px';
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    hideMenu();
    if (b.dataset.r) onReact(b.dataset.r);
    else items[b.dataset.k].fn();
  };
}
const hideMenu = () => { $('#ctxMenu').hidden = true; };

/* ---------------- Composer ---------------- */
function autosize() {
  const t = $('#msgInput');
  t.style.height = 'auto';
  t.style.height = Math.min(t.scrollHeight, 150) + 'px';
}
function updateSendBtn() {
  const has = !!$('#msgInput').value.trim();
  const b = $('#sendBtn');
  b.classList.toggle('is-send', has);
  b.title = has ? 'Send' : 'Record voice message';
}
function insertAtCursor(text) {
  const t = $('#msgInput');
  const s = t.selectionStart ?? t.value.length, e = t.selectionEnd ?? t.value.length;
  t.value = t.value.slice(0, s) + text + t.value.slice(e);
  t.selectionStart = t.selectionEnd = s + text.length;
  autosize(); updateSendBtn();
}

/* ---------------- Emoji picker ---------------- */
let emojiTab = null;
function renderEmojiTabs() {
  const keys = (S.recentEmoji.length ? ['🕘'] : []).concat(Object.keys(EMOJI));
  if (!emojiTab || !keys.includes(emojiTab)) emojiTab = keys[0];
  $('#emojiTabs').innerHTML = keys.map(k => `<button data-tab="${k}" class="${k === emojiTab ? 'active' : ''}" title="${k === '🕘' ? 'Recent' : EMOJI[k][0]}">${k}</button>`).join('');
  const [label, list] = emojiTab === '🕘' ? ['Recently used', S.recentEmoji.join('')] : EMOJI[emojiTab];
  $('#emojiGrid').innerHTML = `<div class="e-label">${label}</div>` + segment(list).filter(x => x.trim()).map(e => `<button data-e="${e}">${e}</button>`).join('');
  $('#emojiGrid').scrollTop = 0;
}
function toggleEmoji(force) {
  const p = $('#emojiPanel');
  const show = force ?? p.hidden;
  p.hidden = !show;
  $('#emojiBtn').classList.toggle('active', show);
  if (show) renderEmojiTabs();
}
function addRecentEmoji(e) {
  S.recentEmoji = [e, ...S.recentEmoji.filter(x => x !== e)].slice(0, 24);
  save();
}

/* ---------------- Voice notes (MediaRecorder) ---------------- */
const rec = { mr: null, stream: null, chunks: [], start: 0, elapsed: 0, timer: null, raf: null, ctx: null, analyser: null, cancel: false, paused: false };

async function startRecording() {
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return toast('Voice recording is not supported in this browser');
  try {
    rec.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (e) {
    return toast('Microphone permission denied 🎤');
  }
  rec.chunks = []; rec.cancel = false; rec.paused = false; rec.elapsed = 0; rec.start = Date.now();
  rec.mr = new MediaRecorder(rec.stream);
  rec.mr.ondataavailable = e => e.data.size && rec.chunks.push(e.data);
  rec.mr.onstop = finishRecording;
  rec.mr.start();
  $('#inputRow').hidden = true;
  $('#recordRow').hidden = false;
  $('#recordRow').classList.remove('paused');
  $('#recPause').innerHTML = icon('pause');
  toggleEmoji(false);
  rec.timer = setInterval(() => { $('#recTime').textContent = fmtDur(recElapsed()); }, 250);
  $('#recTime').textContent = '0:00';
  try {
    rec.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const src = rec.ctx.createMediaStreamSource(rec.stream);
    rec.analyser = rec.ctx.createAnalyser();
    rec.analyser.fftSize = 128;
    src.connect(rec.analyser);
    drawWave();
  } catch (e) { /* visualizer optional */ }
}
function recElapsed() { return (rec.elapsed + (rec.paused ? 0 : Date.now() - rec.start)) / 1000; }
function togglePauseRecording() {
  if (!rec.mr) return;
  if (rec.paused) { rec.mr.resume(); rec.start = Date.now(); rec.paused = false; $('#recPause').innerHTML = icon('pause'); }
  else { rec.mr.pause(); rec.elapsed += Date.now() - rec.start; rec.paused = true; $('#recPause').innerHTML = icon('mic'); }
  $('#recordRow').classList.toggle('paused', rec.paused);
}
function drawWave() {
  const cv = $('#recWave'), ctx = cv.getContext('2d');
  const dpr = devicePixelRatio || 1;
  cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr;
  const data = new Uint8Array(rec.analyser.frequencyBinCount);
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#1fd6a0';
  const loop = () => {
    rec.analyser.getByteFrequencyData(data);
    ctx.clearRect(0, 0, cv.width, cv.height);
    const n = 48, w = cv.width / n;
    for (let i = 0; i < n; i++) {
      const v = rec.paused ? 0.05 : (data[Math.floor(i * data.length / n / 1.4)] / 255);
      const h = Math.max(3 * dpr, v * cv.height * .95);
      ctx.fillStyle = accent;
      ctx.globalAlpha = .45 + v * .55;
      const x = i * w + w * .2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, (cv.height - h) / 2, w * .6, h, 2 * dpr); else ctx.rect(x, (cv.height - h) / 2, w * .6, h);
      ctx.fill();
    }
    rec.raf = requestAnimationFrame(loop);
  };
  loop();
}
function stopRecording(sendIt) {
  if (!rec.mr) return;
  rec.cancel = !sendIt;
  if (!rec.paused) rec.elapsed += Date.now() - rec.start;
  rec.paused = true;
  try { rec.mr.stop(); } catch (e) { /* ignore */ }
  rec.stream?.getTracks().forEach(t => t.stop());
  clearInterval(rec.timer);
  cancelAnimationFrame(rec.raf);
  rec.ctx?.close().catch(() => {});
  rec.ctx = null;
  $('#recordRow').hidden = true;
  $('#inputRow').hidden = false;
}
function finishRecording() {
  const mr = rec.mr; rec.mr = null;
  if (rec.cancel) return toast('Voice message discarded');
  const duration = rec.elapsed / 1000;
  if (duration < 0.8) return toast('Hold on — that was too short');
  const blob = new Blob(rec.chunks, { type: mr.mimeType || 'audio/webm' });
  const r = new FileReader();
  r.onload = () => send('audio', { src: r.result, duration });
  r.readAsDataURL(blob);
}

/* voice playback */
const players = {};
let playingId = null;
let voiceRate = 1;
function getPlayer(id) {
  const m = findMsg(current, id);
  if (!m?.src) { toast('Audio unavailable'); return null; }
  if (!players[id]) {
    const a = new Audio(m.src);
    a.ontimeupdate = () => updVoice(id);
    a.onended = () => { updVoice(id, true); setPlayIcon(id, false); playingId = null; };
    players[id] = a;
    if (m.from !== 'me' && !m.played) { m.played = true; $(`.msg[data-id="${id}"] .v-mic`)?.classList.add('played'); save(); }
  }
  players[id].playbackRate = voiceRate;
  return players[id];
}
function toggleVoice(id) {
  const a = getPlayer(id); if (!a) return;
  if (playingId && playingId !== id) { players[playingId]?.pause(); setPlayIcon(playingId, false); }
  if (a.paused) { a.play().catch(() => toast('Could not play audio')); setPlayIcon(id, true); playingId = id; }
  else { a.pause(); setPlayIcon(id, false); playingId = null; }
}
function voiceDur(id) {
  const a = players[id], m = findMsg(current, id);
  return (a && isFinite(a.duration) && a.duration) || m?.duration || 1;
}
function updVoice(id, reset) {
  const el = $(`.msg[data-id="${id}"] .voice`); if (!el) return;
  const a = players[id], dur = voiceDur(id);
  const p = reset ? 0 : a.currentTime / dur;
  const spans = $$('.vbars span', el);
  spans.forEach((s, i) => s.classList.toggle('on', i / spans.length < p));
  $('.vdur', el).textContent = fmtDur(reset ? dur : a.currentTime);
}
function setPlayIcon(id, playing) {
  const b = $(`.msg[data-id="${id}"] .vplay`);
  if (b) b.innerHTML = icon(playing ? 'pause' : 'play');
  $(`.msg[data-id="${id}"] .voice`)?.classList.toggle('playing', playing);
}
function stopAllVoice() {
  Object.values(players).forEach(a => a.pause());
  for (const k in players) delete players[k];
  playingId = null;
}

/* ---------------- Voice typing (Speech Recognition) ---------------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let recog = null;
function toggleVoiceTyping() {
  if (!SR) return toast('Voice typing needs Chrome or Edge 🎙️');
  if (recog) { recog.stop(); return; }
  const input = $('#msgInput');
  const base = input.value ? input.value.replace(/\s*$/, ' ') : '';
  recog = new SR();
  recog.lang = S.settings.lang;
  recog.interimResults = true;
  recog.continuous = true;
  recog.onresult = e => {
    let txt = '';
    for (let i = 0; i < e.results.length; i++) txt += e.results[i][0].transcript;
    input.value = base + txt.trimStart();
    autosize(); updateSendBtn();
  };
  recog.onerror = e => {
    const msg = { 'not-allowed': 'Microphone permission denied', 'no-speech': "Didn't catch that — try again", network: 'Voice typing needs an internet connection' }[e.error] || 'Voice typing error: ' + e.error;
    toast(msg);
  };
  recog.onend = () => {
    recog = null;
    $('#voiceTypeBtn').classList.remove('listening');
    $('#inputRow').classList.remove('listening');
    $('#msgInput').placeholder = 'Type a message';
  };
  try {
    recog.start();
    $('#voiceTypeBtn').classList.add('listening');
    $('#inputRow').classList.add('listening');
    $('#msgInput').placeholder = 'Listening… speak now';
  } catch (e) { recog = null; toast('Could not start voice typing'); }
}

/* ---------------- Attachments ---------------- */
function readImage(file) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 1280;
        let w = img.width, h = img.height;
        if (w > max || h > max) { const k = max / Math.max(w, h); w = Math.round(w * k); h = Math.round(h * k); }
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        res(c.toDataURL('image/jpeg', .85));
      };
      img.onerror = rej;
      img.src = r.result;
    };
    r.onerror = rej;
    r.readAsDataURL(file);
  });
}
async function handleFiles(files) {
  if (!current) return;
  for (const f of files) {
    if (f.type.startsWith('image/')) {
      try { send('image', { src: await readImage(f) }); } catch (e) { toast('Could not read image'); }
    } else {
      const ext = (f.name.includes('.') ? f.name.split('.').pop() : 'file').slice(0, 4).toUpperCase();
      const base = { name: f.name, size: f.size, ext };
      if (f.size < 1.5e6) {
        const r = new FileReader();
        r.onload = () => send('file', { ...base, src: r.result });
        r.readAsDataURL(f);
      } else send('file', base);
    }
  }
}
function sendLocation() {
  if (!navigator.geolocation) return toast('Location is not supported');
  toast('Getting your location…');
  navigator.geolocation.getCurrentPosition(
    p => send('location', { lat: p.coords.latitude, lng: p.coords.longitude }),
    () => toast('Location permission denied 📍'),
    { timeout: 10000 }
  );
}

let camStream = null;
async function cameraModal() {
  openModal('Take a photo', `<div class="cam-wrap"><video id="camVideo" autoplay playsinline muted></video></div>`,
    `<button class="btn ghost" data-close>Cancel</button><button class="btn" id="camShot">${icon('camera')} Capture & send</button>`);
  try {
    camStream = await navigator.mediaDevices.getUserMedia({ video: true });
    if ($('#camVideo')) $('#camVideo').srcObject = camStream; else stopCam();
  } catch (e) { closeModal(); return toast('Camera not available 📷'); }
  $('#camShot').onclick = () => {
    const v = $('#camVideo');
    if (!v.videoWidth) return;
    const c = document.createElement('canvas');
    c.width = v.videoWidth; c.height = v.videoHeight;
    const x = c.getContext('2d');
    x.translate(c.width, 0); x.scale(-1, 1); x.drawImage(v, 0, 0);
    const src = c.toDataURL('image/jpeg', .85);
    closeModal();
    send('image', { src });
  };
}
function stopCam() { camStream?.getTracks().forEach(t => t.stop()); camStream = null; }

function shareContactModal() {
  const list = S.contacts.filter(c => !c.group && c.id !== current);
  openModal('Share contact', list.map(c => `<button class="contact-row" data-id="${c.id}">${avatarHTML(c, 'md')}<div><b>${esc(c.name)}</b><small>${esc(c.phone || '')}</small></div></button>`).join(''));
  $('#modalCard .m-body').onclick = e => {
    const b = e.target.closest('[data-id]'); if (!b) return;
    const c = contact(b.dataset.id);
    closeModal();
    send('contact', { cid: c.id, name: c.name, phone: c.phone });
  };
}

/* ---------------- Chat search ---------------- */
function openChatSearch() {
  $('#chatSearchBar').hidden = false;
  $('#inChatSearch').focus();
}
function closeChatSearch(silent) {
  $('#chatSearchBar').hidden = true;
  $('#inChatSearch').value = '';
  $('#searchCount').textContent = '';
  if (searchTerm) { searchTerm = ''; if (!silent && current) renderMessages(); }
}
function runChatSearch() {
  searchTerm = $('#inChatSearch').value.trim();
  renderMessages();
  const marks = $$('#messages mark');
  $('#searchCount').textContent = searchTerm ? `${marks.length} found` : '';
  if (marks.length) marks[marks.length - 1].scrollIntoView({ block: 'center' });
}

/* ---------------- Info panel ---------------- */
function toggleInfo(show) {
  const app = $('#app');
  const on = show ?? !app.classList.contains('info-open');
  app.classList.toggle('info-open', on);
  if (on) renderInfo();
}
function renderInfo() {
  if (!current || !$('#app').classList.contains('info-open')) return;
  const c = contact(current), ch = S.chats[current];
  if (!c) return;
  $('#infoTitle').textContent = c.group ? 'Group info' : 'Contact info';
  const media = ch.messages.filter(m => m.type === 'image' && !m.deleted);
  const starred = ch.messages.filter(m => m.starred && !m.deleted);
  $('#infoBody').innerHTML = `
    <div class="info-hero">${avatarHTML(c, 'xl')}<h2>${esc(c.name)}</h2>
      <p>${c.group ? `Group · ${c.members.length} members` : esc(c.phone || '')}</p>
      <div class="info-actions">
        <button data-act="voice">${icon('phone')}<span>Audio</span></button>
        <button data-act="video">${icon('video')}<span>Video</span></button>
        <button data-act="search">${icon('search')}<span>Search</span></button>
      </div>
    </div>
    <div class="info-card"><h4>${c.group ? 'Description' : 'About'}</h4><p>${esc(c.about || '—')}</p></div>
    ${c.group ? `<div class="info-card"><h4>${c.members.length} members</h4>${c.members.map(n => `<div class="member-row">${avatarHTML({ name: n, color: hashStr(n) }, 'sm')}<span>${esc(n)}</span>${n === 'You' ? '<small>Admin</small>' : ''}</div>`).join('')}</div>` : ''}
    <div class="info-card"><h4>Media <span>${media.length}</span></h4>
      ${media.length ? `<div class="media-grid">${media.slice(-9).reverse().map(m => `<img src="${m.src}" alt="" data-lightbox>`).join('')}</div>` : '<p class="muted">No photos yet</p>'}
    </div>
    <div class="info-card"><h4>Starred messages <span>${starred.length}</span></h4>
      ${starred.length ? starred.slice(-4).map(m => `<div class="star-row" data-jump="${m.id}">⭐ ${esc(preview(m))}</div>`).join('') : '<p class="muted">Long-press or right-click a message to star it</p>'}
    </div>
    <div class="info-card list">
      <label class="set-row">${icon('belloff')}<span>Mute notifications</span><input type="checkbox" class="switch" data-act="mute" ${ch.muted ? 'checked' : ''}></label>
      <label class="set-row">${icon('heart')}<span>Favourite</span><input type="checkbox" class="switch" data-act="fav" ${ch.fav ? 'checked' : ''}></label>
      <div class="set-row">${icon('lock')}<span>Privacy<small>Messages are kept only in this browser</small></span></div>
    </div>
    <div class="info-card list">
      ${c.group ? `<button class="set-row danger" data-act="exit">${icon('logout')}<span>Exit group</span></button>`
                : `<button class="set-row danger" data-act="block">${icon('ban')}<span>${c.blocked ? 'Unblock' : 'Block'} ${esc(c.name)}</span></button>`}
      <button class="set-row danger" data-act="clear">${icon('trash')}<span>Clear chat</span></button>
      <button class="set-row danger" data-act="delete">${icon('trash')}<span>Delete chat</span></button>
    </div>`;
}
function toggleBlock(id) {
  const c = contact(id);
  c.blocked = !c.blocked;
  toast(c.blocked ? `${c.name} blocked` : `${c.name} unblocked`);
  updateComposer(); updateHeader(); renderInfo(); save();
}
function clearChat(id) {
  S.chats[id].messages = [];
  if (id === current) renderMessages();
  renderChatList(); renderInfo(); save();
  toast('Chat cleared');
}
function deleteChat(id) {
  const ch = S.chats[id];
  ch.messages = []; ch.unread = 0; ch.hidden = true; ch.pinned = false;
  if (current === id) closeChat();
  renderChatList(); save();
  toast('Chat deleted');
}

/* ---------------- Modal ---------------- */
function openModal(title, body, foot = '') {
  const mc = $('#modalCard');
  mc.innerHTML = `<div class="m-head"><h3>${title}</h3><button class="icon-btn" data-close title="Close">${icon('close')}</button></div><div class="m-body">${body}</div>${foot ? `<div class="m-foot">${foot}</div>` : ''}`;
  $('#modal').hidden = false;
  return mc;
}
function closeModal() {
  $('#modal').hidden = true;
  $('#modalCard').innerHTML = '';
  stopCam();
}
function confirmModal(title, text, okLabel, fn) {
  openModal(title, `<p>${text}</p>`, `<button class="btn ghost" data-close>Cancel</button><button class="btn danger" id="confirmOk">${okLabel}</button>`);
  $('#confirmOk').onclick = () => { closeModal(); fn(); };
}

function newChatModal() {
  openModal('New chat', `
    <label class="search-box m">${icon('search')}<input id="ncSearch" placeholder="Search name or number" autocomplete="off"></label>
    <button class="contact-row" id="ncGroup"><span class="round-ic">${icon('users')}</span><div><b>New group</b></div></button>
    <button class="contact-row" id="ncContact"><span class="round-ic">${icon('user')}</span><div><b>New contact</b></div></button>
    <div class="m-label">Contacts on Wavely</div><div id="ncList"></div>`);
  const draw = () => {
    const q = $('#ncSearch').value.trim().toLowerCase();
    const list = S.contacts.filter(c => !c.group && (c.name.toLowerCase().includes(q) || (c.phone || '').replace(/\s/g, '').includes(q.replace(/\s/g, ''))));
    $('#ncList').innerHTML = list.length ? list.map(c => `<button class="contact-row" data-id="${c.id}">${avatarHTML(c, 'md', true)}<div><b>${esc(c.name)}</b><small>${esc(c.about || '')}</small></div></button>`).join('') : '<p class="muted" style="padding:10px">No contacts found</p>';
  };
  draw();
  $('#ncSearch').oninput = draw;
  $('#ncSearch').focus();
  $('#ncList').onclick = e => { const b = e.target.closest('[data-id]'); if (b) { closeModal(); showView('chats'); openChat(b.dataset.id); } };
  $('#ncGroup').onclick = newGroupModal;
  $('#ncContact').onclick = newContactModal;
}
function newContactModal() {
  openModal('New contact', `
    <div class="field"><label>Name</label><input id="ncName" placeholder="e.g. Ali Hassan" maxlength="30"></div>
    <div class="field"><label>Phone</label><input id="ncPhone" placeholder="+92 3xx xxxxxxx" maxlength="20"></div>
    <div class="field"><label>About (optional)</label><input id="ncAbout" placeholder="Hey there!" maxlength="80"></div>`,
    `<button class="btn ghost" data-close>Cancel</button><button class="btn" id="ncSave">Save & chat</button>`);
  $('#ncName').focus();
  $('#ncSave').onclick = () => {
    const name = $('#ncName').value.trim();
    if (!name) return $('#ncName').focus();
    const c = { id: 'c' + uid(), name, phone: $('#ncPhone').value.trim(), about: $('#ncAbout').value.trim() || 'Hey there! I am using Wavely.', online: Math.random() < .5, lastSeen: Date.now() - HOUR, color: Math.floor(Math.random() * GRADS.length) };
    S.contacts.push(c);
    ensureChat(c.id);
    closeModal(); showView('chats'); openChat(c.id);
    toast(`${name} added to contacts`);
  };
}
function newGroupModal() {
  const list = S.contacts.filter(c => !c.group);
  openModal('New group', `
    <div class="field"><label>Group name</label><input id="ngName" placeholder="e.g. Weekend Trip 🏔️" maxlength="30"></div>
    <div class="m-label">Add members</div>
    ${list.map(c => `<label class="contact-row">${avatarHTML(c, 'md')}<div><b>${esc(c.name)}</b><small>${esc(c.about || '')}</small></div><input type="checkbox" value="${c.id}"></label>`).join('')}`,
    `<button class="btn ghost" data-close>Cancel</button><button class="btn" id="ngCreate">Create group</button>`);
  $('#ngName').focus();
  $('#ngCreate').onclick = () => {
    const name = $('#ngName').value.trim();
    const ids = $$('#modalCard input[type=checkbox]:checked').map(i => i.value);
    if (!name) return $('#ngName').focus();
    if (!ids.length) return toast('Pick at least one member');
    const members = ids.map(id => contact(id).name.split(' ')[0]).concat('You');
    const g = { id: 'g' + uid(), name, group: true, members, about: 'A new group on Wavely', color: Math.floor(Math.random() * GRADS.length) };
    S.contacts.push(g);
    ensureChat(g.id).messages.push({ id: uid(), from: 'me', type: 'system', text: `You created group “${name}”`, time: Date.now() });
    closeModal(); showView('chats'); openChat(g.id);
  };
}
function forwardModal(m) {
  const list = S.contacts.filter(c => !c.blocked);
  openModal('Forward message to…', list.map(c => `<button class="contact-row" data-id="${c.id}">${avatarHTML(c, 'md')}<div><b>${esc(c.name)}</b><small>${esc(c.group ? c.members.join(', ') : c.about || '')}</small></div></button>`).join(''));
  $('#modalCard .m-body').onclick = e => {
    const b = e.target.closest('[data-id]'); if (!b) return;
    const copy = { ...m };
    ['id', 'from', 'time', 'replyTo', 'reaction', 'starred', 'author', 'status', 'quote', 'deleted'].forEach(k => delete copy[k]);
    closeModal();
    const saved = replyTo; replyTo = null;
    send(copy.type, { ...copy, forwarded: true }, b.dataset.id);
    replyTo = saved;
    toast(`Forwarded to ${contact(b.dataset.id).name}`);
  };
}
function starredModal() {
  const rows = [];
  for (const c of S.contacts) for (const m of (S.chats[c.id]?.messages || [])) if (m.starred && !m.deleted) rows.push({ c, m });
  rows.sort((a, b) => b.m.time - a.m.time);
  openModal('Starred messages', rows.length ? rows.map(({ c, m }) => `<button class="contact-row" data-cid="${c.id}" data-mid="${m.id}">${avatarHTML(c, 'md')}<div><b>${esc(senderName(m))} ${m.from === 'me' ? '→ ' + esc(c.name) : ''}</b><small>${esc(preview(m))}</small></div><small>${fmtListTime(m.time)}</small></button>`).join('')
    : `<p style="text-align:center;padding:30px 10px">${icon('star')}<br><br>No starred messages yet.<br>Right-click a message and choose <b>Star</b>.</p>`);
  $('#modalCard .m-body').onclick = e => {
    const b = e.target.closest('[data-cid]'); if (!b) return;
    closeModal(); showView('chats'); openChat(b.dataset.cid);
    setTimeout(() => jumpTo(b.dataset.mid), 100);
  };
}

/* ---------------- Sounds (Web Audio) ---------------- */
let actx = null, toneTimer = null;
function ac() {
  actx ||= new (window.AudioContext || window.webkitAudioContext)();
  if (actx.state === 'suspended') actx.resume();
  return actx;
}
function beep(freq, dur, vol = .06, when = 0, type = 'sine') {
  try {
    const a = ac(), t = a.currentTime + when;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + .015);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(a.destination);
    o.start(t); o.stop(t + dur + .05);
  } catch (e) { /* audio blocked */ }
}
function notifySound() { beep(988, .12, .05); beep(1318, .18, .05, .1); }
function playTone(kind) {
  stopTone();
  const pattern = kind === 'ring'
    ? () => { [0, .18, .36].forEach((d, i) => beep([1047, 1319, 1568][i], .16, .06, d)); [0, .18, .36].forEach((d, i) => beep([1047, 1319, 1568][i], .16, .06, d + .7)); }
    : () => { beep(425, 1.1, .035); };
  pattern();
  toneTimer = setInterval(pattern, kind === 'ring' ? 2400 : 3200);
}
function stopTone() { clearInterval(toneTimer); toneTimer = null; }

/* ---------------- Calls ---------------- */
let call = null, callHideT = null;
function startCall(cid, video, incoming = false) {
  if (call) return toast("You're already on a call");
  const c = contact(cid); if (!c) return;
  if (c.blocked) return toast(`Unblock ${c.name} to call`);
  clearTimeout(callHideT);
  hideMenu();
  call = { cid, video, incoming, connected: false, start: 0, timers: [], stream: null, muted: false, camOff: false };
  const ov = $('#callOverlay');
  ov.className = 'call-overlay' + (video ? ' is-video' : '');
  ov.hidden = false;
  $('#callAvatar').innerHTML = avatarHTML(c, 'xl');
  $('#callName').textContent = c.name;
  $('#callKind').textContent = (video ? 'video' : 'voice') + ' call';
  $('#callControls').hidden = incoming;
  $('#incomingControls').hidden = !incoming;
  ['cSpeaker', 'cMute', 'cCam'].forEach(id => $('#' + id).classList.remove('active'));
  if (incoming) {
    $('#callState').textContent = `Incoming ${video ? 'video' : 'voice'} call…`;
    playTone('ring');
    call.timers.push(setTimeout(() => endCall(), 25000));
  } else {
    $('#callState').textContent = c.group ? 'Calling group…' : 'Calling…';
    acquireMedia();
    playTone('back');
    call.timers.push(setTimeout(() => { if (call && !call.connected) $('#callState').textContent = 'Ringing…'; }, 1800));
    call.timers.push(setTimeout(connectCall, 4200 + Math.random() * 2500));
  }
}
async function acquireMedia(wantVideo) {
  const cur = call;
  if (!cur || !navigator.mediaDevices?.getUserMedia) return;
  const v = wantVideo ?? cur.video;
  try {
    const s = await navigator.mediaDevices.getUserMedia({ audio: !cur.stream, video: v });
    if (call !== cur) { s.getTracks().forEach(t => t.stop()); return; }
    if (cur.stream) s.getTracks().forEach(t => cur.stream.addTrack(t)); else cur.stream = s;
    cur.stream.getAudioTracks().forEach(t => { t.enabled = !cur.muted; });
    if (!cur.levelOn && cur.stream.getAudioTracks().length) { cur.levelOn = true; micLevel(cur); }
    if (v) {
      $('#localVideo').srcObject = cur.stream;
      $('#callOverlay').classList.add('has-video');
    }
  } catch (e) {
    if (call === cur) toast(v ? 'Camera / mic blocked — call continues without them' : 'Microphone blocked — call continues');
  }
}
function micLevel(cur) {
  try {
    const a = ac(), src = a.createMediaStreamSource(cur.stream), an = a.createAnalyser();
    an.fftSize = 256; src.connect(an);
    const d = new Uint8Array(an.frequencyBinCount), ov = $('#callOverlay');
    const loop = () => {
      if (call !== cur) { ov.style.setProperty('--me', 0); try { src.disconnect(); } catch (e) {} return; }
      an.getByteFrequencyData(d);
      let sum = 0; for (const v of d) sum += v;
      const lvl = cur.muted ? 0 : Math.min(1, sum / d.length / 55);
      ov.style.setProperty('--me', lvl.toFixed(2));
      requestAnimationFrame(loop);
    };
    loop();
  } catch (e) { /* level meter optional */ }
}
function connectCall() {
  if (!call) return;
  stopTone();
  call.connected = true;
  call.start = Date.now();
  $('#callOverlay').classList.add('connected');
  $('#callControls').hidden = false;
  $('#incomingControls').hidden = true;
  beep(660, .12, .05); beep(880, .14, .05, .12);
  const tick = () => { if (call) $('#callState').textContent = fmtDur((Date.now() - call.start) / 1000); };
  tick();
  call.timers.push(setInterval(tick, 1000));
  call.timers.push(setInterval(() => { $('#callOverlay').classList.toggle('talking', Math.random() < .55); }, 1300));
}
function acceptCall() {
  if (!call) return;
  stopTone();
  call.timers.forEach(t => clearTimeout(t));
  call.timers = [];
  acquireMedia();
  connectCall();
}
function endCall() {
  if (!call) return;
  const cl = call; call = null;
  stopTone();
  cl.timers.forEach(t => { clearTimeout(t); clearInterval(t); });
  cl.stream?.getTracks().forEach(t => t.stop());
  $('#localVideo').srcObject = null;
  const dur = cl.connected ? Math.round((Date.now() - cl.start) / 1000) : 0;
  const dir = cl.incoming ? (cl.connected ? 'in' : 'missed') : 'out';
  $('#callState').textContent = dir === 'missed' ? 'Missed call' : cl.connected ? `Call ended · ${fmtDur(dur)}` : 'No answer';
  beep(520, .25, .05);
  const ov = $('#callOverlay');
  ov.classList.add('ending');
  callHideT = setTimeout(() => { ov.hidden = true; ov.classList.remove('ending'); }, 750);
  S.calls.unshift({ cid: cl.cid, video: cl.video, dir, time: Date.now(), duration: dur });
  S.calls = S.calls.slice(0, 60);
  addMessage(cl.cid, { id: uid(), from: cl.incoming ? cl.cid : 'me', type: 'call', video: cl.video, dir, duration: dur, time: Date.now(), status: 3 });
  renderCalls(); save();
}
function toggleMute() {
  if (!call) return;
  call.muted = !call.muted;
  call.stream?.getAudioTracks().forEach(t => { t.enabled = !call.muted; });
  $('#cMute').classList.toggle('active', call.muted);
  toast(call.muted ? 'Microphone muted' : 'Microphone on');
}
function toggleCam() {
  if (!call) return;
  const hasVideo = call.stream?.getVideoTracks().length;
  if (!hasVideo) {
    call.video = true;
    $('#callOverlay').classList.add('is-video');
    $('#callKind').textContent = 'video call';
    acquireMedia(true);
    return;
  }
  call.camOff = !call.camOff;
  call.stream.getVideoTracks().forEach(t => { t.enabled = !call.camOff; });
  $('#callOverlay').classList.toggle('cam-off', call.camOff);
  $('#cCam').classList.toggle('active', call.camOff);
}
function simulateIncoming() {
  const list = S.contacts.filter(c => !c.group && !c.blocked);
  const c = pick(list);
  toast(`${c.name} will call you in 2 seconds…`);
  setTimeout(() => startCall(c.id, Math.random() < .5, true), 2000);
}

/* ---------------- Calls view ---------------- */
function renderCalls() {
  const q = ($('#callSearch')?.value || '').trim().toLowerCase();
  const favs = S.contacts.filter(c => S.chats[c.id]?.fav || c.online).slice(0, 8);
  $('#quickCalls').innerHTML = favs.map(c => `<button data-quick="${c.id}" title="Call ${esc(c.name)}">${avatarHTML(c, 'md', true)}<span>${esc(c.name.split(' ')[0])}</span></button>`).join('');
  const rows = S.calls.map((cl, i) => ({ cl, i, c: contact(cl.cid) })).filter(r => r.c && r.c.name.toLowerCase().includes(q));
  $('#callList').innerHTML = rows.length ? rows.map(({ cl, i, c }) => {
    const missed = cl.dir === 'missed';
    return `<li class="call-item" data-idx="${i}" data-cid="${c.id}">${avatarHTML(c)}
      <div class="ci-body"><div class="ci-name ${missed ? 'missed' : ''}">${esc(c.name)}</div>
      <div class="ci-sub">${icon(cl.dir === 'out' ? 'arrowout' : 'arrowin', missed ? 'red' : 'green')} ${missed ? 'Missed · ' : cl.dir === 'in' ? 'Incoming · ' : 'Outgoing · '}${fmtListTime(cl.time)}${cl.duration ? ' · ' + fmtDur(cl.duration) : ''}</div></div>
      <button class="icon-btn" data-call="${c.id}" data-video="${cl.video ? 1 : 0}" title="Call back">${icon(cl.video ? 'video' : 'phone')}</button></li>`;
  }).join('') : `<li class="empty">${icon('phone')}No calls yet</li>`;
}
function newCallModal() {
  const list = S.contacts.filter(c => !c.blocked);
  openModal('New call', list.map(c => `<div class="contact-row">${avatarHTML(c, 'md', true)}<div><b>${esc(c.name)}</b><small>${esc(c.group ? c.members.join(', ') : c.about || '')}</small></div>
    <button class="icon-btn" data-call="${c.id}" data-video="0" title="Voice call">${icon('phone')}</button>
    <button class="icon-btn" data-call="${c.id}" data-video="1" title="Video call">${icon('video')}</button></div>`).join(''));
  $('#modalCard .m-body').onclick = e => {
    const b = e.target.closest('[data-call]'); if (!b) return;
    closeModal(); startCall(b.dataset.call, b.dataset.video === '1');
  };
}

/* ---------------- Status ---------------- */
const myStatuses = () => (S.myStatus = S.myStatus.filter(s => Date.now() - s.time < DAY));
function ringStyle(n, seen) {
  if (!n) return '';
  const seg = 360 / n, gap = n > 1 ? 6 : 0, parts = [];
  for (let i = 0; i < n; i++) {
    const col = i < seen ? 'var(--ring-seen)' : 'var(--accent)';
    const a = i * seg, b = (i + 1) * seg - gap;
    parts.push(`${col} ${a}deg ${b}deg`);
    if (gap) parts.push(`transparent ${b}deg ${(i + 1) * seg}deg`);
  }
  return `background:conic-gradient(${parts.join(',')})`;
}
function renderStatus() {
  const mine = myStatuses();
  const recent = S.statuses.filter(s => s.seen < s.items.length && contact(s.cid));
  const viewed = S.statuses.filter(s => s.seen >= s.items.length && contact(s.cid));
  const row = s => {
    const c = contact(s.cid), last = s.items[s.items.length - 1];
    return `<div class="st-item" data-owner="${s.cid}"><div class="st-ring" style="${ringStyle(s.items.length, s.seen)}">${avatarHTML(c)}</div><div><b>${esc(c.name)}</b><small>${fmtAgo(last.time)}</small></div></div>`;
  };
  $('#statusList').innerHTML = `
    <div class="st-item" data-owner="me">
      <div class="st-ring ${mine.length ? '' : 'none'}" style="${ringStyle(mine.length, 0)}">${avatarHTML(meContact())}${mine.length ? '' : `<span class="st-add">${icon('plus')}</span>`}</div>
      <div><b>My status</b><small>${mine.length ? fmtAgo(mine[mine.length - 1].time) + ' · tap to view' : 'Tap to add a status update'}</small></div>
    </div>
    ${recent.length ? `<div class="section-label">Recent updates</div>${recent.map(row).join('')}` : ''}
    ${viewed.length ? `<div class="section-label">Viewed updates</div>${viewed.map(row).join('')}` : ''}
    ${!recent.length && !viewed.length ? `<p class="empty">No updates from your contacts</p>` : ''}`;
  updateBadges();
}

let sv = null;
function openStatus(owner) {
  let queue;
  if (owner === 'me') {
    if (!myStatuses().length) return addStatusModal();
    queue = ['me'];
  } else {
    const order = S.statuses.filter(s => contact(s.cid)).sort((a, b) => (a.seen >= a.items.length) - (b.seen >= b.items.length)).map(s => s.cid);
    queue = order.slice(order.indexOf(owner));
  }
  const so = S.statuses.find(s => s.cid === owner);
  const first = owner === 'me' || !so || so.seen >= so.items.length ? 0 : so.seen;
  sv = { queue, oi: 0, ii: first, elapsed: 0, last: 0, paused: false, raf: 0 };
  $('#statusViewer').hidden = false;
  renderSV();
  sv.raf = requestAnimationFrame(svTick);
}
function svItems(owner) { return owner === 'me' ? myStatuses() : (S.statuses.find(s => s.cid === owner)?.items || []); }
function renderSV() {
  const owner = sv.queue[sv.oi], items = svItems(owner), it = items[sv.ii];
  if (!it) return closeStatus();
  const c = owner === 'me' ? meContact() : contact(owner);
  $('#svStage').style.background = it.bg;
  $('#svBars').innerHTML = items.map((_, i) => `<div class="sv-bar"><i style="width:${i < sv.ii ? 100 : 0}%"></i></div>`).join('');
  $('#svHead').innerHTML = `${avatarHTML(c, 'sm')}<div><b>${owner === 'me' ? 'My status' : esc(c.name)}</b><small>${fmtAgo(it.time)}</small></div>`;
  $('#svContent').textContent = it.text;
  $('#svReply').hidden = owner === 'me';
  $('#svStage').querySelector('.sv-views')?.remove();
  if (owner === 'me') $('#svStage').insertAdjacentHTML('beforeend', `<div class="sv-views">${icon('eye')} ${it.views || 0} views</div>`);
  else {
    const s = S.statuses.find(x => x.cid === owner);
    s.seen = Math.max(s.seen, sv.ii + 1);
    save();
  }
  sv.elapsed = 0;
}
function svTick(ts) {
  if (!sv) return;
  if (!sv.paused && sv.last) sv.elapsed += ts - sv.last;
  sv.last = ts;
  const p = Math.min(1, sv.elapsed / 5500);
  const bar = $$('#svBars .sv-bar i')[sv.ii];
  if (bar) bar.style.width = p * 100 + '%';
  if (p >= 1) svNext();
  if (sv) sv.raf = requestAnimationFrame(svTick);
}
function svNext() {
  const items = svItems(sv.queue[sv.oi]);
  if (sv.ii < items.length - 1) sv.ii++;
  else if (sv.oi < sv.queue.length - 1) { sv.oi++; sv.ii = 0; }
  else return closeStatus();
  renderSV();
}
function svPrev() {
  if (sv.ii > 0) sv.ii--;
  else if (sv.oi > 0) { sv.oi--; sv.ii = 0; }
  renderSV();
}
function closeStatus() {
  if (!sv) return;
  cancelAnimationFrame(sv.raf);
  sv = null;
  $('#statusViewer').hidden = true;
  $('#svInput').value = '';
  renderStatus();
  save();
}
function addStatusModal() {
  let bgi = Math.floor(Math.random() * STATUS_BGS.length);
  openModal('New text status', `
    <div class="status-compose" id="stCompose" style="background:${STATUS_BGS[bgi]}"><textarea id="stText" rows="4" maxlength="160" placeholder="Type a status"></textarea></div>
    <div class="chip-row">${STATUS_BGS.map((b, i) => `<button class="sw ${i === bgi ? 'active' : ''}" data-bg="${i}" style="background:${b}"></button>`).join('')}</div>`,
    `<button class="btn ghost" data-close>Cancel</button><button class="btn" id="stPost">${icon('send')} Post status</button>`);
  $('#stText').focus();
  $('.chip-row').onclick = e => {
    const b = e.target.closest('[data-bg]'); if (!b) return;
    bgi = +b.dataset.bg;
    $('#stCompose').style.background = STATUS_BGS[bgi];
    $$('.chip-row .sw').forEach(x => x.classList.toggle('active', x === b));
  };
  $('#stPost').onclick = () => {
    const text = $('#stText').value.trim();
    if (!text) return $('#stText').focus();
    S.myStatus.push({ text, bg: STATUS_BGS[bgi], time: Date.now(), views: 0 });
    const st = S.myStatus[S.myStatus.length - 1];
    setTimeout(() => { st.views = 1 + Math.floor(Math.random() * 6); save(); }, 6000);
    closeModal(); renderStatus(); save();
    toast('Status posted ✨');
  };
}

/* ---------------- Settings ---------------- */
function applyTheme() {
  const s = S.settings, root = document.documentElement;
  root.dataset.theme = s.theme;
  root.style.setProperty('--accent', s.accent);
  $('#themeToggle').innerHTML = icon(s.theme === 'dark' ? 'sun' : 'moon');
  $('#chat').className = 'chat wall-' + s.wallpaper;
  $('meta[name=theme-color]').content = s.theme === 'dark' ? '#0b1413' : '#fbfaf6';
}
function renderSettings() {
  const s = S.settings;
  $('#settingsBody').innerHTML = `
    <div class="profile-card">
      ${avatarHTML(meContact(), 'lg')}
      <div class="pc-fields">
        <input class="pc-name" id="meName" value="${esc(S.me.name)}" maxlength="25" aria-label="Your name">
        <input class="pc-about" id="meAbout" value="${esc(S.me.about)}" maxlength="80" aria-label="About">
        <small>Click your name or about to edit</small>
      </div>
    </div>
    <div class="set-group"><h4>Appearance</h4>
      <label class="set-row">${icon('moon')}<span>Dark mode<small>Easy on the eyes at night</small></span><input type="checkbox" class="switch" data-set="dark" ${s.theme === 'dark' ? 'checked' : ''}></label>
      <div class="set-row col">${icon('palette')}<span>Accent colour</span><div class="swatches">${ACCENTS.map(a => `<button class="sw ${a === s.accent ? 'active' : ''}" data-accent="${a}" style="background:${a}" title="${a}"></button>`).join('')}</div></div>
      <div class="set-row col">${icon('image')}<span>Chat wallpaper</span><div class="swatches">${WALLS.map((w, i) => `<button class="sw wall wall-${i} ${i === s.wallpaper ? 'active' : ''}" data-wall="${i}" title="${w}"></button>`).join('')}</div></div>
    </div>
    <div class="set-group"><h4>Chats & notifications</h4>
      <label class="set-row">${icon('keyboard')}<span>Enter is send<small>Shift + Enter adds a new line</small></span><input type="checkbox" class="switch" data-set="enterSend" ${s.enterSend ? 'checked' : ''}></label>
      <label class="set-row">${icon('bell')}<span>Sounds<small>Message and call tones</small></span><input type="checkbox" class="switch" data-set="sounds" ${s.sounds ? 'checked' : ''}></label>
      <label class="set-row">${icon('mail')}<span>Desktop notifications<small>When this tab is in the background</small></span><input type="checkbox" class="switch" data-set="desktop" ${s.desktop ? 'checked' : ''}></label>
      <button class="set-row" id="openStarred">${icon('star')}<span>Starred messages</span></button>
    </div>
    <div class="set-group"><h4>Voice typing</h4>
      <label class="set-row">${icon('globe')}<span>Language<small>Used by the voice typing button</small></span><select id="langSel">${LANGS.map(([v, l]) => `<option value="${v}" ${v === s.lang ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
    </div>
    <div class="set-group"><h4>Keyboard shortcuts</h4>
      <div class="kbd-list">
        <div><kbd>Ctrl</kbd><kbd>K</kbd><span>Search chats</span></div>
        <div><kbd>Alt</kbd><kbd>N</kbd><span>New chat</span></div>
        <div><kbd>Alt</kbd><kbd>↑</kbd><kbd>↓</kbd><span>Previous / next chat</span></div>
        <div><kbd>Esc</kbd><span>Close panel or chat</span></div>
        <div><kbd>Shift</kbd><kbd>Enter</kbd><span>New line</span></div>
      </div>
    </div>
    <div class="set-group"><h4>Data</h4>
      <button class="set-row danger" id="resetData">${icon('refresh')}<span>Reset demo data<small>Restore the sample chats and settings</small></span></button>
    </div>
    <p class="foot-note">Wavely 1.0 · HTML · CSS · JavaScript</p>`;
  $('#railAvatar').innerHTML = avatarHTML(meContact(), 'sm');
}

/* ---------------- Views ---------------- */
function showView(v) {
  $$('.view').forEach(x => x.classList.toggle('active', x.id === 'view-' + v));
  $$('.rail-btn[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === v));
  if (v === 'status') renderStatus();
  if (v === 'calls') renderCalls();
  if (v === 'settings') renderSettings();
  if (v === 'admin') renderAdmin();
  if (window.innerWidth <= 860 && current) closeChat();
}

/* ---------------- Toasts / lightbox ---------------- */
function toast(content, opts = {}) {
  const el = document.createElement('div');
  el.className = 'toast ' + (opts.cls || '');
  if (opts.html) el.innerHTML = content; else el.textContent = content;
  const box = $('#toasts');
  box.appendChild(el);
  while (box.children.length > 3) box.firstChild.remove();
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, opts.time || 2600);
  return el;
}
function openLightbox(src) { $('#lightboxImg').src = src; $('#lightbox').hidden = false; }
function closeLightbox() { $('#lightbox').hidden = true; $('#lightboxImg').src = ''; }

/* ---------------- Events ---------------- */
function bindEvents() {
  /* rail */
  $$('[data-view]').forEach(b => b.addEventListener('click', () => showView(b.dataset.view)));
  $('#themeToggle').onclick = () => {
    S.settings.theme = S.settings.theme === 'dark' ? 'light' : 'dark';
    applyTheme(); renderSettings(); save();
  };

  /* chat list */
  $('#chatSearch').addEventListener('input', renderChatList);
  $('#chatFilters').onclick = e => {
    const b = e.target.closest('[data-filter]'); if (!b) return;
    filter = b.dataset.filter;
    $$('#chatFilters .chip').forEach(c => c.classList.toggle('active', c === b));
    renderChatList();
  };
  $('#chatList').addEventListener('click', e => {
    const more = e.target.closest('[data-more]');
    if (more) { e.stopPropagation(); const r = more.getBoundingClientRect(); return chatItemMenu(more.dataset.more, r.left, r.bottom + 4); }
    const li = e.target.closest('.chat-item');
    if (li) openChat(li.dataset.id);
  });
  $('#chatList').addEventListener('contextmenu', e => {
    const li = e.target.closest('.chat-item'); if (!li) return;
    e.preventDefault(); chatItemMenu(li.dataset.id, e.clientX, e.clientY);
  });
  $('#newChatBtn').onclick = newChatModal;
  $('#chatsMenuBtn').onclick = e => {
    const r = e.currentTarget.getBoundingClientRect();
    showMenu(r.left - 150, r.bottom + 6, [
      { icon: 'users', label: 'New group', fn: newGroupModal },
      { icon: 'user', label: 'New contact', fn: newContactModal },
      { icon: 'star', label: 'Starred messages', fn: starredModal },
      { icon: 'check2', label: 'Mark all as read', fn: () => { Object.values(S.chats).forEach(c => { c.unread = 0; }); renderChatList(); save(); toast('All chats marked as read'); } },
      '-',
      { icon: 'settings', label: 'Settings', fn: () => showView('settings') }
    ]);
  };

  /* chat header */
  $('#backBtn').onclick = closeChat;
  $('#chatMeta').onclick = () => toggleInfo();
  $('#chatAvatar').onclick = () => toggleInfo(true);
  $('#voiceCallBtn').onclick = () => startCall(current, false);
  $('#videoCallBtn').onclick = () => startCall(current, true);
  $('#searchInChatBtn').onclick = openChatSearch;
  $('#closeSearch').onclick = () => closeChatSearch();
  let st;
  $('#inChatSearch').oninput = () => { clearTimeout(st); st = setTimeout(runChatSearch, 180); };
  $('#chatMenuBtn').onclick = e => {
    const r = e.currentTarget.getBoundingClientRect();
    const ch = S.chats[current], c = contact(current);
    showMenu(r.left - 170, r.bottom + 6, [
      { icon: 'user', label: c.group ? 'Group info' : 'Contact info', fn: () => toggleInfo(true) },
      { icon: 'search', label: 'Search', fn: openChatSearch },
      { icon: ch.muted ? 'bell' : 'belloff', label: ch.muted ? 'Unmute notifications' : 'Mute notifications', fn: () => { ch.muted = !ch.muted; renderChatList(); renderInfo(); save(); toast(ch.muted ? 'Chat muted 🔕' : 'Chat unmuted 🔔'); } },
      { icon: 'image', label: 'Wallpaper', fn: () => showView('settings') },
      ...(c.group ? [] : [{ icon: 'ban', label: c.blocked ? 'Unblock' : 'Block', fn: () => toggleBlock(current) }]),
      '-',
      { icon: 'trash', label: 'Clear chat', danger: true, fn: () => confirmModal('Clear this chat?', 'All messages in this chat will be removed from this device.', 'Clear chat', () => clearChat(current)) },
      { icon: 'close', label: 'Close chat', fn: closeChat }
    ]);
  };

  /* messages */
  const box = $('#messages');
  box.addEventListener('scroll', updateScrollBtn, { passive: true });
  $('#scrollDown').onclick = () => scrollBottom(true);
  box.addEventListener('click', e => {
    const t = e.target;
    const msgEl = t.closest('.msg');
    const id = msgEl?.dataset.id;
    if (t.closest('.vplay')) return toggleVoice(id);
    if (t.closest('.vspeed')) {
      voiceRate = voiceRate === 1 ? 1.5 : voiceRate === 1.5 ? 2 : 1;
      Object.values(players).forEach(a => { a.playbackRate = voiceRate; });
      $$('.vspeed').forEach(b => { b.textContent = voiceRate + '×'; });
      return;
    }
    const vb = t.closest('.vbars');
    if (vb) {
      const a = getPlayer(id); if (!a) return;
      const r = vb.getBoundingClientRect();
      const pct = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      a.currentTime = pct * voiceDur(id);
      updVoice(id);
      return;
    }
    if (t.closest('.msg-img')) return openLightbox(t.closest('.msg-img').src);
    if (t.closest('.msg-more')) { const r = t.closest('.msg-more').getBoundingClientRect(); return msgMenu(id, r.left, r.bottom + 4); }
    const q = t.closest('[data-jump]'); if (q) return jumpTo(q.dataset.jump);
    const cb = t.closest('[data-callback]'); if (cb) return startCall(current, cb.dataset.callback === '1');
    const op = t.closest('[data-open]'); if (op) { if (contact(op.dataset.open)) openChat(op.dataset.open); return; }
    if (t.closest('.reaction')) { const m = findMsg(current, id); if (m) { m.reaction = null; rerenderMsg(m); save(); } }
  });
  box.addEventListener('contextmenu', e => {
    const msgEl = e.target.closest('.msg'); if (!msgEl || msgEl.id === 'typingBubble') return;
    if (e.target.closest('a')) return;
    e.preventDefault(); msgMenu(msgEl.dataset.id, e.clientX, e.clientY);
  });
  box.addEventListener('dblclick', e => {
    const msgEl = e.target.closest('.msg'); if (!msgEl || msgEl.id === 'typingBubble') return;
    const m = findMsg(current, msgEl.dataset.id);
    if (!m || m.deleted || m.type === 'system') return;
    m.reaction = m.reaction === '❤️' ? null : '❤️';
    window.getSelection()?.removeAllRanges();
    rerenderMsg(m); save();
  });
  /* long-press for touch */
  let lpT;
  box.addEventListener('touchstart', e => {
    const msgEl = e.target.closest('.msg'); if (!msgEl) return;
    const tt = e.touches[0];
    lpT = setTimeout(() => { navigator.vibrate?.(20); msgMenu(msgEl.dataset.id, tt.clientX, tt.clientY); }, 520);
  }, { passive: true });
  ['touchend', 'touchmove', 'touchcancel'].forEach(ev => box.addEventListener(ev, () => clearTimeout(lpT), { passive: true }));

  /* composer */
  const input = $('#msgInput');
  input.addEventListener('input', () => { autosize(); updateSendBtn(); });
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey && S.settings.enterSend && !e.isComposing) { e.preventDefault(); sendText(); }
    if (e.key === 'ArrowUp' && !input.value) {
      const mine = [...S.chats[current].messages].reverse().find(m => m.from === 'me' && m.type === 'text' && !m.deleted);
      if (mine) { e.preventDefault(); setReply(mine); }
    }
  });
  input.addEventListener('paste', e => {
    const files = [...(e.clipboardData?.files || [])].filter(f => f.type.startsWith('image/'));
    if (files.length) { e.preventDefault(); handleFiles(files); }
  });
  $('#sendBtn').onclick = () => $('#msgInput').value.trim() ? sendText() : startRecording();
  $('#voiceTypeBtn').onclick = toggleVoiceTyping;
  $('#cancelReply').onclick = clearReply;
  $('#unblockBtn').onclick = () => toggleBlock(current);
  $('#recCancel').onclick = () => stopRecording(false);
  $('#recSend').onclick = () => stopRecording(true);
  $('#recPause').onclick = togglePauseRecording;

  /* emoji */
  $('#emojiBtn').onclick = () => toggleEmoji();
  $('#emojiTabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (b) { emojiTab = b.dataset.tab; renderEmojiTabs(); } };
  $('#emojiGrid').onclick = e => {
    const b = e.target.closest('[data-e]'); if (!b) return;
    insertAtCursor(b.dataset.e); addRecentEmoji(b.dataset.e);
    $('#msgInput').focus();
  };

  /* attach */
  $('#attachBtn').onclick = e => {
    e.stopPropagation();
    const open = !$('#attachMenu').classList.contains('open');
    $('#attachMenu').classList.toggle('open', open);
    $('#attachBtn').classList.toggle('active', open);
  };
  $('#attachMenu').onclick = e => {
    const b = e.target.closest('[data-attach]'); if (!b) return;
    closeAttach();
    ({ image: () => $('#imageInput').click(), file: () => $('#fileInput').click(), camera: cameraModal, location: sendLocation, contact: shareContactModal })[b.dataset.attach]();
  };
  $('#imageInput').onchange = e => { handleFiles([...e.target.files]); e.target.value = ''; };
  $('#fileInput').onchange = e => { handleFiles([...e.target.files]); e.target.value = ''; };

  /* drag & drop */
  const chatEl = $('#chat'); let dragN = 0;
  chatEl.addEventListener('dragenter', e => { if (e.dataTransfer?.types.includes('Files')) { dragN++; $('#dropZone').classList.add('show'); } });
  chatEl.addEventListener('dragleave', () => { if (--dragN <= 0) { dragN = 0; $('#dropZone').classList.remove('show'); } });
  chatEl.addEventListener('dragover', e => e.preventDefault());
  chatEl.addEventListener('drop', e => {
    e.preventDefault(); dragN = 0; $('#dropZone').classList.remove('show');
    if (contact(current)?.blocked) return toast('Unblock this contact to send files');
    handleFiles([...(e.dataTransfer?.files || [])]);
  });

  /* info panel */
  $('#closeInfo').onclick = () => toggleInfo(false);
  $('#infoBody').addEventListener('click', e => {
    const img = e.target.closest('[data-lightbox]'); if (img) return openLightbox(img.src);
    const j = e.target.closest('[data-jump]'); if (j) return jumpTo(j.dataset.jump);
    const b = e.target.closest('[data-act]'); if (!b || b.type === 'checkbox') return;
    const c = contact(current);
    ({
      voice: () => startCall(current, false),
      video: () => startCall(current, true),
      search: () => { if (window.innerWidth <= 1280) toggleInfo(false); openChatSearch(); },
      block: () => toggleBlock(current),
      clear: () => confirmModal('Clear this chat?', 'All messages in this chat will be removed from this device.', 'Clear chat', () => clearChat(current)),
      delete: () => confirmModal('Delete this chat?', `The chat with <b>${esc(c.name)}</b> will be removed.`, 'Delete chat', () => deleteChat(current)),
      exit: () => confirmModal(`Exit “${esc(c.name)}”?`, 'You will no longer receive messages from this group.', 'Exit group', () => {
        const id = current; deleteChat(id); S.contacts = S.contacts.filter(x => x.id !== id); delete S.chats[id]; renderChatList(); save();
      })
    })[b.dataset.act]?.();
  });
  $('#infoBody').addEventListener('change', e => {
    const k = e.target.dataset.act; if (!k) return;
    const ch = S.chats[current];
    if (k === 'mute') ch.muted = e.target.checked;
    if (k === 'fav') ch.fav = e.target.checked;
    renderChatList(); save();
  });

  /* calls */
  $('#callSearch').addEventListener('input', renderCalls);
  $('#incomingDemoBtn').onclick = simulateIncoming;
  $('#newCallBtn').onclick = newCallModal;
  $('#quickCalls').onclick = e => { const b = e.target.closest('[data-quick]'); if (b) startCall(b.dataset.quick, false); };
  $('#callList').onclick = e => {
    const b = e.target.closest('[data-call]');
    if (b) return startCall(b.dataset.call, b.dataset.video === '1');
    const li = e.target.closest('.call-item');
    if (li) { showView('chats'); openChat(li.dataset.cid); }
  };
  $('#cEnd').onclick = endCall;
  $('#cDecline').onclick = endCall;
  $('#cAccept').onclick = acceptCall;
  $('#cMute').onclick = toggleMute;
  $('#cCam').onclick = toggleCam;
  $('#cSpeaker').onclick = e => { const on = e.currentTarget.classList.toggle('active'); toast(on ? 'Speaker on 🔊' : 'Speaker off'); };

  /* status */
  $('#addStatusBtn').onclick = addStatusModal;
  $('#statusList').onclick = e => { const it = e.target.closest('[data-owner]'); if (it) openStatus(it.dataset.owner); };
  $('#svClose').onclick = closeStatus;
  $('#svNext').onclick = () => sv && svNext();
  $('#svPrev').onclick = () => sv && svPrev();
  $('#svStage').addEventListener('click', e => {
    if (!sv || e.target.closest('.sv-reply, .sv-head')) return;
    const r = e.currentTarget.getBoundingClientRect();
    (e.clientX - r.left < r.width * .3) ? svPrev() : svNext();
  });
  $('#svStage').addEventListener('pointerdown', e => { if (sv && !e.target.closest('.sv-reply')) sv.paused = true; });
  ['pointerup', 'pointerleave'].forEach(ev => $('#svStage').addEventListener(ev, () => { if (sv && document.activeElement !== $('#svInput')) sv.paused = false; }));
  $('#svInput').addEventListener('focus', () => { if (sv) sv.paused = true; });
  $('#svInput').addEventListener('blur', () => { if (sv) sv.paused = false; });
  $('#svReply').onsubmit = e => {
    e.preventDefault();
    const text = $('#svInput').value.trim();
    if (!text || !sv) return;
    const owner = sv.queue[sv.oi], it = svItems(owner)[sv.ii];
    const saved = replyTo; replyTo = null;
    send('text', { text, quote: { name: `${contact(owner).name} · Status`, text: it.text } }, owner);
    replyTo = saved;
    $('#svInput').value = '';
    $('#svInput').blur();
    toast('Reply sent');
  };

  /* settings */
  $('#settingsBody').addEventListener('change', e => {
    const t = e.target, s = S.settings;
    if (t.dataset.set === 'dark') { s.theme = t.checked ? 'dark' : 'light'; applyTheme(); }
    else if (t.dataset.set === 'desktop') {
      s.desktop = t.checked;
      if (t.checked && 'Notification' in window && Notification.permission !== 'granted') {
        Notification.requestPermission().then(p => { if (p !== 'granted') { s.desktop = false; t.checked = false; toast('Notifications were blocked'); save(); } });
      }
    }
    else if (t.dataset.set) s[t.dataset.set] = t.checked;
    else if (t.id === 'langSel') { s.lang = t.value; toast('Voice typing language updated'); }
    else if (t.id === 'meName') { S.me.name = t.value.trim() || 'You'; renderSettings(); renderStatus(); toast('Name updated'); }
    else if (t.id === 'meAbout') { S.me.about = t.value.trim(); toast('About updated'); }
    save();
  });
  $('#settingsBody').addEventListener('click', e => {
    const a = e.target.closest('[data-accent]');
    if (a) { S.settings.accent = a.dataset.accent; applyTheme(); renderSettings(); save(); return; }
    const w = e.target.closest('[data-wall]');
    if (w) { S.settings.wallpaper = +w.dataset.wall; applyTheme(); renderSettings(); save(); return; }
    if (e.target.closest('#openStarred')) return starredModal();
    if (e.target.closest('#resetData')) confirmModal('Reset all data?', 'This restores the demo chats and removes everything you created.', 'Reset', () => {
      localStorage.removeItem(LS_KEY); S = seed(); current = null; closeChat(); applyTheme(); renderAll(); toast('Demo data restored');
    });
  });
  $('#settingsBody').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.pc-fields input')) e.target.blur(); });

  /* modal / lightbox */
  $('#modal').addEventListener('click', e => { if (e.target.id === 'modal' || e.target.closest('[data-close]')) closeModal(); });
  $('#lightbox').onclick = closeLightbox;

  /* global close handlers */
  document.addEventListener('pointerdown', e => {
    if (!e.target.closest('#ctxMenu')) hideMenu();
    if (!e.target.closest('#emojiPanel, #emojiBtn') && !$('#emojiPanel').hidden) toggleEmoji(false);
    if (!e.target.closest('.attach-wrap')) closeAttach();
  });
  window.addEventListener('resize', hideMenu);

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (!$('#ctxMenu').hidden) return hideMenu();
      if (rec.mr) return stopRecording(false);
      if (!$('#lightbox').hidden) return closeLightbox();
      if (!$('#modal').hidden) return closeModal();
      if (sv) return closeStatus();
      if (call) return;
      if (!$('#emojiPanel').hidden) return toggleEmoji(false);
      if ($('#attachMenu').classList.contains('open')) return closeAttach();
      if (!$('#chatSearchBar').hidden) return closeChatSearch();
      if (replyTo) return clearReply();
      if ($('#app').classList.contains('info-open')) return toggleInfo(false);
      if (current) return closeChat();
    }
    if (sv && e.key === 'ArrowRight' && document.activeElement !== $('#svInput')) svNext();
    if (sv && e.key === 'ArrowLeft' && document.activeElement !== $('#svInput')) svPrev();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); showView('chats'); $('#chatSearch').focus(); }
    if (e.altKey && e.key.toLowerCase() === 'n') { e.preventDefault(); newChatModal(); }
    if (e.altKey && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      e.preventDefault();
      const ids = $$('#chatList .chat-item').map(li => li.dataset.id);
      if (!ids.length) return;
      const i = ids.indexOf(current);
      const next = e.key === 'ArrowDown' ? ids[(i + 1) % ids.length] : ids[(i - 1 + ids.length) % ids.length];
      openChat(next);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && current && S.chats[current]?.unread) { S.chats[current].unread = 0; renderChatList(); }
  });

  /* refresh relative times every minute */
  setInterval(() => { renderChatList(); if (current) updateHeader(); }, 60000);
}
function closeAttach() { $('#attachMenu').classList.remove('open'); $('#attachBtn').classList.remove('active'); }

/* =========================================================
   SECURITY — local admin account, lock screen, auto-lock
   (Protects this device/browser. Real multi-user security needs a server.)
   ========================================================= */
const AUTH_KEY = 'wavely-auth-v1';
const SESSION_KEY = 'wavely-session';
let lastActive = Date.now();
let lifeStarted = false;

const getAuth = () => { try { return JSON.parse(localStorage.getItem(AUTH_KEY)); } catch (e) { return null; } };
const setAuth = a => localStorage.setItem(AUTH_KEY, JSON.stringify(a));
const toHex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');

async function hashPassword(pw, salt, iter = 210000) {
  if (window.crypto?.subtle) {
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: iter, hash: 'SHA-256' }, key, 256);
    return toHex(bits);
  }
  /* fallback for very old browsers (weaker) */
  let h = hashStr(salt + pw);
  for (let i = 0; i < 50000; i++) h = (Math.imul(h ^ (h >>> 13), 0x5bd1e995) + i) >>> 0;
  return 'w' + h.toString(16);
}
function newSalt() {
  const a = new Uint8Array(16);
  (window.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach((_, i) => { a[i] = Math.random() * 256; });
  return toHex(a);
}
function pwStrength(pw) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (pw.length >= 12) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return [['Too weak', '#ff4d5e', 15], ['Weak', '#ff4d5e', 30], ['Fair', '#ffb020', 55], ['Good', '#a3e635', 75], ['Strong', '#1fd6a0', 90], ['Excellent', '#1fd6a0', 100]][s];
}
function audit(type, text) {
  S.audit ||= [];
  S.audit.unshift({ t: Date.now(), type, text });
  S.audit = S.audit.slice(0, 200);
  save();
  if ($('#view-admin')?.classList.contains('active')) renderAdmin();
}

function showLock(mode) {
  const auth = getAuth();
  const setup = mode === 'setup';
  const L = $('#lockScreen');
  L.hidden = false;
  L.dataset.mode = mode;
  $('#lockTitle').textContent = setup ? 'Create your admin account' : `Welcome back${auth?.name ? ', ' + auth.name : ''}`;
  $('#lockSub').textContent = setup
    ? 'You are the administrator. Choose a strong password — it locks Wavely on this device.'
    : 'Enter your admin password to unlock Wavely';
  $('#lfNameWrap').hidden = !setup;
  $('#lfPw2Wrap').hidden = !setup;
  $('#pwMeter').hidden = !setup;
  $('#lockBtn').textContent = setup ? 'Create account & enter' : 'Unlock';
  $('#lfPw').autocomplete = setup ? 'new-password' : 'current-password';
  $('#lockErr').textContent = '';
  $('#lfPw').value = ''; $('#lfPw2').value = '';
  if (setup) $('#lfName').value = S.me.name === 'You' ? '' : S.me.name;
  setTimeout(() => (setup ? $('#lfName') : $('#lfPw')).focus(), 60);
  checkLockout();
}
function lockErr(msg) {
  $('#lockErr').textContent = msg;
  const c = $('.lock-card'); c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake');
}
let lockoutT;
function checkLockout() {
  const a = getAuth();
  clearInterval(lockoutT);
  const btn = $('#lockBtn');
  if (!a?.lockUntil || a.lockUntil < Date.now()) { btn.disabled = false; return; }
  btn.disabled = true;
  const tick = () => {
    const left = Math.ceil((a.lockUntil - Date.now()) / 1000);
    if (left <= 0) { clearInterval(lockoutT); btn.disabled = false; $('#lockErr').textContent = ''; return; }
    $('#lockErr').textContent = `Too many failed attempts. Try again in ${left}s`;
  };
  tick(); lockoutT = setInterval(tick, 1000);
}

async function submitLock(e) {
  e.preventDefault();
  const mode = $('#lockScreen').dataset.mode;
  const pw = $('#lfPw').value;
  if (mode === 'setup') {
    const name = $('#lfName').value.trim();
    if (!name) return lockErr('Please enter your name');
    if (pw.length < 8) return lockErr('Password must be at least 8 characters');
    if (pwStrength(pw)[2] < 55) return lockErr('Use a stronger password (mix letters, numbers, symbols)');
    if (pw !== $('#lfPw2').value) return lockErr('Passwords do not match');
    $('#lockBtn').disabled = true;
    const salt = newSalt();
    setAuth({ name, role: 'admin', salt, iter: 210000, hash: await hashPassword(pw, salt), autoLock: 15, fails: 0, created: Date.now(), lastLogin: Date.now() });
    S.me.name = name;
    audit('ok', `Admin account “${name}” created`);
    unlock();
    toast(`Welcome, ${name}! You are the administrator 🛡️`);
    return;
  }
  const a = getAuth();
  if (!a) return showLock('setup');
  if (a.lockUntil && a.lockUntil > Date.now()) return checkLockout();
  $('#lockBtn').disabled = true;
  const ok = (await hashPassword(pw, a.salt, a.iter)) === a.hash;
  $('#lockBtn').disabled = false;
  if (!ok) {
    a.fails = (a.fails || 0) + 1;
    if (a.fails >= 5) { a.lockUntil = Date.now() + 30000 * Math.pow(2, Math.min(a.fails - 5, 5)); }
    setAuth(a);
    audit('warn', `Failed sign-in attempt (${a.fails})`);
    lockErr(a.fails >= 5 ? '' : `Incorrect password · ${5 - a.fails} attempt${5 - a.fails === 1 ? '' : 's'} left`);
    $('#lfPw').value = '';
    return checkLockout();
  }
  a.prevLogin = a.lastLogin; a.lastLogin = Date.now(); a.fails = 0; a.lockUntil = 0;
  setAuth(a);
  audit('ok', 'Signed in');
  unlock();
}
function unlock() {
  sessionStorage.setItem(SESSION_KEY, '1');
  $('#lockScreen').hidden = true;
  lastActive = Date.now();
  renderAll();
  if (!lifeStarted) { lifeStarted = true; startLife(); }
}
function lockApp(reason) {
  if (!getAuth()) return;
  if (rec.mr) stopRecording(false);
  if (sv) closeStatus();
  closeModal(); hideMenu();
  sessionStorage.removeItem(SESSION_KEY);
  audit('', reason || 'Locked');
  showLock('login');
}

function initSecurity() {
  $('#lockForm').addEventListener('submit', submitLock);
  $('#pwEye').onclick = () => {
    const t = $('#lfPw'), show = t.type === 'password';
    t.type = show ? 'text' : 'password'; $('#lfPw2').type = t.type;
    $('#pwEye').classList.toggle('active', show);
  };
  $('#lfPw').addEventListener('input', () => {
    const [label, color, w] = pwStrength($('#lfPw').value);
    const m = $('#pwMeter');
    m.style.setProperty('--w', ($('#lfPw').value ? w : 0) + '%');
    m.style.setProperty('--c', color);
    m.querySelector('span').textContent = $('#lfPw').value ? label : '';
  });
  $('#lockNowBtn').onclick = () => lockApp('Locked manually');
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(ev => document.addEventListener(ev, () => { lastActive = Date.now(); }, { passive: true }));
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l' && $('#lockScreen').hidden) { e.preventDefault(); lockApp('Locked manually'); }
  });
  setInterval(() => {
    const a = getAuth();
    if (!a?.autoLock || !$('#lockScreen').hidden || call || rec.mr) return;
    if (Date.now() - lastActive > a.autoLock * MIN) lockApp(`Auto-locked after ${a.autoLock} min idle`);
  }, 10000);

  const auth = getAuth();
  if (!auth) showLock('setup');
  else if (sessionStorage.getItem(SESSION_KEY) === '1') unlock();
  else showLock('login');
}

/* =========================================================
   ADMIN PANEL
   ========================================================= */
function renderAdmin() {
  const a = getAuth() || {};
  const all = Object.values(S.chats).flatMap(c => c.messages || []);
  const today = all.filter(m => isToday(m.time)).length;
  const users = S.contacts.filter(c => !c.group);
  const groups = S.contacts.filter(c => c.group);
  const bytes = (localStorage.getItem(LS_KEY) || '').length * 2;
  const quota = 5 * 1048576;
  const stats = [
    ['users', users.length, 'Users'], ['chat', all.length, 'Messages'], ['clock', today, 'Today'],
    ['users', groups.length, 'Groups'], ['mic', all.filter(m => m.type === 'audio').length, 'Voice notes'], ['phone', S.calls.length, 'Calls']
  ];
  const icoFor = t => t === 'warn' ? 'ban' : t === 'ok' ? 'check2' : 'lock';
  $('#adminBody').innerHTML = `
    <div class="admin-hero">${avatarHTML(meContact(), 'md')}
      <div><b>${esc(a.name || S.me.name)}</b><small>Administrator · signed in ${a.lastLogin ? fmtAgo(a.lastLogin).toLowerCase() : ''}</small>
      <small>${a.prevLogin ? 'Previous sign-in: ' + fmtAgo(a.prevLogin) : 'First session'}</small></div>
    </div>
    <div class="stat-grid">${stats.map(([ic, n, l]) => `<div class="stat">${icon(ic)}<b>${n}</b><small>${l}</small></div>`).join('')}</div>
    <div class="storage">Local storage used · <b>${fmtSize(bytes)}</b> of ~5 MB<div class="bar"><i style="width:${Math.min(100, bytes / quota * 100).toFixed(1)}%"></i></div></div>

    <div class="set-group"><h4>User management</h4>
      ${users.map(c => `<div class="user-row" data-uid="${c.id}">${avatarHTML(c, 'sm', true)}
        <div><b>${esc(c.name)}${c.verified ? icon('verified', 'vbadge') : ''}<span class="pill ${c.blocked ? 'off' : ''}">${c.blocked ? 'Blocked' : 'Active'}</span></b><small>${esc(c.phone || 'No phone')}</small></div>
        <button class="icon-btn ${c.verified ? 'on' : ''}" data-admin="verify" title="${c.verified ? 'Remove verification' : 'Verify user'}">${icon('verified')}</button>
        <button class="icon-btn ${c.blocked ? 'on' : ''}" data-admin="block" title="${c.blocked ? 'Unblock' : 'Block'}">${icon('ban')}</button>
        <button class="icon-btn danger" data-admin="remove" title="Remove user">${icon('trash')}</button></div>`).join('')}
      <button class="set-row" id="adAddUser">${icon('plus')}<span>Add user</span></button>
    </div>

    <div class="set-group"><h4>Broadcast announcement</h4>
      <div class="admin-box">
        <textarea id="bcText" maxlength="500" placeholder="Write an announcement for all chats…"></textarea>
        <div class="row"><span>Sends to ${S.contacts.filter(c => !c.blocked && S.chats[c.id] && !S.chats[c.id].hidden).length} chats</span><button class="btn sm" id="bcSend">${icon('send')} Broadcast</button></div>
      </div>
    </div>

    <div class="set-group"><h4>Security</h4>
      <button class="set-row" id="adChangePw">${icon('lock')}<span>Change password<small>PBKDF2-SHA256 · ${(a.iter || 0).toLocaleString()} iterations</small></span></button>
      <label class="set-row">${icon('clock')}<span>Auto-lock<small>Lock after inactivity</small></span>
        <select id="adAutoLock">${[[0, 'Off'], [1, '1 min'], [5, '5 min'], [15, '15 min'], [30, '30 min'], [60, '1 hour']].map(([v, l]) => `<option value="${v}" ${v === (a.autoLock ?? 15) ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <button class="set-row" id="adLock">${icon('shield')}<span>Lock now<small>Shortcut: Ctrl + L</small></span></button>
    </div>

    <div class="set-group"><h4>Audit log</h4>
      <ul class="audit">${(S.audit || []).slice(0, 40).map(x => `<li class="${x.type}">${icon(icoFor(x.type))}<div>${esc(x.text)}<small>${fmtAgo(x.t)}</small></div></li>`).join('') || '<li class="muted">No activity yet</li>'}</ul>
    </div>

    <div class="set-group"><h4>Data</h4>
      <button class="set-row" id="adExport">${icon('download')}<span>Export backup<small>Download all data as JSON</small></span></button>
      <button class="set-row" id="adImport">${icon('refresh')}<span>Import backup<small>Restore from a JSON file</small></span></button>
      <button class="set-row danger" id="adWipe">${icon('trash')}<span>Wipe everything<small>Deletes all data and the admin account</small></span></button>
      <input type="file" id="adImportFile" accept="application/json,.json" hidden>
    </div>
    <p class="foot-note">Wavely Admin · security is local to this browser</p>`;
}

function changePasswordModal() {
  openModal('Change password', `
    <div class="field"><label>Current password</label><input type="password" id="cpOld" autocomplete="current-password"></div>
    <div class="field"><label>New password</label><input type="password" id="cpNew" autocomplete="new-password" placeholder="At least 8 characters"></div>
    <div class="field"><label>Confirm new password</label><input type="password" id="cpNew2" autocomplete="new-password"></div>
    <p class="lock-err" id="cpErr" style="padding:0 10px"></p>`,
    `<button class="btn ghost" data-close>Cancel</button><button class="btn" id="cpSave">Update password</button>`);
  $('#cpOld').focus();
  $('#cpSave').onclick = async () => {
    const a = getAuth(), err = m => { $('#cpErr').textContent = m; };
    if ((await hashPassword($('#cpOld').value, a.salt, a.iter)) !== a.hash) { audit('warn', 'Failed password change (wrong current password)'); return err('Current password is incorrect'); }
    const pw = $('#cpNew').value;
    if (pw.length < 8 || pwStrength(pw)[2] < 55) return err('New password is too weak');
    if (pw !== $('#cpNew2').value) return err('Passwords do not match');
    a.salt = newSalt(); a.iter = 210000; a.hash = await hashPassword(pw, a.salt, a.iter);
    setAuth(a);
    closeModal();
    audit('ok', 'Password changed');
    toast('Password updated 🔒');
  };
}

function broadcast() {
  const text = $('#bcText').value.trim();
  if (!text) return $('#bcText').focus();
  const targets = S.contacts.filter(c => !c.blocked && S.chats[c.id] && !S.chats[c.id].hidden);
  targets.forEach(c => {
    const m = { id: uid(), from: 'me', type: 'text', text, broadcast: true, time: Date.now(), status: 1 };
    addMessage(c.id, m);
    setTimeout(() => setStatus(c.id, m, 2), 800);
  });
  audit('ok', `Broadcast sent to ${targets.length} chats`);
  toast(`📢 Announcement sent to ${targets.length} chats`);
  renderAdmin();
}

function bindAdmin() {
  const body = $('#adminBody');
  body.addEventListener('click', e => {
    const act = e.target.closest('[data-admin]');
    if (act) {
      const id = act.closest('[data-uid]').dataset.uid, c = contact(id);
      if (act.dataset.admin === 'verify') { c.verified = !c.verified; audit('ok', `${c.verified ? 'Verified' : 'Unverified'} ${c.name}`); }
      if (act.dataset.admin === 'block') { c.blocked = !c.blocked; audit(c.blocked ? 'warn' : 'ok', `${c.blocked ? 'Blocked' : 'Unblocked'} ${c.name}`); if (id === current) { updateComposer(); updateHeader(); } }
      if (act.dataset.admin === 'remove') return confirmModal('Remove user?', `<b>${esc(c.name)}</b> and their chat will be removed.`, 'Remove', () => {
        if (current === id) closeChat();
        S.contacts = S.contacts.filter(x => x.id !== id); delete S.chats[id];
        S.calls = S.calls.filter(x => x.cid !== id); S.statuses = S.statuses.filter(x => x.cid !== id);
        audit('warn', `Removed user ${c.name}`); renderAll(); save();
      });
      save(); renderAdmin(); renderChatList(); return;
    }
    const id = e.target.closest('button')?.id;
    if (id === 'adAddUser') newContactModal();
    if (id === 'bcSend') broadcast();
    if (id === 'adChangePw') changePasswordModal();
    if (id === 'adLock') lockApp('Locked manually');
    if (id === 'adExport') {
      const blob = new Blob([JSON.stringify({ app: 'wavely', version: 2, exported: new Date().toISOString(), data: S }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      downloadURL(url, `wavely-backup-${new Date().toISOString().slice(0, 10)}.json`);
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      audit('ok', 'Backup exported');
    }
    if (id === 'adImport') $('#adImportFile').click();
    if (id === 'adWipe') confirmModal('Wipe everything?', 'All chats, settings <b>and your admin account</b> will be permanently deleted from this browser.', 'Wipe all data', () => {
      localStorage.removeItem(LS_KEY); localStorage.removeItem(AUTH_KEY); sessionStorage.removeItem(SESSION_KEY);
      location.reload();
    });
  });
  body.addEventListener('change', e => {
    if (e.target.id === 'adAutoLock') {
      const a = getAuth(); a.autoLock = +e.target.value; setAuth(a);
      audit('ok', `Auto-lock set to ${a.autoLock ? a.autoLock + ' min' : 'off'}`);
    }
    if (e.target.id === 'adImportFile') {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const j = JSON.parse(r.result), d = j.data || j;
          if (!Array.isArray(d.contacts) || typeof d.chats !== 'object') throw new Error('bad');
          const keepAudit = S.audit || [];
          S = d; S.audit = keepAudit;
          S.settings ||= seed().settings; S.calls ||= []; S.statuses ||= []; S.myStatus ||= []; S.recentEmoji ||= [];
          current = null; closeChat(); applyTheme(); renderAll(); save();
          audit('ok', 'Backup imported'); toast('Backup restored ✅');
        } catch (err) { toast('That file is not a valid Wavely backup'); }
      };
      r.readAsText(f);
      e.target.value = '';
    }
  });
}

/* ---------------- Init ---------------- */
function renderAll() {
  renderChatList();
  renderStatus();
  renderCalls();
  renderSettings();
  updateBadges();
}
function init() {
  load();
  hydrateIcons();
  applyTheme();
  renderAll();
  bindEvents();
  bindAdmin();
  initSecurity();
}
/* a little life: one contact messages you shortly after you unlock */
function startLife() {
  setTimeout(() => {
    const c = contact('c4');
    if (!c || !S.chats.c4 || S.chats.c4.hidden || c.blocked) return;
    startTyping('c4', true);
    setTimeout(() => {
      stopTyping('c4');
      const m = { id: uid(), from: 'c4', type: 'text', text: 'Btw, are you free for a quick video call? 📹', time: Date.now() };
      addMessage('c4', m);
      incomingAlert('c4', m);
    }, 2600);
  }, 15000);
}
document.addEventListener('DOMContentLoaded', init);
