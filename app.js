/* ==========================================================================
   Cadence — Weekly Atomic Habits Tracker
   Clean, zero-dependency mobile-first PWA state engine & renderer
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'cadence_habits_v1';

  /* ---------- Atoms-Inspired Palette & Icons ---------- */

  const COLORS = [
    { id: 'terracotta', hex: '#D66D4B', tint: '#FBECE7', label: 'Terracotta' },
    { id: 'sage',       hex: '#5E8B6E', tint: '#EBF2EE', label: 'Sage' },
    { id: 'amber',      hex: '#D99B38', tint: '#FCF3E3', label: 'Amber' },
    { id: 'slate',      hex: '#5B7E9E', tint: '#EBF0F5', label: 'Slate' },
    { id: 'plum',       hex: '#8A6582', tint: '#F3ECF1', label: 'Plum' },
    { id: 'clay',       hex: '#B87B56', tint: '#F7EFEA', label: 'Clay' }
  ];

  const ICONS = {
    drop:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7l5.8 6.4A8 8 0 1 1 6.2 9.1L12 2.7z"/></svg>',
    book:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 19a2.5 2.5 0 0 1 2.5-2.5H20"/></svg>',
    sun:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a6.8 6.8 0 0 0 11 11z"/></svg>',
    leaf:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c8 0 14-6 14-14-8 0-14 6-14 14z"/><path d="M5 19l6-6"/></svg>',
    pen:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
    heart:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.5 1-1a5.5 5.5 0 0 0 0-7.9z"/></svg>',
    walk:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4.5" r="1.8"/><path d="M10 9l3-1 3 3.5M12 8.5L9.5 14l-3 5M12.5 13l3 2.5L16 21"/></svg>',
    mug:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h12v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8z"/><path d="M16 9.5h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M8 4v1.5M12 4v1.5"/></svg>',
    wind:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9.6 4.6A2 2 0 1 1 11 8H3M12.6 19.4A2 2 0 1 0 14 16H3M17.7 7.7A2.5 2.5 0 1 1 19.5 12H3"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/></svg>',
    star:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.6 6.2.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1-4.5-4.3 6.2-.8z"/></svg>'
  };

  const STARTER_SUGGESTIONS = [
    { name: 'Walk for 5 minutes', cue: 'After lunch', twoMin: 'Step outside for 1 min', identity: 'someone who moves every day', timeOfDay: 'afternoon', color: 'sage', icon: 'walk' },
    { name: 'Journal 1 sentence', cue: 'After brushing teeth at night', twoMin: 'Open my notebook', identity: 'a reflective thinker', timeOfDay: 'evening', color: 'plum', icon: 'pen' },
    { name: 'Meditate 2 minutes', cue: 'Before checking my phone', twoMin: 'Take 3 slow breaths', identity: 'someone calm and present', timeOfDay: 'morning', color: 'slate', icon: 'wind' },
    { name: 'Tidy desk for 3 min', cue: 'After closing my laptop', twoMin: 'Put away one item', identity: 'someone with a clear space', timeOfDay: 'evening', color: 'clay', icon: 'sun' },
    { name: 'No phone 15m before bed', cue: 'At 10:30 pm', twoMin: 'Plug phone across the room', identity: 'someone who sleeps deeply', timeOfDay: 'evening', color: 'slate', icon: 'moon' },
    { name: 'Write down 1 priority', cue: 'After morning coffee', twoMin: 'Write a single verb', identity: 'someone intentional', timeOfDay: 'morning', color: 'amber', icon: 'target' }
  ];

  const QUOTES = [
    { text: 'You do not rise to the level of your goals. You fall to the level of your systems.', author: 'James Clear' },
    { text: 'Every action you take is a vote for the type of person you wish to become.', author: 'James Clear' },
    { text: 'Make it small enough that you can finish it even on your busiest day.', author: 'Weekly Principle' },
    { text: 'One new habit each week becomes fifty-two small upgrades in a single year.', author: 'Cadence' },
    { text: 'Success is the product of daily habits—not once-in-a-lifetime transformations.', author: 'James Clear' },
    { text: 'Never miss twice. A gentle reset beats a quiet surrender.', author: 'James Clear' },
    { text: 'Small habits don’t add up. They compound.', author: 'James Clear' }
  ];

  const TIME_GROUPS = [
    { id: 'morning',   label: 'Morning' },
    { id: 'afternoon', label: 'Afternoon' },
    { id: 'evening',   label: 'Evening' },
    { id: 'anytime',   label: 'Anytime' }
  ];

  // JS getDay(): 0=Sun, 1=Mon... we display Mon-first
  const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];
  const DAY_SHORT = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONTH_FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const WEEKDAY_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  /* ---------- Date Helpers (Local Time, Safe from TZ Drift) ---------- */

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function toISO(date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function isValidStartDate(iso) {
    if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
    const y = Number(iso.slice(0, 4));
    return y >= 2000 && y <= 2100;
  }

  function parseISO(iso) {
    if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
      return todayDate();
    }
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(2000, 0, 1, 12, 0, 0, 0);
    dt.setFullYear(y, m - 1, d);
    return dt;
  }

  function addDays(date, days) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0, 0);
    d.setDate(d.getDate() + days);
    return d;
  }

  function startOfMondayWeek(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0, 0);
    const day = d.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    return d;
  }

  function diffDays(a, b) {
    const ua = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
    const ub = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
    return Math.round((ua - ub) / 86400000);
  }

  function todayDate() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
  }

  function getTodayISO() {
    return toISO(todayDate());
  }

  function getWeekNumber(dateISO) {
    const startMon = startOfMondayWeek(parseISO(state.settings.startDate));
    const targetMon = startOfMondayWeek(parseISO(dateISO));
    return Math.max(1, Math.floor(diffDays(targetMon, startMon) / 7) + 1);
  }

  function getWeekRange(weekNum) {
    const startMon = startOfMondayWeek(parseISO(state.settings.startDate));
    const mon = addDays(startMon, (weekNum - 1) * 7);
    const sun = addDays(mon, 6);
    return { mon, sun, label: `${MONTH_NAMES[mon.getMonth()]} ${mon.getDate()} – ${MONTH_NAMES[sun.getMonth()]} ${sun.getDate()}` };
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getColor(id) {
    return COLORS.find((c) => c.id === id) || COLORS[0];
  }

  function uid() {
    return 'h_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  const HORIZONS = [
    { id: 'month',   label: '1 Month',   full: 'Monthly Goals',   target: 4,  desc: 'Important habits you’d love to start within the next few weeks.' },
    { id: 'quarter', label: '1 Quarter', full: 'Quarterly Goals', target: 12, desc: 'Not urgent yet — meaningful habits to weave in over the next 3 months.' },
    { id: 'half',    label: '6 Months',  full: '6-Month Goals',   target: 26, desc: 'Deeper shifts to keep warm until your current habits feel automatic.' },
    { id: 'year',    label: '1 Year',    full: 'Yearly Goals',    target: 52, desc: 'Long-range identity habits to grow into across the year.' }
  ];

  function getHorizon(id) {
    return HORIZONS.find((h) => h.id === id) || HORIZONS[0];
  }

  /* ---------- Seed Data & State ---------- */

  function createSeedState() {
    const today = todayDate();
    const thisMon = startOfMondayWeek(today);
    const journeyStart = addDays(thisMon, -14); // Week 3 starts this Monday!
    const w1Date = toISO(journeyStart);
    const w2Date = toISO(addDays(journeyStart, 7));

    const h1 = {
      id: 'h_seed_water',
      name: 'Drink a glass of water',
      cue: 'Right after waking up',
      twoMin: 'Take 3 slow sips',
      identity: 'someone who cares for my energy',
      timeOfDay: 'morning',
      days: [0, 1, 2, 3, 4, 5, 6],
      color: 'slate',
      icon: 'drop',
      weekAdded: 1,
      createdAt: w1Date
    };

    const h2 = {
      id: 'h_seed_stretch',
      name: 'Stretch for 2 minutes',
      cue: 'After drinking water',
      twoMin: 'Reach for the ceiling & breathe',
      identity: 'someone who feels loose and awake',
      timeOfDay: 'morning',
      days: [0, 1, 2, 3, 4, 5, 6],
      color: 'sage',
      icon: 'leaf',
      weekAdded: 1,
      createdAt: w1Date
    };

    const h3 = {
      id: 'h_seed_read',
      name: 'Read 5 pages',
      cue: 'After getting into bed',
      twoMin: 'Read one paragraph',
      identity: 'someone who reads every day',
      timeOfDay: 'evening',
      days: [0, 1, 2, 3, 4, 5, 6],
      color: 'terracotta',
      icon: 'book',
      weekAdded: 2,
      createdAt: w2Date
    };

    const completions = {};
    // Realistic past check-ins so streaks & heatmap shine immediately
    const totalPastDays = diffDays(today, journeyStart);
    for (let i = 0; i < totalPastDays; i++) {
      const d = addDays(journeyStart, i);
      const iso = toISO(d);
      const dayDone = [];
      if (i !== 5 && i !== 11) dayDone.push(h1.id);
      if (i !== 3 && i !== 8 && i !== 11) dayDone.push(h2.id);
      if (i >= 7 && i !== 10) dayDone.push(h3.id);
      if (dayDone.length) completions[iso] = dayDone;
    }

    // Starter tasks showcasing To-Do List - Schedule Planner groups & categories
    const todayISO = toISO(today);
    const yesterdayISO = toISO(addDays(today, -1));
    const tomorrowISO = toISO(addDays(today, 1));
    const seedTasks = [
      { id: 't_seed_prev', title: 'Renew library book', date: yesterdayISO, time: '', category: 'Personal', notes: '', done: false, flagged: true, important: true, createdAt: yesterdayISO },
      { id: 't_seed_1', title: 'Reply to Alex’s email', date: todayISO, time: '10:30', category: 'Work', notes: 'Share weekly summary link', done: false, flagged: true, important: true, createdAt: todayISO },
      { id: 't_seed_2', title: 'Pick up fresh fruit', date: todayISO, time: '18:00', category: 'Errands', notes: '', done: false, flagged: false, important: false, createdAt: todayISO },
      { id: 't_seed_fut', title: 'Order ergonomic desk lamp', date: tomorrowISO, time: '', category: 'Wishlist', notes: '', done: false, flagged: false, important: false, createdAt: todayISO }
    ];

    // Starter horizon goals (important, not urgent — ready to promote into later weeks)
    const seedGoals = [
      { id: 'g_seed_1', name: 'Meditate for 5 minutes', horizon: 'month', note: 'Start with 3 slow breaths after waking up', color: 'slate', createdAt: w1Date },
      { id: 'g_seed_2', name: 'Evening digital sunset', horizon: 'quarter', note: 'Charge phone outside bedroom 30m before sleep', color: 'plum', createdAt: w2Date },
      { id: 'g_seed_3', name: 'Write 100 words daily', horizon: 'year', note: 'Quiet journaling habit once reading sticks', color: 'clay', createdAt: w2Date }
    ];

    // Leave today unchecked so the user gets to tick the checkboxes!
    return {
      habits: [h1, h2, h3],
      completions,
      tasks: seedTasks,
      plannedGoals: seedGoals,
      settings: {
        startDate: toISO(journeyStart),
        sound: true,
        showTwoMin: true,
        haptics: true,
        reviewDay: 'Sunday',
        reminderTime: '08:00',
        googleClientId: '',
        updateUrl: 'https://prasanna-avhad.github.io/cadence-habits/',
        autoCheckUpdates: true
      },
      profile: {
        signedIn: false,
        provider: 'guest',
        name: 'Guest',
        email: '',
        bio: '1% better every single day.',
        identityGoal: '',
        avatarColor: 'sage',
        avatarPhoto: ''
      }
    };
  }

  function defaultProfile() {
    return {
      signedIn: false,
      provider: 'guest',
      name: 'Guest',
      email: '',
      bio: '1% better every single day.',
      identityGoal: '',
      avatarColor: 'sage',
      avatarPhoto: ''
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createSeedState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.habits)) return createSeedState();
      const fallbackStart = toISO(startOfMondayWeek(addDays(todayDate(), -14)));
      const rawStart = parsed.settings && parsed.settings.startDate;
      const safeStart = isValidStartDate(rawStart) ? rawStart : fallbackStart;
      const loaded = {
        habits: parsed.habits.map((h, i) => ({ ...h, order: typeof h.order === 'number' ? h.order : i })),
        completions: parsed.completions || {},
        tasks: (Array.isArray(parsed.tasks) ? parsed.tasks : []).map((t, i) => ({ ...t, order: typeof t.order === 'number' ? t.order : i })),
        plannedGoals: Array.isArray(parsed.plannedGoals) ? parsed.plannedGoals : [],
        settings: {
          startDate: safeStart,
          sound: parsed.settings && typeof parsed.settings.sound === 'boolean' ? parsed.settings.sound : true,
          showTwoMin: parsed.settings && typeof parsed.settings.showTwoMin === 'boolean' ? parsed.settings.showTwoMin : true,
          haptics: parsed.settings && typeof parsed.settings.haptics === 'boolean' ? parsed.settings.haptics : true,
          reviewDay: (parsed.settings && parsed.settings.reviewDay) || 'Sunday',
          reminderTime: (parsed.settings && parsed.settings.reminderTime) || '08:00',
          googleClientId: (parsed.settings && parsed.settings.googleClientId) || '',
          updateUrl: (parsed.settings && parsed.settings.updateUrl) || 'https://prasanna-avhad.github.io/cadence-habits/',
          autoCheckUpdates: parsed.settings && typeof parsed.settings.autoCheckUpdates === 'boolean' ? parsed.settings.autoCheckUpdates : true
        },
        profile: {
          ...defaultProfile(),
          ...(parsed.profile || {})
        }
      };
      if (rawStart !== safeStart) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(loaded)); } catch {}
      }
      return loaded;
    } catch {
      return createSeedState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('Could not save locally (storage full).');
    }
  }

  const APP_VERSION = '1.2.0';
  const APP_BUILD = 2;
  const OTA_META_KEY = 'cadence_ota_meta_v1';

  let updateState = {
    status: 'idle', // 'idle' | 'checking' | 'uptodate' | 'available' | 'downloading' | 'error'
    message: '',
    lastChecked: '',
    pending: null
  };

  function getActiveVersionInfo() {
    try {
      if (window.CadenceNative && typeof window.CadenceNative.getInstalledVersion === 'function') {
        const raw = window.CadenceNative.getInstalledVersion();
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.version) return { version: parsed.version, build: Number(parsed.build) || 0, source: 'apk-ota' };
        }
      }
      const saved = localStorage.getItem(OTA_META_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.version && Number(parsed.build) >= APP_BUILD) {
          return { version: parsed.version, build: Number(parsed.build) || APP_BUILD, source: 'pwa-ota' };
        }
      }
    } catch {}
    return { version: APP_VERSION, build: APP_BUILD, source: window.CadenceNative ? 'apk-bundled' : 'web' };
  }

  function normalizeUpdateBaseUrl(rawUrl) {
    const cleaned = String(rawUrl || '').trim().replace(/\/+$/, '');
    return cleaned || 'https://prasanna-avhad.github.io/cadence-habits';
  }

  function compareVersions(remote, local) {
    const rb = Number(remote.build) || 0;
    const lb = Number(local.build) || 0;
    if (rb !== lb) return rb > lb;
    const rp = String(remote.version || '0').split('.').map(Number);
    const lp = String(local.version || '0').split('.').map(Number);
    for (let i = 0; i < Math.max(rp.length, lp.length); i++) {
      const a = rp[i] || 0;
      const b = lp[i] || 0;
      if (a !== b) return a > b;
    }
    return false;
  }

  function updateNavDot() {
    const profileNav = document.querySelector('.nav-item[data-tab="profile"]');
    if (!profileNav) return;
    profileNav.classList.toggle('has-update', Boolean(updateState.pending));
  }

  async function checkForUpdates(silent = false) {
    const baseUrl = normalizeUpdateBaseUrl(state.settings.updateUrl);
    updateState.status = 'checking';
    updateState.message = 'Checking update server…';
    if (!silent && activeTab === 'profile') renderProfile();

    try {
      const res = await fetch(`${baseUrl}/version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(res.status === 404 ? 'No version.json published at Update URL yet.' : `Server returned HTTP ${res.status}`);
      }
      const remote = await res.json();
      const local = getActiveVersionInfo();
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      updateState.lastChecked = nowTime;

      if (compareVersions(remote, local)) {
        updateState.status = 'available';
        updateState.pending = remote;
        updateState.message = `v${remote.version} (Build ${remote.build}) is ready to install.`;
        updateNavDot();
        if (!silent) showToast(`Update v${remote.version} available!`);
      } else {
        updateState.status = 'uptodate';
        updateState.pending = null;
        updateState.message = `You're on the latest version (v${local.version}).`;
        updateNavDot();
        if (!silent) showToast('Cadence is up to date');
      }
    } catch (err) {
      updateState.status = 'error';
      const rawMsg = err && err.message ? err.message : '';
      if (!navigator.onLine) {
        updateState.message = 'Offline — connect to the internet to check for updates.';
      } else if (/failed to fetch|networkerror|load failed/i.test(rawMsg)) {
        updateState.message = 'Could not reach update source yet. Make sure GitHub Pages (or your Update URL) is live.';
      } else {
        updateState.message = rawMsg || 'Could not reach update source.';
      }
      if (!silent) showToast('Could not reach update source');
    }

    if (activeTab === 'profile') renderProfile();
  }

  async function applyOtaUpdate() {
    const remote = updateState.pending;
    if (!remote) return;
    const baseUrl = normalizeUpdateBaseUrl(state.settings.updateUrl);
    const files = Array.isArray(remote.files) && remote.files.length
      ? remote.files
      : ['index.html', 'styles.css', 'app.js', 'manifest.json', 'icon.svg', 'sw.js'];

    updateState.status = 'downloading';
    updateState.message = `Downloading v${remote.version} (${files.length} files)…`;
    if (activeTab === 'profile') renderProfile();

    try {
      // Native Android APK atomic OTA update (preserves 100% of localStorage!)
      if (window.CadenceNative && typeof window.CadenceNative.downloadUpdate === 'function') {
        const resultRaw = window.CadenceNative.downloadUpdate(baseUrl, JSON.stringify(remote));
        const resObj = JSON.parse(resultRaw || '{}');
        if (!resObj.ok) throw new Error(resObj.error || 'Native update failed');
        updateState.pending = null;
        updateNavDot();
        showToast(`Updated to v${remote.version}! Reloading…`);
        setTimeout(() => location.reload(), 650);
        return;
      }

      // Browser / PWA OTA update via Cache API
      const cache = ('caches' in window) ? await caches.open('cadence-habits-ota') : null;
      for (const file of files) {
        const resp = await fetch(`${baseUrl}/${file}?t=${Date.now()}`, { cache: 'reload' });
        if (!resp.ok) throw new Error(`Failed to fetch ${file}`);
        if (cache) {
          await cache.put(`./${file}`, resp.clone());
        }
      }
      localStorage.setItem(OTA_META_KEY, JSON.stringify({
        version: remote.version,
        build: remote.build,
        updatedAt: getTodayISO()
      }));
      if (navigator.serviceWorker) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.update().catch(() => {})));
      }
      updateState.pending = null;
      updateNavDot();
      showToast(`Updated to v${remote.version}! Reloading…`);
      setTimeout(() => {
        const nextUrl = new URL(location.href);
        nextUrl.searchParams.set('v', String(remote.build || Date.now()));
        location.replace(nextUrl.toString());
      }, 650);
    } catch (err) {
      updateState.status = 'error';
      updateState.message = `Update failed: ${err && err.message ? err.message : 'Please try again.'}`;
      if (activeTab === 'profile') renderProfile();
      showToast('Update failed');
    }
  }

  let state = loadState();
  let activeTab = 'today';
  let homeMode = 'habits'; // 'habits' | 'tasks' (top pill switcher)
  let taskCategoryFilter = 'All';
  let collapsedTaskGroups = { previous: false, today: false, future: false, completed: false };
  let activeWeeksHorizon = 'timeline'; // 'timeline' | 'month' | 'quarter' | 'half' | 'year'
  let selectedDateISO = getTodayISO();
  let reviewMonth = new Date(todayDate().getFullYear(), todayDate().getMonth(), 1);
  let formDraft = { timeOfDay: 'morning', days: [0, 1, 2, 3, 4, 5, 6], color: 'terracotta', icon: 'sun' };
  let goalDraft = { horizon: 'month', color: 'sage' };
  let taskDraft = { category: 'Personal', flagged: false };
  let profileDraft = { avatarColor: 'sage', avatarPhoto: '' };
  let lastMovedId = null;
  let promotingGoalId = null;
  let audioCtx = null;

  const TASK_CATEGORIES = ['All', 'Work', 'Personal', 'Wishlist', 'Errands'];

  /* ---------- Gentle Feedback: Sound, Haptics & Burst ---------- */

  function playChime() {
    if (!state.settings.sound) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const notes = [523.25, 659.25]; // Warm soft C5 -> E5 interval
      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.065);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.065);
        gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.065 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.065 + 0.28);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.065);
        osc.stop(now + idx * 0.065 + 0.3);
      });
    } catch {
      // Ignore audio failures gracefully
    }
  }

  function haptic(ms = 12) {
    if (!state.settings.haptics) return;
    if (navigator.vibrate) {
      try { navigator.vibrate(ms); } catch {}
    }
  }

  function spawnBurst(originEl, colorHex) {
    const layer = document.getElementById('burstLayer');
    if (!layer || !originEl) return;
    const layerRect = layer.getBoundingClientRect();
    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2 - layerRect.left;
    const cy = rect.top + rect.height / 2 - layerRect.top;

    const palette = [colorHex, '#F0B449', '#5E8B6E', '#E3B08E'];
    const count = 10;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'burst-particle';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const dist = 24 + Math.random() * 24;
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.background = palette[i % palette.length];
      p.style.width = `${5 + Math.random() * 4}px`;
      p.style.height = p.style.width;
      p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      p.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
      layer.appendChild(p);
      setTimeout(() => p.remove(), 650);
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  /* ---------- Habit Queries & Analytics ---------- */

  function isHabitScheduled(habit, dateISO) {
    const d = parseISO(dateISO);
    const dow = d.getDay();
    return Array.isArray(habit.days) && habit.days.includes(dow);
  }

  function isHabitDone(habitId, dateISO) {
    const list = state.completions[dateISO];
    return Array.isArray(list) && list.includes(habitId);
  }

  function getHabitsForDate(dateISO) {
    return state.habits.filter((h) => isHabitScheduled(h, dateISO));
  }

  function getCompletionRatio(dateISO) {
    const scheduled = getHabitsForDate(dateISO);
    if (!scheduled.length) return { done: 0, total: 0, pct: 0 };
    const done = scheduled.filter((h) => isHabitDone(h.id, dateISO)).length;
    return { done, total: scheduled.length, pct: done / scheduled.length };
  }

  function getHabitStreak(habit) {
    const today = todayDate();
    let streak = 0;
    let d = new Date(today);
    const todayISO = toISO(d);

    // If today isn't ticked yet (and is scheduled), count streak ending yesterday
    if (isHabitScheduled(habit, todayISO) && !isHabitDone(habit.id, todayISO)) {
      d = addDays(d, -1);
    }

    for (let i = 0; i < 365; i++) {
      const iso = toISO(d);
      if (iso < habit.createdAt && !isHabitDone(habit.id, iso)) break;
      if (!isHabitScheduled(habit, iso)) {
        d = addDays(d, -1);
        continue;
      }
      if (isHabitDone(habit.id, iso)) {
        streak++;
        d = addDays(d, -1);
      } else {
        break;
      }
    }
    return streak;
  }

  function getOverallDailyStreak() {
    if (!state.habits.length) return 0;
    const today = todayDate();
    let d = new Date(today);
    const todayRatio = getCompletionRatio(toISO(d));
    if (todayRatio.total > 0 && todayRatio.done === 0) {
      d = addDays(d, -1);
    }
    let streak = 0;
    for (let i = 0; i < 365; i++) {
      const iso = toISO(d);
      const r = getCompletionRatio(iso);
      if (r.total === 0) {
        d = addDays(d, -1);
        continue;
      }
      if (r.done > 0) {
        streak++;
        d = addDays(d, -1);
      } else {
        break;
      }
    }
    return streak;
  }

  function getBestDailyStreak() {
    const keys = Object.keys(state.completions).sort();
    if (!keys.length) return 0;
    let best = 0;
    let current = 0;
    let prev = null;
    keys.forEach((iso) => {
      if ((state.completions[iso] || []).length === 0) return;
      const cur = parseISO(iso);
      if (prev && diffDays(cur, prev) === 1) {
        current++;
      } else {
        current = 1;
      }
      if (current > best) best = current;
      prev = cur;
    });
    return best;
  }

  function getTotalCheckIns() {
    return Object.values(state.completions).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);
  }

  function getHabitRate(habit, daysBack = 30) {
    const today = todayDate();
    let scheduled = 0;
    let done = 0;
    for (let i = 0; i < daysBack; i++) {
      const iso = toISO(addDays(today, -i));
      if (iso < habit.createdAt) continue;
      if (!isHabitScheduled(habit, iso)) continue;
      scheduled++;
      if (isHabitDone(habit.id, iso)) done++;
    }
    return scheduled === 0 ? 0 : Math.round((done / scheduled) * 100);
  }

  function getHabitsAddedInWeek(weekNum) {
    return state.habits.filter((h) => Number(h.weekAdded) === weekNum);
  }

  function getWeeklyStreak(currentWeek) {
    let s = 0;
    for (let w = currentWeek; w >= 1; w--) {
      if (getHabitsAddedInWeek(w).length > 0) s++;
      else if (w < currentWeek) break;
    }
    return s;
  }

  function greetingForHour() {
    const h = new Date().getHours();
    const base = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
    const rawName = (state.profile && state.profile.name ? state.profile.name.trim() : '');
    const firstName = rawName && rawName.toLowerCase() !== 'guest' ? rawName.split(/\s+/)[0] : '';
    return firstName ? `${base}, ${firstName}` : base;
  }

  /* ---------- Actions ---------- */

  function toggleHabitCheck(habitId, dateISO, originEl) {
    if (!state.completions[dateISO]) state.completions[dateISO] = [];
    const list = state.completions[dateISO];
    const idx = list.indexOf(habitId);
    let checked = false;

    if (idx === -1) {
      list.push(habitId);
      checked = true;
      haptic(14);
      playChime();
      const habit = state.habits.find((h) => h.id === habitId);
      if (habit && originEl) {
        spawnBurst(originEl, getColor(habit.color).hex);
      }
      // Check if all habits for this date are now completed
      const r = getCompletionRatio(dateISO);
      if (r.total > 0 && r.done === r.total) {
        showToast('Every habit ticked off today. Well done.');
      }
    } else {
      list.splice(idx, 1);
      if (list.length === 0) delete state.completions[dateISO];
      haptic(8);
    }

    saveState();

    // Update smoothly in place if on Today view so animation feels tactile
    const card = originEl ? originEl.closest('.habit-card') : null;
    if (activeTab === 'today' && card) {
      card.classList.toggle('completed', checked);
      if (checked) {
        originEl.classList.remove('pop');
        void originEl.offsetWidth;
        originEl.classList.add('pop');
      }
      setTimeout(() => renderToday(), checked ? 260 : 80);
    } else {
      renderActiveView();
    }
  }

  /* ---------- Rendering: Today View ---------- */

  function renderToday() {
    const el = document.getElementById('view-today');
    const todayISO = getTodayISO();
    const selDate = parseISO(selectedDateISO);
    const isToday = selectedDateISO === todayISO;
    const currentWeek = getWeekNumber(todayISO);
    const weekHabits = getHabitsAddedInWeek(currentWeek);
    const weekMet = weekHabits.length > 0;

    const scheduled = getHabitsForDate(selectedDateISO);
    const ratio = getCompletionRatio(selectedDateISO);
    const overallStreak = getOverallDailyStreak();

    // SVG Progress ring math (r=25, C=157.08)
    const circ = 2 * Math.PI * 25;
    const offset = circ * (1 - (ratio.total ? ratio.pct : 0));

    // Title
    const eyebrow = isToday
      ? `${WEEKDAY_FULL[selDate.getDay()]}, ${MONTH_FULL[selDate.getMonth()]} ${selDate.getDate()}`
      : `${MONTH_FULL[selDate.getMonth()]} ${selDate.getDate()}, ${selDate.getFullYear()}`;
    const heading = isToday ? greetingForHour() : WEEKDAY_FULL[selDate.getDay()];

    // 7-day Monday strip for the week containing selectedDate
    const selMon = startOfMondayWeek(selDate);
    let stripHtml = '';
    for (let i = 0; i < 7; i++) {
      const d = addDays(selMon, i);
      const iso = toISO(d);
      const r = getCompletionRatio(iso);
      const indClass = r.total > 0 && r.done === r.total ? 'full' : r.done > 0 ? 'partial' : '';
      const classes = [
        'day-pill',
        iso === selectedDateISO ? 'selected' : '',
        iso === todayISO ? 'today' : '',
        iso > todayISO ? 'future' : ''
      ].filter(Boolean).join(' ');

      stripHtml += `
        <button class="${classes}" type="button" data-select-date="${iso}" aria-label="${WEEKDAY_FULL[d.getDay()]} ${d.getDate()}">
          <span class="day-pill-name">${DAY_NAMES[d.getDay()].slice(0, 2)}</span>
          <span class="day-pill-num">${d.getDate()}</span>
          <span class="day-pill-indicator ${indClass}"></span>
        </button>
      `;
    }

    // Weekly Goal dots (show up to 6 weeks window around currentWeek)
    const startW = Math.max(1, currentWeek - 3);
    const endW = Math.max(startW + 4, currentWeek + 1);
    let dotsHtml = '';
    for (let w = startW; w <= endW; w++) {
      const met = getHabitsAddedInWeek(w).length > 0;
      const cls = ['w-dot', met ? 'met' : '', w === currentWeek ? 'current' : ''].filter(Boolean).join(' ');
      dotsHtml += `<span class="${cls}">W${w}</span>`;
    }

    const weeklyCardHtml = weekMet
      ? `
        <div class="weekly-goal-card completed">
          <div class="weekly-goal-top">
            <div>
              <div class="weekly-goal-badge">✓ Week ${currentWeek} goal met</div>
              <p class="weekly-goal-title">Added: ${escapeHtml(weekHabits[weekHabits.length - 1].name)}</p>
              <p class="weekly-goal-sub">Focus on making this week’s habit effortless.</p>
            </div>
            <button class="weekly-goal-cta" type="button" data-goto="weeks">Roadmap</button>
          </div>
          <div class="weekly-dots-strip">
            ${dotsHtml}
            <span class="w-dot-label">${state.habits.length} total habits</span>
          </div>
        </div>
      `
      : `
        <div class="weekly-goal-card">
          <div class="weekly-goal-top">
            <div>
              <div class="weekly-goal-badge">Week ${currentWeek} goal · 1 new habit</div>
              <p class="weekly-goal-title">Time to plant one tiny habit</p>
              <p class="weekly-goal-sub">Keep it under 2 minutes so it sticks.</p>
            </div>
            <button class="weekly-goal-cta" type="button" id="weeklyPromptAddBtn">+ Add</button>
          </div>
          <div class="weekly-dots-strip">
            ${dotsHtml}
            <span class="w-dot-label">${getWeeklyStreak(currentWeek - 1)} wk streak</span>
          </div>
        </div>
      `;

    // Summary Card messaging
    let summaryHeadline = 'Start with one small check';
    if (ratio.total === 0) summaryHeadline = 'A quiet, open day';
    else if (ratio.done === ratio.total) summaryHeadline = 'Every habit complete';
    else if (ratio.done === 0) summaryHeadline = `${ratio.total} small ${ratio.total === 1 ? 'vote' : 'votes'} waiting`;
    else summaryHeadline = `${ratio.total - ratio.done} left to finish strong`;

    // Group habits by time of day, strictly preserving user's saved manual order
    const byOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0);
    const orderedVisualHabits = [];
    TIME_GROUPS.forEach((group) => {
      scheduled
        .filter((h) => (h.timeOfDay || 'anytime') === group.id)
        .sort(byOrder)
        .forEach((h) => orderedVisualHabits.push(h));
    });

    let groupsHtml = '';
    if (!state.habits.length) {
      groupsHtml = `
        <div class="empty-state">
          <div class="all-done-icon">${ICONS.sun}</div>
          <h3 class="empty-state-title">Begin with Week 1</h3>
          <p class="empty-state-text">Pick one small, easy habit to practice this week. You’ll add just one more every week.</p>
          <button class="btn-primary" type="button" id="emptyAddBtn">+ Add your first habit</button>
        </div>
      `;
    } else if (!scheduled.length) {
      groupsHtml = `
        <div class="empty-state">
          <h3 class="empty-state-title">Rest day</h3>
          <p class="empty-state-text">No habits are scheduled for ${WEEKDAY_FULL[selDate.getDay()]}.</p>
        </div>
      `;
    } else {
      TIME_GROUPS.forEach((group) => {
        const list = scheduled.filter((h) => (h.timeOfDay || 'anytime') === group.id).sort(byOrder);
        if (!list.length) return;
        const gDone = list.filter((h) => isHabitDone(h.id, selectedDateISO)).length;
        groupsHtml += `
          <div class="section-heading">
            <span class="section-label">${group.label}</span>
            <span class="section-count">${gDone} / ${list.length}</span>
          </div>
          <div class="habit-list">
            ${list.map((h) => renderHabitCard(h, selectedDateISO)).join('')}
          </div>
        `;
      });
    }

    // All done card
    const allDoneHtml = ratio.total > 0 && ratio.done === ratio.total
      ? `
        <div class="all-done-card">
          <div class="all-done-icon">${ICONS.star}</div>
          <h3 class="all-done-title">Quietly remarkable.</h3>
          <p class="all-done-quote">“You just cast ${ratio.total} ${ratio.total === 1 ? 'vote' : 'votes'} for the person you’re becoming.”</p>
        </div>
      `
      : '';

    const quote = QUOTES[Math.floor(diffDays(selDate, new Date(2026, 0, 1)) % QUOTES.length + QUOTES.length) % QUOTES.length];

    // Live pending counts for the top [Habits] [Tasks] pill switcher
    const habitsPending = Math.max(0, ratio.total - ratio.done);
    const tasksPending = state.tasks.filter((t) => !t.done).length;

    // Top [Habits] [Tasks] pill switcher (no camera-reference circle)
    const topChromeHtml = `
      <div class="home-top-chrome">
        <div class="home-mode-tabs" role="tablist" aria-label="Home sections">
          <button type="button" role="tab" aria-selected="${homeMode === 'habits'}"
            class="home-mode-pill ${homeMode === 'habits' ? 'active-habits' : ''}"
            data-home-mode="habits">
            <span>Habits</span>
            <span class="mode-count">${habitsPending}</span>
          </button>
          <button type="button" role="tab" aria-selected="${homeMode === 'tasks'}"
            class="home-mode-pill ${homeMode === 'tasks' ? 'active-tasks' : ''}"
            data-home-mode="tasks">
            <span>Tasks</span>
            <span class="mode-count">${tasksPending}</span>
          </button>
        </div>
      </div>
    `;

    // Sync shell visual theme (Atoms cream vs Schedule Planner airy sky-blue)
    const shell = document.getElementById('appShell');
    if (shell) shell.classList.toggle('mode-tasks', activeTab === 'today' && homeMode === 'tasks');
    const fab = document.getElementById('fabAdd');
    if (fab) {
      fab.setAttribute('aria-label',
        activeTab === 'today' && homeMode === 'tasks' ? 'Add new task' :
        activeTab === 'weeks' && activeWeeksHorizon !== 'timeline' ? 'Add horizon goal' :
        'Add new habit'
      );
    }

    if (homeMode === 'tasks') {
      el.innerHTML = `${topChromeHtml}${renderTasksPlanner(todayISO)}`;
      return;
    }

    el.innerHTML = `
      ${topChromeHtml}

      <header class="today-header">
        <div>
          <p class="eyebrow">${escapeHtml(eyebrow)}</p>
          <h1 class="page-title">${escapeHtml(heading)}</h1>
        </div>
        <button class="week-pill-btn" type="button" data-goto="weeks" aria-label="Open weekly journey">
          <span class="week-pill-dot ${weekMet ? 'done' : ''}"></span>
          Week ${currentWeek}
        </button>
      </header>

      <div class="week-strip" role="group" aria-label="Select day">
        ${stripHtml}
      </div>

      <div class="summary-card">
        <div class="progress-ring-wrap">
          <svg class="progress-ring" viewBox="0 0 60 60">
            <circle class="ring-track" cx="30" cy="30" r="25"></circle>
            <circle class="ring-fill ${ratio.total > 0 && ratio.done === ratio.total ? 'complete' : ''}"
              cx="30" cy="30" r="25"
              stroke-dasharray="${circ.toFixed(2)}"
              stroke-dashoffset="${offset.toFixed(2)}"></circle>
          </svg>
          <div class="ring-center">${ratio.done}/${ratio.total}</div>
        </div>
        <div class="summary-body">
          <h2 class="summary-title">${escapeHtml(summaryHeadline)}</h2>
          <div class="summary-meta">
            <span class="meta-chip">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2s4 3.6 4 8a5 5 0 1 1-10 0c0-2.6 1.5-4.7 2.4-5.7 0 2.2 1.2 3.2 2 3.2C11.7 5.5 13 2 13 2z"/></svg>
              ${overallStreak}d streak
            </span>
            <span>·</span>
            <span>${Math.round(ratio.pct * 100)}% today</span>
          </div>
        </div>
      </div>

      ${weeklyCardHtml}

      ${groupsHtml}

      ${scheduled.length ? `<p class="gesture-hint">Swipe right to check · left to uncheck · Hold to reorder</p>` : ''}

      ${allDoneHtml}

      <div class="daily-quote-card">
        <p class="quote-text">“${escapeHtml(quote.text)}”</p>
        <p class="quote-author">${escapeHtml(quote.author)}</p>
      </div>
    `;
  }

  /* ---------- To-Do List - Schedule Planner Mode (Tasks Tab) ---------- */

  function formatTaskDateLabel(iso, todayISO) {
    if (!iso) return '';
    if (iso === todayISO) return 'Today';
    const d = parseISO(iso);
    const diff = diffDays(d, parseISO(todayISO));
    if (diff === -1) return 'Yesterday';
    if (diff === 1) return 'Tomorrow';
    return `${MONTH_NAMES[d.getMonth()]} ${d.getDate()}`;
  }

  function formatTime12(timeStr) {
    if (!timeStr || !/^\d{2}:\d{2}$/.test(timeStr)) return '';
    const [hh, mm] = timeStr.split(':').map(Number);
    const suffix = hh >= 12 ? 'PM' : 'AM';
    const h12 = hh % 12 === 0 ? 12 : hh % 12;
    return `${h12}:${pad(mm)} ${suffix}`;
  }

  function renderPlannerTaskRow(t, todayISO) {
    const isOverdue = !t.done && t.date && t.date < todayISO;
    const isFlagged = Boolean(t.flagged || t.important);
    const cat = t.category || 'Personal';
    const catCls = `cat-${cat.toLowerCase()}`;
    const dateLabel = formatTaskDateLabel(t.date, todayISO);
    const timeLabel = formatTime12(t.time);
    const flashCls = lastMovedId === t.id ? 'reorder-flash' : '';

    return `
      <div class="swipe-row task-swipe" data-gesture-type="task" data-gesture-id="${t.id}">
        <div class="swipe-bg" aria-hidden="true">
          <span class="swipe-bg-left">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
            Done
          </span>
          <span class="swipe-bg-right">
            Undo
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>
          </span>
        </div>
        <article class="planner-task-card ${t.done ? 'completed' : ''} ${isFlagged ? 'flagged' : ''} ${flashCls}" data-edit-task="${t.id}">
          <button class="planner-check-btn" type="button" data-toggle-task="${t.id}" aria-label="${t.done ? 'Uncheck' : 'Complete'} ${escapeHtml(t.title)}" aria-pressed="${t.done}">
            <span class="planner-circle">
              <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>
            </span>
          </button>

          <div class="planner-task-body">
            <p class="planner-task-title">${escapeHtml(t.title)}</p>
            <div class="planner-task-meta">
              ${dateLabel ? `
                <span class="planner-meta-item ${isOverdue ? 'overdue' : ''}">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
                  ${escapeHtml(dateLabel)}${timeLabel ? ' · ' + escapeHtml(timeLabel) : ''}
                </span>
              ` : ''}
              <span class="planner-cat-tag ${catCls}">${escapeHtml(cat)}</span>
              ${t.notes ? `<span class="planner-meta-item" title="Has notes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/></svg></span>` : ''}
            </div>
          </div>

          <button class="planner-flag-btn ${isFlagged ? 'flagged' : ''}" type="button" data-flag-task="${t.id}" aria-label="${isFlagged ? 'Remove flag' : 'Flag priority'}">
            <svg viewBox="0 0 24 24" fill="${isFlagged ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 3v18M5 4h11l-2.5 4.5L16 13H5" />
            </svg>
          </button>
        </article>
      </div>
    `;
  }

  function renderTasksPlanner(todayISO) {
    const catsHtml = TASK_CATEGORIES.map((c) => `
      <button type="button" class="planner-cat-pill ${taskCategoryFilter === c ? 'active' : ''}" data-task-filter="${c}">${c}</button>
    `).join('');

    const filtered = state.tasks.filter((t) => {
      if (taskCategoryFilter === 'All') return true;
      return (t.category || 'Personal') === taskCategoryFilter;
    });

    // Strictly respect manual saved order so tasks never jump until moved again
    const byOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0);

    const previous = filtered.filter((t) => !t.done && t.date && t.date < todayISO).sort(byOrder);
    const todayList = filtered.filter((t) => !t.done && (!t.date || t.date === todayISO)).sort(byOrder);
    const future = filtered.filter((t) => !t.done && t.date && t.date > todayISO).sort(byOrder);
    const completed = filtered.filter((t) => t.done).sort(byOrder);

    const renderGroup = (key, title, list) => {
      if (!list.length) return '';
      const isCollapsed = Boolean(collapsedTaskGroups[key]);
      return `
        <div class="planner-group ${isCollapsed ? 'collapsed' : ''}">
          <button type="button" class="planner-group-head" data-toggle-group="${key}" aria-expanded="${!isCollapsed}">
            <span class="planner-group-title">${title}</span>
            <span class="planner-group-count">${list.length}</span>
            <svg class="planner-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
          </button>
          <div class="planner-list">
            ${list.map((t) => renderPlannerTaskRow(t, todayISO)).join('')}
          </div>
        </div>
      `;
    };

    const anyGroups = previous.length || todayList.length || future.length || completed.length;

    const groupsContent = anyGroups
      ? `
        ${renderGroup('previous', 'Previous', previous)}
        ${renderGroup('today', 'Today', todayList)}
        ${renderGroup('future', 'Future', future)}
        ${renderGroup('completed', 'Completed Today', completed)}
        <p class="gesture-hint">Swipe right to check · left to uncheck · Hold to reorder</p>
      `
      : `
        <div class="planner-empty-state">
          <div class="planner-empty-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
          </div>
          <h3 class="planner-empty-title">${taskCategoryFilter === 'All' ? 'All clear' : `No ${escapeHtml(taskCategoryFilter)} tasks`}</h3>
          <p class="planner-empty-text">Add a quick to-do above or tap the blue <strong>+</strong> button to schedule one with a date, time, and flag.</p>
        </div>
      `;

    return `
      <div class="planner-cats" role="tablist" aria-label="Task categories">${catsHtml}</div>

      <form class="planner-quick-bar" id="taskQuickForm">
        <input class="planner-quick-input" id="taskQuickInput" type="text" maxlength="100" placeholder="Input new task here" />
        <button class="planner-quick-add-btn" type="submit" aria-label="Add task">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
        </button>
      </form>

      ${groupsContent}
    `;
  }

  function openTaskForm(taskToEdit = null) {
    const isEdit = Boolean(taskToEdit);
    document.getElementById('taskEditId').value = isEdit ? taskToEdit.id : '';
    document.getElementById('taskSheetEyebrow').textContent = isEdit ? 'Edit Task' : 'New Task';
    document.getElementById('taskSheetTitle').textContent = isEdit ? 'Update scheduled task' : 'Schedule a task';
    document.getElementById('saveTaskBtn').textContent = isEdit ? 'Save task' : 'Add task';
    document.getElementById('deleteTaskSheetBtn').hidden = !isEdit;

    document.getElementById('taskTitleInput').value = isEdit ? taskToEdit.title : '';
    document.getElementById('taskDateInput').value = isEdit ? (taskToEdit.date || getTodayISO()) : selectedDateISO;
    document.getElementById('taskTimeInput').value = isEdit ? (taskToEdit.time || '') : '';
    document.getElementById('taskNotesInput').value = isEdit ? (taskToEdit.notes || '') : '';

    taskDraft = {
      category: isEdit ? (taskToEdit.category || 'Personal') : (taskCategoryFilter !== 'All' ? taskCategoryFilter : 'Personal'),
      flagged: isEdit ? Boolean(taskToEdit.flagged || taskToEdit.important) : false
    };

    document.querySelectorAll('#taskCatPicker .task-cat-choice').forEach((btn) =>
      btn.classList.toggle('active', btn.dataset.taskCat === taskDraft.category)
    );
    const flagBtn = document.getElementById('taskFlagToggle');
    flagBtn.classList.toggle('active', taskDraft.flagged);
    flagBtn.setAttribute('aria-pressed', String(taskDraft.flagged));

    openSheet('taskSheet');
    if (!isEdit) {
      setTimeout(() => document.getElementById('taskTitleInput').focus(), 300);
    }
  }

  function moveHabit(habitId, dir) {
    const habit = state.habits.find((h) => h.id === habitId);
    if (!habit) return;
    const curGroupId = habit.timeOfDay || 'anytime';
    const curGroupList = getHabitsForDate(selectedDateISO)
      .filter((h) => (h.timeOfDay || 'anytime') === curGroupId)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    const idx = curGroupList.findIndex((h) => h.id === habitId);
    const targetIdx = idx + dir;

    if (targetIdx >= 0 && targetIdx < curGroupList.length) {
      // Swap within same time-of-day group
      const other = curGroupList[targetIdx];
      const tempOrder = habit.order ?? 0;
      habit.order = other.order ?? 0;
      other.order = tempOrder;
      // Guarantee strict separation if orders were ever equal
      if (habit.order === other.order) {
        const sortedAll = [...state.habits].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        sortedAll.forEach((item, i) => { item.order = i; });
        const aOrder = habit.order;
        habit.order = other.order;
        other.order = aOrder;
      }
    } else {
      // Move into adjacent time-of-day group (Morning <-> Afternoon <-> Evening <-> Anytime)
      const gIdx = TIME_GROUPS.findIndex((g) => g.id === curGroupId);
      const nextGIdx = gIdx + dir;
      if (nextGIdx < 0 || nextGIdx >= TIME_GROUPS.length) return;
      const nextGroup = TIME_GROUPS[nextGIdx];
      habit.timeOfDay = nextGroup.id;
      const siblings = state.habits
        .filter((h) => h.id !== habit.id && (h.timeOfDay || 'anytime') === nextGroup.id)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      if (dir > 0) {
        habit.order = siblings.length ? (siblings[0].order ?? 0) - 1 : 0;
      } else {
        habit.order = siblings.length ? (siblings[siblings.length - 1].order ?? 0) + 1 : 0;
      }
      // Normalize orders cleanly
      const allSorted = [...state.habits].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      allSorted.forEach((item, i) => { item.order = i; });
      showToast(`Moved to ${nextGroup.label}`);
    }

    lastMovedId = habitId;
    saveState();
    renderToday();
    setTimeout(() => { if (lastMovedId === habitId) lastMovedId = null; }, 500);
  }

  function moveTask(taskId, dir) {
    const task = state.tasks.find((t) => t.id === taskId);
    if (!task) return;
    const todayISO = getTodayISO();
    const filtered = state.tasks.filter((t) =>
      taskCategoryFilter === 'All' ? true : (t.category || 'Personal') === taskCategoryFilter
    );
    const getGroupKey = (t) => {
      if (t.done) return 'completed';
      if (t.date && t.date < todayISO) return 'previous';
      if (t.date && t.date > todayISO) return 'future';
      return 'today';
    };
    const key = getGroupKey(task);
    const groupList = filtered
      .filter((t) => getGroupKey(t) === key)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    const idx = groupList.findIndex((t) => t.id === taskId);
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= groupList.length) return;

    const other = groupList[targetIdx];
    const tmp = task.order ?? 0;
    task.order = other.order ?? 0;
    other.order = tmp;
    if (task.order === other.order) {
      const allSorted = [...state.tasks].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      allSorted.forEach((item, i) => { item.order = i; });
      const swap = task.order;
      task.order = other.order;
      other.order = swap;
    }

    lastMovedId = taskId;
    saveState();
    renderToday();
    setTimeout(() => { if (lastMovedId === taskId) lastMovedId = null; }, 500);
  }

  function renderHabitCard(habit, dateISO) {
    const color = getColor(habit.color);
    const done = isHabitDone(habit.id, dateISO);
    const streak = getHabitStreak(habit);
    const subParts = [];
    if (habit.cue) subParts.push(habit.cue);
    if (state.settings.showTwoMin && habit.twoMin) subParts.push(`2m: ${habit.twoMin}`);
    const subText = subParts.join(' · ') || (habit.identity ? `Becoming ${habit.identity}` : `Added in Week ${habit.weekAdded}`);
    const flashCls = lastMovedId === habit.id ? 'reorder-flash' : '';

    return `
      <div class="swipe-row" data-gesture-type="habit" data-gesture-id="${habit.id}">
        <div class="swipe-bg" aria-hidden="true">
          <span class="swipe-bg-left">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
            Done
          </span>
          <span class="swipe-bg-right">
            Undo
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>
          </span>
        </div>
        <article class="habit-card ${done ? 'completed' : ''} ${flashCls}"
          style="--habit-color:${color.hex}; --habit-tint:${color.tint};"
          data-open-habit="${habit.id}">
          <button class="check-btn" type="button"
            data-check-habit="${habit.id}"
            data-check-date="${dateISO}"
            aria-label="${done ? 'Uncheck' : 'Mark complete'} ${escapeHtml(habit.name)}"
            aria-pressed="${done}">
            <span class="checkbox-box">
              <svg class="checkbox-svg" viewBox="0 0 24 24">
                <path d="M5 12.5l4.5 4.5L19 7.5"></path>
              </svg>
            </span>
          </button>

          <div class="habit-content">
            <div class="habit-title-row">
              <h3 class="habit-title">${escapeHtml(habit.name)}</h3>
            </div>
            <p class="habit-sub">${escapeHtml(subText)}</p>
          </div>

          <div class="habit-right">
            <div class="habit-icon-badge" aria-hidden="true">
              ${ICONS[habit.icon] || ICONS.star}
            </div>
            <div class="habit-badges-mini">
              <span class="mini-tag">W${habit.weekAdded}</span>
              ${streak > 0 ? `<span class="mini-tag streak">${streak}d</span>` : ''}
            </div>
          </div>
        </article>
      </div>
    `;
  }

  /* ---------- Rendering: Weeks Roadmap View ---------- */

  function renderWeeks() {
    const el = document.getElementById('view-weeks');
    const currentWeek = getWeekNumber(getTodayISO());
    const maxHabitWeek = state.habits.reduce((m, h) => Math.max(m, Number(h.weekAdded) || 1), 1);
    const totalWeeksShown = Math.max(currentWeek + 1, maxHabitWeek);
    const weeklyStreak = getWeeklyStreak(currentWeek);

    const weeksWithHabit = new Set(state.habits.map((h) => Number(h.weekAdded))).size;
    const milestonesHtml = HORIZONS.map((m) => {
      const queuedCount = state.plannedGoals.filter((g) => g.horizon === m.id).length;
      const reached = state.habits.length >= m.target;
      const isSelected = activeWeeksHorizon === m.id;
      const subText = queuedCount > 0 ? `${queuedCount} saved` : `${m.target} habits`;
      return `
        <button type="button" class="milestone-chip ${reached ? 'reached' : ''} ${isSelected ? 'active' : ''}" data-horizon-tab="${m.id}" aria-pressed="${isSelected}">
          <div class="milestone-dot">${reached ? '✓' : m.target}</div>
          <div>
            <div class="milestone-title">${m.label}</div>
            <div class="milestone-sub">${subText}</div>
          </div>
        </button>
      `;
    }).join('');

    const minTimelineWeek = Math.max(1, totalWeeksShown - 103);
    let timelineHtml = '';
    for (let w = totalWeeksShown; w >= minTimelineWeek; w--) {
      const range = getWeekRange(w);
      const list = getHabitsAddedInWeek(w);
      const met = list.length > 0;
      const isCurrent = w === currentWeek;
      const isUpcoming = w > currentWeek;

      let statusText = met ? 'Goal met' : 'Skipped';
      let statusCls = met ? 'met' : '';
      if (isCurrent && !met) {
        statusText = 'This week';
        statusCls = 'open';
      } else if (isUpcoming) {
        statusText = 'Up next';
      }

      const habitsHtml = list.map((h) => {
        const c = getColor(h.color);
        const rate = getHabitRate(h, 30);
        return `
          <div class="timeline-habit-row" data-open-habit="${h.id}">
            <span class="th-dot" style="background:${c.hex}"></span>
            <span class="th-name">${escapeHtml(h.name)}</span>
            <span class="th-rate">${rate}%</span>
          </div>
        `;
      }).join('');

      let bodyContent = '';
      if (habitsHtml) {
        bodyContent = `<div class="timeline-habits">${habitsHtml}</div>`;
        if (isCurrent) {
          bodyContent += `<div style="margin-top:10px;"><button class="link-pill" type="button" data-add-for-week="${w}">+ Add another habit</button></div>`;
        }
      } else if (isCurrent) {
        bodyContent = `
          <p class="timeline-empty">One small addition keeps your compounding chain alive.</p>
          <button class="weekly-goal-cta" style="margin-top:10px;" type="button" data-add-for-week="${w}">+ Add Week ${w} habit</button>
        `;
      } else if (isUpcoming) {
        bodyContent = `<p class="timeline-empty">Next week’s empty slot — plan ahead if something feels inspiring.</p>`;
      } else {
        bodyContent = `<p class="timeline-empty">No new habit logged this week. That’s okay — consistency matters more.</p>`;
      }

      timelineHtml += `
        <div class="timeline-item">
          <div class="timeline-node ${met ? 'met' : ''} ${isCurrent ? 'current' : ''}">
            ${met ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : ''}
          </div>
          <div class="timeline-card ${isCurrent ? 'current' : ''} ${isUpcoming ? 'upcoming' : ''}">
            <div class="timeline-head">
              <div>
                <div class="timeline-week">Week ${w}</div>
                <div class="timeline-dates">${range.label}</div>
              </div>
              <span class="timeline-status ${statusCls}">${statusText}</span>
            </div>
            ${bodyContent}
          </div>
        </div>
      `;
    }

    el.innerHTML = `
      <header>
        <p class="eyebrow">1 New Habit / Week</p>
        <h1 class="page-title">Your Weekly Stack</h1>
        <p class="page-subtitle">Each week adds one tiny building block onto the last.</p>
      </header>

      <div class="weeks-hero">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <div>
            <div class="eyebrow" style="margin-bottom:2px;">Current Chapter</div>
            <div style="font-family:var(--font-serif);font-size:22px;font-weight:500;">Week ${currentWeek} of 52</div>
          </div>
          <button class="weekly-goal-cta" type="button" data-add-for-week="${currentWeek}">+ New habit</button>
        </div>
        <div class="weeks-hero-stats">
          <div>
            <div class="hero-stat-num">${state.habits.length}</div>
            <div class="hero-stat-label">Habits built</div>
          </div>
          <div>
            <div class="hero-stat-num">${weeksWithHabit}</div>
            <div class="hero-stat-label">Weeks logged</div>
          </div>
          <div>
            <div class="hero-stat-num">${weeklyStreak}</div>
            <div class="hero-stat-label">Week streak</div>
          </div>
        </div>
      </div>

      <div class="milestone-track" role="tablist" aria-label="Goal horizons">${milestonesHtml}</div>

      ${activeWeeksHorizon === 'timeline' ? `<div class="timeline">${timelineHtml}</div>` : renderHorizonPanel(activeWeeksHorizon, currentWeek)}
    `;
  }

  function renderHorizonPanel(horizonId, currentWeek) {
    const h = getHorizon(horizonId);
    const items = state.plannedGoals.filter((g) => g.horizon === horizonId);
    const pct = Math.min(100, Math.round((state.habits.length / h.target) * 100));

    const cardsHtml = items.length
      ? `<div class="goal-list">${items.map((g) => {
          const c = getColor(g.color);
          return `
            <article class="goal-card">
              <div class="goal-card-top" data-edit-goal="${g.id}">
                <span class="goal-color-bar" style="background:${c.hex};"></span>
                <div class="goal-body">
                  <h3 class="goal-name">${escapeHtml(g.name)}</h3>
                  ${g.note ? `<p class="goal-note">${escapeHtml(g.note)}</p>` : ''}
                </div>
                <span class="goal-badge">Later</span>
              </div>
              <div class="goal-actions">
                <button type="button" class="promote-btn" data-promote-goal="${g.id}">
                  Move to Week ${currentWeek} →
                </button>
                <div class="goal-sub-actions">
                  <button type="button" class="goal-text-btn" data-edit-goal="${g.id}">Edit</button>
                  <button type="button" class="goal-text-btn danger" data-delete-goal="${g.id}">Delete</button>
                </div>
              </div>
            </article>
          `;
        }).join('')}</div>`
      : `
        <div class="empty-state" style="margin-top:6px;">
          <h3 class="empty-state-title">No ${escapeHtml(h.label.toLowerCase())} goals saved</h3>
          <p class="empty-state-text">Park important-but-not-urgent habits here until you’re ready to introduce them in a future week.</p>
          <button class="btn-primary" type="button" data-add-goal="${h.id}">+ Save a ${escapeHtml(h.label)} habit</button>
        </div>
      `;

    return `
      <button type="button" class="back-timeline-btn" data-horizon-tab="timeline">← Back to weekly timeline</button>

      <div class="horizon-card">
        <div class="horizon-header">
          <div>
            <p class="eyebrow" style="color:var(--sun-deep);margin-bottom:2px;">Important · Not Urgent</p>
            <h2 class="horizon-title">${escapeHtml(h.full)}</h2>
            <p class="horizon-desc">${escapeHtml(h.desc)}</p>
          </div>
          <button type="button" class="weekly-goal-cta" data-add-goal="${h.id}">+ Add</button>
        </div>
        <div class="horizon-progress-bar">
          <div class="horizon-progress-fill" style="width:${pct}%;"></div>
        </div>
        <div class="horizon-meta-row">
          <span>${state.habits.length} / ${h.target} active habits</span>
          <span>${items.length} saved for later</span>
        </div>
      </div>

      ${cardsHtml}
    `;
  }

  function populateGoalColorPicker() {
    const wrap = document.getElementById('goalColorPickerRow');
    if (!wrap) return;
    wrap.innerHTML = COLORS.map((c) =>
      `<button type="button" class="color-swatch ${goalDraft.color === c.id ? 'active' : ''}" data-goal-color="${c.id}" style="background:${c.hex}" aria-label="${c.label}"></button>`
    ).join('');
  }

  function openGoalForm(goalToEdit = null, presetHorizon = 'month') {
    const isEdit = Boolean(goalToEdit);
    const horizonId = isEdit ? goalToEdit.horizon : presetHorizon;
    const h = getHorizon(horizonId);

    document.getElementById('goalId').value = isEdit ? goalToEdit.id : '';
    document.getElementById('goalSheetEyebrow').textContent = h.full;
    document.getElementById('goalSheetTitle').textContent = isEdit ? 'Edit future habit' : 'Save a habit for later';
    document.getElementById('saveGoalBtn').textContent = isEdit ? 'Save changes' : `Save to ${h.label}`;
    document.getElementById('deleteGoalBtn').hidden = !isEdit;
    document.getElementById('goalName').value = isEdit ? goalToEdit.name : '';
    document.getElementById('goalNote').value = isEdit ? (goalToEdit.note || '') : '';

    goalDraft = {
      horizon: horizonId,
      color: isEdit ? (goalToEdit.color || 'sage') : COLORS[(state.plannedGoals.length + 1) % COLORS.length].id
    };

    document.querySelectorAll('#goalHorizonGroup .choice-pill').forEach((btn) =>
      btn.classList.toggle('active', btn.dataset.horizon === goalDraft.horizon)
    );
    populateGoalColorPicker();
    openSheet('goalSheet');
    if (!isEdit) {
      setTimeout(() => document.getElementById('goalName').focus(), 320);
    }
  }

  /* ---------- Rendering: Review / Analytics View (6 Separate Timeframe Cards) ---------- */

  function getPeriodStats(daysCount, offsetDays = 0) {
    const today = todayDate();
    let totalCheckIns = 0;
    let totalScheduled = 0;
    let activeDays = 0;
    let perfectDays = 0;
    let bestDayCount = 0;
    let bestDayLabel = '—';
    let tasksDone = 0;

    const startDate = addDays(today, -(offsetDays + daysCount - 1));
    const endDate = addDays(today, -offsetDays);
    const startISO = toISO(startDate);
    const endISO = toISO(endDate);

    for (let i = offsetDays + daysCount - 1; i >= offsetDays; i--) {
      const d = addDays(today, -i);
      const iso = toISO(d);
      const r = getCompletionRatio(iso);
      // Only count days from journey start onwards for honest rates
      if (iso >= state.settings.startDate) {
        totalScheduled += r.total;
      }
      totalCheckIns += r.done;
      if (r.done > 0) activeDays++;
      if (r.total > 0 && r.done === r.total && iso >= state.settings.startDate) perfectDays++;
      if (r.done > bestDayCount) {
        bestDayCount = r.done;
        bestDayLabel = `${DAY_NAMES[d.getDay()]} ${d.getDate()}`;
      }
    }

    state.tasks.forEach((t) => {
      if (!t.done) return;
      const doneDate = t.completedAt || t.date;
      if (doneDate && doneDate >= startISO && doneDate <= endISO) tasksDone++;
    });

    const rate = totalScheduled > 0 ? Math.min(100, Math.round((totalCheckIns / totalScheduled) * 100)) : 0;
    const avgPerActive = activeDays > 0 ? (totalCheckIns / activeDays).toFixed(1) : '0.0';
    return { totalCheckIns, totalScheduled, activeDays, perfectDays, bestDayCount, bestDayLabel, tasksDone, rate, avgPerActive };
  }

  function motivationLine(rate, daysLabel) {
    if (rate >= 85) return `Unstoppable ${daysLabel} — you are living the identity.`;
    if (rate >= 65) return `Strong, steady rhythm across the ${daysLabel}. Keep casting votes.`;
    if (rate >= 40) return `Solid momentum. Never miss twice and watch this curve climb.`;
    if (rate > 0) return `Every single tick counts — small steps compound quietly.`;
    return `A fresh ${daysLabel} ahead. Start with one 2-minute habit today.`;
  }

  function renderReview() {
    const el = document.getElementById('view-review');
    const today = todayDate();
    const todayISO = getTodayISO();
    const totalCheckIns = getTotalCheckIns();
    const curStreak = getOverallDailyStreak();
    const bestStreak = getBestDailyStreak();
    const currentWeek = getWeekNumber(todayISO);

    // 1. This Week (Monday – Sunday)
    const thisMon = startOfMondayWeek(today);
    let weekDone = 0, weekSched = 0, weekPerfect = 0, weekBest = 0, weekBestDay = '—';
    let weekBarsHtml = '';
    for (let i = 0; i < 7; i++) {
      const d = addDays(thisMon, i);
      const iso = toISO(d);
      const r = getCompletionRatio(iso);
      if (iso <= todayISO) {
        weekDone += r.done;
        weekSched += r.total;
        if (r.total > 0 && r.done === r.total) weekPerfect++;
        if (r.done > weekBest) { weekBest = r.done; weekBestDay = DAY_NAMES[d.getDay()]; }
      }
      const hPct = r.total ? Math.max(r.done > 0 ? 15 : 0, Math.round(r.pct * 100)) : 0;
      weekBarsHtml += `
        <div class="mbar-col" title="${iso}: ${r.done}/${r.total}">
          <div class="mbar-track">
            <div class="mbar-fill ${r.total > 0 && r.done === r.total ? 'sage' : ''}" style="height:${hPct}%"></div>
          </div>
          <span class="mbar-label">${DAY_NAMES[d.getDay()].slice(0, 1)}</span>
        </div>
      `;
    }
    const weekRate = weekSched > 0 ? Math.round((weekDone / weekSched) * 100) : 0;
    const weekStartISO = toISO(thisMon);
    const weekTasksDone = state.tasks.filter((t) => t.done && (t.completedAt || t.date) >= weekStartISO && (t.completedAt || t.date) <= todayISO).length;

    // 2. Last 14 Days + Delta vs previous 14 days
    const stats14 = getPeriodStats(14, 0);
    const prev14 = getPeriodStats(14, 14);
    const delta14 = stats14.rate - prev14.rate;
    const trend14Cls = prev14.totalCheckIns === 0 ? '' : delta14 > 0 ? 'up' : delta14 < 0 ? 'down' : '';
    const trend14Text = prev14.totalCheckIns === 0
      ? 'Baseline building'
      : delta14 > 0 ? `↑ +${delta14}% vs prior 14d` : delta14 < 0 ? `↓ ${delta14}% vs prior 14d` : '→ Steady pace';

    let bars14Html = '';
    for (let i = 13; i >= 0; i--) {
      const d = addDays(today, -i);
      const iso = toISO(d);
      const r = getCompletionRatio(iso);
      const hPct = r.total ? Math.max(r.done > 0 ? 14 : 0, Math.round(r.pct * 100)) : 0;
      bars14Html += `
        <div class="bar-col" title="${iso}: ${r.done}/${r.total}">
          <div class="bar-track">
            <div class="bar-fill ${r.total > 0 && r.done === r.total ? 'full' : ''}" style="height:${hPct}%"></div>
          </div>
          <span class="bar-label">${d.getDate()}</span>
        </div>
      `;
    }

    // 3. Monthly (switchable heatmap calendar + 30-day stats)
    const stats30 = getPeriodStats(30, 0);
    const year = reviewMonth.getFullYear();
    const month = reviewMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startOffset = (firstDay.getDay() + 6) % 7; // Mon=0

    let calHtml = '';
    for (let i = 0; i < startOffset; i++) {
      calHtml += '<div class="cal-cell empty"></div>';
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = toISO(new Date(year, month, d, 12, 0, 0, 0));
      const r = getCompletionRatio(iso);
      let lvl = '';
      if (r.done > 0) {
        if (r.pct >= 1) lvl = 'lvl-4';
        else if (r.pct >= 0.66) lvl = 'lvl-3';
        else if (r.pct >= 0.34) lvl = 'lvl-2';
        else lvl = 'lvl-1';
      }
      const cls = ['cal-cell', lvl, iso === todayISO ? 'today-cell' : '', iso > todayISO ? 'future' : ''].filter(Boolean).join(' ');
      calHtml += `<div class="${cls}" title="${iso}: ${r.done}/${r.total}">${d}</div>`;
    }

    // 4. Quarter (90 days / 3 calendar month comparison)
    const stats90 = getPeriodStats(90, 0);
    let qBarsHtml = '';
    for (let mOffset = 2; mOffset >= 0; mOffset--) {
      const mDate = new Date(today.getFullYear(), today.getMonth() - mOffset, 1);
      const mDays = new Date(mDate.getFullYear(), mDate.getMonth() + 1, 0).getDate();
      let mDone = 0, mSched = 0;
      for (let d = 1; d <= mDays; d++) {
        const iso = toISO(new Date(mDate.getFullYear(), mDate.getMonth(), d, 12, 0, 0, 0));
        if (iso > todayISO) break;
        const r = getCompletionRatio(iso);
        if (iso >= state.settings.startDate) mSched += r.total;
        mDone += r.done;
      }
      const mRate = mSched > 0 ? Math.round((mDone / mSched) * 100) : 0;
      qBarsHtml += `
        <div class="mbar-col">
          <span class="mbar-pct">${mRate}%</span>
          <div class="mbar-track">
            <div class="mbar-fill ${mOffset === 0 ? 'slate' : 'terracotta'}" style="height:${Math.max(mDone > 0 ? 12 : 0, mRate)}%"></div>
          </div>
          <span class="mbar-label">${MONTH_NAMES[mDate.getMonth()]}</span>
        </div>
      `;
    }

    // 5. 6 Months (180 days — 1% compounding multiplier + 12 bi-weekly bars)
    const stats180 = getPeriodStats(180, 0);
    const compoundFactor = Math.pow(1.01, stats180.activeDays).toFixed(2);
    let biweekHtml = '';
    for (let b = 11; b >= 0; b--) {
      const chunk = getPeriodStats(15, b * 15);
      biweekHtml += `
        <div class="mbar-col" title="${chunk.totalCheckIns} check-ins (${chunk.rate}%)">
          <div class="mbar-track">
            <div class="mbar-fill sage" style="height:${Math.max(chunk.totalCheckIns > 0 ? 14 : 0, chunk.rate)}%"></div>
          </div>
          <span class="mbar-label">${b === 0 ? 'Now' : ''}</span>
        </div>
      `;
    }
    const topHabit = state.habits.length
      ? [...state.habits].sort((a, b) => getHabitRate(b, 180) - getHabitRate(a, 180))[0]
      : null;

    // 6. Year (365 days — 12-month bars + identity projection)
    const stats365 = getPeriodStats(365, 0);
    const pctYearActive = Math.round((stats365.activeDays / 365) * 100);
    let yearBarsHtml = '';
    for (let mOffset = 11; mOffset >= 0; mOffset--) {
      const mDate = new Date(today.getFullYear(), today.getMonth() - mOffset, 1);
      const mDays = new Date(mDate.getFullYear(), mDate.getMonth() + 1, 0).getDate();
      let mDone = 0, mSched = 0;
      for (let d = 1; d <= mDays; d++) {
        const iso = toISO(new Date(mDate.getFullYear(), mDate.getMonth(), d, 12, 0, 0, 0));
        if (iso > todayISO) break;
        const r = getCompletionRatio(iso);
        if (iso >= state.settings.startDate) mSched += r.total;
        mDone += r.done;
      }
      const mRate = mSched > 0 ? Math.round((mDone / mSched) * 100) : 0;
      yearBarsHtml += `
        <div class="mbar-col" title="${MONTH_FULL[mDate.getMonth()]}: ${mDone} check-ins (${mRate}%)">
          <div class="mbar-track">
            <div class="mbar-fill ${mOffset === 0 ? '' : 'slate'}" style="height:${Math.max(mDone > 0 ? 14 : 0, mRate)}%"></div>
          </div>
          <span class="mbar-label">${MONTH_NAMES[mDate.getMonth()].slice(0, 1)}</span>
        </div>
      `;
    }

    // Per-habit consistency
    const habitRows = state.habits.length
      ? state.habits.map((h) => {
          const c = getColor(h.color);
          const rate = getHabitRate(h, 30);
          return `
            <div class="consistency-item" data-open-habit="${h.id}">
              <div class="consistency-top">
                <div class="consistency-name">
                  <span class="th-dot" style="background:${c.hex}"></span>
                  <span>${escapeHtml(h.name)}</span>
                </div>
                <span class="consistency-pct">${rate}%</span>
              </div>
              <div class="consistency-bar">
                <div style="width:${rate}%; background:${c.hex};"></div>
              </div>
            </div>
          `;
        }).join('')
      : `<p class="timeline-empty" style="margin:0;">Add your first habit to start tracking consistency.</p>`;

    el.innerHTML = `
      <header>
        <p class="eyebrow">Gentle Reflection</p>
        <h1 class="page-title">Your Progress</h1>
        <p class="page-subtitle">Notice the compounding pattern across every horizon.</p>
      </header>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Total check-ins</div>
          <div class="stat-value">${totalCheckIns}</div>
          <div class="stat-foot">Votes cast</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Current streak</div>
          <div class="stat-value">${curStreak}<span style="font-size:17px;">d</span></div>
          <div class="stat-foot">Best: ${bestStreak} days</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Active habits</div>
          <div class="stat-value">${state.habits.length}</div>
          <div class="stat-foot">Week ${currentWeek}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Tasks cleared</div>
          <div class="stat-value">${state.tasks.filter((t) => t.done).length}</div>
          <div class="stat-foot">Separate from streaks</div>
        </div>
      </div>

      <!-- CARD 1: This Week (7 Days) -->
      <section class="tf-card tf-card-accent-gold" aria-label="Weekly analytics">
        <div class="tf-head">
          <div>
            <p class="tf-eyebrow">This Week · Week ${currentWeek}</p>
            <h2 class="tf-title">Weekly Rhythm</h2>
          </div>
          <span class="tf-big-badge">${weekRate}%</span>
        </div>
        <div class="mini-bars-7">${weekBarsHtml}</div>
        <div class="tf-metrics-row">
          <div>
            <div class="tf-metric-val">${weekPerfect}</div>
            <div class="tf-metric-lbl">Perfect days</div>
          </div>
          <div>
            <div class="tf-metric-val">${weekBestDay}</div>
            <div class="tf-metric-lbl">Strongest day</div>
          </div>
          <div>
            <div class="tf-metric-val">${weekTasksDone}</div>
            <div class="tf-metric-lbl">Tasks done</div>
          </div>
        </div>
        <p class="tf-motivation">${motivationLine(weekRate, 'week')}</p>
      </section>

      <!-- CARD 2: Last 14 Days -->
      <section class="tf-card" aria-label="14-day analytics">
        <div class="tf-head">
          <div>
            <p class="tf-eyebrow">Last 14 Days</p>
            <h2 class="tf-title">Two-Week Momentum</h2>
            <span class="tf-trend-pill ${trend14Cls}">${trend14Text}</span>
          </div>
          <span class="tf-big-badge sage">${stats14.rate}%</span>
        </div>
        <div class="bars-wrap">${bars14Html}</div>
        <div class="tf-metrics-row">
          <div>
            <div class="tf-metric-val">${stats14.activeDays}/14</div>
            <div class="tf-metric-lbl">Active days</div>
          </div>
          <div>
            <div class="tf-metric-val">${stats14.totalCheckIns}</div>
            <div class="tf-metric-lbl">Check-ins</div>
          </div>
          <div>
            <div class="tf-metric-val">${stats14.avgPerActive}</div>
            <div class="tf-metric-lbl">Avg / day</div>
          </div>
        </div>
      </section>

      <!-- CARD 3: Monthly (30 Days + Heatmap) -->
      <section class="tf-card" aria-label="Monthly analytics">
        <div class="tf-head">
          <div>
            <p class="tf-eyebrow">Monthly · 30 Days</p>
            <h2 class="tf-title">Monthly Rhythm</h2>
          </div>
          <div class="month-nav">
            <button type="button" id="prevMonthBtn" aria-label="Previous month">‹</button>
            <span>${MONTH_NAMES[month]} ${year}</span>
            <button type="button" id="nextMonthBtn" aria-label="Next month">›</button>
          </div>
        </div>
        <div class="cal-weekdays">
          <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
        </div>
        <div class="cal-grid">${calHtml}</div>
        <div class="cal-legend">
          <span>Less</span>
          <span class="legend-dot" style="background:var(--bg-recessed)"></span>
          <span class="legend-dot" style="background:#F6E6BE"></span>
          <span class="legend-dot" style="background:#F0C973"></span>
          <span class="legend-dot" style="background:#A9C9B2"></span>
          <span class="legend-dot" style="background:#5E8B6E"></span>
          <span>More</span>
        </div>
        <div class="tf-metrics-row">
          <div>
            <div class="tf-metric-val">${stats30.rate}%</div>
            <div class="tf-metric-lbl">30-day rate</div>
          </div>
          <div>
            <div class="tf-metric-val">${stats30.perfectDays}</div>
            <div class="tf-metric-lbl">Perfect days</div>
          </div>
          <div>
            <div class="tf-metric-val">${stats30.totalCheckIns}</div>
            <div class="tf-metric-lbl">Check-ins</div>
          </div>
        </div>
      </section>

      <!-- CARD 4: Quarterly (90 Days) -->
      <section class="tf-card tf-card-accent-slate" aria-label="Quarterly analytics">
        <div class="tf-head">
          <div>
            <p class="tf-eyebrow">Quarterly · 90 Days</p>
            <h2 class="tf-title">3-Month Consistency</h2>
          </div>
          <span class="tf-big-badge slate">${stats90.rate}%</span>
        </div>
        <div class="mini-bars-3">${qBarsHtml}</div>
        <div class="tf-metrics-row">
          <div>
            <div class="tf-metric-val">${stats90.activeDays}</div>
            <div class="tf-metric-lbl">Days active</div>
          </div>
          <div>
            <div class="tf-metric-val">${stats90.totalCheckIns}</div>
            <div class="tf-metric-lbl">Votes cast</div>
          </div>
          <div>
            <div class="tf-metric-val">${getWeeklyStreak(currentWeek)}w</div>
            <div class="tf-metric-lbl">Weekly adds</div>
          </div>
        </div>
        <p class="tf-motivation">${motivationLine(stats90.rate, 'quarter')}</p>
      </section>

      <!-- CARD 5: 6 Months (180 Days — 1% Compounding Multiplier) -->
      <section class="tf-card tf-card-accent-sage" aria-label="6-month analytics">
        <div class="tf-head">
          <div>
            <p class="tf-eyebrow">6 Months · 180 Days</p>
            <h2 class="tf-title">Compounding Curve</h2>
          </div>
          <span class="tf-big-badge sage">${stats180.rate}%</span>
        </div>
        <div class="compound-callout">
          <div class="compound-num">${compoundFactor}×</div>
          <div class="compound-text">At 1% better per active day, you’re <strong>${compoundFactor}× stronger</strong> than when you started.</div>
        </div>
        <div class="mini-bars-12">${biweekHtml}</div>
        ${topHabit ? `
          <div class="tf-highlight-row">
            <span class="tf-highlight-label">Strongest habit</span>
            <strong>${escapeHtml(topHabit.name)} (${getHabitRate(topHabit, 180)}%)</strong>
          </div>
        ` : ''}
        <div class="tf-metrics-row">
          <div>
            <div class="tf-metric-val">${stats180.activeDays}</div>
            <div class="tf-metric-lbl">Active days</div>
          </div>
          <div>
            <div class="tf-metric-val">${stats180.perfectDays}</div>
            <div class="tf-metric-lbl">Perfect days</div>
          </div>
          <div>
            <div class="tf-metric-val">${state.habits.length}</div>
            <div class="tf-metric-lbl">Habits built</div>
          </div>
        </div>
      </section>

      <!-- CARD 6: Yearly (365 Days) -->
      <section class="tf-card tf-card-accent-gold" aria-label="Yearly analytics">
        <div class="tf-head">
          <div>
            <p class="tf-eyebrow">Yearly · 365 Days</p>
            <h2 class="tf-title">Annual Identity</h2>
          </div>
          <span class="tf-big-badge">${stats365.totalCheckIns}</span>
        </div>
        <div class="mini-bars-12">${yearBarsHtml}</div>
        <div class="tf-metrics-row">
          <div>
            <div class="tf-metric-val">${pctYearActive}%</div>
            <div class="tf-metric-lbl">Year active</div>
          </div>
          <div>
            <div class="tf-metric-val">${bestStreak}d</div>
            <div class="tf-metric-lbl">Best streak</div>
          </div>
          <div>
            <div class="tf-metric-val">${Math.max(52, state.habits.length)}</div>
            <div class="tf-metric-lbl">1-yr goal</div>
          </div>
        </div>
        <p class="tf-motivation">“Small habits don’t add up. They compound.” Every week adds another brick to the year.</p>
      </section>

      <div class="panel-card">
        <div class="panel-head">
          <h2 class="panel-title">Habit Consistency</h2>
          <span class="section-count">30 days</span>
        </div>
        <div class="consistency-list">${habitRows}</div>
      </div>
    `;
  }

  /* ---------- Rendering: Profile & Settings View ---------- */

  function renderAvatarHtml(profile, sizeClass = 'profile-avatar') {
    const c = getColor(profile.avatarColor || 'sage');
    const initial = ((profile.name || 'C').trim()[0] || 'C').toUpperCase();
    if (profile.avatarPhoto) {
      return `<div class="${sizeClass}" style="background:${c.hex};"><img src="${profile.avatarPhoto}" alt="${escapeHtml(profile.name)}" /></div>`;
    }
    return `<div class="${sizeClass}" style="background:${c.hex};">${escapeHtml(initial)}</div>`;
  }

  function renderProfile() {
    const el = document.getElementById('view-profile');
    const currentWeek = getWeekNumber(getTodayISO());
    const p = state.profile || defaultProfile();
    const isGoogle = p.provider === 'google';
    const totalDone = getTotalCheckIns();
    const streak = getOverallDailyStreak();
    const reviewDays = ['Sunday', 'Monday', 'Friday', 'Saturday'];

    el.innerHTML = `
      <header style="margin-bottom:16px;">
        <p class="eyebrow">Account & Preferences</p>
        <h1 class="page-title">Profile</h1>
      </header>

      <!-- Profile Hero Card -->
      <div class="profile-hero-card">
        <div class="profile-hero-top">
          ${renderAvatarHtml(p, 'profile-avatar')}
          <div class="profile-hero-info">
            <h2 class="profile-name">${escapeHtml(p.name || 'Guest')}</h2>
            <p class="profile-email">${escapeHtml(p.email || 'Local device profile')}</p>
            <span class="profile-account-badge ${isGoogle ? 'google' : ''}">
              ${isGoogle ? 'Google Connected' : 'Guest Mode'} · Week ${currentWeek}
            </span>
          </div>
        </div>

        ${p.bio ? `<p class="profile-bio">${escapeHtml(p.bio)}</p>` : ''}
        ${p.identityGoal ? `<div class="profile-identity-chip"><strong>Becoming:</strong> ${escapeHtml(p.identityGoal)}</div>` : ''}

        <div class="profile-mini-stats">
          <div>
            <div class="hero-stat-num" style="font-size:21px;">${state.habits.length}</div>
            <div class="hero-stat-label">Habits</div>
          </div>
          <div>
            <div class="hero-stat-num" style="font-size:21px;">${totalDone}</div>
            <div class="hero-stat-label">Check-ins</div>
          </div>
          <div>
            <div class="hero-stat-num" style="font-size:21px;">${streak}d</div>
            <div class="hero-stat-label">Streak</div>
          </div>
        </div>

        <div class="profile-hero-actions">
          <button type="button" class="btn-primary" id="openEditProfileBtn" style="padding:10px 14px;font-size:13.5px;">Edit profile</button>
          <button type="button" class="btn-secondary" id="signOutBtn" style="padding:10px 14px;font-size:13.5px;">Sign out</button>
        </div>
      </div>

      <!-- Account -->
      <p class="profile-section-label">Account</p>
      <div class="settings-group">
        <button class="settings-row settings-row-clickable" type="button" id="profileGoogleBtn">
          <div>
            <div class="settings-title">${isGoogle ? 'Manage Google account' : 'Connect Google account'}</div>
            <div class="settings-desc">${isGoogle ? escapeHtml(p.email || 'Signed in with Google') : 'Add your Google details or OAuth Client ID'}</div>
          </div>
          <span style="color:var(--ink-muted);font-size:18px;">›</span>
        </button>
      </div>

      <!-- Personal Preferences (all previous Settings preserved!) -->
      <p class="profile-section-label">Preferences</p>
      <div class="settings-group">
        <div class="settings-row">
          <div>
            <div class="settings-title">Journey start date</div>
            <div class="settings-desc">Currently Week ${currentWeek} of your plan</div>
          </div>
          <input class="settings-date-input" id="startDateInput" type="date" value="${state.settings.startDate}" />
        </div>

        <div class="settings-row">
          <div>
            <div class="settings-title">Daily reminder time</div>
            <div class="settings-desc">Preferred check-in rhythm</div>
          </div>
          <input class="settings-date-input" id="reminderTimeInput" type="time" value="${state.settings.reminderTime || '08:00'}" />
        </div>

        <div class="settings-row">
          <div>
            <div class="settings-title">Weekly review day</div>
            <div class="settings-desc">Pick a calm day to add next habit</div>
          </div>
          <select class="settings-select" id="reviewDaySelect">
            ${reviewDays.map((d) => `<option value="${d}" ${state.settings.reviewDay === d ? 'selected' : ''}>${d}</option>`).join('')}
          </select>
        </div>

        <div class="settings-row">
          <div>
            <div class="settings-title">Gentle check chime</div>
            <div class="settings-desc">Soft warm tone when ticking a box</div>
          </div>
          <label class="toggle">
            <input type="checkbox" id="soundToggle" ${state.settings.sound ? 'checked' : ''} />
            <span class="toggle-track"></span>
          </label>
        </div>

        <div class="settings-row">
          <div>
            <div class="settings-title">Show 2-minute version</div>
            <div class="settings-desc">Keep easy fallback visible on cards</div>
          </div>
          <label class="toggle">
            <input type="checkbox" id="twoMinToggle" ${state.settings.showTwoMin ? 'checked' : ''} />
            <span class="toggle-track"></span>
          </label>
        </div>

        <div class="settings-row">
          <div>
            <div class="settings-title">Haptic feedback</div>
            <div class="settings-desc">Gentle vibration on swipe & reorder</div>
          </div>
          <label class="toggle">
            <input type="checkbox" id="hapticsToggle" ${state.settings.haptics ? 'checked' : ''} />
            <span class="toggle-track"></span>
          </label>
        </div>
      </div>

      <!-- The Four Laws -->
      <div class="four-laws-card">
        <div class="eyebrow" style="color:var(--sun-deep);">The Four Laws</div>
        <div style="font-family:var(--font-serif);font-size:18px;font-weight:500;">Inspired by Atomic Habits</div>
        <div class="laws-grid">
          <div class="law-item">
            <div class="law-num">Law 1</div>
            <div class="law-name">Obvious</div>
            <div class="law-tip">Pair it with a clear daily cue.</div>
          </div>
          <div class="law-item">
            <div class="law-num">Law 2</div>
            <div class="law-name">Attractive</div>
            <div class="law-tip">Link it to who you’re becoming.</div>
          </div>
          <div class="law-item">
            <div class="law-num">Law 3</div>
            <div class="law-name">Easy</div>
            <div class="law-tip">Start with a 2-minute version.</div>
          </div>
          <div class="law-item">
            <div class="law-num">Law 4</div>
            <div class="law-name">Satisfying</div>
            <div class="law-tip">Tick the box & keep the streak.</div>
          </div>
        </div>
      </div>

      <!-- App Updates (Over-The-Air, No APK Reinstall Needed) -->
      <p class="profile-section-label">App Updates</p>
      ${(() => {
        const activeVer = getActiveVersionInfo();
        const isApk = Boolean(window.CadenceNative);
        const isBusy = updateState.status === 'checking' || updateState.status === 'downloading';
        const badgeCls = updateState.status === 'available' ? 'available' : updateState.status === 'uptodate' ? 'uptodate' : updateState.status === 'error' ? 'error' : '';
        const badgeText = updateState.status === 'available'
          ? `v${updateState.pending.version} ready`
          : updateState.status === 'uptodate'
            ? 'Up to date'
            : updateState.status === 'checking'
              ? 'Checking…'
              : updateState.status === 'downloading'
                ? 'Updating…'
                : `v${activeVer.version}`;

        return `
          <div class="update-card ${updateState.status === 'available' ? 'has-update' : ''}">
            <div class="update-head">
              <div>
                <div class="update-title">Cadence ${isApk ? 'Android App' : 'Web App'}</div>
                <div class="update-sub">v${escapeHtml(activeVer.version)} · Build ${activeVer.build}${activeVer.source === 'apk-ota' ? ' (Live OTA)' : ''}</div>
              </div>
              <span class="update-badge ${badgeCls}">${escapeHtml(badgeText)}</span>
            </div>

            ${updateState.status === 'available' && updateState.pending ? `
              <div class="update-release-box">
                <div class="update-release-title">New version v${escapeHtml(updateState.pending.version)} available</div>
                <p class="update-release-notes">${escapeHtml(updateState.pending.notes || 'Bug fixes and improvements.')}</p>
                <button type="button" class="btn-primary btn-full" id="installOtaBtn" style="padding:10px 14px;font-size:13.5px;">
                  Update now (no APK needed)
                </button>
              </div>
            ` : ''}

            ${updateState.message ? `<p class="update-status-msg ${updateState.status === 'error' ? 'is-error' : ''}">${escapeHtml(updateState.message)}${updateState.lastChecked ? ` · ${escapeHtml(updateState.lastChecked)}` : ''}</p>` : ''}

            <div class="update-actions">
              <button type="button" class="btn-secondary" id="checkUpdateBtn" ${isBusy ? 'disabled' : ''}>
                ${isBusy ? 'Working…' : 'Check for updates'}
              </button>
              <a class="update-apk-link" href="https://github.com/prasanna-avhad/cadence-habits/releases/latest" target="_blank" rel="noopener">
                Latest APK ↗
              </a>
            </div>
          </div>

          <div class="settings-group">
            <div class="settings-row">
              <div>
                <div class="settings-title">Auto-check on launch</div>
                <div class="settings-desc">Notify silently when a new version ships</div>
              </div>
              <label class="toggle">
                <input type="checkbox" id="autoUpdateToggle" ${state.settings.autoCheckUpdates ? 'checked' : ''} />
                <span class="toggle-track"></span>
              </label>
            </div>

            <div class="settings-row update-url-row">
              <label class="settings-title" for="updateUrlInput" style="font-size:13px;">Update source URL</label>
              <input class="text-input update-url-input" id="updateUrlInput" type="url" value="${escapeHtml(state.settings.updateUrl || '')}" placeholder="https://prasanna-avhad.github.io/cadence-habits/" />
              <div class="settings-desc">Any static host serving <code>version.json</code> (GitHub Pages, Netlify, Cloudflare, or LAN).</div>
            </div>

            ${isApk && activeVer.source === 'apk-ota' ? `
              <button class="settings-row settings-row-clickable" type="button" id="resetOtaBtn">
                <div>
                  <div class="settings-title">Reset to bundled version</div>
                  <div class="settings-desc">Rolls back live OTA files to the APK built-in copy</div>
                </div>
                <span style="color:var(--ink-muted);font-size:18px;">›</span>
              </button>
            ` : ''}
          </div>
        `;
      })()}

      <!-- Data & Backup -->
      <p class="profile-section-label">Data & Backup</p>
      <div class="settings-group">
        <button class="settings-row settings-row-clickable" type="button" id="exportBtn">
          <div>
            <div class="settings-title">Export backup (JSON)</div>
            <div class="settings-desc">Save your profile, habits, tasks & history</div>
          </div>
          <span style="color:var(--ink-muted);font-size:18px;">›</span>
        </button>

        <button class="settings-row settings-row-clickable" type="button" id="importBtn">
          <div>
            <div class="settings-title">Import backup</div>
            <div class="settings-desc">Restore from a previous JSON file</div>
          </div>
          <span style="color:var(--ink-muted);font-size:18px;">›</span>
        </button>

        <button class="settings-row settings-row-clickable" type="button" id="restoreSampleBtn">
          <div>
            <div class="settings-title">Restore sample habits</div>
            <div class="settings-desc">Reload the Week 1–3 starter example</div>
          </div>
          <span style="color:var(--ink-muted);font-size:18px;">›</span>
        </button>

        <button class="settings-row settings-row-clickable" type="button" id="clearAllBtn">
          <div>
            <div class="settings-title text-danger">Start fresh (clear all)</div>
            <div class="settings-desc">Remove all habits and reset to Week 1</div>
          </div>
          <span style="color:var(--ink-muted);font-size:18px;">›</span>
        </button>
      </div>

      <p style="text-align:center;font-size:11.5px;color:var(--ink-muted);margin:18px 0 6px;">
        Cadence stores everything privately on your device.<br/>
        Add to Home Screen in your phone browser for the full app experience.
      </p>
    `;
  }

  function updateLandingVisibility() {
    const landing = document.getElementById('landingScreen');
    if (!landing) return;
    landing.hidden = Boolean(state.profile && state.profile.signedIn);
  }

  function populateAvatarPreview() {
    const preview = document.getElementById('profileEditAvatarPreview');
    const removeBtn = document.getElementById('removeAvatarBtn');
    const nameVal = document.getElementById('profileNameInput').value.trim() || state.profile.name || 'C';
    const c = getColor(profileDraft.avatarColor || 'sage');
    preview.style.background = c.hex;
    if (profileDraft.avatarPhoto) {
      preview.innerHTML = `<img src="${profileDraft.avatarPhoto}" alt="" />`;
      removeBtn.hidden = false;
    } else {
      preview.textContent = (nameVal[0] || 'C').toUpperCase();
      removeBtn.hidden = true;
    }
    const colorsWrap = document.getElementById('avatarColorPickerRow');
    colorsWrap.innerHTML = COLORS.map((col) =>
      `<button type="button" class="color-swatch ${profileDraft.avatarColor === col.id ? 'active' : ''}" data-avatar-color="${col.id}" style="background:${col.hex}" aria-label="${col.label}"></button>`
    ).join('');
  }

  function openProfileEditSheet() {
    const p = state.profile || defaultProfile();
    profileDraft = {
      avatarColor: p.avatarColor || 'sage',
      avatarPhoto: p.avatarPhoto || ''
    };
    document.getElementById('profileNameInput').value = p.name || '';
    document.getElementById('profileEmailInput').value = p.email || '';
    document.getElementById('profileBioInput').value = p.bio || '';
    document.getElementById('profileIdentityInput').value = p.identityGoal || '';
    populateAvatarPreview();
    openSheet('profileSheet');
  }

  function openGoogleSheet() {
    const p = state.profile || defaultProfile();
    document.getElementById('googleNameInput').value = (p.name && p.name !== 'Guest') ? p.name : '';
    document.getElementById('googleEmailInput').value = p.email || '';
    document.getElementById('googleClientIdInput').value = state.settings.googleClientId || '';
    openSheet('googleSheet');
  }

  function launchLiveGoogleOAuth(clientId) {
    // Dynamically load Google Identity Services when user supplies a real OAuth Client ID
    const runGsi = () => {
      try {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: (resp) => {
            try {
              const payload = JSON.parse(atob(resp.credential.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
              state.profile = {
                ...state.profile,
                signedIn: true,
                provider: 'google',
                name: payload.name || payload.email || 'Google User',
                email: payload.email || '',
                avatarPhoto: payload.picture || state.profile.avatarPhoto || ''
              };
              saveState();
              closeAllSheets();
              updateLandingVisibility();
              renderActiveView();
              playChime();
              showToast(`Welcome, ${state.profile.name.split(/\s+/)[0]}!`);
            } catch {
              showToast('Could not read Google sign-in token.');
            }
          }
        });
        window.google.accounts.id.prompt();
      } catch {
        openGoogleSheet();
      }
    };

    if (window.google && window.google.accounts && window.google.accounts.id) {
      runGsi();
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.onload = runGsi;
    script.onerror = () => {
      showToast('Could not load Google Sign-In; using local form.');
      openGoogleSheet();
    };
    document.head.appendChild(script);
  }

  function renderActiveView() {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.getElementById(`view-${activeTab}`).classList.add('active');

    document.querySelectorAll('.nav-item').forEach((btn) => {
      const isActive = btn.dataset.tab === activeTab;
      btn.classList.toggle('active', isActive);
      if (isActive) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    const shell = document.getElementById('appShell');
    if (shell) shell.classList.toggle('mode-tasks', activeTab === 'today' && homeMode === 'tasks');
    const fab = document.getElementById('fabAdd');
    if (fab) {
      fab.setAttribute('aria-label',
        activeTab === 'today' && homeMode === 'tasks' ? 'Add new task' :
        activeTab === 'weeks' && activeWeeksHorizon !== 'timeline' ? 'Add horizon goal' :
        'Add new habit'
      );
    }

    if (activeTab === 'today') renderToday();
    else if (activeTab === 'weeks') renderWeeks();
    else if (activeTab === 'review') renderReview();
    else if (activeTab === 'profile') renderProfile();
  }

  /* ---------- Bottom Sheets: Add/Edit & Detail ---------- */

  function openSheet(sheetId) {
    const backdrop = document.getElementById('sheetBackdrop');
    const sheet = document.getElementById(sheetId);
    backdrop.hidden = false;
    sheet.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('open');
      sheet.classList.add('open');
    });
  }

  function closeAllSheets() {
    const backdrop = document.getElementById('sheetBackdrop');
    const sheets = document.querySelectorAll('.sheet');
    const shell = document.getElementById('appShell');
    backdrop.classList.remove('open');
    sheets.forEach((s) => s.classList.remove('open'));
    if (shell) shell.scrollTop = 0;
    setTimeout(() => {
      backdrop.hidden = true;
      sheets.forEach((s) => { s.hidden = true; });
      if (shell) shell.scrollTop = 0;
    }, 280);
  }

  function populateFormPickers() {
    // Suggestions
    const suggWrap = document.getElementById('starterSuggestions');
    suggWrap.innerHTML = STARTER_SUGGESTIONS.map((s, i) =>
      `<button type="button" class="suggestion-chip" data-suggestion="${i}">${escapeHtml(s.name)}</button>`
    ).join('');

    // Days
    const daysWrap = document.getElementById('repeatDaysGroup');
    daysWrap.innerHTML = DAY_ORDER.map((dow) =>
      `<button type="button" class="day-toggle ${formDraft.days.includes(dow) ? 'active' : ''}" data-dow="${dow}">${DAY_SHORT[dow]}</button>`
    ).join('');

    // Colors
    const colorWrap = document.getElementById('colorPickerRow');
    colorWrap.innerHTML = COLORS.map((c) =>
      `<button type="button" class="color-swatch ${formDraft.color === c.id ? 'active' : ''}" data-color="${c.id}" style="background:${c.hex}" aria-label="${c.label}"></button>`
    ).join('');

    // Icons
    const iconWrap = document.getElementById('iconPickerGrid');
    iconWrap.innerHTML = Object.keys(ICONS).map((key) =>
      `<button type="button" class="icon-choice ${formDraft.icon === key ? 'active' : ''}" data-icon="${key}" aria-label="${key}">${ICONS[key]}</button>`
    ).join('');

    // Time of day
    document.querySelectorAll('#timeOfDayGroup .choice-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.value === formDraft.timeOfDay);
    });
  }

  function populateWeekSelect(selectedWeek) {
    const curW = getWeekNumber(getTodayISO());
    const maxW = Math.max(curW + 2, selectedWeek);
    const minW = Math.max(1, maxW - 59);
    const select = document.getElementById('habitWeek');
    let html = '';
    for (let w = minW; w <= maxW; w++) {
      html += `<option value="${w}" ${w === selectedWeek ? 'selected' : ''}>Week ${w}${w === curW ? ' · Now' : ''}</option>`;
    }
    select.innerHTML = html;
  }

  function openHabitForm(habitToEdit = null, presetWeek = null) {
    const curW = getWeekNumber(getTodayISO());
    const isEdit = Boolean(habitToEdit);

    document.getElementById('habitId').value = isEdit ? habitToEdit.id : '';
    document.getElementById('habitSheetTitle').textContent = isEdit ? 'Edit habit' : 'Plant a new habit';
    document.getElementById('habitSheetEyebrow').textContent = isEdit
      ? `Week ${habitToEdit.weekAdded} Habit`
      : `Week ${presetWeek || curW} Goal`;
    document.getElementById('saveHabitBtn').textContent = isEdit ? 'Save changes' : 'Add habit';
    document.getElementById('deleteHabitBtn').hidden = !isEdit;
    document.getElementById('starterSuggestionsWrap').hidden = isEdit;

    document.getElementById('habitName').value = isEdit ? habitToEdit.name : '';
    document.getElementById('habitCue').value = isEdit ? (habitToEdit.cue || '') : '';
    document.getElementById('habitTwoMin').value = isEdit ? (habitToEdit.twoMin || '') : '';
    document.getElementById('habitIdentity').value = isEdit ? (habitToEdit.identity || '') : '';

    // Pick a fresh color automatically for new habits so they feel distinct
    const nextColor = COLORS[state.habits.length % COLORS.length].id;
    formDraft = isEdit
      ? {
          timeOfDay: habitToEdit.timeOfDay || 'anytime',
          days: Array.isArray(habitToEdit.days) ? [...habitToEdit.days] : [0, 1, 2, 3, 4, 5, 6],
          color: habitToEdit.color || 'terracotta',
          icon: habitToEdit.icon || 'star'
        }
      : {
          timeOfDay: 'morning',
          days: [0, 1, 2, 3, 4, 5, 6],
          color: nextColor,
          icon: 'sun'
        };

    populateWeekSelect(isEdit ? Number(habitToEdit.weekAdded) : (presetWeek || curW));
    populateFormPickers();
    openSheet('habitSheet');
    if (!isEdit) {
      setTimeout(() => document.getElementById('habitName').focus(), 320);
    }
  }

  function openHabitDetail(habitId) {
    const habit = state.habits.find((h) => h.id === habitId);
    if (!habit) return;
    const color = getColor(habit.color);
    const streak = getHabitStreak(habit);
    const rate30 = getHabitRate(habit, 30);
    const totalDone = Object.values(state.completions).filter((arr) => arr.includes(habit.id)).length;

    // 30-day dot heatmap
    const today = todayDate();
    let heatHtml = '';
    for (let i = 29; i >= 0; i--) {
      const iso = toISO(addDays(today, -i));
      const done = isHabitDone(habit.id, iso);
      heatHtml += `<div class="mini-heat-cell ${done ? 'done' : ''} ${i === 0 ? 'today' : ''}" title="${iso}"></div>`;
    }

    const doneToday = isHabitDone(habit.id, selectedDateISO);

    document.getElementById('detailSheetContent').innerHTML = `
      <div class="detail-hero">
        <div class="detail-icon" style="background:${color.tint};color:${color.hex};">
          ${ICONS[habit.icon] || ICONS.star}
        </div>
        <div style="flex:1;min-width:0;">
          <p class="sheet-eyebrow" style="color:${color.hex};">Week ${habit.weekAdded} Habit</p>
          <h2 class="sheet-title" style="font-size:21px;line-height:1.2;">${escapeHtml(habit.name)}</h2>
        </div>
        <button class="icon-btn" type="button" data-close-sheet aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>

      <div class="sheet-body" style="--habit-color:${color.hex};">
        <div class="detail-stats-row">
          <div class="detail-stat">
            <div class="detail-stat-val">${streak}d</div>
            <div class="detail-stat-lbl">Streak</div>
          </div>
          <div class="detail-stat">
            <div class="detail-stat-val">${rate30}%</div>
            <div class="detail-stat-lbl">30-day rate</div>
          </div>
          <div class="detail-stat">
            <div class="detail-stat-val">${totalDone}</div>
            <div class="detail-stat-lbl">Total ticks</div>
          </div>
        </div>

        ${(habit.cue || habit.twoMin || habit.identity) ? `
          <div class="detail-quote">
            ${habit.cue ? `<div><strong>Cue:</strong> ${escapeHtml(habit.cue)}</div>` : ''}
            ${habit.twoMin ? `<div style="margin-top:4px;"><strong>2-min version:</strong> ${escapeHtml(habit.twoMin)}</div>` : ''}
            ${habit.identity ? `<div style="margin-top:4px;"><strong>Identity:</strong> Becoming ${escapeHtml(habit.identity)}</div>` : ''}
          </div>
        ` : ''}

        <div class="panel-card" style="padding:14px;margin-bottom:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="section-label">Last 30 Days</span>
            <span class="section-count">${doneToday ? 'Done today' : 'Open today'}</span>
          </div>
          <div class="mini-heatmap">${heatHtml}</div>
        </div>

        <div class="sheet-actions">
          <button type="button" class="btn-primary btn-full" id="detailToggleBtn" data-habit-id="${habit.id}">
            ${doneToday ? 'Uncheck for ' + (selectedDateISO === getTodayISO() ? 'today' : selectedDateISO) : '✓ Mark done for ' + (selectedDateISO === getTodayISO() ? 'today' : selectedDateISO)}
          </button>
          <button type="button" class="btn-secondary btn-full" id="detailEditBtn" data-habit-id="${habit.id}">Edit habit</button>
        </div>
      </div>
    `;

    openSheet('detailSheet');
  }

  /* ---------- Event Delegation ---------- */

  document.addEventListener('click', (e) => {
    const target = e.target;

    // Suppress accidental click right after a swipe or long-press drag
    if (Date.now() < suppressClickUntil) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    // Bottom navigation
    const navBtn = target.closest('.nav-item');
    if (navBtn && navBtn.dataset.tab) {
      activeTab = navBtn.dataset.tab;
      renderActiveView();
      document.getElementById('appMain').scrollTop = 0;
      return;
    }

    // Inline goto buttons (e.g. Week pill -> Weeks tab)
    const gotoBtn = target.closest('[data-goto]');
    if (gotoBtn) {
      activeTab = gotoBtn.dataset.goto;
      renderActiveView();
      document.getElementById('appMain').scrollTop = 0;
      return;
    }

    // Move habit up / down (persisted!)
    const moveHabitBtn = target.closest('[data-move-habit]');
    if (moveHabitBtn) {
      e.stopPropagation();
      if (!moveHabitBtn.disabled) {
        moveHabit(moveHabitBtn.dataset.moveHabit, Number(moveHabitBtn.dataset.dir));
      }
      return;
    }

    // Move task up / down (persisted!)
    const moveTaskBtn = target.closest('[data-move-task]');
    if (moveTaskBtn) {
      e.stopPropagation();
      if (!moveTaskBtn.disabled) {
        moveTask(moveTaskBtn.dataset.moveTask, Number(moveTaskBtn.dataset.dir));
      }
      return;
    }

    // Checkbox tick (stop propagation so card detail doesn't open)
    const checkBtn = target.closest('[data-check-habit]');
    if (checkBtn) {
      e.stopPropagation();
      toggleHabitCheck(checkBtn.dataset.checkHabit, checkBtn.dataset.checkDate, checkBtn);
      return;
    }

    // Select day on 7-day strip
    const dayPill = target.closest('[data-select-date]');
    if (dayPill) {
      selectedDateISO = dayPill.dataset.selectDate;
      renderToday();
      return;
    }

    // Top Home Switcher: [ Habits ] [ Tasks ]
    const modeBtn = target.closest('[data-home-mode]');
    if (modeBtn) {
      homeMode = modeBtn.dataset.homeMode;
      renderToday();
      document.getElementById('appMain').scrollTop = 0;
      return;
    }

    // Add buttons (context-aware FAB!)
    if (target.closest('#fabAdd')) {
      if (activeTab === 'today' && homeMode === 'tasks') {
        openTaskForm();
      } else if (activeTab === 'weeks' && activeWeeksHorizon !== 'timeline') {
        openGoalForm(null, activeWeeksHorizon);
      } else {
        promotingGoalId = null;
        openHabitForm();
      }
      return;
    }
    if (target.closest('#weeklyPromptAddBtn') || target.closest('#emptyAddBtn') || target.closest('#sectionAddHabitBtn')) {
      promotingGoalId = null;
      openHabitForm();
      return;
    }

    // Schedule Planner task filter pills
    const taskFilterBtn = target.closest('[data-task-filter]');
    if (taskFilterBtn) {
      taskCategoryFilter = taskFilterBtn.dataset.taskFilter;
      renderToday();
      return;
    }

    // Schedule Planner collapsible group toggle
    const groupToggleBtn = target.closest('[data-toggle-group]');
    if (groupToggleBtn) {
      const key = groupToggleBtn.dataset.toggleGroup;
      collapsedTaskGroups[key] = !collapsedTaskGroups[key];
      renderToday();
      return;
    }

    // Task actions (strictly separate from habit streaks)
    const toggleTaskBtn = target.closest('[data-toggle-task]');
    if (toggleTaskBtn) {
      e.stopPropagation();
      const task = state.tasks.find((t) => t.id === toggleTaskBtn.dataset.toggleTask);
      if (task) {
        task.done = !task.done;
        task.completedAt = task.done ? getTodayISO() : '';
        if (task.done) {
          haptic(10);
          playChime();
          spawnBurst(toggleTaskBtn, '#5A96DE');
        }
        saveState();
        renderToday();
      }
      return;
    }
    const flagTaskBtn = target.closest('[data-flag-task]');
    if (flagTaskBtn) {
      e.stopPropagation();
      const task = state.tasks.find((t) => t.id === flagTaskBtn.dataset.flagTask);
      if (task) {
        const next = !(task.flagged || task.important);
        task.flagged = next;
        task.important = next;
        saveState();
        renderToday();
      }
      return;
    }
    const editTaskCard = target.closest('[data-edit-task]');
    if (editTaskCard) {
      const task = state.tasks.find((t) => t.id === editTaskCard.dataset.editTask);
      if (task) openTaskForm(task);
      return;
    }

    // Task sheet controls
    const taskCatChoice = target.closest('#taskCatPicker .task-cat-choice');
    if (taskCatChoice) {
      taskDraft.category = taskCatChoice.dataset.taskCat;
      document.querySelectorAll('#taskCatPicker .task-cat-choice').forEach((b) =>
        b.classList.toggle('active', b === taskCatChoice)
      );
      return;
    }
    if (target.closest('#taskFlagToggle')) {
      taskDraft.flagged = !taskDraft.flagged;
      const btn = document.getElementById('taskFlagToggle');
      btn.classList.toggle('active', taskDraft.flagged);
      btn.setAttribute('aria-pressed', String(taskDraft.flagged));
      return;
    }
    if (target.id === 'deleteTaskSheetBtn') {
      const id = document.getElementById('taskEditId').value;
      state.tasks = state.tasks.filter((t) => t.id !== id);
      saveState();
      closeAllSheets();
      renderToday();
      showToast('Task deleted');
      return;
    }

    // Horizon milestone tabs inside Weeks view
    const horizonTabBtn = target.closest('[data-horizon-tab]');
    if (horizonTabBtn) {
      const next = horizonTabBtn.dataset.horizonTab;
      activeWeeksHorizon = (activeWeeksHorizon === next && next !== 'timeline') ? 'timeline' : next;
      renderWeeks();
      return;
    }

    // Horizon goal CRUD + Promote to current week
    const addGoalBtn = target.closest('[data-add-goal]');
    if (addGoalBtn) {
      openGoalForm(null, addGoalBtn.dataset.addGoal);
      return;
    }
    const editGoalEl = target.closest('[data-edit-goal]');
    if (editGoalEl) {
      const g = state.plannedGoals.find((x) => x.id === editGoalEl.dataset.editGoal);
      if (g) openGoalForm(g);
      return;
    }
    const delGoalBtn = target.closest('[data-delete-goal]');
    if (delGoalBtn) {
      const g = state.plannedGoals.find((x) => x.id === delGoalBtn.dataset.deleteGoal);
      if (g && confirm(`Remove "${g.name}" from ${getHorizon(g.horizon).label}?`)) {
        state.plannedGoals = state.plannedGoals.filter((x) => x.id !== g.id);
        saveState();
        renderWeeks();
        showToast('Removed from horizon');
      }
      return;
    }
    const promoteGoalBtn = target.closest('[data-promote-goal]');
    if (promoteGoalBtn) {
      const g = state.plannedGoals.find((x) => x.id === promoteGoalBtn.dataset.promoteGoal);
      if (g) {
        const curW = getWeekNumber(getTodayISO());
        promotingGoalId = g.id;
        openHabitForm(null, curW);
        document.getElementById('habitName').value = g.name;
        document.getElementById('habitCue').value = g.note || '';
        formDraft.color = g.color || 'sage';
        populateFormPickers();
        document.getElementById('habitSheetEyebrow').textContent = `Promote to Week ${curW}`;
      }
      return;
    }

    const addForWeekBtn = target.closest('[data-add-for-week]');
    if (addForWeekBtn) {
      promotingGoalId = null;
      openHabitForm(null, Number(addForWeekBtn.dataset.addForWeek));
      return;
    }

    // Open habit detail
    const openHabitEl = target.closest('[data-open-habit]');
    if (openHabitEl) {
      openHabitDetail(openHabitEl.dataset.openHabit);
      return;
    }

    // Landing screen buttons
    if (target.closest('#googleSignInBtn')) {
      if (state.settings.googleClientId && location.protocol.startsWith('http')) {
        launchLiveGoogleOAuth(state.settings.googleClientId);
      } else {
        openGoogleSheet();
      }
      return;
    }
    if (target.closest('#continueGuestBtn')) {
      state.profile = { ...state.profile, signedIn: true, provider: state.profile.provider === 'google' ? 'google' : 'guest' };
      saveState();
      updateLandingVisibility();
      renderActiveView();
      return;
    }

    // Profile buttons
    if (target.closest('#openEditProfileBtn')) {
      openProfileEditSheet();
      return;
    }
    if (target.closest('#profileGoogleBtn')) {
      openGoogleSheet();
      return;
    }
    if (target.closest('#signOutBtn')) {
      if (confirm('Sign out to the landing page? Your habits and tasks stay safely saved on this device.')) {
        state.profile = { ...state.profile, signedIn: false };
        saveState();
        updateLandingVisibility();
      }
      return;
    }
    if (target.closest('#uploadAvatarBtn')) {
      document.getElementById('avatarFileInput').click();
      return;
    }
    if (target.closest('#removeAvatarBtn')) {
      profileDraft.avatarPhoto = '';
      populateAvatarPreview();
      return;
    }
    const avatarSwatch = target.closest('[data-avatar-color]');
    if (avatarSwatch) {
      profileDraft.avatarColor = avatarSwatch.dataset.avatarColor;
      populateAvatarPreview();
      return;
    }

    // Close sheets
    if (target.id === 'sheetBackdrop' || target.closest('#closeHabitSheet') || target.closest('#closeGoalSheet') || target.closest('#closeTaskSheet') || target.closest('#closeProfileSheet') || target.closest('#closeGoogleSheet') || target.closest('[data-close-sheet]')) {
      promotingGoalId = null;
      closeAllSheets();
      return;
    }

    // Goal form horizon & color pickers
    const goalHorizonBtn = target.closest('#goalHorizonGroup .choice-pill');
    if (goalHorizonBtn) {
      goalDraft.horizon = goalHorizonBtn.dataset.horizon;
      const h = getHorizon(goalDraft.horizon);
      document.querySelectorAll('#goalHorizonGroup .choice-pill').forEach((b) =>
        b.classList.toggle('active', b === goalHorizonBtn)
      );
      document.getElementById('goalSheetEyebrow').textContent = h.full;
      if (!document.getElementById('goalId').value) {
        document.getElementById('saveGoalBtn').textContent = `Save to ${h.label}`;
      }
      return;
    }
    const goalColorBtn = target.closest('[data-goal-color]');
    if (goalColorBtn) {
      goalDraft.color = goalColorBtn.dataset.goalColor;
      document.querySelectorAll('[data-goal-color]').forEach((b) =>
        b.classList.toggle('active', b === goalColorBtn)
      );
      return;
    }
    if (target.id === 'deleteGoalBtn') {
      const id = document.getElementById('goalId').value;
      const g = state.plannedGoals.find((x) => x.id === id);
      if (g && confirm(`Remove "${g.name}"?`)) {
        state.plannedGoals = state.plannedGoals.filter((x) => x.id !== id);
        saveState();
        closeAllSheets();
        renderWeeks();
        showToast('Removed from horizon');
      }
      return;
    }

    // Detail sheet actions
    if (target.id === 'detailToggleBtn') {
      toggleHabitCheck(target.dataset.habitId, selectedDateISO, target);
      closeAllSheets();
      return;
    }
    if (target.id === 'detailEditBtn') {
      const h = state.habits.find((item) => item.id === target.dataset.habitId);
      closeAllSheets();
      if (h) setTimeout(() => openHabitForm(h), 290);
      return;
    }

    // Form starter suggestion chip
    const suggChip = target.closest('[data-suggestion]');
    if (suggChip) {
      const s = STARTER_SUGGESTIONS[Number(suggChip.dataset.suggestion)];
      if (s) {
        document.getElementById('habitName').value = s.name;
        document.getElementById('habitCue').value = s.cue;
        document.getElementById('habitTwoMin').value = s.twoMin;
        document.getElementById('habitIdentity').value = s.identity;
        formDraft.timeOfDay = s.timeOfDay;
        formDraft.color = s.color;
        formDraft.icon = s.icon;
        populateFormPickers();
      }
      return;
    }

    // Form time of day
    const todBtn = target.closest('#timeOfDayGroup .choice-pill');
    if (todBtn) {
      formDraft.timeOfDay = todBtn.dataset.value;
      document.querySelectorAll('#timeOfDayGroup .choice-pill').forEach((b) =>
        b.classList.toggle('active', b === todBtn)
      );
      return;
    }

    // Form repeat day toggle
    const dayToggle = target.closest('[data-dow]');
    if (dayToggle) {
      const dow = Number(dayToggle.dataset.dow);
      const i = formDraft.days.indexOf(dow);
      if (i === -1) formDraft.days.push(dow);
      else if (formDraft.days.length > 1) formDraft.days.splice(i, 1);
      dayToggle.classList.toggle('active', formDraft.days.includes(dow));
      return;
    }

    // Quick frequency buttons
    const freqBtn = target.closest('[data-freq]');
    if (freqBtn) {
      const f = freqBtn.dataset.freq;
      if (f === 'everyday') formDraft.days = [0, 1, 2, 3, 4, 5, 6];
      else if (f === 'weekdays') formDraft.days = [1, 2, 3, 4, 5];
      else if (f === 'weekends') formDraft.days = [0, 6];
      document.querySelectorAll('#repeatDaysGroup .day-toggle').forEach((b) =>
        b.classList.toggle('active', formDraft.days.includes(Number(b.dataset.dow)))
      );
      return;
    }

    // Color swatch
    const swatch = target.closest('[data-color]');
    if (swatch) {
      formDraft.color = swatch.dataset.color;
      document.querySelectorAll('.color-swatch').forEach((s) => s.classList.toggle('active', s === swatch));
      return;
    }

    // Icon choice
    const iconBtn = target.closest('[data-icon]');
    if (iconBtn) {
      formDraft.icon = iconBtn.dataset.icon;
      document.querySelectorAll('.icon-choice').forEach((b) => b.classList.toggle('active', b === iconBtn));
      return;
    }

    // Delete habit inside edit sheet
    if (target.id === 'deleteHabitBtn') {
      const id = document.getElementById('habitId').value;
      const h = state.habits.find((x) => x.id === id);
      if (!h) return;
      if (confirm(`Remove "${h.name}"? Its history will be cleared.`)) {
        state.habits = state.habits.filter((x) => x.id !== id);
        Object.keys(state.completions).forEach((date) => {
          state.completions[date] = state.completions[date].filter((hid) => hid !== id);
          if (!state.completions[date].length) delete state.completions[date];
        });
        saveState();
        closeAllSheets();
        renderActiveView();
        showToast('Habit removed');
      }
      return;
    }

    // Review month navigation
    if (target.id === 'prevMonthBtn') {
      reviewMonth = new Date(reviewMonth.getFullYear(), reviewMonth.getMonth() - 1, 1);
      renderReview();
      return;
    }
    if (target.id === 'nextMonthBtn') {
      reviewMonth = new Date(reviewMonth.getFullYear(), reviewMonth.getMonth() + 1, 1);
      renderReview();
      return;
    }

    // App Updates (OTA) buttons
    if (target.closest('#checkUpdateBtn')) {
      checkForUpdates(false);
      return;
    }
    if (target.closest('#installOtaBtn')) {
      applyOtaUpdate();
      return;
    }
    if (target.closest('#resetOtaBtn')) {
      if (confirm('Roll back to the version originally bundled in this APK? Your habits and tasks stay untouched.')) {
        if (window.CadenceNative && typeof window.CadenceNative.resetOta === 'function') {
          window.CadenceNative.resetOta();
          showToast('Resetting to bundled version…');
          setTimeout(() => location.reload(), 500);
        }
      }
      return;
    }

    // Settings buttons
    if (target.closest('#exportBtn')) {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cadence-habits-backup-${getTodayISO()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup downloaded');
      return;
    }
    if (target.closest('#importBtn')) {
      document.getElementById('importFileInput').click();
      return;
    }
    if (target.closest('#restoreSampleBtn')) {
      if (confirm('Replace current data with the Week 1–3 sample habits?')) {
        state = createSeedState();
        selectedDateISO = getTodayISO();
        saveState();
        renderActiveView();
        showToast('Sample habits restored');
      }
      return;
    }
    if (target.closest('#clearAllBtn')) {
      if (confirm('Clear all habits, tasks, and horizon goals and start fresh from Week 1 today?')) {
        state = {
          habits: [],
          completions: {},
          tasks: [],
          plannedGoals: [],
          settings: {
            ...state.settings,
            startDate: getTodayISO()
          },
          profile: state.profile
        };
        selectedDateISO = getTodayISO();
        activeWeeksHorizon = 'timeline';
        saveState();
        renderActiveView();
        showToast('Fresh start — welcome to Week 1');
      }
      return;
    }
  });

  // Inline quick-task form submit (delegated since Today view re-renders)
  document.addEventListener('submit', (e) => {
    if (e.target.id === 'taskQuickForm') {
      e.preventDefault();
      const inp = document.getElementById('taskQuickInput');
      const title = inp ? inp.value.trim() : '';
      if (!title) return;
      const maxOrder = state.tasks.reduce((m, t) => Math.max(m, t.order ?? -1), -1);
      state.tasks.push({
        id: 't_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
        title,
        date: getTodayISO(),
        time: '',
        category: taskCategoryFilter !== 'All' ? taskCategoryFilter : 'Personal',
        notes: '',
        done: false,
        flagged: false,
        important: false,
        order: maxOrder + 1,
        createdAt: getTodayISO()
      });
      saveState();
      renderToday();
      showToast('Task added');
    }
  });

  // Full Task Sheet submit (Create or Update)
  document.getElementById('taskForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('taskEditId').value;
    const title = document.getElementById('taskTitleInput').value.trim();
    if (!title) return;

    const rawDate = document.getElementById('taskDateInput').value;
    const payload = {
      title,
      date: isValidStartDate(rawDate) ? rawDate : getTodayISO(),
      time: document.getElementById('taskTimeInput').value || '',
      category: taskDraft.category || 'Personal',
      notes: document.getElementById('taskNotesInput').value.trim(),
      flagged: taskDraft.flagged,
      important: taskDraft.flagged
    };

    if (id) {
      const idx = state.tasks.findIndex((t) => t.id === id);
      if (idx !== -1) state.tasks[idx] = { ...state.tasks[idx], ...payload };
      showToast('Task updated');
    } else {
      const maxOrder = state.tasks.reduce((m, t) => Math.max(m, t.order ?? -1), -1);
      state.tasks.push({
        id: 't_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
        ...payload,
        done: false,
        order: maxOrder + 1,
        createdAt: getTodayISO()
      });
      playChime();
      showToast('Task scheduled');
    }

    saveState();
    closeAllSheets();
    renderToday();
  });

  // Horizon goal form submit
  document.getElementById('goalForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('goalId').value;
    const name = document.getElementById('goalName').value.trim();
    if (!name) return;

    const payload = {
      name,
      horizon: goalDraft.horizon,
      note: document.getElementById('goalNote').value.trim(),
      color: goalDraft.color
    };

    if (id) {
      const idx = state.plannedGoals.findIndex((g) => g.id === id);
      if (idx !== -1) state.plannedGoals[idx] = { ...state.plannedGoals[idx], ...payload };
      showToast('Goal updated');
    } else {
      state.plannedGoals.push({
        id: 'g_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
        ...payload,
        createdAt: getTodayISO()
      });
      playChime();
      showToast(`Saved to ${getHorizon(payload.horizon).label}`);
    }

    activeWeeksHorizon = payload.horizon;
    saveState();
    closeAllSheets();
    if (activeTab !== 'weeks') activeTab = 'weeks';
    renderActiveView();
  });

  // Form submit (Create or Update habit)
  document.getElementById('habitForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('habitId').value;
    const name = document.getElementById('habitName').value.trim();
    if (!name) return;

    const weekAdded = Number(document.getElementById('habitWeek').value) || getWeekNumber(getTodayISO());
    const payload = {
      name,
      cue: document.getElementById('habitCue').value.trim(),
      twoMin: document.getElementById('habitTwoMin').value.trim(),
      identity: document.getElementById('habitIdentity').value.trim(),
      timeOfDay: formDraft.timeOfDay,
      days: [...formDraft.days].sort((a, b) => a - b),
      color: formDraft.color,
      icon: formDraft.icon,
      weekAdded
    };

    if (id) {
      const idx = state.habits.findIndex((h) => h.id === id);
      if (idx !== -1) state.habits[idx] = { ...state.habits[idx], ...payload };
      showToast('Habit updated');
    } else {
      const maxOrder = state.habits.reduce((m, h) => Math.max(m, h.order ?? -1), -1);
      state.habits.push({
        id: uid(),
        ...payload,
        order: maxOrder + 1,
        createdAt: getTodayISO()
      });
      if (promotingGoalId) {
        state.plannedGoals = state.plannedGoals.filter((g) => g.id !== promotingGoalId);
        promotingGoalId = null;
        activeWeeksHorizon = 'timeline';
        showToast(`Moved into Week ${weekAdded}!`);
      } else {
        showToast(`Added to Week ${weekAdded}. Keep it small.`);
      }
      playChime();
    }

    saveState();
    closeAllSheets();
    renderActiveView();
  });

  // Edit Profile form submit
  document.getElementById('profileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('profileNameInput').value.trim();
    if (!name) return;
    state.profile = {
      ...state.profile,
      name,
      email: document.getElementById('profileEmailInput').value.trim(),
      bio: document.getElementById('profileBioInput').value.trim(),
      identityGoal: document.getElementById('profileIdentityInput').value.trim(),
      avatarColor: profileDraft.avatarColor,
      avatarPhoto: profileDraft.avatarPhoto
    };
    saveState();
    closeAllSheets();
    renderActiveView();
    showToast('Profile updated');
  });

  // Google Sign-In form submit
  document.getElementById('googleForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('googleNameInput').value.trim();
    const email = document.getElementById('googleEmailInput').value.trim();
    const clientId = document.getElementById('googleClientIdInput').value.trim();
    if (!name || !email) return;

    state.settings.googleClientId = clientId;
    state.profile = {
      ...state.profile,
      signedIn: true,
      provider: 'google',
      name,
      email
    };
    saveState();
    closeAllSheets();
    updateLandingVisibility();
    renderActiveView();
    playChime();
    showToast(`Signed in as ${name.split(/\s+/)[0]}`);
  });

  // Settings & Profile change listeners
  document.addEventListener('change', (e) => {
    if (e.target.id === 'startDateInput' && isValidStartDate(e.target.value)) {
      state.settings.startDate = e.target.value;
      saveState();
      renderProfile();
      showToast(`Now on Week ${getWeekNumber(getTodayISO())}`);
    } else if (e.target.id === 'reminderTimeInput' && e.target.value) {
      state.settings.reminderTime = e.target.value;
      saveState();
      showToast('Reminder time saved');
    } else if (e.target.id === 'reviewDaySelect' && e.target.value) {
      state.settings.reviewDay = e.target.value;
      saveState();
      showToast(`Weekly review set to ${e.target.value}`);
    } else if (e.target.id === 'soundToggle') {
      state.settings.sound = e.target.checked;
      saveState();
      if (state.settings.sound) playChime();
    } else if (e.target.id === 'twoMinToggle') {
      state.settings.showTwoMin = e.target.checked;
      saveState();
    } else if (e.target.id === 'hapticsToggle') {
      state.settings.haptics = e.target.checked;
      saveState();
      if (state.settings.haptics) haptic(12);
    } else if (e.target.id === 'autoUpdateToggle') {
      state.settings.autoCheckUpdates = e.target.checked;
      saveState();
    } else if (e.target.id === 'updateUrlInput') {
      state.settings.updateUrl = e.target.value.trim() || 'https://prasanna-avhad.github.io/cadence-habits/';
      saveState();
      showToast('Update source saved');
    } else if (e.target.id === 'avatarFileInput' && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const size = 160;
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const minSide = Math.min(img.width, img.height);
          const sx = (img.width - minSide) / 2;
          const sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          profileDraft.avatarPhoto = canvas.toDataURL('image/jpeg', 0.82);
          populateAvatarPreview();
        };
        img.src = reader.result;
        e.target.value = '';
      };
      reader.readAsDataURL(file);
    } else if (e.target.id === 'importFileInput' && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || !Array.isArray(parsed.habits)) throw new Error('Invalid format');
          state = {
            habits: parsed.habits,
            completions: parsed.completions || {},
            tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
            plannedGoals: Array.isArray(parsed.plannedGoals) ? parsed.plannedGoals : [],
            settings: { ...state.settings, ...(parsed.settings || {}) },
            profile: { ...defaultProfile(), ...(parsed.profile || state.profile) }
          };
          saveState();
          updateLandingVisibility();
          renderActiveView();
          showToast('Backup restored');
        } catch {
          showToast('Invalid backup file');
        }
        e.target.value = '';
      };
      reader.readAsText(file);
    }
  });

  // Escape closes sheets
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllSheets();
  });

  // Register Service Worker for offline mobile PWA support (HTTP/HTTPS only)
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  /* ---------- Pointer Gestures: Swipe Check/Uncheck & Long-Press Reorder ---------- */

  let suppressClickUntil = 0;

  function setHabitChecked(habitId, dateISO, shouldCheck, originEl) {
    const currentlyDone = isHabitDone(habitId, dateISO);
    if (currentlyDone === shouldCheck) return false;
    toggleHabitCheck(habitId, dateISO, originEl);
    return true;
  }

  function setTaskChecked(taskId, shouldCheck, originEl) {
    const task = state.tasks.find((t) => t.id === taskId);
    if (!task || Boolean(task.done) === shouldCheck) return false;
    task.done = shouldCheck;
    task.completedAt = shouldCheck ? getTodayISO() : '';
    if (shouldCheck) {
      haptic(12);
      playChime();
      spawnBurst(originEl, '#5A96DE');
    } else {
      haptic(8);
    }
    saveState();
    renderToday();
    return true;
  }

  (function initCardGestures() {
    let active = null; // { row, card, type, id, startX, startY, mode: 'idle'|'swipe'|'drag', timer, lastSwapY }

    function clearTimer() {
      if (active && active.timer) {
        clearTimeout(active.timer);
        active.timer = null;
      }
    }

    function cleanupStyles(entry) {
      if (!entry) return;
      entry.row.classList.remove('swiping-right', 'swiping-left', 'dragging-active');
      entry.card.classList.remove('is-dragging');
      entry.card.style.transform = '';
      entry.card.style.transition = '';
    }

    document.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      // Don't hijack direct taps on checkboxes or flag buttons
      if (e.target.closest('button')) return;
      const row = e.target.closest('.swipe-row');
      if (!row) return;
      const card = row.querySelector('.habit-card, .planner-task-card');
      if (!card) return;

      const type = row.dataset.gestureType;
      const id = row.dataset.gestureId;

      active = {
        pointerId: e.pointerId,
        row,
        card,
        type,
        id,
        startX: e.clientX,
        startY: e.clientY,
        lastY: e.clientY,
        dx: 0,
        dy: 0,
        mode: 'idle',
        timer: null
      };

      // Long-press (320ms) enters vertical drag-to-reorder mode!
      active.timer = setTimeout(() => {
        if (!active || active.mode !== 'idle') return;
        active.mode = 'drag';
        active.row.classList.add('dragging-active');
        active.card.classList.add('is-dragging');
        haptic(24);
        suppressClickUntil = Date.now() + 500;
        try { active.row.setPointerCapture(active.pointerId); } catch {}
      }, 320);
    }, { passive: true });

    document.addEventListener('pointermove', (e) => {
      if (!active || e.pointerId !== active.pointerId) return;
      const dx = e.clientX - active.startX;
      const dy = e.clientY - active.startY;
      active.dx = dx;
      active.dy = dy;

      if (active.mode === 'idle') {
        // Vertical scroll intent cancels long-press before threshold
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
          clearTimer();
          active = null;
          return;
        }
        // Horizontal swipe intent activates swipe check/uncheck
        if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          clearTimer();
          active.mode = 'swipe';
          try { active.row.setPointerCapture(active.pointerId); } catch {}
        }
      }

      if (active.mode === 'swipe') {
        e.preventDefault();
        const clamped = Math.max(-135, Math.min(135, dx));
        active.card.style.transform = `translateX(${clamped}px)`;
        active.row.classList.toggle('swiping-right', clamped > 14);
        active.row.classList.toggle('swiping-left', clamped < -14);
      } else if (active.mode === 'drag') {
        e.preventDefault();
        active.card.style.transform = `translateY(${dy}px) scale(1.035)`;
        // Live reorder check against neighboring row midpoints
        const siblings = [...active.row.parentElement.querySelectorAll(':scope > .swipe-row')];
        const myIdx = siblings.indexOf(active.row);
        if (myIdx === -1) return;

        // Swap with previous sibling if dragged above its midpoint
        if (myIdx > 0) {
          const prev = siblings[myIdx - 1];
          const prevRect = prev.getBoundingClientRect();
          if (e.clientY < prevRect.top + prevRect.height * 0.5) {
            if (active.type === 'habit') swapItemOrder('habit', active.id, prev.dataset.gestureId);
            else swapItemOrder('task', active.id, prev.dataset.gestureId);
            prev.before(active.row);
            active.startY = e.clientY;
            active.card.style.transform = `translateY(0px) scale(1.035)`;
            haptic(10);
          }
        }
        // Swap with next sibling if dragged below its midpoint
        if (myIdx < siblings.length - 1) {
          const next = siblings[myIdx + 1];
          const nextRect = next.getBoundingClientRect();
          if (e.clientY > nextRect.top + nextRect.height * 0.5) {
            if (active.type === 'habit') swapItemOrder('habit', active.id, next.dataset.gestureId);
            else swapItemOrder('task', active.id, next.dataset.gestureId);
            next.after(active.row);
            active.startY = e.clientY;
            active.card.style.transform = `translateY(0px) scale(1.035)`;
            haptic(10);
          }
        }
      }
    }, { passive: false });

    function swapItemOrder(type, idA, idB) {
      const list = type === 'habit' ? state.habits : state.tasks;
      const a = list.find((x) => x.id === idA);
      const b = list.find((x) => x.id === idB);
      if (!a || !b) return;
      const tmp = a.order ?? 0;
      a.order = b.order ?? 0;
      b.order = tmp;
      if (a.order === b.order) {
        const sorted = [...list].sort((x, y) => (x.order ?? 0) - (y.order ?? 0));
        sorted.forEach((item, i) => { item.order = i; });
        const s = a.order; a.order = b.order; b.order = s;
      }
      saveState();
    }

    function finishPointer(e) {
      if (!active || e.pointerId !== active.pointerId) return;
      const entry = active;
      active = null;
      clearTimer();

      if (entry.mode === 'swipe') {
        suppressClickUntil = Date.now() + 360;
        const threshold = 68;
        if (entry.dx >= threshold) {
          // Swipe LEFT → RIGHT: CHECK (mark complete)
          const changed = entry.type === 'habit'
            ? setHabitChecked(entry.id, selectedDateISO, true, entry.card)
            : setTaskChecked(entry.id, true, entry.card);
          if (!changed) {
            entry.card.style.transition = 'transform 0.22s ease';
            entry.card.style.transform = 'translateX(0)';
            setTimeout(() => cleanupStyles(entry), 230);
          }
        } else if (entry.dx <= -threshold) {
          // Swipe RIGHT → LEFT: UNCHECK (mark incomplete)
          const changed = entry.type === 'habit'
            ? setHabitChecked(entry.id, selectedDateISO, false, entry.card)
            : setTaskChecked(entry.id, false, entry.card);
          if (!changed) {
            entry.card.style.transition = 'transform 0.22s ease';
            entry.card.style.transform = 'translateX(0)';
            setTimeout(() => cleanupStyles(entry), 230);
          }
        } else {
          entry.card.style.transition = 'transform 0.22s ease';
          entry.card.style.transform = 'translateX(0)';
          setTimeout(() => cleanupStyles(entry), 230);
        }
      } else if (entry.mode === 'drag') {
        suppressClickUntil = Date.now() + 360;
        cleanupStyles(entry);
        lastMovedId = entry.id;
        renderToday();
        setTimeout(() => { if (lastMovedId === entry.id) lastMovedId = null; }, 450);
      }
    }

    document.addEventListener('pointerup', finishPointer);
    document.addEventListener('pointercancel', finishPointer);
  })();

  /* ---------- Init ---------- */
  updateLandingVisibility();
  renderActiveView();
  if (state.settings.autoCheckUpdates && navigator.onLine && location.protocol.startsWith('http')) {
    setTimeout(() => checkForUpdates(true), 2500);
  }
})();
