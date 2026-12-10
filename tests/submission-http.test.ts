import test from "node:test";
import assert from "node:assert/strict";
import { createSubmissionReference, readSubmissionBody, MAX_SUBMISSION_BYTES, SubmissionBodyError } from "../src/lib/submission-http.ts";

const request = (body: string, contentType = "application/json") => new Request("https://example.test/api/submissions", { method: "POST", headers: { "Content-Type": contentType }, body });

test("accepts valid JSON", async () => {
  assert.deepEqual(await readSubmissionBody(request('{"type":"quote"}')), { type: "quote" });
});
test("rejects unsupported content types", async () => {
  await assert.rejects(readSubmissionBody(request("hello", "text/plain")), (error) => error instanceof SubmissionBodyError && error.status === 415);
});
test("rejects malformed JSON", async () => {
  await assert.rejects(readSubmissionBody(request("{")), (error) => error instanceof SubmissionBodyError && error.status === 400);
});
test("rejects oversized bodies without trusting Content-Length", async () => {
  await assert.rejects(readSubmissionBody(request(JSON.stringify("x".repeat(MAX_SUBMISSION_BYTES)))), (error) => error instanceof SubmissionBodyError && error.status === 413);
});
test("generates distinct references", () => {
  const ids = new Set(Array.from({ length: 1000 }, createSubmissionReference));
  assert.equal(ids.size, 1000);
  assert.match([...ids][0], /^OS-[0-9A-F-]{36}$/);
});
