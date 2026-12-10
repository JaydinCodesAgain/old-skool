/** Block browser cross-site writes; server clients without Origin can still submit. */
export function isSameOriginRequest(request: Request, requireOrigin = false): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site === "cross-site" || site === "same-site") return false;
  const origin = request.headers.get("origin");
  if (!origin) return !requireOrigin;
  try {
    return origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}
