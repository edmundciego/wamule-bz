import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { cleanupEdgeHandler, createPublicIntakeFixture, installEdgeHandler } from "./helpers/public-intake-fixture.mjs";
import { FIXTURE_IDS } from "./helpers/public-intake-fixture.mjs";

function payload(overrides = {}) {
  return {
    name: "Synthetic Buyer", email: "buyer@example.test", phone: "+501 555 0100",
    interests: ["Available lots", "A specific lot"], specific_lot_ref: "plr2:project:initial:42",
    tenant: "example", project: "project", phase: "initial",
    client_reference_id: "123e4567-e89b-42d3-a456-426614174000", ...overrides,
  };
}

async function submit(s, data = payload()) {
  const body = Object.prototype.hasOwnProperty.call(data, "turnstile_token")
    ? data
    : { ...data, turnstile_token: "synthetic-valid-turnstile-token" };
  const hostname = typeof data.hostname === "string" && data.hostname.trim() ? data.hostname.trim() : "example.test";
  const origin = new URL(`https://${hostname}`).origin;
  s.challengeHostname = new URL(origin).hostname;
  const response = await s.handler(new Request("https://edge.invalid/submit-public-inquiry", {
    method: "POST", headers: { "content-type": "application/json", origin }, body: JSON.stringify(body),
  }));
  return { status: response.status, body: await response.json() };
}

function legacyApplicationPagePayload(overrides = {}) {
  return {
    name: "Legacy Inquiry Buyer", email: "legacy-buyer@example.test", phone: "+501 555 0181",
    interests: ["A specific lot"], specific_lot_id: 42,
    message: "Please send details about this lot.", page_url: "https://wamuledevelopment.com/apply",
    ...overrides,
  };
}

async function submitLegacy(s, data = legacyApplicationPagePayload()) {
  s.challengeHostname = "wamuledevelopment.com";
  const legacyFields = ["name", "email", "phone", "interests", "specific_lot_id", "message", "page_url"];
  const isLegacyShape = Object.keys(data).length === legacyFields.length
    && legacyFields.every((field) => Object.prototype.hasOwnProperty.call(data, field));
  const body = isLegacyShape || Object.prototype.hasOwnProperty.call(data, "turnstile_token")
    ? data
    : { ...data, turnstile_token: "synthetic-valid-turnstile-token" };
  const response = await s.handler(new Request("https://edge.invalid/submit-public-inquiry", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://wamuledevelopment.com" },
    body: JSON.stringify(body),
  }));
  return { status: response.status, body: await response.json() };
}

test("legacy ApplicationPage payload resolves configured scope, links a numeric lot and deduplicates retries", async (t) => {
  t.after(cleanupEdgeHandler);
  const s = createPublicIntakeFixture();
  await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");

  const first = await submitLegacy(s);
  const retry = await submitLegacy(s, legacyApplicationPagePayload({
    page_url: "https://wamuledevelopment.com/apply?retry=1",
  }));

  assert.equal(first.status, 200);
  assert.equal(first.body.leadCreated, true);
  assert.equal(retry.status, 200);
  assert.equal(retry.body.deduplicated, true);
  assert.equal(s.db.leads.length, 1);
  assert.equal(s.db.leads[0].tenant_id, FIXTURE_IDS.tenant);
  assert.equal(s.db.leads[0].project_id, FIXTURE_IDS.project);
  assert.equal(s.db.leads[0].phase_id, FIXTURE_IDS.phase);
  assert.equal(s.db.leads[0].parcel_id, 42);
  assert.equal(s.db.follow_up_tasks.length, 1);
  assert.equal(s.sends.length, 0);

  const rpcCalls = s.calls.filter((call) => call.name === "create_scoped_public_inquiry");
  assert.equal(rpcCalls.length, 2);
  assert.ok(rpcCalls.every((call) => call.args.p_tenant_id === FIXTURE_IDS.tenant));
  assert.ok(rpcCalls.every((call) => call.args.p_project_id === FIXTURE_IDS.project));
  assert.ok(rpcCalls.every((call) => call.args.p_phase_id === FIXTURE_IDS.phase));
  assert.ok(rpcCalls.every((call) => call.args.p_parcel_id === 42));
  assert.equal(rpcCalls[0].args.p_client_reference_id, rpcCalls[1].args.p_client_reference_id);

  assert.equal(s.logs.length, 2);
  const events = s.logs.map((line) => JSON.parse(line));
  assert.deepEqual(events.map((event) => event.event), ["legacy_public_inquiry_adapter", "legacy_public_inquiry_adapter"]);
  assert.deepEqual(events.map((event) => event.outcome.result), ["created", "deduplicated"]);
  assert.ok(events.every((event) => event.scope.tenantId === FIXTURE_IDS.tenant
    && event.scope.projectId === FIXTURE_IDS.project && event.scope.phaseId === FIXTURE_IDS.phase));
  assert.ok(events.every((event) => event.request.method === "POST"
    && event.request.path === "/submit-public-inquiry" && event.request.origin === "https://wamuledevelopment.com"));
  assert.ok(s.logs.every((line) => !/legacy-buyer@example\.test|Legacy Inquiry Buyer|555 0181|Please send details|page_url/i.test(line)));
});

