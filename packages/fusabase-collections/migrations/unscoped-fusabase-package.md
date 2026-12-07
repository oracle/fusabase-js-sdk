# Moving from `fusabase` to `@fusabase/fusabase-collections`

**Since:** 26.3.1
**Applies to:** apps that install the unscoped `fusabase` package (26.1.0 to 26.3.0) for Oracle Backend with Firebase APIs.

## What changed

Oracle Backend with Firebase APIs is now published as `@fusabase/fusabase-collections`. Its subpaths replace the `fusabase/...` imports, and every name those imports exported is still exported. The sign-in UI is now its own package.

| Before | After |
| --- | --- |
| `fusabase/app` | `@fusabase/fusabase-collections/app` |
| `fusabase/auth` | `@fusabase/fusabase-collections/auth` |
| `fusabase/oracledb` | `@fusabase/fusabase-collections/oracledb` |
| `fusabase/storage` | `@fusabase/fusabase-collections/storage` |
| `fusabase/app-trust` | `@fusabase/fusabase-collections/app-trust` |
| `fusabase/ui` | `@fusabase/ui`, a separate install. It runs in the browser and needs a bundler |

Version 26.3.1 also changes how configuration and app names are handled.

- **`backend_type` is checked.** A config with `backend_type: "RELATIONAL"` belongs to Oracle Backend with Supabase APIs, and `initializeApp(config)` throws for it. Values that aren't uppercase also throw.
- **Realtime listeners use sockets by default.** 26.3.0 used sockets only with `use_socket: true`. 26.3.1 uses them unless `use_socket: false`, which makes listeners poll every `long_polling_interval` seconds (29 by default).

## Who is affected

Every app that installs `fusabase` needs the install and import changes. Check these as well:

- code that calls `initializeApp()` more than once, or relies on a named app becoming the default app
- apps with realtime listeners, which now use sockets unless `use_socket: false`

## What to do

1. Run `npm install @fusabase/fusabase-collections`. If the app uses the sign-in UI, also run `npm install @fusabase/ui`.
2. Change each import using the table above:

   ```ts
   // Before (fusabase 26.3.0)
   import { initializeApp } from "fusabase/app";
   import { getAuth } from "fusabase/auth";
   import { authUI } from "fusabase/ui";

   // After (26.3.1)
   import { initializeApp } from "@fusabase/fusabase-collections/app";
   import { getAuth } from "@fusabase/fusabase-collections/auth";
   import { authUI } from "@fusabase/ui";
   ```

3. To keep polling instead of sockets, set `use_socket: false`.
