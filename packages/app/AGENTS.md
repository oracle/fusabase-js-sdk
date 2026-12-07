# Agent instructions for `@fusabase/app`

App initialization and configuration for Oracle Backend with Firebase APIs. Most apps install `@fusabase/fusabase-collections` and import this API from `@fusabase/fusabase-collections/app`.

This is NOT the Firebase JavaScript SDK. Many function names match Firebase, and some are different. Check the type files below before relying on what you know about Firebase.

- **Usage**: `node_modules/@fusabase/fusabase-collections/AGENTS.md` and its `README.md`
- **API reference**: [`dist/app.d.ts`](./dist/app.d.ts) (`initializeApp`, `getApp`, `getApps`, `deleteApp`, `setLogLevel`) and [`dist/public-types.d.ts`](./dist/public-types.d.ts) (`FusabaseConfig`, `App`)
- **Migration notes**: `node_modules/@fusabase/fusabase-collections/migrations/`
