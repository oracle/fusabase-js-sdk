# Agent instructions for `@fusabase/auth-core`

An internal package of Oracle Backend with Firebase APIs. Apps don't use it directly: they get its types through `@fusabase/fusabase-collections/auth`.

This is NOT the Firebase JavaScript SDK. Many function names match Firebase, and some are different. Check the type files below before relying on what you know about Firebase.

- **Usage**: `node_modules/@fusabase/fusabase-collections/AGENTS.md` and its `README.md`
- **API reference**: `getAuth` in [`dist/internal/core.d.ts`](./dist/internal/core.d.ts), `User` in [`dist/user.d.ts`](./dist/user.d.ts), the auth providers in [`dist/providers/`](./dist/providers/), and `AuthError` in [`dist/errors.d.ts`](./dist/errors.d.ts)
- **Migration notes**: `node_modules/@fusabase/fusabase-collections/migrations/`
