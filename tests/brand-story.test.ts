import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { SERVICE_BRANDS, SUBSIDIARIES } from "../src/data/subsidiaries.ts";
import { SITE_CONFIG } from "../src/data/site-config.ts";
import { BRAND_VALUES, BUSINESS_OFFERINGS } from "../src/data/brand-story.ts";

test("three commercial brands cover every existing service exactly once", () => {
  assert.equal(SERVICE_BRANDS.length, 3);
  const ids = SERVICE_BRANDS.flatMap((brand) => [...brand.ids]);
  assert.deepEqual([...ids].sort(), SUBSIDIARIES.map((service) => service.id).sort());
  assert.deepEqual([...SERVICE_BRANDS[2].ids], ["garage", "waste"]);
});

test("new public routes are linked in navigation and have source pages", () => {
  for (const route of ["/about", "/business-development"]) {
    assert.ok(SITE_CONFIG.navLinks.some((link) => link.href === route));
    assert.ok(existsSync(`src/app${route}/page.tsx`));
    assert.ok(SITE_CONFIG.footerColumns.partners.some((link) => link.href === route));
  }
});

test("brand values and core business topics are represented", () => {
  assert.equal(BRAND_VALUES.length, 5);
  assert.ok(BUSINESS_OFFERINGS.some((topic) => topic.title === "Sales development"));
  assert.ok(BUSINESS_OFFERINGS.some((topic) => topic.title === "Client relationships"));
});
