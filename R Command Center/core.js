/* ============================================================
   PROJECT OLYMPIA — CORE APP MODULE (v2 — cloud-backed)
   Storage layer, theme system, auth, and shared utilities.

   ARCHITECTURE NOTE FOR FUTURE MAINTENANCE:
   This module now talks to Firebase (Auth + Firestore) instead of
   localStorage alone. localStorage is kept as a fast offline cache —
   every cloud read also writes through to it, and the app can render
   from cache immediately while the network round-trip completes.
   This means the rest of the app (views.js, app.js) never needs to
   know whether data came from the network or the cache; they just
   call O.loadAllEntries() / O.saveEntry() as before, except these
   are now async and return Promises.
   ============================================================ */

(function () {
  'use strict';

  // ---------------- storage keys (local cache only) ----------------
  const LS = {
    THEME: 'olympia.theme',
    ENTRIES_CACHE: 'olympia.entries.cache.v2',
    SETTINGS: 'olympia.settings.v1',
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

  // ---------------- safe local storage wrapper (cache layer only now) ----------------
  const Store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        if (raw === null) return fallback;
        return JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch (e) { return false; }
    },
    remove(key) { try { localStorage.removeItem(key); } catch (e) {} }
  };

  // ---------------- theme (stays local — no reason to sync UI preference) ----------------
  function getTheme() {
    const saved = Store.get(LS.THEME, null);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    Store.set(LS.THEME, t);
  }

  // ---------------- entries shape ----------------
  const PILLAR_IDS = ['cs', 'math', 'ai', 'fin', 'qr'];

  function emptyEntry(dateOverride) {
    return {
      date: dateOverride || todayISO(),       // LOCKED — set once at creation, never edited via UI
      createdAt: new Date().toISOString(),
      day: '', duration: '', energy: '', intention: '',
      activePillars: [],
      pillars: Object.fromEntries(PILLAR_IDS.map(p => [p, {}])),
      methods: {},
      anki: { reviewed: '', added: '', total: '', newCardSummary: '' },
      gates: {},
      failures: {},
      remediation: '',
      reflection: { hardest: '', resolved: '', revealed: '', tomorrow: '' },
      notes: '',
      attachments: [],
      savedAt: null,
    };
  }

  // ============================================================
  // AUTH STATE
  // ============================================================
  let currentUser = null;          // Firebase user object once signed in
  let authReadyResolve;
  const authReady = new Promise(res => { authReadyResolve = res; });  // resolves once we know signed-in or not

  function isSignedIn() { return !!currentUser; }
  function getUser() { return currentUser; }
  function waitForAuth() { return authReady; }

  async function signUp(email, password) {
    const cred = await firebase.auth().createUserWithEmailAndPassword(email, password);
    return cred.user;
  }
  async function signIn(email, password) {
    const cred = await firebase.auth().signInWithEmailAndPassword(email, password);
    return cred.user;
  }
  async function signOutUser() {
    await firebase.auth().signOut();
  }
  async function resetPassword(email) {
    await firebase.auth().sendPasswordResetEmail(email);
  }

  // ============================================================
  // FIRESTORE-BACKED ENTRY STORAGE
  // Collection layout: users/{uid}/entries/{date}
  // Document ID is the entry's date string — this is intentional
  // and load-bearing: Firestore enforces uniqueness on document ID,
  // which means it is structurally impossible to create two entries
  // for the same date. The date-lock guarantee from the UI layer is
  // now also enforced by the database itself.
  // ============================================================

  function entriesRef() {
    if (!currentUser) throw new Error('Not signed in');
    return firebase.firestore().collection('users').doc(currentUser.uid).collection('entries');
  }

  async function loadAllEntries() {
    if (!currentUser) {
      // not signed in yet — serve cache so the UI has something to render
      return Store.get(LS.ENTRIES_CACHE, []);
    }
    try {
      const snap = await entriesRef().orderBy('date', 'asc').get();
      const all = snap.docs.map(d => d.data());
      Store.set(LS.ENTRIES_CACHE, all);   // write-through cache
      return all;
    } catch (e) {
      console.warn('Firestore read failed, serving cache:', e);
      return Store.get(LS.ENTRIES_CACHE, []);
    }
  }

  async function saveEntry(entry) {
    const stamped = Object.assign({}, entry, { savedAt: new Date().toISOString() });
    if (currentUser) {
      try {
        await entriesRef().doc(stamped.date).set(stamped);
      } catch (e) {
        console.warn('Firestore write failed, will rely on cache until reconnect:', e);
      }
    }
    // always update local cache immediately, regardless of network state,
    // so the UI never waits on a round-trip to feel responsive
    const cache = Store.get(LS.ENTRIES_CACHE, []);
    const idx = cache.findIndex(e => e.date === stamped.date);
    if (idx >= 0) cache[idx] = stamped; else cache.push(stamped);
    cache.sort((a, b) => a.date.localeCompare(b.date));
    Store.set(LS.ENTRIES_CACHE, cache);
    return cache;
  }

  async function deleteEntry(date) {
    if (currentUser) {
      try { await entriesRef().doc(date).delete(); }
      catch (e) { console.warn('Firestore delete failed:', e); }
    }
    const cache = Store.get(LS.ENTRIES_CACHE, []).filter(e => e.date !== date);
    Store.set(LS.ENTRIES_CACHE, cache);
    return cache;
  }

  async function getEntryForToday() {
    const all = await loadAllEntries();
    return all.find(e => e.date === todayISO()) || null;
  }

  // one-time migration: pull any pre-existing v1 localStorage entries
  // (from before cloud sync existed) into Firestore, once, after sign-in
  async function migrateLegacyLocalEntries() {
    const legacy = Store.get('olympia.entries.v1', []);
    if (!legacy.length || !currentUser) return 0;
    const batch = firebase.firestore().batch();
    legacy.forEach(entry => {
      const ref = entriesRef().doc(entry.date);
      batch.set(ref, entry, { merge: true });
    });
    await batch.commit();
    Store.remove('olympia.entries.v1');  // clear so it never re-imports
    return legacy.length;
  }

  // ---------------- settings ----------------
  function getSettings() {
    return Store.get(LS.SETTINGS, { obsidianLinked: false, canonFolderLinked: false, compactNav: false });
  }
  function setSettings(patch) {
    const next = Object.assign({}, getSettings(), patch);
    Store.set(LS.SETTINGS, next);
    return next;
  }

  // ---------------- wire up auth state listener once Firebase loads ----------------
  function initAuthListener(onChange) {
    firebase.auth().onAuthStateChanged(async (user) => {
      currentUser = user;
      authReadyResolve();
      if (user) {
        const migrated = await migrateLegacyLocalEntries();
        if (migrated > 0) console.info(`Migrated ${migrated} locally-stored entries to your account.`);
      }
      if (onChange) onChange(user);
    });
  }

  // expose
  window.Olympia = window.Olympia || {};
  Object.assign(window.Olympia, {
    LS, Store, PILLAR_IDS,
    todayISO, todayDisplay,
    getTheme, setTheme,
    emptyEntry, loadAllEntries, saveEntry, deleteEntry, getEntryForToday,
    getSettings, setSettings,
    // auth
    isSignedIn, getUser, waitForAuth, signUp, signIn, signOutUser, resetPassword, initAuthListener,
  });
})();
