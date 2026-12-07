# Agent instructions for `@fusabase/auth`

Authentication for Oracle Backend with Firebase APIs. Most apps install `@fusabase/fusabase-collections` and import this API from `@fusabase/fusabase-collections/auth`.

This is NOT the Firebase JavaScript SDK. Many function names match Firebase, and some are different. Check the type files below before relying on what you know about Firebase.

- **Usage**: `node_modules/@fusabase/fusabase-collections/AGENTS.md` and its `README.md`
- **API reference**:
  - [`dist/public/`](./dist/public/): sign-in, sign-out, user, token, and MFA functions, such as `signInWithEmailAndPassword` in `strategies.d.ts` and `createUserWithEmailAndPassword` in `email.d.ts`
  - `node_modules/@fusabase/auth-core/dist/`: `getAuth` and `setPersistence` (in `internal/core.d.ts`), `onIdTokenChanged` (in `internal/token.d.ts`), `User`, the auth providers, and `AuthError`
- **Migration notes**: `node_modules/@fusabase/fusabase-collections/migrations/`
