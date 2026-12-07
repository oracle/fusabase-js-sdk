# Agent instructions for `@fusabase/fusabase-relational`

The JavaScript client for Oracle Backend with Supabase APIs: database queries, authentication, storage, App Trust, and offline data.

This is NOT the supabase-js. Many method names match supabase-js, but some are different and may behave differently. Check the type files below before relying on what you know about supabase-js.

When helping a user work with this package:

- **Usage and quick start**: [`README.md`](./README.md)
- **Imports**: everything comes from `@fusabase/fusabase-relational`. Create the client with `createClient(config.ords_host, config)`, where `config` is the app config from the Fusabase console.
- **API reference**: this package re-exports `@fusabase/relational`. Its type files in `node_modules/@fusabase/relational/dist/` hold the TSDoc:
  - `index.d.ts`: `createClient`
  - `relational.d.ts`: queries, storage, and errors
  - `auth.d.ts`: authentication and MFA
  - `app-trust.d.ts` and `internal/runtime/app-trust/public-types.d.ts`: App Trust
  - `offline/offline.d.ts`: offline data
- **Auth**: use `client.auth`. Don't mix it with the Oracle Backend with Firebase APIs packages in one app.
