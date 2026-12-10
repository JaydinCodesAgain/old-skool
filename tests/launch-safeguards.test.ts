import test from "node:test";
import assert from "node:assert/strict";
import { canIndexSite } from "../src/lib/indexing.ts";
import { isSameOriginRequest } from "../src/lib/request-origin.ts";
import { INTERACTION_EVENTS, parseInteraction } from "../src/lib/analytics-events.ts";

test("indexing requires explicit production permission, and never applies to previews", () => {
  assert.equal(canIndexSite({ NODE_ENV: "production" }), false);
  assert.equal(canIndexSite({ NODE_ENV: "production", SITE_ALLOW_INDEXING: "true" }), true);
  for (const environment of ["preview", "development"]) {
    assert.equal(canIndexSite({ NODE_ENV: "production", SITE_ALLOW_INDEXING: "true", VERCEL_ENV: environment }), false);
  }
  assert.equal(canIndexSite({ NODE_ENV: "development", SITE_ALLOW_INDEXING: "true" }), false);
});

test("submission requests reject cross-origin and sibling-domain writes", () => {
  const url = "https://www.old-school.co.za/api/submissions";
  const req = (headers: Record<string, string>) => new Request(url, { method: "POST", headers });
  assert.equal(isSameOriginRequest(req({ origin: "https://www.old-school.co.za", "sec-fetch-site": "same-origin" })), true);
  assert.equal(isSameOriginRequest(req({ origin: "https://old-school.co.za", "sec-fetch-site": "same-site" })), false);
  assert.equal(isSameOriginRequest(req({ origin: "https://other.example" })), false);
  assert.equal(isSameOriginRequest(req({ "sec-fetch-site": "cross-site" })), false);
  assert.equal(isSameOriginRequest(req({ origin: "null" })), false);
  assert.equal(isSameOriginRequest(req({})), true);
  assert.equal(isSameOriginRequest(req({}), true), false);
});

test("analytics accepts only allowlisted interaction names without extra properties", () => {
  for (const event of INTERACTION_EVENTS) assert.equal(parseInteraction({ event }), event);
  for (const invalid of [null, [], {}, { event: "general_enquiry_submit" }, { event: "whatsapp_cta_click", email: "test@example.invalid" }, { event: "whatsapp_cta_click", sourcePage: "/private" }, { event: 2 }]) {
    assert.equal(parseInteraction(invalid), null);
  }
});
