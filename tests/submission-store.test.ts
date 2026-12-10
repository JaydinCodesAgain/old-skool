import test from "node:test";
import assert from "node:assert/strict";
import { createSubmissionStore, rateLimitBucket, type SubmissionStore } from "../src/lib/submissions/store.ts";
import { processSubmission } from "../src/lib/submissions/process.ts";

const payload = { type: "contact", message: "Synthetic test only" };
const key = "00000000-0000-4000-8000-000000000001";
const ref = "OS-TEST";
function mockStore(): SubmissionStore & { events: string[] } {
  const events: string[] = [];
  return {
    events,
    async takeRateLimit() { return true; },
    async accept() { events.push("stored"); return { reference_id: ref, created: true }; },
    async updateNotification(_id, status) { events.push(status); },
  };
}

test("persists before notification, records provider acceptance", async () => {
  const store = mockStore();
  const result = await processSubmission({ store, requestId: key, referenceId: ref, payload,
    async notify() { assert.deepEqual(store.events, ["stored"]); store.events.push("notified"); return { status: "accepted", channel: "email" }; },
  });
  assert.deepEqual(store.events, ["stored", "notified", "accepted"]);
  assert.deepEqual(result, { referenceId: ref, duplicate: false, notification: "accepted" });
});

test("provider outage does not lose stored enquiry", async () => {
  const store = mockStore();
  const result = await processSubmission({ store, requestId: key, referenceId: ref, payload,
    async notify() { throw new Error("provider timeout"); },
  });
  assert.equal(result?.referenceId, ref);
  assert.deepEqual(store.events, ["stored", "failed"]);
});

test("no provider leaves stored enquiry available for staff review", async () => {
  const store = mockStore();
  const result = await processSubmission({ store, requestId: key, referenceId: ref, payload,
    async notify() { return { status: "unconfigured" }; },
  });
  assert.equal(result?.notification, "unconfigured");
  assert.deepEqual(store.events, ["stored", "unconfigured"]);
});

test("database outage prevents notification and acknowledgement", async () => {
  const store = mockStore();
  store.accept = async () => { throw new Error("database outage"); };
  await assert.rejects(processSubmission({ store, requestId: key, referenceId: ref, payload,
    async notify() { assert.fail("notification must not run"); },
  }), /database outage/);
});

test("duplicate retries return original reference without sending another notification", async () => {
  const store = mockStore();
  store.accept = async () => ({ reference_id: "OS-ORIGINAL", created: false });
  const result = await processSubmission({ store, requestId: key, referenceId: ref, payload,
    async notify() { assert.fail("duplicate must not notify"); },
  });
  assert.equal(result?.referenceId, "OS-ORIGINAL");
  assert.equal(result?.duplicate, true);
});

test("request ID conflict rejects changed payload", async () => {
  const store = mockStore();
  store.accept = async () => null;
  assert.equal(await processSubmission({ store, requestId: key, referenceId: ref, payload,
    async notify() { assert.fail("conflict must not notify"); },
  }), null);
});

test("failed status update still returns saved reference and flags staff review", async () => {
  const store = mockStore();
  store.updateNotification = async () => { throw new Error("status write failed"); };
  const alerts: string[] = [];
  const result = await processSubmission({ store, requestId: key, referenceId: ref, payload,
    async notify() { return { status: "accepted", channel: "email" }; },
    onNotificationProblem: (id) => alerts.push(id),
  });
  assert.equal(result?.referenceId, ref);
  assert.deepEqual(alerts, [ref]);
});

test("rate limit key uses only trusted platform IP and HMAC", () => {
  const secret = "x".repeat(32);
  const a = new Headers({ "x-vercel-forwarded-for": "192.0.2.10", "x-forwarded-for": "198.51.100.1" });
  const b = new Headers({ "x-vercel-forwarded-for": "192.0.2.10", "x-forwarded-for": "198.51.100.2" });
  assert.equal(rateLimitBucket(a, secret, true), rateLimitBucket(b, secret, true));
  assert.match(rateLimitBucket(a, secret, true), /^[a-f0-9]{64}$/);
  assert.equal(rateLimitBucket(a, secret, false), rateLimitBucket(new Headers(), secret, false));
  assert.notEqual(rateLimitBucket(a, secret, true), rateLimitBucket(a, secret, false));
  assert.throws(() => rateLimitBucket(a, "short", true));
});

test("REST adapter calls shared RPC, handles conflict and updates status without leaking secret in URL", async () => {
  const calls: { url: string; init?: RequestInit }[] = [];
  const responses = [Response.json(false), Response.json([{ reference_id: ref, created: true }]), Response.json([]), new Response(null, { status: 204 })];
  const fetcher: typeof fetch = async (url, init) => {
    calls.push({ url: String(url), init }); return responses.shift()!;
  };
  const store = createSubmissionStore("https://example.supabase.co", "sb_secret_test", fetcher);
  assert.equal(await store.takeRateLimit("a".repeat(64)), false);
  assert.deepEqual(await store.accept(key, ref, payload), { reference_id: ref, created: true });
  assert.equal(await store.accept(key, ref, payload), null);
  await store.updateNotification(ref, "accepted", "email");
  assert.match(calls[0].url, /rpc\/old_school_take_rate_limit$/);
  assert.match(calls[1].url, /rpc\/old_school_accept_submission$/);
  assert.equal(calls[3].init?.method, "PATCH");
  for (const call of calls) {
    assert.equal(new Headers(call.init?.headers).get("apikey"), "sb_secret_test");
    assert.ok(!call.url.includes("sb_secret_test"));
    assert.equal(call.init?.redirect, "error");
  }
});

test("REST adapter fails closed on errors and unexpected rate-limit responses", async () => {
  const denied = createSubmissionStore("https://example.supabase.co", "sb_secret_test", async () => new Response(null, { status: 503 }));
  await assert.rejects(denied.takeRateLimit("a".repeat(64)));
  const malformed = createSubmissionStore("https://example.supabase.co", "sb_secret_test", async () => Response.json({ allowed: true }));
  await assert.rejects(malformed.takeRateLimit("a".repeat(64)));
  assert.throws(() => createSubmissionStore("http://example.supabase.co", "sb_secret_test"));
  assert.throws(() => createSubmissionStore("https://example.supabase.co", "sb_publishable_test"));
});