test("legacy ApplicationPage general inquiries accept the historic null lot shape while applications are closed", async (t) => {
  t.after(cleanupEdgeHandler);
  const s = createPublicIntakeFixture({ companyOpen: false, projectOpen: false, unpublished: true });
  await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");

  const result = await submitLegacy(s, legacyApplicationPagePayload({
    interests: ["General project interest"], specific_lot_id: null,
  }));

  assert.equal(result.status, 200);
  assert.equal(s.db.leads.length, 1);
  assert.equal(s.db.leads[0].tenant_id, FIXTURE_IDS.tenant);
  assert.equal(s.db.leads[0].project_id, FIXTURE_IDS.project);
  assert.equal(s.db.leads[0].phase_id, FIXTURE_IDS.phase);
  assert.equal(s.db.leads[0].parcel_id, null);
  assert.equal(s.db.follow_up_tasks.length, 1);
  assert.equal(s.sends.length, 0);
});

test("legacy inquiries save out-of-scope, unpublished, and unavailable numeric lots unlinked", async (t) => {
  t.after(cleanupEdgeHandler);
  const cases = [
    { options: {}, lotId: 84 },
    { options: { unpublished: true }, lotId: 42 },
    { options: { lotStatus: "Sold" }, lotId: 42 },
  ];
  for (const { options, lotId } of cases) {
    const s = createPublicIntakeFixture(options);
    await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");

    const result = await submitLegacy(s, legacyApplicationPagePayload({ specific_lot_id: lotId }));

    assert.equal(result.status, 200);
    assert.equal(result.body.message, "We received your inquiry. Our team will follow up with available options.");
    assert.equal(s.calls.filter((call) => call.name === "create_scoped_public_inquiry").length, 1);
    assert.equal(s.db.leads.length, 1);
    assert.equal(s.db.leads[0].tenant_id, FIXTURE_IDS.tenant);
    assert.equal(s.db.leads[0].project_id, FIXTURE_IDS.project);
    assert.equal(s.db.leads[0].phase_id, FIXTURE_IDS.phase);
    assert.equal(s.db.leads[0].parcel_id, null);
    assert.equal(s.db.follow_up_tasks.length, 1);
    assert.match(s.db.leads[0].notes, new RegExp(`Unverified buyer-supplied lot reference: ${lotId} \\(unverified\\)\\.`));
    assert.equal(s.db.lead_activities[0].metadata.unverified_lot_reference, String(lotId));
    assert.doesNotMatch(JSON.stringify(result.body), /84|42|other-project|unverified|inventory|available lot/i);
    assert.equal(s.sends.length, 0);
    const event = JSON.parse(s.logs[0]);
    assert.equal(event.outcome.result, "created_unverified_lot");
    assert.equal(s.logs.length, 1);
    cleanupEdgeHandler();
  }
});

