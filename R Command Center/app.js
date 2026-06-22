/* ============================================================
   PROJECT OLYMPIA — APP CONTROLLER (v2 — cloud-backed)
   Routing + event delegation. Every call into O.saveEntry /
   O.loadAllEntries / O.deleteEntry / O.getEntryForToday is now
   async (they talk to Firestore) — every call site below awaits
   them explicitly. This file was rewritten in full rather than
   patched, since sync→async conversions are exactly the kind of
   change that silently breaks call sites if done piecemeal.
   ============================================================ */

(function () {
  'use strict';
  const O = window.Olympia;

  // ---------------- state ----------------
  let route = { view: 'home', params: {} };
  let currentEntry = O.emptyEntry();   // real entry loaded async after auth resolves, see boot()
  let saveTimer = null;
  let quizCards = [];
  let quizState = null;
  let authMode = 'signin';             // 'signin' | 'signup'
  let authError = '';
  let fsState = {
    obsidian: { linked: false, needsPermission: false, name: '' },
    canon: { linked: false, needsPermission: false, name: '' },
  };

  const viewEl = document.getElementById('view');
  const railEl = document.getElementById('rail');
  const scrimEl = document.getElementById('scrim');
  const appShell = document.querySelector('.app');

  // ---------------- theme ----------------
  function applyTheme(t) {
    document.body.setAttribute('data-theme', t);
    document.getElementById('mode-dial-switch').setAttribute('data-on', t === 'dark');
    document.getElementById('mode-dial-label').textContent = t === 'dark' ? 'Dark mode' : 'Light mode';
    O.setTheme(t);
  }

  // ---------------- account status pill (rail footer) ----------------
  function renderAccountStatus() {
    const el = document.getElementById('account-status');
    if (!el) return;
    if (!O.isSignedIn()) { el.innerHTML = ''; return; }
    const user = O.getUser();
    const online = navigator.onLine;
    el.innerHTML = `
      <div class="account-pill">
        <span class="dot" style="background:${online ? 'var(--success)' : 'var(--text-tertiary)'}"></span>
        <span class="email" title="${user.email}">${user.email}</span>
        <button data-action="sign-out" title="Sign out"><i class="ti ti-logout" style="font-size:14px"></i></button>
      </div>`;
  }
  window.addEventListener('online', renderAccountStatus);
  window.addEventListener('offline', renderAccountStatus);

  // ---------------- nav rendering ----------------
  function renderNav() {
    document.getElementById('nav-today').innerHTML = `
      <button class="rail-link ${route.view==='home'?'active':''}" data-nav="home"><i class="ti ti-home"></i> Overview</button>
      <button class="rail-link ${route.view==='planner'?'active':''}" data-nav="planner"><i class="ti ti-pencil"></i> Daily log</button>
      <button class="rail-link ${route.view==='archive'?'active':''}" data-nav="archive"><i class="ti ti-history"></i> Archive</button>
      <button class="rail-link ${route.view==='anki'||route.view==='quiz'?'active':''}" data-nav="anki"><i class="ti ti-cards"></i> Quiz & Anki export</button>
    `;
    document.getElementById('nav-docs').innerHTML = O.DOC_ORDER.map(id => {
      const d = O.DOCS[id];
      const active = route.view === 'doc' && route.params.id === id;
      return `<button class="rail-link ${active?'active':''}" data-nav="doc" data-id="${id}"><i class="ti ${d.icon}"></i> ${d.title}<span class="num">${d.num}</span></button>`;
    }).join('');
    document.getElementById('nav-system').innerHTML = `
      <button class="rail-link ${route.view==='settings'?'active':''}" data-nav="settings"><i class="ti ti-settings"></i> Settings</button>
    `;
    document.getElementById('topbar-title').innerHTML = `<i class="ti ti-stamp"></i> ${pageTitle()}`;
    renderAccountStatus();
  }

  function pageTitle() {
    if (route.view === 'home') return 'Overview';
    if (route.view === 'planner') return 'Daily log';
    if (route.view === 'archive') return 'Archive';
    if (route.view === 'anki') return 'Anki tools';
    if (route.view === 'settings') return 'Settings';
    if (route.view === 'doc') return O.DOCS[route.params.id]?.title || 'Document';
    return 'Project Olympia';
  }

  // ---------------- routing ----------------
  async function navigate(view, params) {
    route = { view, params: params || {} };
    closeMobileNav();
    await render();
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  async function render() {
    renderNav();

    // Pre-fetch entries once for any view that needs them.
    // Views themselves are pure synchronous formatters — they receive
    // data as parameters and never call async storage functions directly.
    // This is the single async boundary between storage and rendering.
    const needsEntries = ['home', 'planner', 'archive'].includes(route.view);
    const allEntries = needsEntries ? (await O.loadAllEntries()) : [];

    if (route.view === 'home') {
      const today = allEntries.find(e => e.date === O.todayISO()) || null;
      viewEl.innerHTML = O.renderHome(today, allEntries);
    }
    else if (route.view === 'doc') viewEl.innerHTML = O.renderDoc(route.params.id, route.params.section, route.params.q);
    else if (route.view === 'planner') viewEl.innerHTML = O.renderPlanner(currentEntry, allEntries);
    else if (route.view === 'archive') viewEl.innerHTML = O.renderArchive(allEntries);
    else if (route.view === 'anki') viewEl.innerHTML = O.renderAnki(quizCards);
    else if (route.view === 'quiz') viewEl.innerHTML = O.renderQuiz(quizState.cards, quizState.idx, quizState.revealed, quizState.score);
    else if (route.view === 'settings') viewEl.innerHTML = O.renderSettings(fsState);

    if (route.view === 'doc' && route.params.section) {
      const target = document.getElementById('sec-' + route.params.section);
      if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30);
    }
  }

  function closeMobileNav() {
    railEl.classList.remove('open');
    scrimEl.classList.remove('open');
  }

  // ---------------- entry persistence (async, awaited everywhere) ----------------
  async function persistEntry(showIndicator) {
    currentEntry = (await O.saveEntry(currentEntry)).find(e => e.date === currentEntry.date) || currentEntry;
    if (showIndicator !== false) flashSaveIndicator();
  }
  function debouncedSave() {
    const ind = document.getElementById('save-indicator');
    if (ind) ind.innerHTML = `<i class="ti ti-loader-2"></i> saving…`;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => persistEntry(true), 500);
  }
  function flashSaveIndicator() {
    const ind = document.getElementById('save-indicator');
    if (!ind) return;
    ind.style.color = 'var(--success)';
    ind.innerHTML = `<i class="ti ti-circle-check"></i> synced`;
  }

  function setEntryField(path, value) {
    const parts = path.split('.');
    if (parts.length === 1) currentEntry[parts[0]] = value;
    else currentEntry[parts[0]][parts[1]] = value;
  }

  // ============================================================
  // AUTH FLOW — gates the entire app
  // ============================================================
  function showAuthScreen() {
    appShell.style.display = 'none';
    document.getElementById('auth-screen').style.display = 'block';
    document.getElementById('auth-screen').innerHTML = `<div class="content">${O.renderAuth(authMode, authError)}</div>`;
  }
  function hideAuthScreen() {
    document.getElementById('auth-screen').style.display = 'none';
    appShell.style.display = 'flex';
  }

  async function handleAuthAction(action, el) {
    const emailEl = document.getElementById('auth-email');
    const passEl = document.getElementById('auth-password');
    const email = emailEl ? emailEl.value.trim() : '';
    const password = passEl ? passEl.value : '';

    if (action === 'show-signup') { authMode = 'signup'; authError = ''; showAuthScreen(); return; }
    if (action === 'show-signin') { authMode = 'signin'; authError = ''; showAuthScreen(); return; }

    if (action === 'do-signup') {
      if (!email || !password) { authError = 'Enter an email and password.'; showAuthScreen(); return; }
      if (password.length < 6) { authError = 'Password must be at least 6 characters.'; showAuthScreen(); return; }
      try {
        await O.signUp(email, password);
        // onAuthStateChanged listener in core.js handles the rest (migration, boot)
      } catch (e) {
        authError = friendlyAuthError(e);
        showAuthScreen();
      }
      return;
    }
    if (action === 'do-signin') {
      if (!email || !password) { authError = 'Enter your email and password.'; showAuthScreen(); return; }
      try {
        await O.signIn(email, password);
      } catch (e) {
        authError = friendlyAuthError(e);
        showAuthScreen();
      }
      return;
    }
    if (action === 'do-reset-password') {
      if (!email) { authError = 'Enter your email above first, then click this again.'; showAuthScreen(); return; }
      try {
        await O.resetPassword(email);
        authError = '';
        alert('Password reset email sent. Check your inbox.');
      } catch (e) {
        authError = friendlyAuthError(e);
        showAuthScreen();
      }
      return;
    }
    if (action === 'sign-out') {
      if (confirm('Sign out? You can sign back in any time — nothing is deleted.')) {
        await O.signOutUser();
      }
      return;
    }
  }

  function friendlyAuthError(e) {
    const code = e.code || '';
    if (code.includes('email-already-in-use')) return 'An account already exists with that email. Try signing in instead.';
    if (code.includes('invalid-email')) return 'That email address looks invalid.';
    if (code.includes('weak-password')) return 'Password must be at least 6 characters.';
    if (code.includes('user-not-found') || code.includes('wrong-password') || code.includes('invalid-credential')) return 'Incorrect email or password.';
    if (code.includes('network-request-failed')) return 'No network connection — check your internet and try again.';
    if (code.includes('too-many-requests')) return 'Too many attempts. Wait a moment and try again.';
    return e.message || 'Something went wrong. Please try again.';
  }

  // ============================================================
  // BOOT SEQUENCE
  // ============================================================
  async function boot() {
    applyTheme(O.getTheme());

    O.initAuthListener(async (user) => {
      if (!user) {
        showAuthScreen();
        return;
      }
      // signed in — load real data and show the app
      hideAuthScreen();
      currentEntry = (await O.getEntryForToday()) || O.emptyEntry();
      await render();
    });

    // until auth resolves for the first time, show a minimal loading state
    // rather than a flash of the wrong screen
    document.getElementById('auth-screen').innerHTML = `
      <div class="content" style="display:flex;align-items:center;justify-content:center;min-height:60vh">
        <div style="text-align:center;color:var(--text-tertiary);font-size:13px">
          <i class="ti ti-loader-2" style="font-size:22px;display:block;margin-bottom:10px"></i>
          Connecting…
        </div>
      </div>`;
    document.getElementById('auth-screen').style.display = 'block';
    appShell.style.display = 'none';
  }

  // ============================================================
  // EVENT DELEGATION
  // ============================================================

  document.addEventListener('click', async (ev) => {
    const t = ev.target.closest('[data-nav], [data-jump], [data-action], [data-toggle-pillar], [data-toggle-method], [data-toggle-gate], [data-remove-attachment], [data-delete-entry], [data-open-entry], [data-remove-qcard]');
    if (!t) return;

    if (t.dataset.nav) {
      ev.preventDefault();
      navigate(t.dataset.nav, { id: t.dataset.id, section: t.dataset.section });
      return;
    }
    if (t.dataset.jump) {
      const el = document.getElementById('sec-' + t.dataset.jump);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      route.params.section = t.dataset.jump;
      renderNav();
      document.querySelectorAll('.doc-toc-item').forEach(b => b.classList.remove('current'));
      t.classList.add('current');
      return;
    }

    if (t.dataset.togglePillar) {
      const id = t.dataset.togglePillar;
      const i = currentEntry.activePillars.indexOf(id);
      if (i >= 0) currentEntry.activePillars.splice(i, 1); else currentEntry.activePillars.push(id);
      await persistEntry(false);
      await render();
      return;
    }
    if (t.dataset.toggleMethod) {
      currentEntry.methods[t.dataset.toggleMethod] = !currentEntry.methods[t.dataset.toggleMethod];
      await persistEntry(false);
      await render();
      return;
    }
    if (t.dataset.toggleGate) {
      currentEntry.gates[t.dataset.toggleGate] = !currentEntry.gates[t.dataset.toggleGate];
      await persistEntry(false);
      await render();
      return;
    }
    if (t.dataset.removeAttachment !== undefined) {
      currentEntry.attachments.splice(Number(t.dataset.removeAttachment), 1);
      await persistEntry(false);
      await render();
      return;
    }

    if (t.dataset.openEntry) {
      const all = await O.loadAllEntries();
      const found = all.find(e => e.date === t.dataset.openEntry);
      if (found) { currentEntry = found; navigate('planner'); }
      return;
    }
    if (t.dataset.deleteEntry) {
      ev.stopPropagation();
      if (confirm(`Delete the archived entry for ${t.dataset.deleteEntry}? This cannot be undone.`)) {
        await O.deleteEntry(t.dataset.deleteEntry);
        if (currentEntry.date === t.dataset.deleteEntry) currentEntry = O.emptyEntry();
        await render();
      }
      return;
    }

    if (t.dataset.removeQcard !== undefined) {
      quizCards.splice(Number(t.dataset.removeQcard), 1);
      await render();
      return;
    }

    if (t.dataset.action) {
      if (['do-signin','do-signup','do-reset-password','sign-out','show-signin','show-signup'].includes(t.dataset.action)) {
        await handleAuthAction(t.dataset.action, t);
      } else {
        await handleAction(t.dataset.action, t);
      }
      return;
    }
  });

  document.addEventListener('input', (ev) => {
    const el = ev.target;
    if (el.id === 'f-day') { setEntryField('day', el.value); debouncedSave(); }
    else if (el.id === 'f-duration') { setEntryField('duration', el.value); debouncedSave(); }
    else if (el.id === 'f-energy') { setEntryField('energy', el.value); debouncedSave(); }
    else if (el.id === 'f-intention') { setEntryField('intention', el.value); debouncedSave(); }
    else if (el.id === 'f-anki-reviewed') { currentEntry.anki.reviewed = el.value; debouncedSave(); }
    else if (el.id === 'f-anki-added') { currentEntry.anki.added = el.value; debouncedSave(); }
    else if (el.id === 'f-anki-total') { currentEntry.anki.total = el.value; debouncedSave(); }
    else if (el.id === 'f-anki-summary') { currentEntry.anki.newCardSummary = el.value; debouncedSave(); }
    else if (el.id === 'f-remediation') { setEntryField('remediation', el.value); debouncedSave(); }
    else if (el.id === 'f-hardest') { currentEntry.reflection.hardest = el.value; debouncedSave(); }
    else if (el.id === 'f-resolved') { currentEntry.reflection.resolved = el.value; debouncedSave(); }
    else if (el.id === 'f-revealed') { currentEntry.reflection.revealed = el.value; debouncedSave(); }
    else if (el.id === 'f-tomorrow') { currentEntry.reflection.tomorrow = el.value; debouncedSave(); }
    else if (el.id === 'f-notes') { setEntryField('notes', el.value); debouncedSave(); }
    else if (el.dataset.pillarField) {
      const [pid, key] = el.dataset.pillarField.split('.');
      currentEntry.pillars[pid][key] = el.value;
      debouncedSave();
    }
    else if (el.dataset.failure) { currentEntry.failures[el.dataset.failure] = el.value; debouncedSave(); }
    else if (el.dataset.qcard) {
      const [idx, field] = el.dataset.qcard.split('.');
      quizCards[Number(idx)][field] = el.value;
    }
    else if (el.id === 'doc-search') {
      route.params.q = el.value;
      const cursorPos = el.selectionStart;
      viewEl.innerHTML = O.renderDoc(route.params.id, route.params.section, route.params.q);
      const newInput = document.getElementById('doc-search');
      if (newInput) { newInput.focus(); newInput.setSelectionRange(cursorPos, cursorPos); }
    }
  });

  // ---------------- general action handlers ----------------
  async function handleAction(action, el) {
    if (action === 'add-quiz-card') {
      quizCards.push({ front: '', back: '' });
      if (route.view !== 'anki') navigate('anki'); else await render();
      return;
    }
    if (action === 'export-anki') {
      const deckName = document.getElementById('anki-deck-name')?.value || 'Project Olympia';
      const valid = quizCards.filter(c => c.front.trim() || c.back.trim());
      if (valid.length === 0) { alert('Add at least one card with content first.'); return; }
      O.Anki.downloadAnkiImportFile(valid, deckName);
      return;
    }
    if (action === 'start-quiz') {
      const valid = quizCards.filter(c => c.front.trim());
      if (valid.length === 0) { alert('Add at least one card with a front side first.'); return; }
      quizState = { cards: O.Anki.shuffleCards(valid), idx: 0, revealed: false, score: 0 };
      navigate('quiz');
      return;
    }
    if (action === 'reveal-quiz') { quizState.revealed = true; await render(); return; }
    if (action === 'quiz-answer') {
      if (el.dataset.correct === 'true') quizState.score++;
      quizState.idx++;
      quizState.revealed = false;
      await render();
      return;
    }

    if (action === 'attach-note') {
      const text = prompt('Write your note:');
      if (text && text.trim()) {
        currentEntry.attachments.push({ name: 'Note — ' + new Date().toLocaleTimeString(), kind: 'note', text, addedAt: new Date().toISOString() });
        await persistEntry();
        await render();
      }
      return;
    }
    if (action === 'attach-image') { document.getElementById('image-input').click(); return; }

    if (action === 'export-archive') {
      const all = await O.loadAllEntries();
      const blob = new Blob([JSON.stringify(all, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `olympia-archive-${O.todayISO()}.json`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(url);
      return;
    }
    if (action === 'clear-all') {
      if (confirm('This permanently deletes every saved entry in your account. This cannot be undone. Continue?')) {
        if (confirm('Really sure? Consider exporting your archive first. Delete everything now?')) {
          const all = await O.loadAllEntries();
          for (const e of all) await O.deleteEntry(e.date);
          currentEntry = O.emptyEntry();
          navigate('home');
        }
      }
      return;
    }

    // ---- filesystem actions (unchanged from local-only build) ----
    if (action === 'link-obsidian' || action === 'reconfirm-obsidian') {
      try {
        let handle;
        if (action === 'reconfirm-obsidian') {
          const stored = await O.FS.getDirectory('obsidian');
          handle = stored?.handle || stored;
          const ok = await O.FS.requestPermission(handle);
          if (!ok) { alert('Permission was not granted.'); return; }
        } else {
          handle = await O.FS.pickDirectory('obsidian');
        }
        fsState.obsidian = { linked: true, needsPermission: false, name: handle.name };
        await render();
      } catch (e) {
        if (e.message === 'UNSUPPORTED') alert('Folder linking requires Chrome, Edge, or Opera on desktop.');
        else if (e.name !== 'AbortError') alert('Could not access folder: ' + e.message);
      }
      return;
    }
    if (action === 'unlink-obsidian') { fsState.obsidian = { linked: false, needsPermission: false, name: '' }; await render(); return; }
    if (action === 'link-canon' || action === 'reconfirm-canon') {
      try {
        let handle;
        if (action === 'reconfirm-canon') {
          const stored = await O.FS.getDirectory('canon');
          handle = stored?.handle || stored;
          const ok = await O.FS.requestPermission(handle);
          if (!ok) { alert('Permission was not granted.'); return; }
        } else {
          handle = await O.FS.pickDirectory('canon');
        }
        fsState.canon = { linked: true, needsPermission: false, name: handle.name };
        await render();
      } catch (e) {
        if (e.message === 'UNSUPPORTED') alert('Folder linking requires Chrome, Edge, or Opera on desktop.');
        else if (e.name !== 'AbortError') alert('Could not access folder: ' + e.message);
      }
      return;
    }
    if (action === 'unlink-canon') { fsState.canon = { linked: false, needsPermission: false, name: '' }; await render(); return; }
    if (action === 'browse-canon') {
      try {
        const stored = await O.FS.getDirectory('canon');
        const handle = stored?.handle || stored;
        const items = await O.FS.listDirectory(handle);
        const zone = document.getElementById('canon-browser');
        if (zone) {
          zone.innerHTML = `<div class="card" style="max-height:280px;overflow-y:auto">` +
            items.map(it => `<div class="archive-row"><span style="font-size:12.5px"><i class="ti ${it.kind==='directory'?'ti-folder':'ti-file-text'}" style="margin-right:8px;color:var(--text-tertiary)"></i>${O.escapeHtml(it.name)}</span></div>`).join('') +
            `</div>`;
        }
      } catch (e) { alert('Could not browse folder: ' + e.message); }
      return;
    }
  }

  document.addEventListener('change', (ev) => {
    if (ev.target.id === 'image-input' && ev.target.files[0]) {
      const file = ev.target.files[0];
      const reader = new FileReader();
      reader.onload = async () => {
        currentEntry.attachments.push({ name: file.name, kind: 'image', dataUrl: reader.result, addedAt: new Date().toISOString() });
        await persistEntry();
        await render();
      };
      reader.readAsDataURL(file);
    }
  });

  // ---------------- mode dial ----------------
  document.getElementById('mode-dial-switch').addEventListener('click', () => {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    applyTheme(isDark ? 'light' : 'dark');
  });

  // ---------------- mobile nav ----------------
  document.getElementById('burger').addEventListener('click', () => {
    railEl.classList.add('open');
    scrimEl.classList.add('open');
  });
  scrimEl.addEventListener('click', closeMobileNav);

  // ---------------- enter key submits auth forms ----------------
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' && (ev.target.id === 'auth-email' || ev.target.id === 'auth-password')) {
      const btn = document.querySelector('[data-action="do-signin"], [data-action="do-signup"]');
      if (btn) btn.click();
    }
  });

  // ---------------- init ----------------
  boot();
})();
