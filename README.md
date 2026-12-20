# Wavely: messenger web app

A WhatsApp-style messenger built with plain **HTML, CSS and JavaScript**: no frameworks, no build step.

**Live demo:** https://hizar-devs.github.io/wavely-messenger/

![Wavely screenshot](docs/screenshot.jpg)

> This is a front-end demo. All data stays in your browser (localStorage), and the sample contacts reply automatically. Nothing is sent to a server.

## Features

- **Chats:** text messages with sent / delivered / read ticks, typing indicator, replies, reactions, star, copy, forward and delete. Search chats and messages, and filter by All / Unread / Favourites / Groups. Pin, mute or mark chats as unread. Supports `*bold*`, `_italic_` and `~strike~` formatting.
- **Voice messages:** record with the microphone (MediaRecorder), with a live waveform, pause and cancel. Playback has 1× / 1.5× / 2× speed.
- **Voice typing:** dictate messages with the Web Speech API (English, Urdu, Hindi, Arabic and more).
- **Voice and video calls:** a call screen with ringing, timer, mute, camera and speaker controls, and a simulated incoming call. Video calls show your real webcam preview. The other person is simulated.
- **Attachments:** photos (compressed on the client), camera snapshots, documents, location, contact cards, drag-and-drop and paste.
- **Status:** text stories with progress bars, auto-advance and replies.
- **Groups and contacts:** new group, new contact, contact info panel, block / unblock.
- **Security:** a local admin account with the password hashed using PBKDF2-SHA256 (Web Crypto), lock screen, lock-out after failed attempts, auto-lock after inactivity, and `Ctrl+L` to lock.
- **Admin panel:** usage stats, user management (verify, block, remove), broadcast announcements, password change, audit log, and JSON backup export / import.
- **Design:** dark and light themes, 6 accent colours, 5 chat wallpapers, emoji picker, keyboard shortcuts and a responsive mobile layout.

## Run it locally

Open `index.html` in a browser. For the microphone, camera and voice typing, serve it over `http://localhost` or HTTPS, for example with the VS Code **Live Server** extension or:

```bash
npx serve .
```

Voice typing needs Chrome or Edge.

## Security note

The lock screen protects the app **on one device**. There is no server, so it is not multi-user authentication. Real accounts and messaging between people need a backend.

## Community edition

`community/` holds a second version that runs as a Claude artifact. It has live shared channels and direct messages between signed-in members, and the owner moderates as admin. It uses the Claude artifact runtime (`claude.use("db")`, `"user"`, `"dictation"`), so it only works when opened from its claude.ai link, not on GitHub Pages.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | App layout |
| `style.css` | Themes, layout, animations |
| `script.js` | All app logic |
| `community/` | Community edition (Claude artifact) |
