# Setting Up Your Free Cloud Sync — A Walkthrough

This is the one part of this build I genuinely cannot do for you: creating your
own Firebase project. It's free, takes about ten minutes, and you only do it
once. I'm writing this the way I'd explain it to someone learning the
underlying concepts, not just a click-by-click script — understanding *why*
each step exists will make you faster at this kind of setup in general.

---

## What you're actually building

Right now, two things need to exist that don't yet:

1. **A Firebase project** — think of this as your own private slice of
   Google's cloud infrastructure, free at this scale, that only you control.
2. **A database inside it** (Firestore) with rules saying "only the signed-in
   owner of this data may read or write it."

Once these exist, you copy six short text values (your project's address,
essentially) into `firebase-config.js`, and the app you already have will
start talking to your project automatically.

---

## Step 1 — Create the Firebase project

1. Go to **console.firebase.google.com** and sign in with any Google account
   (a personal Gmail account is fine — this does not need to be tied to
   anything else).
2. Click **"Add project."**
3. Name it anything — `project-olympia` is fine. The name is cosmetic.
4. When asked about **Google Analytics**, you can disable it. You don't need
   it for this app, and skipping it keeps the project simpler.
5. Click **Create project**, wait about thirty seconds while it provisions.

*What just happened:* you now have an isolated cloud environment. Nothing in
it costs money yet — you haven't enabled anything billable, and the services
we're about to turn on (Auth, Firestore) have generous free tiers with no
credit card required at this scale.

---

## Step 2 — Register a "Web App" inside the project

Firebase projects can serve iOS apps, Android apps, or web apps — you need to
tell it this is a web app so it gives you the right kind of config keys.

1. On your project's main page, click the **`</>`** (web) icon to add a web app.
2. Give it a nickname — `olympia-web` is fine.
3. You do **not** need "Firebase Hosting" checked here — you're hosting these
   files yourself (or wherever you choose later). Leave it unchecked.
4. Click **Register app**.
5. Firebase now shows you a code block containing a `firebaseConfig` object
   with values like `apiKey`, `authDomain`, `projectId`, etc.

**Copy that whole block.** Open `firebase-config.js` in your app folder and
replace the placeholder values with your real ones — match each field name
exactly (`apiKey` goes into `apiKey`, and so on). Save the file.

---

## Step 3 — Turn on Email/Password sign-in

By default, a new Firebase project has *no* sign-in methods enabled — you have
to explicitly turn on the one you want.

1. In the left sidebar of the Firebase console, click **Build → Authentication**.
2. Click **Get started**.
3. Click **Email/Password** in the provider list.
4. Toggle it **Enabled**. Leave "Email link (passwordless)" off — you don't
   need it.
5. Click **Save**.

*Why this step exists:* Firebase supports many sign-in methods (Google,
Facebook, phone number, etc.). You're explicitly choosing the simplest one —
email and password, no third-party dependency — because that matches what
the app's sign-in screen actually does.

---

## Step 4 — Create the Firestore database

This is where your actual entries will live.

1. In the left sidebar, click **Build → Firestore Database**.
2. Click **Create database**.
3. You'll be asked to choose a location — pick whichever region is closest to
   you geographically (lower latency, marginally faster saves). This cannot
   be changed later without recreating the database, but for a personal app
   it barely matters either way.
4. You'll be asked to start in **production mode** or **test mode**. Choose
   **production mode**. ("Test mode" leaves your database wide open to
   anyone for 30 days — fine for a demo, wrong for an app holding your real
   data. We're going to set the correct rules ourselves in the next step
   anyway, so start locked-down.)
5. Click **Create**.

---

## Step 5 — Set the security rules (the most important step)

This is the step that determines who can actually read or write your data.
Get this wrong and either (a) nothing works because everything is blocked, or
worse, (b) anyone on the internet could read your archive. Take your time here.

1. Still inside **Firestore Database**, click the **Rules** tab at the top.
2. Delete whatever is there and replace it with exactly this:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/entries/{entryId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. Click **Publish**.

**What this rule actually says, line by line:**
- `match /users/{userId}/entries/{entryId}` — this matches the exact storage
  shape the app uses: every entry lives at `users/<your-id>/entries/<date>`.
- `request.auth != null` — the request must come from someone who is signed
  in. Not signed in → automatically denied, no exceptions.
- `request.auth.uid == userId` — and specifically, the signed-in person's ID
  must match the `userId` segment of the path they're trying to touch. This
  is the line that makes it structurally impossible for you to read someone
  else's data, or for someone else to read yours — not because the app
  promises to behave, but because the database itself refuses the request.

This is the actual privacy guarantee of this whole system: it's enforced by
Google's infrastructure, not by trusting that the website's JavaScript
behaves correctly.

---

## Step 6 — Test it

1. Open `index.html` in your browser (same as before).
2. You should now see a **sign-in screen** instead of the app directly.
3. Click **"Create an account,"** enter any email and a password of at least
   6 characters, click **Create account**.
4. You should land in the app, signed in — check the bottom-left of the rail,
   you'll see your email address in a small pill with a green dot.
5. Go to the **Daily log**, type something in any field, wait a second.
6. Open the **Firebase console** again, go to **Firestore Database → Data**.
   You should see a `users` collection appear, containing a document with
   your user ID, containing an `entries` collection, containing today's
   entry. **If you see your data appear there, the whole pipeline works.**
7. Now open the same `index.html` on your phone (or any other device/browser),
   sign in with the same email and password. Your entry should already be
   there.

That last step is the actual point of all of this — same data, any device,
nothing manually exported or imported.

---

## A few things worth understanding, not just doing

**Why email/password and not "Sign in with Google"?** It would have been
slightly faster to set up, but it adds a dependency on Google's OAuth
consent screen configuration (more setup steps, not fewer) and ties your
account recovery to a third party. Plain email/password is the simplest
correct choice for a single-user personal tool.

**Why does the app fall back to a local cache?** If you lose internet
mid-session, `core.js` is written to keep working from the last-synced copy
in `localStorage` rather than freezing or erroring. It'll catch up to
Firestore once you're back online. This is a deliberate design choice, not
an accident — read the comments at the top of `core.js` if you want to see
exactly how.

**What if I already had entries saved locally before doing this setup?** The
app checks for them automatically the first time you sign in and copies them
into your new account once, then clears the old local-only copy so it
doesn't try again. You shouldn't lose anything from before.

**Is this really free forever?** At the scale of one person logging daily
entries, yes — you are nowhere close to Firebase's free tier limits (tens of
thousands of operations per day; you'll use single digits to low dozens).
If Google ever changes free-tier terms project-wide, that's a platform-level
change outside this app's control, but as of this build, there is no
realistic path to this costing you anything.
