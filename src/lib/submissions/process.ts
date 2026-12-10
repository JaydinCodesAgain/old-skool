import type { NotificationChannel, NotificationStatus, SubmissionStore } from "./store.ts";

type NotificationResult = { status: NotificationStatus; channel?: NotificationChannel };
export type ProcessResult = { referenceId: string; duplicate: boolean; notification: NotificationStatus } | null;

// Storage is authoritative: notification is a best-effort side effect.
export async function processSubmission(options: {
  store: SubmissionStore;
  requestId: string;
  referenceId: string;
  payload: Record<string, unknown>;
  notify: (referenceId: string) => Promise<NotificationResult>;
  onNotificationProblem?: (referenceId: string) => void;
}): Promise<ProcessResult> {
  const { store, requestId, referenceId, payload, notify, onNotificationProblem } = options;
  const accepted = await store.accept(requestId, referenceId, payload);
  if (!accepted) return null;
  if (!accepted.created) return { referenceId: accepted.reference_id, duplicate: true, notification: "pending" };
  const id = accepted.reference_id;
  let result: NotificationResult;
  try { result = await notify(id); } catch { result = { status: "failed" }; }
  try { await store.updateNotification(id, result.status, result.channel); }
  catch { onNotificationProblem?.(id); }
  if (result.status !== "accepted") onNotificationProblem?.(id);
  return { referenceId: id, duplicate: false, notification: result.status };
}
