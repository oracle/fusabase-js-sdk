# Agent instructions for `@fusabase/relational`

The client code for Oracle Backend with Supabase APIs. It's installed automatically with `@fusabase/fusabase-relational`, which exposes the same API. Apps import from `@fusabase/fusabase-relational`, not from this package.

This is not supabase-js. Many method names match supabase-js, but some are missing, and some behave differently. Check the type files below before relying on what you know about supabase-js.

- **Usage**: `node_modules/@fusabase/fusabase-relational/AGENTS.md` and its `README.md`
- **API reference**:
  - [`dist/index.d.ts`](./dist/index.d.ts): `createClient`
  - [`dist/relational.d.ts`](./dist/relational.d.ts): queries, storage, and errors
  - [`dist/auth.d.ts`](./dist/auth.d.ts): authentication and MFA
  - [`dist/app-trust.d.ts`](./dist/app-trust.d.ts) and [`dist/internal/runtime/app-trust/public-types.d.ts`](./dist/internal/runtime/app-trust/public-types.d.ts): App Trust and its providers
  - [`dist/offline/offline.d.ts`](./dist/offline/offline.d.ts): offline data
