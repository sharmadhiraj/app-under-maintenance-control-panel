# App Under Maintenance Control Panel

Static web panel (plain ES modules, no build) that writes the maintenance flag to Firebase Realtime
Database. Companion Android app: `AppUnderMaintenanceDemo` (`projects/Android`). Docs: `README.md`.

## Layout

- `main.js`: UI wiring. `firebase-backend.js`: real Firebase (SDK from gstatic CDN, pinned version).
- `demo-backend.js`: mock used when `config.js` is missing (GitHub Pages demo).
- `database.rules.json`: read public, write only the owner's email.

## Rules

- Do not run the app or a server unless asked. Check JS with `node --check` on a `.mjs` copy.
- The database keys `is_under_maintenance` and `under_maintenance_message` are shared with the
  Android app. Change both repos together.
- `config.js` is git-ignored. Never commit it.
- Both backends keep the same interface (`onUser`, `signIn`, `signOut`, `onState`, `setStatus`, `setMessage`).
- No dependencies, no build tooling. Minimal code, clear names, few comments.