test("current inquiries save unpublished, unavailable, and foreign lot references without a lot link", async (t) => {
  t.after(cleanupEdgeHandler);
  const cases = [
    { options: { unpublished: true }, overrides: {} },
    { options: { lotStatus: "Sold" }, overrides: {} },
    { options: {}, overrides: { hostname: "example.test", specific_lot_ref: "plr2:other-project:other-initial:84" } },
  ];
  for (const { options, overrides } of cases) {
    const s = createPublicIntakeFixture(options);
    await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");

    const result = await submit(s, payload(overrides));

    assert.equal(result.status, 200);
    assert.equal(result.body.message, "We received your inquiry. Our team will follow up with available options.");
    assert.equal(s.db.leads.length, 1);
    assert.equal(s.db.leads[0].tenant_id, FIXTURE_IDS.tenant);
    assert.equal(s.db.leads[0].project_id, FIXTURE_IDS.project);
    assert.equal(s.db.leads[0].phase_id, FIXTURE_IDS.phase);
    assert.equal(s.db.leads[0].parcel_id, null);
    assert.equal(s.db.follow_up_tasks.length, 1);
    assert.match(s.db.lead_activities[0].description, /Unverified buyer-supplied lot reference:/);
    assert.equal(s.db.lead_activities[0].metadata.unverified_lot_reference !== null, true);
    assert.doesNotMatch(JSON.stringify(result.body), /other-project|84|Sold|unpublished|unverified/i);
    assert.equal(s.sends.length, 0);
    cleanupEdgeHandler();
  }
});

test("fallback notes sanitize buyer-supplied references and do not expose them in the response", async (t) => {
  t.after(cleanupEdgeHandler);
  const s = createPublicIntakeFixture({ unpublished: true });
  await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");

  const result = await submit(s, payload({ specific_lot_ref: "plr2:project:initial:<script>alert(1)</script>" }));

  assert.equal(result.status, 200);
  assert.equal(result.body.message, "We received your inquiry. Our team will follow up with available options.");
  assert.equal(s.db.leads.length, 1);
  assert.equal(s.db.leads[0].parcel_id, null);
  assert.match(s.db.leads[0].notes, /Unverified buyer-supplied lot reference:/);
  assert.doesNotMatch(s.db.leads[0].notes, /<script>|<|>/i);
  assert.doesNotMatch(JSON.stringify(result.body), /script|plr2|unverified/i);
});

test("availability changes across retries keep one lead and one follow-up with stable scope", async (t) => {
  t.after(cleanupEdgeHandler);
  for (const firstStatus of ["Sold", "Available"]) {
    const s = createPublicIntakeFixture({ lotStatus: firstStatus });
    await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");

    const first = await submit(s, payload());
    s.db.parcels.find((row) => row.id === 42).status = firstStatus === "Available" ? "Sold" : "Available";
    const retry = await submit(s, payload());

    assert.equal(first.status, 200);
    assert.equal(retry.status, 200);
    assert.equal(retry.body.deduplicated, true);
    assert.equal(s.db.leads.length, 1);
    assert.equal(s.db.follow_up_tasks.length, 1);
    assert.equal(s.inquiries.size, 1);
    assert.equal(s.db.leads[0].parcel_id, firstStatus === "Available" ? 42 : null);
    assert.equal(retry.body.message, "We received your inquiry. Our team will follow up with available options.");
  }
});

test("a lot becoming unavailable during the atomic write is saved unlinked with an internal note", async (t) => {
  t.after(cleanupEdgeHandler);
  const s = createPublicIntakeFixture({ beforeInquiryPersist(_args, db) {
    db.parcels.find((row) => row.id === 42).status = "Sold";
  } });
  await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");

  const result = await submit(s, payload());

  assert.equal(result.status, 200);
  assert.equal(result.body.message, "We received your inquiry. Our team will follow up with available options.");
  assert.equal(s.db.leads.length, 1);
  assert.equal(s.db.leads[0].parcel_id, null);
  assert.match(s.db.leads[0].notes, /Unverified buyer-supplied lot reference: plr2:project:initial:42 \(unverified\)\./);
  assert.equal(s.db.follow_up_tasks.length, 1);
});

