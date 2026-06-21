/* ============================================================
   PROJECT OLYMPIA — APP CONTROLLER
   Routing + event delegation. No framework: explicit, auditable,
   and loads instantly offline.
   ============================================================ */

(function () {
  'use strict';
  const O = window.Olympia;

  // ---------------- state ----------------
  let route = { view: 'home', params: {} };
  let currentEntry = O.getEntryForToday() || O.emptyEntry();   // date locked at creation
  let saveTimer = null;
  let quizCards = [];          // session-only scratch list for building an Anki export / quiz
  let quizState = null;        // { idx, revealed, score, cards }
  let fsState = {
    obsidian: { linked: false, needsPermission: false, name: '' },
    canon: { linked: false, needsPermission: false, name: '' },
  };

  const viewEl = document.getElementById('view');
  const railEl = document.getElementById('rail');
  const scrimEl = document.getElementById('scrim');

  // ---------------- theme ----------------
  function applyTheme(t) {
    document.body.setAttribute('data-theme', t);
    document.getElementById('mode-dial-switch').setAttribute('data-on', t === 'dark');
    document.getElementById('mode-dial-label').textContent = t === 'dark' ? 'Dark mode' : 'Light mode';
    O.setTheme(t);
  }

  // ---------------- nav rendering ----------------
  function renderNav() {
    document.getElementById('nav-today').innerHTML = `
      <button class="rail-link ${route.view==='home'?'active':''}" data-nav="home"><i class="ti ti-home"></i> Overview</button>
      <button class="rail-link ${route.view==='planner'?'active':''}" data-nav="planner"><i class="ti ti-pencil"></i> Daily log</button>
      <button class="rail-link ${route.view==='archive'?'active':''}" data-nav="archive"><i class="ti ti-history"></i> Archive</button>
      <button class="rail-link ${route.view==='anki'?'active':''}" data-nav="anki"><i class="ti ti-cards"></i> Anki tools</button>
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
  function navigate(view, params) {
    route = { view, params: params || {} };
    closeMobileNav();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }

  function render() {
    renderNav();
    if (route.view === 'home') viewEl.innerHTML = O.renderHome();
    else if (route.view === 'doc') viewEl.innerHTML = O.renderDoc(route.params.id, route.params.section, route.params.q);
    else if (route.view === 'planner') viewEl.innerHTML = O.renderPlanner(currentEntry);
    else if (route.view === 'archive') viewEl.innerHTML = O.renderArchive();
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

  // ---------------- entry persistence ----------------
  function persistEntry(showIndicator) {
    currentEntry = O.saveEntry(currentEntry);
    O.loadAllEntries(); // no-op read, kept for clarity of intent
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
    ind.innerHTML = `<i class="ti ti-circle-check"></i> saved`;
  }

  // ---------------- field update helpers ----------------
  function setEntryField(path, value) {
    const parts = path.split('.');
    if (parts.length === 1) currentEntry[parts[0]] = value;
    else currentEntry[parts[0]][parts[1]] = value;
  }

  // ============================================================
  // EVENT DELEGATION — single listener tree, kept legible by
  // routing on data-attributes rather than scattering handlers.
  // ============================================================

  document.addEventListener('click', async (ev) => {
    const t = ev.target.closest('[data-nav], [data-jump], [data-action], [data-toggle-pillar], [data-toggle-method], [data-toggle-gate], [data-remove-attachment], [data-delete-entry], [data-open-entry], [data-remove-qcard]');
    if (!t) return;

    // ---- navigation ----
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

    // ---- pillar / method / gate toggles (planner) ----
    if (t.dataset.togglePillar) {
      const id = t.dataset.togglePillar;
      const i = currentEntry.activePillars.indexOf(id);
      if (i >= 0) currentEntry.activePillars.splice(i, 1); else currentEntry.activePillars.push(id);
      persistEntry(false);
      render();
      return;
    }
    if (t.dataset.toggleMethod) {
      const k = t.dataset.toggleMethod;
      currentEntry.methods[k] = !currentEntry.methods[k];
      persistEntry(false);
      render();
      return;
    }
    if (t.dataset.toggleGate) {
      const k = t.dataset.toggleGate;
      currentEntry.gates[k] = !currentEntry.gates[k];
      persistEntry(false);
      render();
      return;
    }
    if (t.dataset.removeAttachment !== undefined) {
      currentEntry.attachments.splice(Number(t.dataset.removeAttachment), 1);
      persistEntry(false);
      render();
      return;
    }

    // ---- archive ----
    if (t.dataset.openEntry) {
      const all = O.loadAllEntries();
      const found = all.find(e => e.date === t.dataset.openEntry);
      if (found) { currentEntry = found; navigate('planner'); }
      return;
    }
    if (t.dataset.deleteEntry) {
      ev.stopPropagation();
      if (confirm(`Delete the archived entry for ${t.dataset.deleteEntry}? This cannot be undone.`)) {
        O.deleteEntry(t.dataset.deleteEntry);
        if (currentEntry.date === t.dataset.deleteEntry) currentEntry = O.emptyEntry();
        render();
      }
      return;
    }

    // ---- quiz card list editing ----
    if (t.dataset.removeQcard !== undefined) {
      quizCards.splice(Number(t.dataset.removeQcard), 1);
      render();
      return;
    }

    // ---- general actions ----
    if (t.dataset.action) {
      await handleAction(t.dataset.action, t);
      return;
    }
  });

  // text input delegation (debounced save on every keystroke)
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

  document.addEventListener('change', (ev) => {
    const el = ev.target;
    if (el.id === 'f-energy' || el.dataset.failure) { /* handled in input already for most browsers; safe no-op */ }
  });

  // ---------------- action handlers ----------------
  async function handleAction(action, el) {
    if (action === 'add-quiz-card') {
      quizCards.push({ front: '', back: '' });
      if (route.view !== 'anki') navigate('anki'); else render();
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
    if (action === 'reveal-quiz') {
      quizState.revealed = true;
      render();
      return;
    }
    if (action === 'quiz-answer') {
      const correct = el.dataset.correct === 'true';
      if (correct) quizState.score++;
      quizState.idx++;
      quizState.revealed = false;
      render();
      return;
    }

    if (action === 'attach-note') {
      const text = prompt('Write your note:');
      if (text && text.trim()) {
        currentEntry.attachments.push({ name: 'Note — ' + new Date().toLocaleTimeString(), kind: 'note', text, addedAt: new Date().toISOString() });
        persistEntry();
        render();
      }
      return;
    }
    if (action === 'attach-image') {
      document.getElementById('image-input').click();
      return;
    }

    if (action === 'export-archive') {
      const all = O.loadAllEntries();
      const blob = new Blob([JSON.stringify(all, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `olympia-archive-${O.todayISO()}.json`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(url);
      return;
    }
    if (action === 'clear-all') {
      if (confirm('This permanently deletes every saved entry on this device. This cannot be undone. Continue?')) {
        if (confirm('Really sure? Consider exporting your archive first. Delete everything now?')) {
          O.Store.remove(O.LS.ENTRIES);
          currentEntry = O.emptyEntry();
          navigate('home');
        }
      }
      return;
    }

    // ---- filesystem actions ----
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
        render();
      } catch (e) {
        if (e.message === 'UNSUPPORTED') alert('Folder linking requires Chrome, Edge, or Opera on desktop.');
        else if (e.name !== 'AbortError') alert('Could not access folder: ' + e.message);
      }
      return;
    }
    if (action === 'unlink-obsidian') {
      fsState.obsidian = { linked: false, needsPermission: false, name: '' };
      render();
      return;
    }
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
        render();
      } catch (e) {
        if (e.message === 'UNSUPPORTED') alert('Folder linking requires Chrome, Edge, or Opera on desktop.');
        else if (e.name !== 'AbortError') alert('Could not access folder: ' + e.message);
      }
      return;
    }
    if (action === 'unlink-canon') {
      fsState.canon = { linked: false, needsPermission: false, name: '' };
      render();
      return;
    }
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
      } catch (e) {
        alert('Could not browse folder: ' + e.message);
      }
      return;
    }
  }

  // image attachment input
  document.addEventListener('change', (ev) => {
    if (ev.target.id === 'image-input' && ev.target.files[0]) {
      const file = ev.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        currentEntry.attachments.push({ name: file.name, kind: 'image', dataUrl: reader.result, addedAt: new Date().toISOString() });
        persistEntry();
        render();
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

  // ---------------- init ----------------
  applyTheme(O.getTheme());
  render();
})();
