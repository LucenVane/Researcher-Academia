# Project Olympia — Command Center

A local, offline-capable web app: all six governing documents, the Phase 0 daily
planner, an archive, and Anki/Obsidian integrations, in one place.

## Setup

1. Keep all seven files (`index.html`, `core.js`, `planner_data.js`, `data_docs.js`,
   `fs.js`, `views.js`, `app.js`) together in the same folder. Do not rename them —
   `index.html` loads them by exact filename.
2. Double-click `index.html`, or open it from your browser (`File → Open`).
3. That's it. No install, no server, no build step.
4. Bookmark the file or pin the tab — your data lives in this browser, tied to
   this file's location, via `localStorage`.

## What's genuinely persistent

Everything you type — planner entries, archive, settings — is saved automatically
to this browser's local storage as you type (a half-second debounce, so it isn't
saving on every keystroke). It survives closing the tab, restarting your computer,
everything short of clearing browser data for this file/origin.

**Back up regularly.** Use Settings → "Export full archive (JSON)" periodically.
`localStorage` is durable but not indestructible — a browser reset or "clear
browsing data" sweep with the wrong settings can erase it, same as any local app.

## The date lock

The date on every entry is set automatically from your system clock the moment
an entry is created and cannot be edited anywhere in the interface — there is no
input field for it, by design, so the archive stays an honest record rather than
something that can be backdated or adjusted after the fact.

## Anki

Browsers cannot read or write your live Anki collection — no web app can, this
is a hard platform boundary, not a limitation specific to this build. What this
app does instead, honestly: **Anki tools** lets you log cards during your session
and export them as a plain-text file Anki's own importer (`File → Import`) reads
natively. One click in Anki after export, and the cards are in your deck. The
in-app **Quiz mode** also lets you run quick retrieval-practice passes on
same-session cards without leaving the planner.

## Obsidian & Canon folder linking

These use the browser's **File System Access API**, which lets a page request
direct permission to read/write a folder on your actual disk.

**Platform support: Chrome, Edge, or Opera, on desktop only.** It does not exist
in Safari, Firefox, or any mobile browser — not a bug in this app, a feature
those browsers have deliberately not implemented. On unsupported browsers,
Settings will tell you plainly rather than offering a button that fails silently.

On supported browsers:
- **Obsidian vault**: link your vault folder once per session (browsers require
  re-confirming permission each time you reopen the page — this is a security
  requirement of the API itself, not something this app can bypass). Notes and
  images attached in the planner can then be written directly into the vault
  (images land in an `olympia-attachments` subfolder).
- **Canon folder**: link a local folder of your PDFs/textbooks and browse its
  contents from inside Settings.

There is no "live sync" in the background-process sense — nothing can watch
your vault while this tab is closed. What exists is on-demand read/write while
the page is open, which covers logging sessions and pulling in materials.

## Design

Industrial functionalism in the Rams/Braun tradition, applied with Apple-grade
interaction clarity: one typeface (IBM Plex Sans/Mono), one accent color used
only where something needs to be found instantly, flat surfaces, no shadows,
hairline structure. Light and dark themes are both fully designed, not inverted
automatically — toggle via the rocker switch at the bottom of the left rail.

## Scaling this later

The architecture is deliberately modular:
- `data_docs.js` — add new document sections or a seventh document by extending
  the `DOCS` object; the reader, search, and nav all pick it up automatically.
- `planner_data.js` — Phase 1+ planners can be added by introducing a new
  `PHASE_1_GATES` etc. array and a `phase` switch in the planner view.
- `views.js` / `app.js` — new screens are a new `render*()` function plus a
  `navigate()` case; the event-delegation pattern means no rewiring needed
  elsewhere.

No framework, no build tooling, no dependencies beyond two CDN-loaded fonts/icon
sets (which gracefully fall back to system fonts if you're offline when the page
first loads with an empty cache).
