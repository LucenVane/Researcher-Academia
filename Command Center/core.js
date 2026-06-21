/* ============================================================
   PROJECT OLYMPIA — CORE APP MODULE
   Storage layer, theme system, state, and shared utilities.
   Design language: Rams-derived industrial functionalism
   (Braun/Siemens discipline) + Apple-grade interaction clarity.
   ============================================================ */

(function () {
  'use strict';

  // ---------------- storage keys ----------------
  const LS = {
    THEME: 'olympia.theme',
    ENTRIES: 'olympia.entries.v1',
    SETTINGS: 'olympia.settings.v1',
    DECK_LOG: 'olympia.ankilog.v1',
  };

  // ---------------- date utilities (locked, system-derived only) ----------------
  function todayISO() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function todayDisplay() {
    const d = new Date();
    return d.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  // ---------------- safe storage wrapper ----------------
  const Store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        if (raw === null) return fallback;
        return JSON.parse(raw);
      } catch (e) {
        console.warn('Store.get failed for', key, e);
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (e) {
        console.warn('Store.set failed for', key, e);
        return false;
      }
    },
    remove(key) {
      try { localStorage.removeItem(key); } catch (e) {}
    }
  };

  // ---------------- theme ----------------
  function getTheme() {
    const saved = Store.get(LS.THEME, null);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    Store.set(LS.THEME, t);
  }

  // ---------------- entries (one per calendar date, date is never user-editable) ----------------
  const PILLAR_IDS = ['cs', 'math', 'ai', 'fin', 'qr'];

  function emptyEntry(dateOverride) {
    return {
      date: dateOverride || todayISO(),       // LOCKED — set once at creation, never edited via UI
      createdAt: new Date().toISOString(),     // immutable creation timestamp
      day: '',
      duration: '',
      energy: '',
      intention: '',
      activePillars: [],
      pillars: Object.fromEntries(PILLAR_IDS.map(p => [p, {}])),
      methods: {},
      anki: { reviewed: '', added: '', total: '', newCardSummary: '' },
      gates: {},
      failures: {},
      remediation: '',
      reflection: { hardest: '', resolved: '', revealed: '', tomorrow: '' },
      notes: '',
      attachments: [],     // {name, kind:'image'|'note', dataUrl|text, addedAt}
      savedAt: null,
    };
  }

  function loadAllEntries() {
    return Store.get(LS.ENTRIES, []);
  }
  function saveEntry(entry) {
    const all = loadAllEntries();
    // date is the immutable key — an entry can only ever update itself by date match
    const idx = all.findIndex(e => e.date === entry.date);
    const stamped = Object.assign({}, entry, { savedAt: new Date().toISOString() });
    if (idx >= 0) all[idx] = stamped; else all.push(stamped);
    all.sort((a, b) => a.date.localeCompare(b.date));
    Store.set(LS.ENTRIES, all);
    return all;
  }
  function deleteEntry(date) {
    const all = loadAllEntries().filter(e => e.date !== date);
    Store.set(LS.ENTRIES, all);
    return all;
  }
  function getEntryForToday() {
    const all = loadAllEntries();
    return all.find(e => e.date === todayISO()) || null;
  }

  // ---------------- settings (Obsidian / Canon folder handles cannot be serialised to
  // localStorage directly — FileSystemHandle objects are stored via IndexedDB in fs.js) ----------------
  function getSettings() {
    return Store.get(LS.SETTINGS, {
      obsidianLinked: false,
      canonFolderLinked: false,
      compactNav: false,
    });
  }
  function setSettings(patch) {
    const next = Object.assign({}, getSettings(), patch);
    Store.set(LS.SETTINGS, next);
    return next;
  }

  // expose
  window.Olympia = window.Olympia || {};
  Object.assign(window.Olympia, {
    LS, Store, PILLAR_IDS,
    todayISO, todayDisplay,
    getTheme, setTheme,
    emptyEntry, loadAllEntries, saveEntry, deleteEntry, getEntryForToday,
    getSettings, setSettings,
  });
})();