test("a lot entering review during the atomic write is saved unlinked", async (t) => {
  t.after(cleanupEdgeHandler);
  const s = createPublicIntakeFixture({ beforeInquiryPersist(_args, db) {
    db.parcels.find((row) => row.id === 42).needs_review = true;
  } });
  await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");

  const result = await submit(s, payload());

  assert.equal(result.status, 200);
  assert.equal(result.body.message, "We received your inquiry. Our team will follow up with available options.");
  assert.equal(s.db.leads.length, 1);
  assert.equal(s.db.leads[0].parcel_id, null);
  assert.match(s.db.leads[0].notes, /Unverified buyer-supplied lot reference: plr2:project:initial:42 \(unverified\)\./);
  assert.equal(s.db.follow_up_tasks.length, 1);
});

test("a supplied verified hostname is rechecked at the write boundary", async (t) => {
  t.after(cleanupEdgeHandler);
  const s = createPublicIntakeFixture({ beforeInquiryPersist(_args, _db, hostBindings) {
    hostBindings["example.test"] = {
      tenant_slug: "other", project_slug: "other-project", phase_slug: "other-initial",
    };
  } });
  await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");

  const result = await submit(s, payload({ hostname: "EXAMPLE.TEST." }));

  assert.equal(result.status, 503);
  assert.equal(s.calls.filter((call) => call.name === "create_scoped_public_inquiry").length, 1);
  assert.equal(s.calls.find((call) => call.name === "create_scoped_public_inquiry").args.p_hostname, "example.test");
  assert.equal(s.db.leads.length, 0);
  assert.equal(s.db.follow_up_tasks.length, 0);
});

test("partially scoped legacy-shaped requests use the strict resolver and are never adapted", async (t) => {
  t.after(cleanupEdgeHandler);
  const s = createPublicIntakeFixture();
  await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");

  const result = await submitLegacy(s, legacyApplicationPagePayload({ tenant: "example" }));

  assert.equal(result.status, 400);
  assert.ok(s.queries.includes("organizations"));
  assert.ok(s.queries.includes("projects"));
  assert.ok(s.queries.includes("development_phases"));
  assert.equal(s.calls.filter((call) => call.name === "create_scoped_public_inquiry").length, 0);
  assert.equal(s.db.leads.length, 0);
  assert.equal(s.logs.length, 0);
});

test("conflicting explicit scope aliases pass through resolution and are rejected without writes", async (t) => {
  t.after(cleanupEdgeHandler);
  for (const overrides of [
    { tenant_id: FIXTURE_IDS.otherTenant },
    { hostname: "example.test", host: "other.test" },
    { address: "other.test" },
  ]) {
    const s = createPublicIntakeFixture();
    await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");

    const result = await submit(s, payload(overrides));

    assert.equal(result.status, 400, JSON.stringify(overrides));
    assert.ok(s.queries.includes("organizations"), JSON.stringify(overrides));
    assert.equal(s.calls.filter((call) => call.name === "create_scoped_public_inquiry").length, 0);
    assert.equal(s.db.leads.length, 0);
    assert.equal(s.db.follow_up_tasks.length, 0);
    cleanupEdgeHandler();
  }
});

test("legacy inquiry fails closed and logs when default deployment scope is missing or inactive", async (t) => {
  t.after(cleanupEdgeHandler);
  for (const [envPatch, expectedOutcome] of [
    [{ WAMULE_LEGACY_INQUIRY_PHASE_SLUG: undefined }, "configuration_missing"],
    [{ WAMULE_LEGACY_INQUIRY_PHASE_SLUG: "inactive" }, "configured_scope_invalid"],
  ]) {
    const s = createPublicIntakeFixture();
    Object.assign(s.env, envPatch);
    await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");
    const result = await submitLegacy(s);
    assert.equal(result.status, 503);
    assert.equal(s.db.leads.length, 0);
    assert.equal(s.sends.length, 0);
    assert.equal(s.logs.length, 1);
    assert.equal(JSON.parse(s.logs[0]).outcome.result, expectedOutcome);
    cleanupEdgeHandler();
  }
});

