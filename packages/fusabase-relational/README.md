# Oracle Backend with Supabase APIs: JavaScript

> **This guide covers Oracle Backend with Supabase APIs only.** If your project uses collections and `initializeApp()`, you want the [Oracle Backend with Firebase APIs guide](https://github.com/oracle/fusabase-js-sdk/blob/main/packages/fusabase-collections/README.md) instead. Don't use both in one app; see [Don't mix the two](https://github.com/oracle/fusabase-js-sdk/blob/main/README.md#dont-mix-the-two).

You create one client, and everything hangs off it: `client.from()` for tables, `client.auth` for users, and `client.storage` for files. Your data lives in relational tables in Oracle AI Database, and the SDK talks to your own ORDS server.

## Install

```bash
npm install @fusabase/fusabase-relational
```

## Create a client

Copy your app's config from the Oracle Backend with Supabase APIs console. Pass your ORDS URL as the first argument and the rest of the config as the second.

```javascript
import { createClient } from '@fusabase/fusabase-relational';

export const client = createClient('https://your-ords-host/ords/your-schema/', {
  schema: 'your-schema',
  app_name: 'YourApp',
  app_type: 'WEB',
  app_id: 'your-app-id',
  project_id: 'your-project-id',
  objs_type: 'dbfs',
  storage_bucket: 'your-bucket',
  auth_type: 'base',
  auth_id: 'your-auth-id'
});
```

Two things to know:

- **The second argument is your app's config object.**
- **Create the client once and share it.** Each `createClient()` call makes a new client with its own signed-in session, so put it in its own module and import it everywhere.

`backend_type` is optional here. A config with `backend_type: "COLLECTION"` belongs to Oracle Backend with Firebase APIs, and `createClient()` throws if you pass one.

## What's on the client

| Member | Use it for |
| --- | --- |
| `client.from('table')` | Select, insert, update, upsert, delete, with filters like `.eq()`, `.in()`, `.order()`, `.range()`, `.textSearch()` |
| `client.rpc('fn', args)` | Call a database function |
| `client.auth` | Sign up; sign in with a password, OAuth, or an ID token (Google, Facebook, GitHub); sessions; `onAuthStateChange`. |
| `client.auth.mfa` | Enroll, challenge, and verify second factors |
| `client.storage.from('bucket')` | Upload, download, list, remove, signed URLs, resumable uploads |
| `client.appTrust` | Browser attestation (reCAPTCHA v3/Enterprise, Turnstile, hCaptcha) |
| `enableOffline(client, ...)` | Local cache and queued writes for chosen tables |

Queries, auth calls, and storage calls resolve to `{ data, error }`. Check `error` before you use `data`.

## Quick start

### Query and insert rows

```javascript
const { data: tasks, error } = await client
  .from('tasks')
  .select('id,title,done')
  .eq('done', false)
  .order('id');
if (error) throw error;

const { error: insertError } = await client.from('tasks').insert({ title: 'Write docs', done: false });
if (insertError) throw insertError;
```

### Sign in

```javascript
const { data, error } = await client.auth.signInWithPassword({ email, password });
if (error) throw error;

client.auth.onAuthStateChange((event, session) => console.log(event));
```

### Upload a file and get a signed URL

```javascript
const uploads = client.storage.from('uploads');

const { data: file, error: uploadError } = await uploads.upload('avatars/me.png', blob);
if (uploadError) throw uploadError;

const { data: signed, error: urlError } = await uploads.createSignedUrl(file.path, 60);
if (urlError) throw urlError;
```

### Work offline

List the tables to cache and their primary keys. Then read from the cache with `.fromCache()`.

```javascript
import { enableOffline, persistentLocalCache } from '@fusabase/fusabase-relational';

await enableOffline(client, persistentLocalCache({
  relations: { tasks: { primaryKey: ['id'] } }
}));

const { data, error } = await client.from('tasks').select().fromCache();
```

## Learn more

- [Oracle Backend with Supabase APIs documentation](https://docs.oracle.com/en/database/oracle/backend-with-supabase-apis/index.html)
- [Free LiveLabs workshop](https://livelabs.oracle.com/ords/r/dbpm/livelabs/view-workshop?wid=4584)
- Coding agents: [AGENTS.md](https://github.com/oracle/fusabase-js-sdk/blob/main/AGENTS.md)
