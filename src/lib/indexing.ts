/** Explicit opt-in protects staging deployments even when built outside Vercel. */
export function canIndexSite(env: Record<string, string | undefined> = process.env): boolean {
  return env.SITE_ALLOW_INDEXING === "true" &&
    env.VERCEL_ENV !== "preview" && env.VERCEL_ENV !== "development" &&
    env.NODE_ENV === "production";
}