test("path and verified custom-domain inquiries save with confirmation suppressed", async (t) => {
  t.after(cleanupEdgeHandler);
  const s = createPublicIntakeFixture(); await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");
  const path = await submit(s);
  const customDomainRetry = await submit(s, payload({ hostname: "other.example.test" }));
  assert.equal(path.status, 200); assert.equal(path.body.leadCreated, true);
  assert.equal(customDomainRetry.status, 200); assert.equal(customDomainRetry.body.deduplicated, true);
  assert.equal(s.db.leads.length, 1); assert.equal(s.db.follow_up_tasks.length, 1);
  assert.equal(s.inquiries.size, 1); assert.equal(s.sends.length, 0);
  assert.equal(customDomainRetry.body.emailSuppressed, true);
  assert.equal(s.calls.find((call) => call.name === "create_scoped_public_inquiry").args.p_tenant_id, FIXTURE_IDS.tenant);
  assert.equal(s.calls.find((call) => call.name === "create_scoped_public_inquiry").args.p_phase_id, FIXTURE_IDS.phase);
});

test("only demo_plot outlines can resolve to a public inquiry", async (t) => {
  t.after(cleanupEdgeHandler);
  const commonArea = createPublicIntakeFixture();
  await installEdgeHandler(commonArea, "../../supabase/functions/submit-public-inquiry/index.ts");
  const rejected = await submit(commonArea, payload({
    specific_lot_ref: undefined,
    specific_map_feature_ref: FIXTURE_IDS.commonAreaFeature,
    interests: ["Map outline question"],
  }));

  assert.equal(rejected.status, 400);
  assert.match(rejected.body.error, /not available for plot inquiries/i);
  assert.equal(commonArea.calls.filter((call) => call.name === "create_scoped_public_inquiry").length, 0);
  assert.equal(commonArea.db.leads.length, 0);
  assert.equal(commonArea.writes.length, 0);
  const amenity = await submit(commonArea, payload({
    specific_lot_ref: undefined,
    specific_map_feature_ref: FIXTURE_IDS.amenityFeature,
    interests: ["Map outline question"],
  }));
  assert.equal(amenity.status, 400);
  assert.match(amenity.body.error, /not available for plot inquiries/i);
  assert.equal(commonArea.db.leads.length, 0);
  cleanupEdgeHandler();

  const plot = createPublicIntakeFixture();
  await installEdgeHandler(plot, "../../supabase/functions/submit-public-inquiry/index.ts");
  const accepted = await submit(plot, payload({
    specific_lot_ref: undefined,
    specific_map_feature_ref: FIXTURE_IDS.feature,
    interests: ["A specific lot"],
  }));
  assert.equal(accepted.status, 200);
  assert.equal(plot.calls.find((call) => call.name === "create_scoped_public_inquiry").args.p_map_feature_id, FIXTURE_IDS.feature);
  assert.equal(plot.db.leads.length, 1);
});

test("v27 verifies Turnstile before touching inquiry data", async (t) => {
  t.after(cleanupEdgeHandler);

  const missingToken = createPublicIntakeFixture();
  await installEdgeHandler(missingToken, "../../supabase/functions/submit-public-inquiry/index.ts");
  const tokenResult = await submit(missingToken, payload({ turnstile_token: "" }));
  assert.equal(tokenResult.status, 403);
  assert.equal(missingToken.challengeVerifications.length, 0);
  assert.equal(missingToken.queries.length, 0);
  assert.equal(missingToken.calls.length, 0);
  cleanupEdgeHandler();

  const wrongChallenge = createPublicIntakeFixture({
    challengeResponse: { success: true, hostname: "attacker.test", action: "public_inquiry" },
  });
  await installEdgeHandler(wrongChallenge, "../../supabase/functions/submit-public-inquiry/index.ts");
  const hostResult = await submit(wrongChallenge);
  assert.equal(hostResult.status, 403);
  assert.equal(wrongChallenge.challengeVerifications.length, 1);
  assert.equal(wrongChallenge.queries.length, 0);
  assert.equal(wrongChallenge.calls.length, 0);
  cleanupEdgeHandler();

  const unavailable = createPublicIntakeFixture();
  delete unavailable.env.TURNSTILE_SECRET_KEY;
  await installEdgeHandler(unavailable, "../../supabase/functions/submit-public-inquiry/index.ts");
  const unavailableResult = await submit(unavailable);
  assert.equal(unavailableResult.status, 503);
  assert.equal(unavailable.challengeVerifications.length, 0);
  assert.equal(unavailable.queries.length, 0);
  assert.equal(unavailable.calls.length, 0);
});

