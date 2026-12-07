<br />
<div align="center">
  <img src="https://raw.githubusercontent.com/oracle/fusabase-js-sdk/main/assets/fusabase-color.svg" alt="Fusabase logo" width="200" />

  <h1 align="center">Fusabase JavaScript SDK</h1>

  <p align="center">
    <b>Oracle Backend with Firebase APIs</b><br />
    <a href="https://github.com/oracle/fusabase-js-sdk/blob/main/packages/fusabase-collections/README.md">Guide</a>
    ·
    <a href="https://docs.oracle.com/en/database/oracle/backend-for-firebase/index.html">Docs</a>
    ·
    <a href="https://livelabs.oracle.com/ords/r/dbpm/livelabs/view-workshop?wid=4404">Free Workshop</a>
  </p>

  <p align="center">
    <b>Oracle Backend with Supabase APIs</b><br />
    <a href="https://github.com/oracle/fusabase-js-sdk/blob/main/packages/fusabase-relational/README.md">Guide</a>
    ·
    <a href="https://docs.oracle.com/en/database/oracle/backend-with-supabase-apis/index.html">Docs</a>
    ·
    <a href="https://livelabs.oracle.com/ords/r/dbpm/livelabs/view-workshop?wid=4584">Free Workshop</a>
  </p>
</div>

<div align="center">

[![@fusabase/fusabase-collections](https://img.shields.io/npm/v/@fusabase/fusabase-collections?label=%40fusabase%2Ffusabase-collections)](https://www.npmjs.com/package/@fusabase/fusabase-collections)
[![@fusabase/fusabase-relational](https://img.shields.io/npm/v/@fusabase/fusabase-relational?label=%40fusabase%2Ffusabase-relational)](https://www.npmjs.com/package/@fusabase/fusabase-relational)
[![License](https://img.shields.io/badge/license-UPL--1.0%20%7C%20Apache--2.0-blue)](#license)

</div>

Fusabase lets you build apps on Oracle AI Database through ORDS, with no separate backend to run. This SDK contains **two separate sets of APIs**. Pick the one that matches your project and use only that one.

Oracle Backend with Firebase APIs and Oracle Backend with Supabase APIs follow the Firebase and Supabase designs and API patterns, respectively. Their SDK interfaces are designed to mirror the Firebase and Supabase SDK interfaces, so developers can move across backends with minimal changes. Oracle Backend with Firebase APIs and Oracle Backend with Supabase APIs are both distinct Oracle offerings.

## Choose your APIs

| | **Oracle Backend with Firebase APIs** | **Oracle Backend with Supabase APIs** |
| --- | --- | --- |
| Works like | The Firebase JS SDK | supabase-js |
| Your data is stored as | Collections of JSON documents | Relational tables |
| Start with | `initializeApp()` from `@fusabase/fusabase-collections/app` | `createClient()` from `@fusabase/fusabase-relational` |
| Code looks like | `getDocs(query(collection(db, 'tasks')))` | `client.from('tasks').select()` |
| Install | `npm install @fusabase/fusabase-collections` | `npm install @fusabase/fusabase-relational` |
| **Read this guide** | **[Oracle Backend with Firebase APIs guide](https://github.com/oracle/fusabase-js-sdk/blob/main/packages/fusabase-collections/README.md)** | **[Oracle Backend with Supabase APIs guide](https://github.com/oracle/fusabase-js-sdk/blob/main/packages/fusabase-relational/README.md)** |

## Don't mix the two

Each set has its own auth, storage, and data APIs. An app should use one set only.

- An app built on **Oracle Backend with Firebase APIs** imports from `@fusabase/fusabase-collections/...`.
- An app built on **Oracle Backend with Supabase APIs** imports only from `@fusabase/fusabase-relational`, and uses `client.auth`, `client.storage`, and `client.appTrust`.
- Signing in with `getAuth()` does not sign in a `client` made with `createClient()`, and signing in through `client.auth` does not sign in `getAuth()`. Each keeps its own session.
- The SDK rejects some combinations at runtime. `initializeApp()` throws on a config with `backend_type: "RELATIONAL"`, `createClient()` throws on `backend_type: "COLLECTION"`, and `getOracledb()` and `getStorage()` throw when called on a relational app.

## Install

For Oracle Backend with Firebase APIs:

```bash
npm install @fusabase/fusabase-collections
```

For the optional standalone drop-in sign-in UI:

```bash
npm install @fusabase/ui
```

For Oracle Backend with Supabase APIs:

```bash
npm install @fusabase/fusabase-relational
```

## Trademarks

Firebase is a trademark of Google LLC. Use of the Firebase name here is solely to describe the design patterns and SDK interfaces that Oracle Backend with Firebase APIs follows for developer familiarity and ease of migration; it does not imply any affiliation with or endorsement by Google.

Supabase is a trademark of Supabase, Inc. Use of the Supabase name here is solely to describe the design patterns and SDK interfaces that Oracle Backend with Supabase APIs follows for developer familiarity and ease of migration; it does not imply any affiliation with or endorsement by Supabase.

## Contributing and security

See [CONTRIBUTING.md](https://github.com/oracle/fusabase-js-sdk/blob/main/CONTRIBUTING.md) for contribution guidance and [SECURITY.md](https://github.com/oracle/fusabase-js-sdk/blob/main/SECURITY.md) for reporting security vulnerabilities. Coding agents should start with [AGENTS.md](https://github.com/oracle/fusabase-js-sdk/blob/main/AGENTS.md).

## License

Copyright (c) 2015, 2026, Oracle and/or its affiliates.

This software is dual-licensed under the [Universal Permissive License 1.0](https://oss.oracle.com/licenses/upl) and the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0).
