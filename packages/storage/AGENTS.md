# Agent instructions for `@fusabase/storage`

File storage for Oracle Backend with Firebase APIs. Most apps install `@fusabase/fusabase-collections` and import this API from `@fusabase/fusabase-collections/storage`.

This is NOT the Firebase JavaScript SDK. Many function names match Firebase, and some are different. Check the type files below before relying on what you know about Firebase.

- **Usage**: `node_modules/@fusabase/fusabase-collections/AGENTS.md` and its `README.md`
- **API reference**: `getStorage` in [`dist/storage.d.ts`](./dist/storage.d.ts), `ref` and `getDownloadURL` in [`dist/reference.d.ts`](./dist/reference.d.ts), and `uploadBytes` and `uploadBytesResumable` in [`dist/upload-task.d.ts`](./dist/upload-task.d.ts)
- **Migration notes**: `node_modules/@fusabase/fusabase-collections/migrations/`
