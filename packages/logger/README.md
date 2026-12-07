# Fusabase JavaScript SDK

## Introduction

> **Private, internal package — not for direct application use.**
> `@fusabase/logger` is published to support Fusabase SDK packages.

`@fusabase/logger` provides the shared logging level enum used across the SDK.
Oracle Backend with Firebase APIs apps set the log level with `setLogLevel` from
`@fusabase/fusabase-collections/app` instead of depending on this package directly.

## Install

Applications should not install this package directly. It's installed automatically as a
dependency of the Oracle Backend with Firebase APIs packages, including
`@fusabase/fusabase-collections`.

## Documentation

- [Oracle Backend with Firebase APIs guide](https://github.com/oracle/fusabase-js-sdk/blob/main/packages/fusabase-collections/README.md)
- [Oracle Backend with Supabase APIs guide](https://github.com/oracle/fusabase-js-sdk/blob/main/packages/fusabase-relational/README.md)

## Example: set the log level (Oracle Backend with Firebase APIs)

```javascript
import { LogLevel, setLogLevel } from '@fusabase/fusabase-collections/app';

setLogLevel(LogLevel.WARN);
```
