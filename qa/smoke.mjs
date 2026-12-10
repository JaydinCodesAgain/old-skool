import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { chromium, request } from "playwright";

// Run against a local production build with no real customer credentials.
const base = process.env.QA_BASE_URL || "http://127.0.0.1:3000";
if (!/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(base)) throw new Error("QA only runs against a local test server");
const require = createRequire(import.meta.url);
const reportDir = new URL("../qa-results/", import.meta.url);
await mkdir(reportDir, { recursive: true });
const routes = ["/", "/about", "/business-development", "/subsidiaries", "/services/old-s-green", "/services/hop-n-drop", "/services/gcwr", "/services/waste-recycling", "/academy", "/reach", "/courses", "/it-partnerships", "/experience", "/contact", "/privacy"];
const findings = [];
const failures = [];
const browser = await chromium.launch();
const http = await request.newContext({ baseURL: base });
const expectStatus = async (url, status, options = {}) => {
  const response = await http.fetch(url, options);
  assert.equal(response.status(), status, url);
  return response;
};
async function check(label, fn) {
  try { await fn(); console.log(`PASS ${label}`); }
  catch (error) { failures.push({ label, error: String(error) }); console.error(`FAIL ${label}: ${error}`); }
}
try {
  await check("API and staging safeguards", async () => {
    const home = await expectStatus("/", 200);
    assert.match(home.headers()["x-robots-tag"] || "", /noindex/);
    assert.equal(home.headers()["x-content-type-options"], "nosniff");
    await expectStatus("/robots.txt", 200);
    const sitemap = await expectStatus("/sitemap.xml", 200);
    assert.match(await sitemap.text(), /business-development/);
    await expectStatus("/not-a-real-old-school-page", 404);
    const endpoint = "/api/submissions";
    await expectStatus(endpoint, 403, { method: "POST", headers: { origin: "https://example.invalid" }, data: {} });
    await expectStatus(endpoint, 400, { method: "POST", data: {} });
    await expectStatus(endpoint, 415, { method: "POST", headers: { "content-type": "text/plain" }, data: "test" });
    await expectStatus(endpoint, 413, { method: "POST", data: { message: "x".repeat(33 * 1024) } });
    await expectStatus("/api/analytics", 404, { method: "POST", data: { event: "whatsapp_cta_click" } });
  });
  for (const width of [320, 390, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    const page = await context.newPage();
    // Prevent external destinations, analytics, and real submission delivery.
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      if (url.origin !== base || url.pathname === "/api/submissions" || url.pathname === "/api/analytics") return route.abort();
      return route.continue();
    });
    const pageErrors = [];
    page.on("pageerror", error => pageErrors.push(error.message));
    for (const path of routes) {
      await check(`${width}px ${path}`, async () => {
        pageErrors.length = 0;
        const response = await page.goto(base + path, { waitUntil: "networkidle" });
        assert.equal(response?.status(), 200);
        await page.locator("main h1").first().waitFor({ state: "visible" });
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "Horizontal overflow");
        assert.equal(pageErrors.length, 0, pageErrors.join("; "));
        if (width !== 320 && ["/", "/subsidiaries", "/contact", "/academy"].includes(path)) {
          await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
          const results = await page.evaluate(async () => window.axe.run({ runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] } }));
          findings.push({ path, width, violations: results.violations.map(v => ({ id: v.id, impact: v.impact, description: v.description, targets: v.nodes.map(n => n.target) })), incomplete: results.incomplete.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) })) });
          await page.screenshot({ path: fileURLToPath(new URL(`${width}-${path.slice(1) || "home"}.png`, reportDir)), fullPage: true, animations: "disabled" });
        }
      });
    }
    if (width === 390) {
      await check("Mobile keyboard disclosure", async () => {
        await page.goto(base + "/");
        const open = page.getByRole("button", { name: "Open navigation menu" });
        await open.focus(); await page.keyboard.press("Enter");
        await page.locator("#mobile-nav-drawer").waitFor({ state: "visible" });
        await page.keyboard.press("Tab");
        assert.ok(await page.evaluate(() => Boolean(document.activeElement?.closest("#mobile-nav-drawer"))));
        await page.keyboard.press("Escape");
        await page.locator("#mobile-nav-drawer").waitFor({ state: "detached" });
        assert.ok(await open.evaluate(el => el === document.activeElement));
      });
      await check("Contact form errors, failure and mocked acceptance", async () => {
        await page.goto(base + "/contact");
        const name = page.locator("#contact-name");
        const submit = page.getByRole("button", { name: "Send Message", exact: true });
        await submit.click();
        await page.locator("#contact-name-error").waitFor({ state: "visible" });
        assert.equal(await name.getAttribute("aria-describedby"), "contact-name-error");
        await name.fill("Synthetic QA Test");
        await page.locator("#contact-email").fill("qa@example.invalid");
        await page.locator("#contact-phone").fill("0820000000");
        await page.locator("#contact-message").fill("Synthetic test message; never deliver this externally.");
        await page.locator("#generalcontact-popiaConsent").check();
        let calls = 0;
        let requestId;
        await page.route("**/api/submissions", async route => {
          calls++;
          const id = route.request().headers()["idempotency-key"];
          assert.ok(id);
          if (calls === 1) requestId = id;
          else assert.equal(id, requestId, "Retry should preserve request ID");
          await route.fulfill({ status: calls === 1 ? 503 : 201, contentType: "application/json", body: JSON.stringify(calls === 1 ? { ok: false, error: "Synthetic unavailable" } : { ok: true, id: "OS-QA-MOCK", delivery: "stored" }) });
        });
        await submit.click();
        await page.getByText("Synthetic unavailable", { exact: true }).waitFor();
        await submit.click();
        await page.getByText("Reference: OS-QA-MOCK", { exact: true }).waitFor();
        assert.equal(calls, 2);
      });
    }
    await context.close();
  }
} finally {
  await http.dispose(); await browser.close();
  await writeFile(new URL("report.json", reportDir), JSON.stringify({ failures, accessibility: findings }, null, 2));
}
const violations = findings.reduce((sum, item) => sum + item.violations.length, 0);
console.log(`Accessibility findings: ${violations}; functional failures: ${failures.length}. See qa-results/report.json.`);
if (failures.length || (process.env.QA_STRICT_A11Y === "true" && violations)) process.exitCode = 1;
