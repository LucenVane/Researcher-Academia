/* ============================================================
   PROJECT OLYMPIA — VIEW RENDERERS
   Each function returns an HTML string for #view. Plain DOM +
   event delegation; no framework, kept dependency-light and fast
   to load offline.
   ============================================================ */

(function () {
  'use strict';
  const O = window.Olympia;

  // ---------------- streak calculation ----------------
  // Counts consecutive days (ending today) that have a saved entry.
  // Takes the already-loaded entries array as a parameter rather than
  // calling O.loadAllEntries() itself — that function is async (it
  // talks to Firestore) and this stays a pure, synchronous formatter,
  // matching the rest of views.js.
  function calculateStreak(allEntries) {
    const dates = new Set(allEntries.map(e => e.date));
    let count = 0;
    let cursor = new Date();
    for (;;) {
      const iso = cursor.getFullYear() + '-' + String(cursor.getMonth() + 1).padStart(2, '0') + '-' + String(cursor.getDate()).padStart(2, '0');
      if (dates.has(iso)) { count++; cursor.setDate(cursor.getDate() - 1); }
      else break;
    }
    return count;
  }

  // ---------------- HOME ----------------
  function renderHome(today, allEntries) {
    const gatesToday = today ? Object.values(today.gates || {}).filter(Boolean).length : 0;
    const totalGatesEver = O.GATES.filter(g => allEntries.some(e => e.gates && e.gates[g.key])).length;
    const streak = calculateStreak(allEntries);

    const docCards = O.DOC_ORDER.map(id => {
      const d = O.DOCS[id];
      return `
        <a class="doc-card" data-nav="doc" data-id="${d.id}">
          <div class="doc-card-num mono">${d.num}</div>
          <div class="doc-card-icon" style="background:${d.color}"><i class="ti ${d.icon}"></i></div>
          <div class="doc-card-title">${d.title}</div>
          <div class="doc-card-sub">${d.subtitle}</div>
          <div class="doc-card-summary">${d.summary}</div>
        </a>`;
    }).join('');

    return `
      <div class="eyebrow">${O.todayDisplay()}</div>
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:6px">
        <h1 class="page-title" style="margin-bottom:0">Project Olympia</h1>
        ${streak > 0 ? `<span style="font-size:11.5px;font-weight:500;color:var(--signal);background:var(--signal-soft);padding:3px 10px;border-radius:100px;display:inline-flex;align-items:center;gap:4px"><i class="ti ti-flame" style="font-size:12px"></i>${streak}-day streak</span>` : ''}
      </div>
      <p class="page-sub">A private, lifelong research institution across five pillars. Six governing documents, one daily practice.</p>

      <div class="card card-pad" style="display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:28px;flex-wrap:wrap">
        <div>
          <div style="font-size:13px;font-weight:600;margin-bottom:3px">${today ? "Today's log is in progress" : "Today's log hasn't been started"}</div>
          <div style="font-size:11.5px;color:var(--text-tertiary)">${today ? gatesToday + ' gate(s) marked today · ' + (today.activePillars||[]).length + ' pillar(s) selected' : 'Open the planner to begin Phase 0 logging for today'}</div>
        </div>
        <button class="btn btn-primary" data-nav="planner"><i class="ti ti-pencil"></i> ${today ? 'Continue today\'s log' : 'Start today\'s log'}</button>
      </div>

      <div class="section-head"><h2>The six documents</h2><div class="sub">Tap any to read, search, and jump between cross-linked sections</div></div>
      <div class="doc-grid">${docCards}</div>

      <div class="section-head"><h2>Phase 0 progress</h2><div class="sub">${totalGatesEver} of ${O.GATES.length} mastery gates passed across your archive</div></div>
      <div class="card card-pad">
        <div style="display:flex;flex-direction:column;gap:7px">
          ${O.GATES.map(g => {
            const done = allEntries.some(e => e.gates && e.gates[g.key]);
            return `<div style="display:flex;align-items:center;gap:9px">
              <i class="ti ${done ? 'ti-circle-check-filled' : 'ti-circle-dashed'}" style="font-size:15px;color:${done ? 'var(--success)' : 'var(--text-tertiary)'}"></i>
              <span style="font-size:12.5px;color:${done ? 'var(--text)' : 'var(--text-secondary)'}">${g.label}</span>
            </div>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  // ---------------- DOCUMENT READER ----------------
  function renderDoc(docId, sectionId, query) {
    const d = O.DOCS[docId];
    if (!d) return renderHome();

    const sections = d.sections;
    let filtered = sections;
    if (query && query.trim()) {
      const q = query.toLowerCase();
      filtered = sections.filter(s => s.title.toLowerCase().includes(q) || s.body.toLowerCase().includes(q));
    }

    const toc = sections.map(s => `
      <button class="doc-toc-item ${s.id === sectionId ? 'current' : ''}" data-jump="${s.id}">
        ${s.active ? '<i class="ti ti-point-filled" style="color:var(--signal);font-size:8px"></i>' : '<i class="ti ti-point" style="font-size:8px;opacity:0.4"></i>'}
        ${s.title}
      </button>`).join('');

    const body = filtered.map(s => `
      <div class="doc-section" id="sec-${s.id}">
        <h3>${s.active ? '<span style="color:var(--signal)">● </span>' : ''}${s.title}</h3>
        <div class="body">${escapeHtml(s.body)}</div>
        ${s.links ? `<div class="links">${s.links.map(l => l.action
          ? `<button class="doc-link" data-action="${l.action}"><i class="ti ti-arrow-right"></i> ${l.label}</button>`
          : `<a class="doc-link" data-nav="doc" data-id="${l.doc}" data-section="${l.section}"><i class="ti ti-arrow-right"></i> ${l.label}</a>`
        ).join('')}</div>` : ''}
      </div>
    `).join('') || `<div class="empty-state"><i class="ti ti-search-off"></i><div class="t1">No sections match "${escapeHtml(query)}"</div></div>`;

    return `
      <div class="eyebrow mono">${d.num} · DOCUMENT</div>
      <h1 class="page-title">${d.title}</h1>
      <p class="page-sub">${d.summary}</p>

      <div class="search-box">
        <i class="ti ti-search"></i>
        <input type="text" id="doc-search" placeholder="Search within ${d.title}..." value="${query ? escapeAttr(query) : ''}">
      </div>

      <div style="display:grid;grid-template-columns:200px 1fr;gap:28px;align-items:start">
        <div class="card card-pad" style="position:sticky;top:20px">
          <div class="doc-toc">${toc}</div>
        </div>
        <div>${body}</div>
      </div>
    `;
  }

  // ---------------- PLANNER ----------------
  function renderPlanner(entry, allEntries) {
    const e = entry;
    const activeObjs = O.PILLARS.filter(p => e.activePillars.includes(p.id));
    const relevantGates = O.GATES.filter(g => g.pillar === null || e.activePillars.includes(g.pillar));
    const methodsDone = Object.values(e.methods).filter(Boolean).length;
    const gatesDoneToday = Object.values(e.gates).filter(Boolean).length;
    const streak = calculateStreak(allEntries);

    const pillarChips = O.PILLARS.map(p => {
      const active = e.activePillars.includes(p.id);
      return `
        <button class="pillar-chip" data-toggle-pillar="${p.id}" style="${active ? `border-color:${p.accent};background:${p.accent}14` : ''}">
          <span class="pillar-chip-icon" style="${active ? `background:${p.accent};color:#fff` : ''}"><i class="ti ${p.icon}"></i></span>
          <div style="min-width:0">
            <div class="pillar-chip-tag" style="${active ? `color:${p.accent}` : ''}">PILLAR ${p.tag}</div>
            <div class="pillar-chip-name">${p.short}</div>
          </div>
          ${active ? `<i class="ti ti-check" style="margin-left:auto;font-size:14px;color:${p.accent}"></i>` : ''}
        </button>`;
    }).join('');

    const pillarForms = activeObjs.length === 0
      ? `<div class="empty-state"><i class="ti ti-pointer"></i><div class="t1">No pillar selected yet</div><div class="t2">Tap one or more pillars above to start today's log</div></div>`
      : activeObjs.map(p => `
        <div class="card" style="overflow:hidden">
          <div style="display:flex;align-items:center;gap:9px;padding:11px 16px;border-bottom:1px solid var(--border);background:${p.accent}0C">
            <span style="width:7px;height:7px;border-radius:50%;background:${p.accent}"></span>
            <span style="font-size:10.5px;font-weight:600;color:${p.accent};letter-spacing:0.04em">PILLAR ${p.tag}</span>
            <span style="font-size:13px;font-weight:500">${p.name}</span>
            <a data-nav="doc" data-id="${p.docRef.doc}" data-section="${p.docRef.section}" style="margin-left:auto;font-size:11px;color:var(--text-tertiary);display:flex;align-items:center;gap:3px" title="View in Educational Scope"><i class="ti ti-external-link" style="font-size:12px"></i></a>
            <button data-toggle-pillar="${p.id}" style="background:transparent;border:none;color:var(--text-tertiary);padding:4px"><i class="ti ti-x" style="font-size:15px"></i></button>
          </div>
          <div style="padding:14px;display:grid;grid-template-columns:1fr 1fr;gap:10px">
            ${p.fields.map(f => `
              <div style="grid-column:${f.full ? '1 / -1' : 'auto'}">
                <label class="field-label">${f.label}</label>
                <textarea class="field-input" rows="2" placeholder="${escapeAttr(f.placeholder)}" data-pillar-field="${p.id}.${f.key}">${escapeHtml(e.pillars[p.id]?.[f.key] || '')}</textarea>
              </div>`).join('')}
          </div>
        </div>`).join('');

    const methodTiles = O.METHODS.map(m => {
      const active = !!e.methods[m.key];
      return `
        <button class="method-tile" data-toggle-method="${m.key}" style="${active ? 'border-color:var(--signal);background:var(--signal-soft)' : ''}">
          <i class="ti ${m.icon}" style="${active ? 'color:var(--signal)' : ''}"></i>
          <div><div class="name">${m.name}</div><div class="desc">${m.desc}</div></div>
        </button>`;
    }).join('');

    const gateRows = relevantGates.map(g => {
      const checkedToday = !!e.gates[g.key];
      const passedHistorically = allEntries.some(en => en.gates && en.gates[g.key] && en.date !== e.date);
      return `
        <button class="gate-row ${checkedToday ? 'done' : ''}" data-toggle-gate="${g.key}">
          <span class="gate-check">${checkedToday ? '<i class="ti ti-check"></i>' : ''}</span>
          <div style="flex:1">
            <div style="font-size:12.5px;font-weight:500">${g.label}${passedHistorically && !checkedToday ? '<span style="font-size:10px;color:var(--text-tertiary);margin-left:6px">(previously passed)</span>' : ''}</div>
            <div style="font-size:11px;color:var(--text-secondary);margin-top:2px;line-height:1.4">${g.sub}</div>
          </div>
        </button>`;
    }).join('');

    const failureBlocks = O.FAILURE_CHECKS.map(f => `
      <div class="card card-pad">
        <label class="field-label">${f.label}</label>
        <select class="field-input" style="font-size:11.5px;font-weight:500" data-failure="${f.key}">
          ${f.options.map(o => `<option value="${escapeAttr(o)}" ${e.failures[f.key] === o ? 'selected' : ''}>${o}</option>`).join('')}
        </select>
      </div>`).join('');

    return `
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:6px">
        <div>
          <div class="eyebrow">Project Olympia · Phase 0</div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <h1 class="page-title" style="margin-bottom:0">Daily Learning Log</h1>
            ${streak > 0 ? `<span style="font-size:11.5px;font-weight:500;color:var(--signal);background:var(--signal-soft);padding:3px 10px;border-radius:100px;display:inline-flex;align-items:center;gap:4px"><i class="ti ti-flame" style="font-size:12px"></i>${streak}-day streak</span>` : ''}
          </div>
        </div>
      </div>
      <p class="page-sub">The date is fixed to today and cannot be edited, to keep the archive an honest record.</p>

      <div style="display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:8px;margin-bottom:8px">
        <div class="card card-pad">
          <label class="field-label">Date <span style="opacity:0.7">(locked)</span></label>
          <div class="locked-date">
            <i class="ti ti-lock"></i>
            <span class="val">${e.date}</span>
            <span class="note">system date</span>
          </div>
        </div>
        <div class="card card-pad">
          <label class="field-label">Day number</label>
          <input type="number" min="1" placeholder="e.g. 3" class="field-input" style="font-size:15px;font-weight:600" id="f-day" value="${escapeAttr(e.day)}">
        </div>
        <div class="card card-pad">
          <label class="field-label">Session duration</label>
          <input type="text" placeholder="e.g. 2h 30m" class="field-input" style="font-size:13px;font-weight:500" id="f-duration" value="${escapeAttr(e.duration)}">
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:28px">
        <div class="card card-pad">
          <label class="field-label">Overall energy</label>
          <select class="field-input" style="font-size:13px;font-weight:500" id="f-energy">
            <option value="">—</option>
            ${['1 — low','2 — below average','3 — average','4 — above average','5 — peak focus'].map(o => `<option ${e.energy===o?'selected':''}>${o}</option>`).join('')}
          </select>
        </div>
        <div class="card card-pad">
          <label class="field-label">Session intention</label>
          <input type="text" placeholder="What do I want to achieve today?" class="field-input" style="font-size:13px" id="f-intention" value="${escapeAttr(e.intention)}">
        </div>
      </div>

      <div class="section-head"><h2>What are you working on today?</h2><div class="sub">Select one or more pillars — the log below adapts</div></div>
      <div class="pillar-chip-row">${pillarChips}</div>

      <div style="margin-top:16px;display:flex;flex-direction:column;gap:12px">${pillarForms}</div>

      <div class="section-head"><h2>Learning methodology applied today</h2></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">${methodTiles}</div>

      <div class="section-head"><h2>Anki — spaced repetition log</h2></div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:10px">
        <div class="card card-pad"><label class="field-label">Cards reviewed</label><input type="number" min="0" placeholder="0" class="field-input" style="font-size:19px;font-weight:600;text-align:center" id="f-anki-reviewed" value="${escapeAttr(e.anki.reviewed)}"></div>
        <div class="card card-pad"><label class="field-label">New cards added</label><input type="number" min="0" placeholder="0" class="field-input" style="font-size:19px;font-weight:600;text-align:center" id="f-anki-added" value="${escapeAttr(e.anki.added)}"></div>
        <div class="card card-pad"><label class="field-label">Total deck size</label><input type="number" min="0" placeholder="0" class="field-input" style="font-size:19px;font-weight:600;text-align:center" id="f-anki-total" value="${escapeAttr(e.anki.total)}"></div>
      </div>
      <div style="margin-bottom:10px">
        <label class="field-label">What new cards were added today? (topic summary)</label>
        <textarea class="field-input" rows="2" placeholder="e.g. 5 cards on Python list slicing..." id="f-anki-summary">${escapeHtml(e.anki.newCardSummary)}</textarea>
      </div>
      <div style="margin-bottom:28px;display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn" data-action="add-quiz-card"><i class="ti ti-plus"></i> Add a card to this session's quiz set</button>
        <button class="btn" data-nav="anki"><i class="ti ti-cards"></i> Open Anki tools</button>
      </div>

      <div class="section-head"><h2>Phase 0 mastery gates</h2><div class="sub">${activeObjs.length ? "Filtered to today's selected pillar(s)" : "Select a pillar above to filter, or review all below"}</div></div>
      <div style="display:flex;flex-direction:column;gap:6px">${gateRows}</div>

      <div class="section-head"><h2>Failure signals — diagnostic check</h2></div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:10px">${failureBlocks}</div>
      <div style="margin-bottom:28px">
        <label class="field-label">If any flags raised — what is the remediation plan?</label>
        <textarea class="field-input" rows="2" placeholder="e.g. Tomorrow: reconstruct the function from memory before opening any source..." id="f-remediation">${escapeHtml(e.remediation)}</textarea>
      </div>

      <div class="section-head"><h2>End-of-session reflection</h2></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px">
        <div><label class="field-label">Hardest thing encountered today</label><textarea class="field-input" rows="3" placeholder="Be specific." id="f-hardest">${escapeHtml(e.reflection.hardest)}</textarea></div>
        <div><label class="field-label">How was that difficulty resolved?</label><textarea class="field-input" rows="3" placeholder="Or: the plan for tomorrow." id="f-resolved">${escapeHtml(e.reflection.resolved)}</textarea></div>
      </div>
      <div style="margin-bottom:10px"><label class="field-label">What did today's work reveal that reading alone could not have?</label><textarea class="field-input" rows="2" id="f-revealed">${escapeHtml(e.reflection.revealed)}</textarea></div>
      <div style="margin-bottom:10px"><label class="field-label">Tomorrow's intention</label><textarea class="field-input" rows="2" id="f-tomorrow">${escapeHtml(e.reflection.tomorrow)}</textarea></div>
      <div style="margin-bottom:14px"><label class="field-label">Additional notes</label><textarea class="field-input" rows="3" id="f-notes">${escapeHtml(e.notes)}</textarea></div>

      <div class="section-head"><h2>Attachments</h2><div class="sub">Written notes or images, optionally synced to your Obsidian vault — see Settings</div></div>
      <div style="display:flex;gap:8px;margin-bottom:10px;flex-wrap:wrap">
        <button class="btn" data-action="attach-note"><i class="ti ti-note"></i> Add written note</button>
        <button class="btn" data-action="attach-image"><i class="ti ti-photo"></i> Add image</button>
        <input type="file" id="image-input" accept="image/*" style="display:none">
      </div>
      <div id="attachments-list" style="display:flex;flex-direction:column;gap:6px;margin-bottom:24px">
        ${(e.attachments||[]).map((a,i) => `
          <div class="card card-pad" style="display:flex;align-items:center;gap:10px">
            <i class="ti ${a.kind==='image'?'ti-photo':'ti-note'}" style="color:var(--text-tertiary)"></i>
            <span style="font-size:12.5px;flex:1">${escapeHtml(a.name)}</span>
            <button data-remove-attachment="${i}" style="background:transparent;border:none;color:var(--text-tertiary)"><i class="ti ti-trash" style="font-size:14px"></i></button>
          </div>`).join('') || `<div style="font-size:11.5px;color:var(--text-tertiary)">No attachments yet for today.</div>`}
      </div>

      <div class="status-bar">
        <div class="status-text"><strong>${gatesDoneToday}</strong> gates today · <strong>${methodsDone}</strong> methods · archive: <strong>${allEntries.length}</strong> day(s)</div>
        <div style="display:flex;align-items:center;gap:8px">
          <span class="save-indicator" id="save-indicator"></span>
          <button class="btn" data-nav="archive"><i class="ti ti-history"></i> archive</button>
        </div>
      </div>
    `;
  }

  // ---------------- ARCHIVE ----------------
  function renderArchive(allEntries) {
    const all = [...allEntries].reverse();
    const rows = all.map(e => {
      const eGates = Object.values(e.gates || {}).filter(Boolean).length;
      const pillarTags = (e.activePillars || []).map(id => O.PILLARS.find(p => p.id === id)?.tag).filter(Boolean);
      return `
        <div class="archive-row" data-open-entry="${e.date}">
          <div>
            <div style="font-size:12.5px;font-weight:500;display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              ${e.day ? `Day ${e.day}` : 'Day —'} <span style="color:var(--text-tertiary);font-weight:400" class="mono">${e.date}</span>
              ${pillarTags.map(t => `<span class="tag" style="background:var(--surface-alt);color:var(--text-tertiary)">${t}</span>`).join('')}
            </div>
            <div style="font-size:11px;color:var(--text-tertiary);margin-top:2px">${eGates} gate(s) passed · ${e.duration || 'no duration logged'} · ${(e.attachments||[]).length} attachment(s)</div>
          </div>
          <div style="display:flex;align-items:center;gap:10px">
            <button data-delete-entry="${e.date}" style="background:transparent;border:none;color:var(--text-tertiary);padding:6px"><i class="ti ti-trash" style="font-size:14px"></i></button>
            <i class="ti ti-chevron-right" style="color:var(--text-tertiary)"></i>
          </div>
        </div>`;
    }).join('');

    return `
      <div class="eyebrow">Permanent record</div>
      <h1 class="page-title">Archive</h1>
      <p class="page-sub">${all.length} saved ${all.length === 1 ? 'entry' : 'entries'}. Every entry's date was set automatically and cannot be altered.</p>
      <div style="margin-bottom:18px;display:flex;gap:8px">
        <button class="btn" data-action="export-archive" ${all.length===0?'disabled':''}><i class="ti ti-download"></i> Export all (JSON)</button>
      </div>
      <div class="card">
        ${rows || `<div class="empty-state" style="border:none"><i class="ti ti-archive"></i><div class="t1">No archived days yet</div><div class="t2">Entries save automatically as you write in the planner</div></div>`}
      </div>
    `;
  }

  // ---------------- ANKI TOOLS ----------------
  function renderAnki(quizSet) {
    const cards = quizSet || [];
    return `
      <div class="eyebrow">Spaced repetition</div>
      <h1 class="page-title">Anki tools</h1>
      <p class="page-sub">Browsers cannot read or write your live Anki collection directly — no app can, by design of the platform. What this does: generate a real file you import into Anki in one step, and run quick in-app retrieval-practice quizzes from cards logged this session.</p>

      <div class="section-head"><h2>Export today's new cards to Anki</h2><div class="sub">Downloads a plain-text file. In Anki: File → Import, select the file, done.</div></div>
      <div class="card card-pad" style="margin-bottom:8px">
        <label class="field-label">Deck name</label>
        <input type="text" class="field-input" id="anki-deck-name" placeholder="e.g. Project Olympia — Phase 0" style="margin-bottom:10px">
        <div style="font-size:11.5px;color:var(--text-tertiary);margin-bottom:10px">Add cards below, front and back, one at a time.</div>
        <div id="quiz-card-list" style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px">
          ${cards.map((c,i) => `
            <div style="display:flex;gap:6px;align-items:center">
              <input class="field-input" style="font-size:12px" placeholder="Front" value="${escapeAttr(c.front)}" data-qcard="${i}.front">
              <input class="field-input" style="font-size:12px" placeholder="Back" value="${escapeAttr(c.back)}" data-qcard="${i}.back">
              <button data-remove-qcard="${i}" style="background:transparent;border:none;color:var(--text-tertiary)"><i class="ti ti-x"></i></button>
            </div>`).join('')}
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn" data-action="add-quiz-card"><i class="ti ti-plus"></i> Add card</button>
          <button class="btn btn-primary" data-action="export-anki" ${cards.length===0?'disabled':''}><i class="ti ti-download"></i> Export to Anki import file</button>
        </div>
      </div>

      <div class="section-head"><h2>Quiz mode</h2><div class="sub">Quick retrieval practice using the cards above, shuffled</div></div>
      <div class="card card-pad" id="quiz-mode-zone">
        ${cards.length === 0
          ? `<div style="font-size:12.5px;color:var(--text-tertiary)">Add at least one card above to start a quiz.</div>`
          : `<button class="btn btn-primary" data-action="start-quiz"><i class="ti ti-player-play"></i> Start quiz (${cards.length} card${cards.length===1?'':'s'})</button>`
        }
      </div>
    `;
  }

  function renderQuiz(cards, idx, revealed, score) {
    if (idx >= cards.length) {
      return `
        <div class="eyebrow">Quiz complete</div>
        <h1 class="page-title">${score} / ${cards.length} recalled</h1>
        <p class="page-sub">Retrieval practice complete for this set.</p>
        <button class="btn btn-primary" data-nav="anki"><i class="ti ti-arrow-left"></i> Back to Anki tools</button>
      `;
    }
    const c = cards[idx];
    return `
      <div class="eyebrow">Card ${idx+1} of ${cards.length}</div>
      <h1 class="page-title" style="font-size:20px">Retrieval practice</h1>
      <div class="card card-pad" style="min-height:160px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:40px 20px;margin-bottom:16px">
        <div style="font-size:16px;font-weight:500;margin-bottom:14px">${escapeHtml(c.front)}</div>
        ${revealed ? `<div class="hairline" style="width:60%;margin:14px 0"></div><div style="font-size:14px;color:var(--text-secondary)">${escapeHtml(c.back)}</div>` : ''}
      </div>
      ${!revealed
        ? `<button class="btn btn-primary" data-action="reveal-quiz" style="width:100%;justify-content:center;padding:13px">Show answer</button>`
        : `<div style="display:flex;gap:8px">
             <button class="btn" data-action="quiz-answer" data-correct="false" style="flex:1;justify-content:center;padding:13px"><i class="ti ti-x"></i> Didn't recall</button>
             <button class="btn btn-primary" data-action="quiz-answer" data-correct="true" style="flex:1;justify-content:center;padding:13px"><i class="ti ti-check"></i> Recalled it</button>
           </div>`
      }
    `;
  }

  // ---------------- SETTINGS ----------------
  function renderSettings(fsState) {
    const supported = O.FS.SUPPORTED;
    return `
      <div class="eyebrow">System</div>
      <h1 class="page-title">Settings</h1>
      <p class="page-sub">Local integrations. Everything here stays on this device — nothing is uploaded anywhere.</p>

      ${!supported ? `
        <div class="fs-status warn">
          <i class="ti ti-info-circle"></i>
          Folder-linking (Obsidian vault, Canon resources) requires Chrome, Edge, or Opera on desktop. It is not available in this browser. Everything else on this page works normally.
        </div>` : ''}

      <div class="section-head"><h2>Obsidian vault</h2><div class="sub">Link a folder to write planner notes and images directly into your vault</div></div>
      <div class="card card-pad" style="margin-bottom:20px">
        ${fsState.obsidian.linked
          ? `<div class="fs-status ok"><i class="ti ti-circle-check"></i> Linked to: ${escapeHtml(fsState.obsidian.name)}</div>
             <button class="btn" data-action="unlink-obsidian"><i class="ti ti-unlink"></i> Unlink</button>`
          : fsState.obsidian.needsPermission
          ? `<div class="fs-status warn"><i class="ti ti-alert-triangle"></i> Permission needs to be re-confirmed (browsers require this each session)</div>
             <button class="btn btn-primary" data-action="reconfirm-obsidian"><i class="ti ti-folder"></i> Re-confirm access</button>`
          : `<button class="btn btn-primary" data-action="link-obsidian" ${!supported?'disabled':''}><i class="ti ti-folder-plus"></i> Choose vault folder</button>`
        }
      </div>

      <div class="section-head"><h2>Canon resource folder</h2><div class="sub">Link your local folder of Canon textbooks/PDFs to browse and open directly from the app</div></div>
      <div class="card card-pad" style="margin-bottom:20px">
        ${fsState.canon.linked
          ? `<div class="fs-status ok"><i class="ti ti-circle-check"></i> Linked to: ${escapeHtml(fsState.canon.name)}</div>
             <button class="btn" data-action="unlink-canon" style="margin-right:8px"><i class="ti ti-unlink"></i> Unlink</button>
             <button class="btn" data-action="browse-canon"><i class="ti ti-folder-open"></i> Browse folder</button>
             <div id="canon-browser" style="margin-top:14px"></div>`
          : fsState.canon.needsPermission
          ? `<div class="fs-status warn"><i class="ti ti-alert-triangle"></i> Permission needs to be re-confirmed</div>
             <button class="btn btn-primary" data-action="reconfirm-canon"><i class="ti ti-folder"></i> Re-confirm access</button>`
          : `<button class="btn btn-primary" data-action="link-canon" ${!supported?'disabled':''}><i class="ti ti-folder-plus"></i> Choose Canon folder</button>`
        }
      </div>

      <div class="section-head"><h2>Data</h2><div class="sub">Everything lives in this browser's local storage</div></div>
      <div class="card card-pad" style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn" data-action="export-archive"><i class="ti ti-download"></i> Export full archive (JSON)</button>
        <button class="btn" data-action="clear-all" style="color:var(--danger);border-color:var(--danger-bg)"><i class="ti ti-trash"></i> Clear all local data</button>
      </div>
    `;
  }

  // ---------------- AUTH SCREEN ----------------
  // Gates the entire app. Plain email/password — deliberately avoiding
  // third-party login providers to keep this self-contained and free,
  // with no dependency beyond the Firebase project you create yourself.
  function renderAuth(mode, errorMsg) {
    const isSignup = mode === 'signup';
    return `
      <div style="max-width:380px;margin:64px auto 0">
        <div style="text-align:center;margin-bottom:28px">
          <div style="width:44px;height:44px;border-radius:11px;background:var(--signal);display:flex;align-items:center;justify-content:center;margin:0 auto 14px">
            <i class="ti ti-stamp" style="color:#fff;font-size:22px"></i>
          </div>
          <h1 class="page-title" style="margin-bottom:4px">Project Olympia</h1>
          <p style="font-size:12.5px;color:var(--text-tertiary)">${isSignup ? 'Create your account to sync across devices' : 'Sign in to access your archive'}</p>
        </div>

        <div class="card card-pad">
          ${errorMsg ? `<div class="fs-status" style="color:var(--danger);background:var(--danger-bg);border-color:transparent;margin-bottom:14px"><i class="ti ti-alert-circle"></i> ${escapeHtml(errorMsg)}</div>` : ''}
          <label class="field-label">Email</label>
          <input type="email" class="field-input" id="auth-email" placeholder="you@example.com" style="margin-bottom:12px" autocomplete="email">
          <label class="field-label">Password</label>
          <input type="password" class="field-input" id="auth-password" placeholder="${isSignup ? 'At least 6 characters' : '••••••••'}" style="margin-bottom:16px" autocomplete="${isSignup ? 'new-password' : 'current-password'}">
          <button class="btn btn-primary" data-action="${isSignup ? 'do-signup' : 'do-signin'}" style="width:100%;justify-content:center;padding:12px;margin-bottom:10px">
            ${isSignup ? 'Create account' : 'Sign in'}
          </button>
          ${!isSignup ? `<button class="btn" data-action="do-reset-password" style="width:100%;justify-content:center;padding:10px;font-size:11.5px">Forgot password?</button>` : ''}
        </div>

        <div style="text-align:center;margin-top:16px;font-size:12.5px;color:var(--text-tertiary)">
          ${isSignup
            ? `Already have an account? <button data-action="show-signin" style="background:none;border:none;color:var(--signal);font-weight:500;padding:0">Sign in</button>`
            : `New here? <button data-action="show-signup" style="background:none;border:none;color:var(--signal);font-weight:500;padding:0">Create an account</button>`
          }
        </div>

        <div style="margin-top:28px;font-size:11px;color:var(--text-tertiary);text-align:center;line-height:1.6">
          Your account exists only in your own Firebase project.<br>No one else can access it — not even the developer of this app.
        </div>
      </div>
    `;
  }

  // ---------------- helpers ----------------
  function escapeHtml(s) {
    return (s || '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  }
  function escapeAttr(s) {
    return (s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  window.Olympia = window.Olympia || {};
  Object.assign(window.Olympia, {
    renderHome, renderDoc, renderPlanner, renderArchive, renderAnki, renderQuiz, renderSettings, renderAuth,
    escapeHtml, escapeAttr,
  });
})();
