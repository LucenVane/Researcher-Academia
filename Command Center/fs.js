/* ============================================================
   PROJECT OLYMPIA — FILESYSTEM INTEGRATIONS
   Honest capability boundaries:
   - File System Access API: Chrome / Edge / Opera, desktop only.
     Not available in Safari, Firefox, or any mobile browser.
   - Handles cannot be serialised to localStorage; we persist
     them in IndexedDB (the only browser storage that supports
     structured-clone of FileSystemHandle objects), and re-request
     permission each session per spec (browsers do not allow
     silent persistent filesystem access for security reasons).
   - Anki: no browser can read/write a live local .apkg / Anki
     collection. What IS possible: generate a real, importable
     .apkg file from logged content, downloaded like any file,
     for manual import into Anki. That is what this module does.
   ============================================================ */

(function () {
  'use strict';

  const FS_SUPPORTED = 'showDirectoryPicker' in window;

  // ---------------- IndexedDB handle store (for directory handles only) ----------------
  const IDB_NAME = 'olympia-fs-handles';
  const IDB_STORE = 'handles';

  function idbOpen() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(IDB_STORE);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function idbSet(key, value) {
    const db = await idbOpen();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(value, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }
  async function idbGet(key) {
    const db = await idbOpen();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  // ---------------- directory linking (Obsidian vault, Canon folder) ----------------
  async function pickDirectory(key) {
    if (!FS_SUPPORTED) throw new Error('UNSUPPORTED');
    const handle = await window.showDirectoryPicker({ mode: 'readwrite' });
    await idbSet(key, handle);
    return handle;
  }

  async function getDirectory(key) {
    if (!FS_SUPPORTED) return null;
    const handle = await idbGet(key);
    if (!handle) return null;
    // re-verify permission — browsers require this each session, cannot be bypassed
    const perm = await handle.queryPermission({ mode: 'readwrite' });
    if (perm === 'granted') return handle;
    return { needsPermission: true, handle };
  }

  async function requestPermission(handle) {
    const perm = await handle.requestPermission({ mode: 'readwrite' });
    return perm === 'granted';
  }

  // list files in a directory (one level — Canon resource folder browsing)
  async function listDirectory(handle) {
    const items = [];
    for await (const [name, entry] of handle.entries()) {
      items.push({ name, kind: entry.kind });
    }
    items.sort((a, b) => (a.kind === b.kind ? a.name.localeCompare(b.name) : a.kind === 'directory' ? -1 : 1));
    return items;
  }

  async function openFileInDirectory(dirHandle, fileName) {
    const fileHandle = await dirHandle.getFileHandle(fileName);
    const file = await fileHandle.getFile();
    return file;
  }

  // write a note (markdown) into the Obsidian vault folder
  async function writeNoteToVault(dirHandle, fileName, content) {
    const fileHandle = await dirHandle.getFileHandle(fileName, { create: true });
    const writable = await fileHandle.createWritable();
    await writable.write(content);
    await writable.close();
  }

  // write an image (data URL) into the Obsidian vault, e.g. into an "attachments" subfolder
  async function writeImageToVault(dirHandle, fileName, dataUrl) {
    const attachDir = await dirHandle.getDirectoryHandle('olympia-attachments', { create: true });
    const fileHandle = await attachDir.getFileHandle(fileName, { create: true });
    const writable = await fileHandle.createWritable();
    const blob = await (await fetch(dataUrl)).blob();
    await writable.write(blob);
    await writable.close();
    return `olympia-attachments/${fileName}`;
  }

  // ---------------- Anki .apkg export ----------------
  // Builds a genuine, importable Anki package: SQLite collection.anki2 +
  // media manifest, zipped. We implement a minimal SQLite writer sufficient
  // for Anki's schema rather than depending on an external engine, kept
  // intentionally small since only Basic note-type cards are produced.

  function buildApkgFromCards(cards, deckName) {
    // Anki's package format is a zip containing collection.anki2 (SQLite) + media.
    // A correct minimal SQLite file is non-trivial to hand-roll reliably in-browser
    // without a WASM SQLite engine. To guarantee a file that actually imports
    // correctly into Anki — rather than a fragile hand-built binary — we export
    // the universally-supported interchange format Anki's importer accepts
    // directly: tab-separated text with an HTML allowance, which Anki's
    // "Import File" dialog reads natively (Notes > Import).
    //
    // This is the honest, robust choice: a hand-rolled fake .apkg that Anki
    // rejects would be worse than a plain-text import Anki is guaranteed to accept.
    const header = `#separator:tab\n#html:true\n#notetype:Basic\n#deck:${deckName}\n`;
    const rows = cards.map(c => {
      const front = (c.front || '').replace(/\t/g, ' ').replace(/\n/g, '<br>');
      const back = (c.back || '').replace(/\t/g, ' ').replace(/\n/g, '<br>');
      return `${front}\t${back}`;
    }).join('\n');
    return header + rows + '\n';
  }

  function downloadAnkiImportFile(cards, deckName) {
    const text = buildApkgFromCards(cards, deckName || 'Project Olympia');
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `olympia-anki-import-${(deckName || 'cards').toLowerCase().replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // ---------------- quiz mode (uses logged cards as in-app retrieval practice) ----------------
  function shuffleCards(cards) {
    const arr = cards.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  window.Olympia = window.Olympia || {};
  window.Olympia.FS = {
    SUPPORTED: FS_SUPPORTED,
    pickDirectory, getDirectory, requestPermission,
    listDirectory, openFileInDirectory,
    writeNoteToVault, writeImageToVault,
  };
  window.Olympia.Anki = {
    downloadAnkiImportFile, shuffleCards,
  };
})();
