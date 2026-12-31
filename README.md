# Cadence — Weekly Atomic Habits Mobile App

A calm, warm-editorial mobile habit tracker inspired by **James Clear's *Atoms* app**, designed specifically around the goal of **adding one new small habit every week** and ticking tasks off with tactile checkboxes.

## Aesthetic Highlights
- **Warm paper canvas** (`#FBF7F0`) with a subtle sunrise glow behind the daily greeting.
- **Literary editorial typography**: rounded serif headings (*Fraunces*) paired with crisp humanist sans-serif body text (*Plus Jakarta Sans*).
- **Muted, earthy habit palette**: terracotta, sage, amber, slate, plum, and clay.
- **Tactile checkboxes**: animated checkmark draw, subtle organic completion burst, soft optional chime, and gentle haptic feedback on supported phones.

## Key Features
- **Today** — 7-day horizontal strip (switch days easily), animated daily progress ring, **Weekly Goal banner** reminding you to add 1 new habit each week, and grouped habit checklists (Morning / Afternoon / Evening / Anytime).
- **Weeks Roadmap** — Vertical timeline showing Week 1, Week 2, Week 3… with every habit you introduced, weekly goal streak, and milestone chips (1 month, 1 quarter, 6 months, 1 year).
- **Review** — Monthly color-intensity heatmap, 14-day completion chart, streaks, and per-habit 30-day consistency bars.
- **Guided Habit Creation** — Quick starter ideas, optional **habit stack cue**, **2-minute version**, and **identity statement** (*"I want to become…"*), plus repeat day toggles, color swatches, and minimal symbols.
- **Private & Offline-First** — All data persists in `localStorage` on your device with JSON Export / Import backups and a service worker (`sw.js`).

## How to Run & Install on Your Phone
This app is built as a zero-dependency **Progressive Web App (PWA)** — no build step required!

- **Open right away on desktop**: double-click [index.html](./index.html) to open it in your browser.
- **Install on iPhone / Android**: host the folder on any static host (e.g., GitHub Pages, Netlify, Cloudflare Pages, or a local server) and open the URL in Safari/Chrome → tap **Share → Add to Home Screen** (iOS) or **⋮ → Install app** (Android).
- **Optional native wrapper later**: because it's clean HTML/CSS/JS, you can wrap it straight into an iOS/Android store build with Capacitor anytime.
