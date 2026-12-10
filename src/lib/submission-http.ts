import { randomUUID } from "node:crypto";

export const MAX_SUBMISSION_BYTES = 32 * 1024;
export const DELIVERY_TIMEOUT_MS = 10_000;

export class SubmissionBodyError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function readSubmissionBody(request: Request): Promise<unknown> {
  if (request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") {
    throw new SubmissionBodyError(415, "Please submit JSON.");
  }
  const length = request.headers.get("content-length");
  if (length && Number(length) > MAX_SUBMISSION_BYTES) {
    throw new SubmissionBodyError(413, "Your submission is too large.");
  }
  if (!request.body) throw new SubmissionBodyError(400, "Invalid request payload.");
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_SUBMISSION_BYTES) {
        await reader.cancel().catch(() => undefined);
        throw new SubmissionBodyError(413, "Your submission is too large.");
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    return JSON.parse(text) as unknown;
  } catch (error) {
    if (error instanceof SubmissionBodyError) throw error;
    throw new SubmissionBodyError(400, "Invalid request payload.");
  } finally {
    reader.releaseLock();
  }
}

export function createSubmissionReference(): string {
  return `OS-${randomUUID().toUpperCase()}`;
}

export async function postSubmission(url: string, init: RequestInit): Promise<Response> {
  return fetch(url, { ...init, signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS), redirect: "error", cache: "no-store" });
}
