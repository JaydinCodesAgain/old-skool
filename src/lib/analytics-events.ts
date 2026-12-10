export const INTERACTION_EVENTS = [
  "pathway_card_click", "subsidiary_click", "course_platform_entry", "whatsapp_cta_click",
] as const;
export type InteractionEvent = typeof INTERACTION_EVENTS[number];
export const ANALYTICS_PREFERENCE = "old-school-analytics-v1";
export function isInteractionEvent(value: unknown): value is InteractionEvent {
  return typeof value === "string" && (INTERACTION_EVENTS as readonly string[]).includes(value);
}
export function parseInteraction(body: unknown): InteractionEvent | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const data = body as Record<string, unknown>;
  return Object.keys(data).length === 1 && isInteractionEvent(data.event) ? data.event : null;
}