test("a public lot locator cannot resolve inventory attached only to an amenity", async (t) => {
  t.after(cleanupEdgeHandler);
  const s = createPublicIntakeFixture({ nonPlotLinkedLot: true });
  await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");

  const result = await submit(s, payload({
    specific_lot_ref: "plr2:project:initial:44",
    interests: ["A specific lot"],
  }));

  assert.equal(result.status, 200);
  assert.equal(s.calls.find((call) => call.name === "create_scoped_public_inquiry").args.p_parcel_id, null);
  assert.equal(s.db.leads.length, 1);
  assert.equal(s.db.leads[0].parcel_id, null);
  assert.match(s.db.leads[0].notes, /Unverified buyer-supplied lot reference: plr2:project:initial:44/);
  assert.equal(s.db.follow_up_tasks.length, 1);
});

test("v27 confirmation quota and recipient-scoped staging test-send guards are preserved", async (t) => {
  t.after(cleanupEdgeHandler);
  const recipientHash = createHash("sha256").update("buyer@example.test").digest("hex");
  const stagingFixture = (options = {}) => {
    const s = createPublicIntakeFixture(options);
    s.env.SUPABASE_URL = "https://kvocwmrcuhiaezlcgzjf.supabase.co";
    s.env.RESEND_API_KEY = "synthetic-local-fixture-key";
    s.env.EMAIL_FROM_ADDRESS = "test@staging.invalid";
    s.env.STAGING_PUBLIC_INQUIRY_TEST_RECIPIENT_HASH = recipientHash;
    s.env.STAGING_PUBLIC_INQUIRY_RECIPIENT_HASHES = recipientHash;
    return s;
  };

  const approved = stagingFixture();
  approved.env.STAGING_PUBLIC_INQUIRY_TEST_SEND_ENABLED = "true";
  await installEdgeHandler(approved, "../../supabase/functions/submit-public-inquiry/index.ts");
  const sent = await submit(approved, payload({
    specific_lot_ref: undefined,
    interests: ["General project interest"],
  }));
  assert.equal(sent.status, 200);
  assert.equal(sent.body.emailSent, true);
  assert.equal(approved.sends.length, 1);
  assert.deepEqual(approved.events.filter((event) => event === "reserve_inquiry_confirmation_quota").length, 1);
  assert.ok(approved.events.indexOf("reserve_inquiry_confirmation_quota") < approved.events.indexOf("resend-email"));
  assert.equal(approved.calls.find((call) => call.name === "reserve_inquiry_confirmation_quota").args.p_project_id, FIXTURE_IDS.project);
  cleanupEdgeHandler();

  const disabled = stagingFixture();
  disabled.env.STAGING_PUBLIC_INQUIRY_TEST_SEND_ENABLED = "false";
  await installEdgeHandler(disabled, "../../supabase/functions/submit-public-inquiry/index.ts");
  const suppressed = await submit(disabled, payload({ specific_lot_ref: undefined, interests: ["General project interest"] }));
  assert.equal(suppressed.status, 200);
  assert.equal(suppressed.body.emailSuppressed, true);
  assert.equal(disabled.sends.length, 0);
  assert.equal(disabled.calls.some((call) => call.name === "reserve_inquiry_confirmation_quota"), false);
  cleanupEdgeHandler();

  const quotaDenied = stagingFixture({ quotaReserved: false });
  quotaDenied.env.SUPPRESS_OUTBOUND_EMAILS = "false";
  await installEdgeHandler(quotaDenied, "../../supabase/functions/submit-public-inquiry/index.ts");
  const quotaResult = await submit(quotaDenied, payload({ specific_lot_ref: undefined, interests: ["General project interest"] }));
  assert.equal(quotaResult.status, 200);
  assert.equal(quotaResult.body.emailSuppressed, true);
  assert.equal(quotaDenied.calls.some((call) => call.name === "reserve_inquiry_confirmation_quota"), true);
  assert.equal(quotaDenied.sends.length, 0);
});

