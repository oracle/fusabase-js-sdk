# Oracle Backend with Firebase APIs: JavaScript

> **This guide covers Oracle Backend with Firebase APIs only.** If your project uses tables and `createClient()`, you want the [Oracle Backend with Supabase APIs guide](https://github.com/oracle/fusabase-js-sdk/blob/main/packages/fusabase-relational/README.md) instead. Don't use both in one app; see [Don't mix the two](https://github.com/oracle/fusabase-js-sdk/blob/main/README.md#dont-mix-the-two).

Your data lives in collections of JSON documents in Oracle AI Database, and security rules control who can read and write it. The SDK talks to your own ORDS server.

## Install

```bash
npm install @fusabase/fusabase-collections
```

The drop-in sign-in UI is a separate package. Install it only when your
application needs it:

```bash
npm install @fusabase/ui
```

## Initialize

Copy your app's config from the Oracle Backend with Firebase APIs console and pass it to `initializeApp()` unchanged.

```javascript
import { initializeApp } from '@fusabase/fusabase-collections/app';

const app = initializeApp({
  ords_host: 'https://your-ords-host/ords/your-schema/',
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

`backend_type` is optional here and defaults to `"COLLECTION"`. A config with `backend_type: "RELATIONAL"` belongs to Oracle Backend with Supabase APIs, and `initializeApp()` throws if you pass one.

## Modules

| Import from | Use it for |
| --- | --- |
| `@fusabase/fusabase-collections/app` | App initialization and lifecycle |
| `@fusabase/fusabase-collections/auth` | Sign-in, user accounts, tokens, multi-factor auth |
| `@fusabase/fusabase-collections/oracledb` | Collections, documents, queries, listeners, transactions, vector search, offline |
| `@fusabase/fusabase-collections/storage` | File uploads, downloads, metadata, listing |
| `@fusabase/fusabase-collections/app-trust` | Browser attestation (reCAPTCHA v3/Enterprise, Turnstile, hCaptcha) |
| `@fusabase/ui` (separate installation) | Drop-in sign-in UI (`authUI.AuthUI`) |

## Quick start

### Sign in

```javascript
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword } from '@fusabase/fusabase-collections/auth';

const auth = getAuth(app);
onAuthStateChanged(auth, (user) => console.log(user ? user.uid : 'signed out'));

await signInWithEmailAndPassword(auth, email, password);
```

### Read and write documents

```javascript
import { addDoc, collection, getDocs, getOracledb, onSnapshot, query, where } from '@fusabase/fusabase-collections/oracledb';

const db = getOracledb(app);
const tasks = collection(db, 'tasks');

await addDoc(tasks, { title: 'Write docs', done: false });

const open = query(tasks, where('done', '==', false));
const snapshot = await getDocs(open);
snapshot.forEach((doc) => console.log(doc.id, doc.data()));

// Get live updates
const unsubscribe = onSnapshot(open, (snap) => console.log(snap.size, 'open tasks'));
```

### Upload a file

```javascript
import { getDownloadURL, getStorage, ref, uploadBytes } from '@fusabase/fusabase-collections/storage';

const storage = getStorage(app);
const photoRef = ref(storage, 'uploads/photo.png');

await uploadBytes(photoRef, file, { contentType: file.type });
const url = await getDownloadURL(photoRef);
```

## More features

Oracle Backend with Firebase APIs also includes:

- **Vector search.** Use `findNearest()` as a query constraint over dense or sparse embeddings stored on documents.
- **Duality views.** Use `dualityViewCollection()` and `dualityViewDoc()` to work with Oracle JSON-relational duality views as collections.
- **Bulk updates.** Use `updateDocs(db, 'tasks')` to build one update that applies to many documents.

See the [documentation](https://docs.oracle.com/en/database/oracle/backend-for-firebase/index.html) for details.

## Learn more

- [Oracle Backend with Firebase APIs documentation](https://docs.oracle.com/en/database/oracle/backend-for-firebase/index.html)
- [Free LiveLabs workshop](https://livelabs.oracle.com/ords/r/dbpm/livelabs/view-workshop?wid=4404): build the RecipeShare app end to end
- Coding agents: [AGENTS.md](https://github.com/oracle/fusabase-js-sdk/blob/main/AGENTS.md)
