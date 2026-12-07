// Copyright (c) 2015, 2026, Oracle and/or its affiliates.
//
// Run after test/sql/relational_projection_setup.sql:
// FUSABASE_RELATIONAL_COUNT_INTEGRATION=1 \
// node ./node_modules/mocha/bin/mocha.js --require test/request-logger.cjs \
//   test/test_relational_count.integration.test.js

import { expect } from "chai";
import { createClient } from "fusabase/fusabase-relational";

// This is the app2 relational application that owns the objects created by
// relational_projection_setup.sql.  The host can be overridden for another
// environment without changing the fixture configuration.
const ordsHost = process.env.FUSABASE_COUNT_TEST_ORDS_HOST
  ?? "http://phoenix313956.dev3sub2phx.databasede3phx.oraclevcn.com:8085/ords/BAAS_USER/";
const enabled = process.env.FUSABASE_RELATIONAL_COUNT_INTEGRATION === "1";
const describeIntegration = enabled ? describe : describe.skip;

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

function column(row, name) {
  return row[name] ?? row[name.toUpperCase()];
}

function embeddedCount(row, relation) {
  const value = row[relation] ?? row[relation.toUpperCase()];
  expect(value, `${relation}(count) must return an aggregate row, not related rows`).to.be.an("array").with.length(1);
  expect(Object.keys(value[0])).to.deep.equal(["count"]);
  return column(value[0], "count");
}

describeIntegration("Relational count integration", function () {
  this.timeout(60_000);

  let client;
  let app;
  let testUuid;

  beforeEach(function () {
    client = createClient(ordsHost, config);
    app = client.app;
    testUuid = Number(`8${Date.now().toString().slice(-12)}`);
  });

  afterEach(async function () {
    try {
      const removed = await client.from("users_1").delete().eq("uuid", testUuid);
      expect(removed.error, `cleanup users_1.${testUuid}: ${removed.error?.message ?? "unknown error"}`).to.equal(null);
    } finally {
      if (app) await app.delete();
    }
  });

  it("returns an exact select count independent of a page limit", async function () {
    const response = await client.from("users_1").select("uuid,name", { count: "exact" }).limit(1);

    expect(response.error, response.error?.message).to.equal(null);
    expect(response.data).to.have.length(1);
    // The SQL fixture inserts four users. The limit affects data, not count.
    expect(response.count).to.equal(4);
  });

  it("returns only the exact count when head is true", async function () {
    const response = await client
      .from("users_1")
      .select("uuid,name", { count: "exact", head: true })
      .limit(1);

    expect(response).to.include({ data: null, error: null, count: 4, status: 200 });
  });

  it("returns exact counts from insert, update, upsert, and delete responses", async function () {
    const name = `count-test-${testUuid}`;
    const inserted = await client
      .from("users_1")
      .insert({ uuid: testUuid, name, age: 20 }, { count: "exact" });
    expect(inserted.error, inserted.error?.message).to.equal(null);
    expect(inserted.count).to.equal(1);

    const updated = await client
      .from("users_1")
      .update({ age: 21 }, { count: "exact" })
      .eq("uuid", testUuid);
    expect(updated.error, updated.error?.message).to.equal(null);
    expect(updated.count).to.equal(1);

    const upserted = await client
      .from("users_1")
      .upsert({ uuid: testUuid, name, age: 22 }, { count: "exact", onConflict: "uuid" });
    expect(upserted.error, upserted.error?.message).to.equal(null);
    expect(upserted.count).to.equal(1);

    const deleted = await client
      .from("users_1")
      .delete({ count: "exact" })
      .eq("uuid", testUuid);
    expect(deleted.error, deleted.error?.message).to.equal(null);
    expect(deleted.count).to.equal(1);
  });

  it("rejects planned and estimated counts", async function () {
    const planned = await client.from("users_1").select("uuid", { count: "planned" });
    expect(planned).to.include({ data: null, count: null, status: 400, statusText: "Bad Request" });
    expect(planned.error).to.include({ code: "unsupported-count-preference" });

    const estimated = await client.from("users_1").select("uuid", { count: "estimated" });
    expect(estimated).to.include({ data: null, count: null, status: 400, statusText: "Bad Request" });
    expect(estimated.error).to.include({ code: "unsupported-count-preference" });
  });

  it("returns an embedded item count for every order", async function () {
    // Equivalent to Supabase's:
    // supabase.from("orchestral_sections").select("*, instruments(count)")
    // The fixture relation is orders -> items.
    const response = await client.from("orders").select("*,items(count)");

    expect(response.error, response.error?.message).to.equal(null);
    const countsByOrderId = response.data.map((row) => ({
      id: column(row, "id"),
      itemCount: embeddedCount(row, "items"),
    })).sort((left, right) => left.id - right.id);
    expect(countsByOrderId).to.deep.equal([
      { id: 1, itemCount: 2 },
      { id: 2, itemCount: 1 },
    ]);
  });
});
