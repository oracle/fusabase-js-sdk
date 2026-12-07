# Agent instructions for `@fusabase/fusabase-collections`

The JavaScript SDK for Oracle Backend with Firebase APIs: app setup, authentication, document data, storage, and App Trust.

This is NOT the Firebase JavaScript SDK. Many function names match Firebase, and some are different. Check the type files below before relying on what you know about Firebase.

When helping a user work with this package:

- **Usage and quick start**: [`README.md`](./README.md)
- **Imports**: `@fusabase/fusabase-collections/app`, `/auth`, `/oracledb`, `/storage`, and `/app-trust`. Pass the app config from the console to `initializeApp()` unchanged.
- **API reference**: this package re-exports other packages. Their type files hold the TSDoc:
  - `/app`: `node_modules/@fusabase/app/dist/`
  - `/auth`: `node_modules/@fusabase/auth/dist/public/` and `node_modules/@fusabase/auth-core/dist/`
  - `/oracledb`: `node_modules/@fusabase/oracledb/dist/public/` (functions), with snapshots and references in `node_modules/@fusabase/oracledb/dist/document/` and `node_modules/@fusabase/oracledb/dist/collection/`
  - `/storage`: `node_modules/@fusabase/storage/dist/`
  - `/app-trust`: `node_modules/@fusabase/app-trust/dist/`
- **Sign-in UI**: the separate package `@fusabase/ui`.
- **Migration notes**: [`migrations/`](./migrations/), including moving from the unscoped `fusabase` package.
