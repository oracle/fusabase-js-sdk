# Agent instructions for `@fusabase/ui`

The drop-in sign-in UI for Oracle Backend with Firebase APIs. Install it alongside `@fusabase/fusabase-collections` only when the app needs a prebuilt sign-in screen. It runs in the browser and needs a bundler, because it imports `.svg` and `.png` files.

- **Usage**: [`README.md`](./README.md)
- **API reference**: `authUI` in [`dist/index.d.ts`](./dist/index.d.ts). It's typed `any`, so its options are listed in the README
- **Migration notes**: `node_modules/@fusabase/fusabase-collections/migrations/`. This UI used to be the `fusabase/ui` import.
