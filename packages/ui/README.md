# Fusabase JavaScript SDK

> **Part of Oracle Backend with Firebase APIs.** Install it alongside `@fusabase/fusabase-collections` when your app uses the drop-in sign-in UI. See the [Oracle Backend with Firebase APIs guide](https://github.com/oracle/fusabase-js-sdk/blob/main/packages/fusabase-collections/README.md).

## Introduction

`@fusabase/ui` provides browser authentication UI helpers for Oracle Backend
with Firebase APIs (Fusabase). It renders configurable sign-in experiences that
use an existing Fusabase application or Auth instance.

## Install

```bash
npm install @fusabase/fusabase-collections @fusabase/ui
```

## Quick start

```javascript
import { authUI } from '@fusabase/ui';

new authUI.AuthUI(app).start('#auth-root', { signInOptions: ['password'] });
```

## Documentation

- [Oracle Backend with Firebase APIs documentation](https://docs.oracle.com/en/database/oracle/backend-for-firebase/index.html)

## Before you begin

Initialize the application and configure the authentication providers you want
to offer before mounting the UI into a browser DOM element. This package runs in
the browser only. Don't import it in server-side code or tests that run in Node.

## Examples

### Configure a sign-in screen

```javascript
import { EmailAuthProvider, GoogleAuthProvider } from '@fusabase/fusabase-collections/auth';
import { authUI } from '@fusabase/ui';

const ui = new authUI.AuthUI(app);
ui.start('#auth-root', {
  signInOptions: [
    EmailAuthProvider.PROVIDER_ID,
    GoogleAuthProvider.PROVIDER_ID
  ],
  signInSuccessUrl: '/home'
});
```

### Handle successful sign-in without redirecting

```javascript
ui.start('#auth-root', {
  signInOptions: [EmailAuthProvider.PROVIDER_ID],
  callbacks: {
    signInSuccessWithAuthResult: (result) => {
      console.log(`Signed in as ${result.user.uid}`);
      return false;
    }
  }
});
```
