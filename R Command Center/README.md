# Project Olympia — Command Center

A web app: all six governing documents, the Phase 0 daily planner, an archive,
and Anki/Obsidian integrations — synced across every device you sign into.

## Setup (do this first)

This app requires a one-time, free setup of your own private cloud database
before it will run. **Read `SETUP.md` and complete it before opening
`index.html`** — without it, the app will show a permanent "Connecting…"
screen, because `firebase-config.js` still contains placeholder values.

It takes about ten minutes and costs nothing.

## Files

Keep all of these together in the same folder — `index.html` loads the rest
by exact filename:

- `index.html` — shell, layout, styles
- `firebase-config.js` — **your** project's keys (you fill this in per SETUP.md)
- `core.js` — storage layer (Firebase Auth + Firestore, with a local cache)
- `planner_data.js` — pillars, methods, mastery gates
- `data_docs.js` — the six documents' content
- `fs.js` — Anki export + Obsidian/Canon folder linking
- `views.js` — screen rendering
- `app.js` — routing, event handling, auth flow
- `SETUP.md` — the Firebase walkthrough — read this first
- `README.md` — this file

## What's persistent, and where

Every entry you make is written to **Firestore** (your private cloud
database) and mirrored into a local browser cache for instant rendering and
offline resilience. Sign in with the same email and password on any device,
on any browser that supports it, and you see the same data — that's the
actual point of this setup.

**The local cache is not your backup.** Use Settings → "Export full archive
(JSON)" periodically if you want an offline copy independent of both the
cloud and the cache.

## Account & privacy

- Your account exists only inside the Firebase project you create yourself
  by following `SETUP.md`. No one else — including the author of this app —
  has access to it.
- Access is enforced by Firestore's security rules (set up in SETUP.md step
  5), which make it structurally impossible for anyone but the signed-in
  owner to read or write their own data. This is enforced by Google's
  infrastructure, not by the app's JavaScript "behaving."
- Forgot your password? Use "Forgot password?" on the sign-in screen — a
  reset link is emailed to you directly by Firebase.

## The date lock

The date on every entry is set automatically from your system clock the
moment an entry is created and cannot be edited anywhere in the interface —
there is no input field for it. The archive stays an honest record.

## Anki

Browsers cannot read or write your live Anki collection — no web app can,
this is a platform boundary. **Quiz & Anki export** in the nav lets you log
cards during a session, export them as a plain-text file Anki's own importer
(`File → Import`) reads natively, and also run quick in-app retrieval-practice
quizzes on the same cards without leaving the browser.

## Obsidian & Canon folder linking

Uses the browser's **File System Access API** — direct, permissioned
read/write access to a real folder on your disk.

**Platform support: Chrome, Edge, or Opera, on desktop only.** Not available
in Safari, Firefox, or any mobile browser — a deliberate limitation of those
browsers, not a gap in this app. Settings will say so plainly if you're on an
unsupported browser, rather than showing a dead button.

On supported browsers: link your Obsidian vault folder once per session
(browsers require re-confirming permission each time you reopen the page —
a security requirement of the API itself). Notes and images attached in the
planner can then be written directly into the vault.

## Design

Industrial functionalism in the Rams/Braun tradition with Apple-grade
interaction clarity: one typeface (IBM Plex Sans/Mono), one accent color used
only where something needs to be found instantly, flat surfaces, hairline
structure. Light and dark themes both fully designed — toggle via the rocker
switch at the bottom of the left rail.

## Scaling this later

- `data_docs.js` — add new document sections or a seventh document by
  extending the `DOCS` object; reader, search, and nav pick it up automatically.
- `planner_data.js` — Phase 1+ planners can be added by introducing new gate
  arrays and a phase switch in the planner view.
- `core.js` — the Firestore collection structure (`users/{uid}/entries/{date}`)
  has room to grow; a `users/{uid}/settings` or `users/{uid}/notes` collection
  could be added the same way without restructuring what exists.
- `views.js` / `app.js` — new screens are a new `render*()` function plus a
  `navigate()` case; event delegation means no rewiring elsewhere.