test("mixed selectors, conflicting hosts, inactive phases, unpublished scopes, and foreign outlines write nothing", async (t) => {
  t.after(cleanupEdgeHandler);
  const cases = [
    { options: {}, body: payload({ tenant: "other", hostname: "example.test" }) },
    { options: {}, body: payload({ phase: "second", hostname: "example.test" }) },
    { options: {}, body: payload({ phase: "inactive" }) },
    { options: { unpublished: true }, body: payload({ specific_lot_ref: undefined, specific_map_feature_ref: FIXTURE_IDS.feature }) },
    { options: {}, body: payload({ specific_lot_ref: undefined, specific_map_feature_ref: FIXTURE_IDS.otherFeature }) },
    { options: { inactiveOutline: true }, body: payload({ specific_lot_ref: undefined, specific_map_feature_ref: FIXTURE_IDS.feature }) },
  ];
  for (const { options, body } of cases) {
    const s = createPublicIntakeFixture(options); await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");
    const result = await submit(s, body);
    assert.ok(result.status >= 400, JSON.stringify({ body, result }));
    assert.equal(s.inquiries.size, 0); assert.equal(s.db.leads.length, 0);
    assert.equal(s.db.follow_up_tasks.length, 0); assert.equal(s.sends.length, 0);
    cleanupEdgeHandler();
  }
});

test("inquiry retries fingerprint semantic content but ignore hostname and page URL", async (t) => {
  t.after(cleanupEdgeHandler);
  const s = createPublicIntakeFixture(); await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");
  const first = await submit(s, payload({ message: "Please send details", hostname: "example.test", page_url: "https://example.test/one" }));
  const retry = await submit(s, payload({ message: "Please send details", hostname: "other.example.test", page_url: "https://example.test/two" }));
  const changed = await submit(s, payload({ message: "Please send different details", hostname: "example.test" }));
  assert.equal(first.status, 200); assert.equal(retry.status, 200); assert.equal(retry.body.deduplicated, true);
  assert.equal(changed.status, 409); assert.equal(s.inquiries.size, 1);
  assert.equal(s.db.leads.length, 1); assert.equal(s.db.follow_up_tasks.length, 1); assert.equal(s.sends.length, 0);
});

test("concurrent identical inquiry retries create one lead and one follow-up", async (t) => {
  t.after(cleanupEdgeHandler);
  const s = createPublicIntakeFixture(); await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");
  const [first, second] = await Promise.all([submit(s), submit(s)]);
  assert.equal(first.status, 200); assert.equal(second.status, 200);
  assert.equal(s.db.leads.length, 1); assert.equal(s.db.follow_up_tasks.length, 1);
  assert.equal(s.db.lead_activities.filter((activity) => activity.activity_type === "note").length, 1);
  assert.equal(s.sends.length, 0);
});

test("general inquiries remain available when application settings are closed", async (t) => {
  t.after(cleanupEdgeHandler);
  const s = createPublicIntakeFixture({ companyOpen: false, projectOpen: false });
  await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");
  const result = await submit(s, payload({ specific_lot_ref: undefined, interests: ["General project interest"] }));
  assert.equal(result.status, 200); assert.equal(s.db.leads.length, 1); assert.equal(s.sends.length, 0);
});

test("general inquiries do not require a published map", async (t) => {
  t.after(cleanupEdgeHandler);
  const s = createPublicIntakeFixture({ unpublished: true });
  await installEdgeHandler(s, "../../supabase/functions/submit-public-inquiry/index.ts");
  const result = await submit(s, payload({ specific_lot_ref: undefined, interests: ["General project interest"] }));
  assert.equal(result.status, 200); assert.equal(s.db.leads.length, 1);
  assert.equal(s.db.follow_up_tasks.length, 1); assert.equal(s.sends.length, 0);
});
