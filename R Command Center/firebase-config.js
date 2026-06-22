/* ============================================================
   PROJECT OLYMPIA — FIREBASE CONFIGURATION
   ============================================================
   Replace the placeholder values below with YOUR OWN project's
   keys from the Firebase console. Full step-by-step instructions
   are in SETUP.md — read that first if you haven't already.

   These values are not secret in the way a password is — they
   identify which Firebase project to talk to, not who is allowed
   in. Access control is handled separately, by the security rules
   you'll paste into Firestore (also covered in SETUP.md). It is
   still good practice to keep this file out of any public GitHub
   repository if you ever publish your code, simply because there
   is no reason to advertise it.

   IMPORTANT: this app loads the "compat" Firebase SDK (see the
   <script> tags in index.html — firebase-app-compat.js etc).
   That SDK exposes a single global `firebase` object. Initialize
   it with firebase.initializeApp(...), NOT a bare initializeApp()
   call — that bare form belongs to the newer "modular" SDK, which
   uses import statements and is not what's loaded here. Mixing
   the two is the single most common cause of a silent auth
   failure with this kind of setup.
   ============================================================ */

const firebaseConfig = {
  apiKey: "AIzaSyCLBJPV_nWjQuWhg6wx1PtTWMTL4LkjiTg",
  authDomain: "research-academia.firebaseapp.com",
  projectId: "research-academia",
  storageBucket: "research-academia.firebasestorage.app",
  messagingSenderId: "62652824002",
  appId: "1:62652824002:web:1d28c06fbd0dfb45d0fe5b"
};

firebase.initializeApp(firebaseConfig);