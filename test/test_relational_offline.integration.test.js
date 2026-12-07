// Copyright (c) 2015, 2026, Oracle and/or its affiliates.
//
// Run after test/sql/relational_projection_setup.sql:
// FUSABASE_RELATIONAL_OFFLINE_INTEGRATION=1 \
// FUSABASE_OFFLINE_TEST_ORDS_HOST=http://host:port/ords/BAAS_USER/ \
// node ./node_modules/mocha/bin/mocha.js test/test_relational_offline.integration.test.js

import { expect } from "chai";
import {
  clearIndexedDbPersistence,
  createClient,
  disableNetwork,
  enableMemoryPersistence,
  enableNetwork,
  enableOffline,
  isOfflineEnabled,
  shutdownOffline,
  waitForPendingWrites,
} from "fusabase/fusabase-relational";

const enabled = process.env.FUSABASE_RELATIONAL_OFFLINE_INTEGRATION === "1";
const describeIntegration = enabled ? describe : describe.skip;
const ordsHost = process.env.FUSABASE_OFFLINE_TEST_ORDS_HOST ?? process.env.FUSABASE_TEST_ORDS_HOST;

if (enabled && !ordsHost) {
  throw new Error("Set FUSABASE_OFFLINE_TEST_ORDS_HOST or FUSABASE_TEST_ORDS_HOST for offline integration tests");
}

const config = {
  schema: "baas_user",
  app_name: "app2",
  app_type: "WEB",
  app_id: "618F4897E27EBEF2E0630C6846649C2D",
  objs_type: "base",
  backend_type: "RELATIONAL",
  project_id: "618F4669B65BB7E4E0630C684664FC67",
  storage_bucket: "sfsef",
  auth_type: "base",
  auth_id: "618F4669B65FB7E4E0630C684664FC67",
};

const uniqueId = Number(`8${Date.now().toString().slice(-12)}`);

function column(row, name) {
  return row[name] ?? row[name.toUpperCase()];
}

describeIntegration("Relational offline integration", function () {
  this.timeout(60_000);

  let client;
  let app;
  let createdUuid;

  beforeEach(function () {
    client = createClient(ordsHost, config);
    app = client.app;
    createdUuid = undefined;
  });

  afterEach(async function () {
    try {
      await shutdownOffline(client);
      if (createdUuid !== undefined) {
        const removed = await client.from("users_1").delete().eq("uuid", createdUuid);
        expect(removed.error, `cleanup users_1.${createdUuid}: ${removed.error?.message ?? "unknown error"}`).to.equal(null);
      }
    } finally {
      // The relational package owns an embedded app runtime, so dispose it
      // through that runtime rather than the separately exported app package.
      if (app) await app.delete();
    }
  });

  it("falls back to memory persistence after IndexedDB is unavailable", async function () {
    const originalIndexedDb = globalThis.indexedDB;
    try {
      // Reproduces Node.js, SSR, and blocked private-browsing storage.
      delete globalThis.indexedDB;
      let persistenceError;
      try {
        await enableOffline(client, { relations: { users_1: { primaryKey: ["UUID"] } } });
      } catch (error) {
        persistenceError = error;
      }
      expect(persistenceError).to.have.property("code", "unimplemented");
      expect(isOfflineEnabled(client)).to.equal(false);

      await enableMemoryPersistence(client, { relations: { users_1: { primaryKey: ["UUID"] } } });
      const selected = await client.from("users_1").select("uuid,name,age").eq("uuid", 1);
      expect(selected.error, selected.error?.message).to.equal(null);
      expect(selected.offline).to.deep.include({ fromCache: false, hasPendingWrites: false });
      expect(column(selected.data[0], "uuid")).to.equal(1);
    } finally {
      if (originalIndexedDb === undefined) delete globalThis.indexedDB;
      else globalThis.indexedDB = originalIndexedDb;
    }
  });

  it("rejects an unfiltered offline update without changing cached rows", async function () {
    await enableMemoryPersistence(client, { relations: { users_1: { primaryKey: ["UUID"] } } });
    const initial = await client.from("users_1").select("uuid,name,age").in("uuid", [1, 2]).order("uuid");
    expect(initial.error, initial.error?.message).to.equal(null);
     await disableNetwork(client);

    const update = await client.from("users_1").update({ age: 999 });
    expect(update).to.include({ data: null, count: null, status: 400, statusText: "Bad Request" });
    expect(update.error).to.include({ code: "missing-filter", status: 400 });

    const cached = await client.from("users_1").select("uuid,name,age").in("uuid", [1, 2]).order("uuid").fromCache({ requireComplete: true });
    expect(cached.error, cached.error?.message).to.equal(null);
    expect(cached.data.map(row => column(row, "age"))).to.deep.equal(initial.data.map(row => column(row, "age")));
    expect(cached.offline).to.deep.equal({ fromCache: true, hasPendingWrites: false });
  });

  it("continues replay after a rejected write and reports it through waitForPendingWrites", async function () {
    await enableMemoryPersistence(client, { relations: { users_1: { primaryKey: ["UUID"] } } });
    await clearIndexedDbPersistence(client);
    await disableNetwork(client);

    // UUID 1 exists in relational_projection_setup.sql; the second UUID is new.
    await client.from("users_1").insert({ uuid: 1, name: "offline-duplicate", age: 30 });
    createdUuid = uniqueId;
    await client.from("users_1").insert({ uuid: createdUuid, name: `offline-replay-${uniqueId}`, age: 30 });

    await enableNetwork(client);
    let replayError;
    try {
      await waitForPendingWrites(client);
    } catch (error) {
      replayError = error;
    }
    expect(replayError, "the duplicate write must be reported").to.exist;
    expect(replayError.status).to.be.at.least(400);

    const laterWrite = await client.from("users_1").select("uuid").eq("uuid", createdUuid).single();
    expect(laterWrite.error, laterWrite.error?.message).to.equal(null);
    expect(column(laterWrite.data, "uuid")).to.equal(createdUuid);
  });

  it("throws an online server rejection instead of queueing it with throwOnError", async function () {
    await enableMemoryPersistence(client, { relations: { users_1: { primaryKey: ["UUID"] } } });
    let insertError;
    try {
      await client.from("users_1").insert({ uuid: 1, name: "online-duplicate", age: 30 }).throwOnError();
    } catch (error) {
      insertError = error;
    }
    expect(insertError, "duplicate insert must throw immediately").to.exist;
    expect(insertError.status).to.be.at.least(400);
    await waitForPendingWrites(client);
  });
});
