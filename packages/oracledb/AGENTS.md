# Agent instructions for `@fusabase/oracledb`

Document data for Oracle Backend with Firebase APIs: collections, documents, queries, writes, transactions, listeners, and offline data. Most apps install `@fusabase/fusabase-collections` and import this API from `@fusabase/fusabase-collections/oracledb`.

This is NOT the Firebase JavaScript SDK. Many function names match Firebase, and some are different. Check the type files below before relying on what you know about Firebase.

- **Usage**: `node_modules/@fusabase/fusabase-collections/AGENTS.md` and its `README.md`
- **API reference**: [`dist/public/`](./dist/public/). For example, `getOracledb` is in `core.d.ts`, `getDoc` and `getDocs` in `get.d.ts`, `setDoc`, `addDoc`, `updateDoc` and `deleteDoc` in `write.d.ts`, `query` and `where` in `query.d.ts`, `onSnapshot` in `snapshot.d.ts`, and `enableOffline` in `offline.d.ts`. The snapshot and reference classes are in [`dist/document/`](./dist/document/) and [`dist/collection/`](./dist/collection/)
- **Migration notes**: `node_modules/@fusabase/fusabase-collections/migrations/`
