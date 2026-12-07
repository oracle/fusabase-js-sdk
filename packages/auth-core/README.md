# Fusabase JavaScript SDK

## Introduction

> **Private, internal package — not for direct application use.**
> `@fusabase/auth-core` is published to support Fusabase SDK packages. For
> Oracle Backend with Firebase APIs, use `@fusabase/fusabase-collections/auth`.
> For Oracle Backend with Supabase APIs, use `client.auth` from `@fusabase/fusabase-relational`.

This package contains the authentication primitives used by the Oracle Backend
with Firebase APIs packages. Its direct API is not a supported application integration
surface and can change independently of the public Auth packages.

## Install

Applications should not install this package directly. Install the package for your product:

```bash
npm install @fusabase/fusabase-collections  # Oracle Backend with Firebase APIs
npm install @fusabase/fusabase-relational   # Oracle Backend with Supabase APIs
```

## Documentation

- [Oracle Backend with Firebase APIs guide](https://github.com/oracle/fusabase-js-sdk/blob/main/packages/fusabase-collections/README.md)
- [Oracle Backend with Supabase APIs guide](https://github.com/oracle/fusabase-js-sdk/blob/main/packages/fusabase-relational/README.md)

## Example: use your product's auth instead

Oracle Backend with Firebase APIs:

```javascript
import { getAuth, signInWithEmailAndPassword } from '@fusabase/fusabase-collections/auth';

await signInWithEmailAndPassword(getAuth(app), email, password);
```

Oracle Backend with Supabase APIs:

```javascript
const { error } = await client.auth.signInWithPassword({ email, password });
```
