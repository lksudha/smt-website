import { test, expect } from "@playwright/test";

const ROUTES = [
  "/",
  "/about",
  "/contact",
  "/donations",
  "/gallery",
  "/hall-booking",
  "/temple",
  "/vedic-functions",
  "/vedic-functions/sashtiapthapoorthi",
  "/vedic-functions/sathabishegam",
  "/vedic-functions/seemantham",
];

test.describe("Site-Wide Route, SEO & Link Regression", () => {
  for (const route of ROUTES) {
    test(`renders ${route} cleanly with valid canonical and links`, async ({ page, request }) => {
      const runtimeErrors: string[] = [];
      page.on("pageerror", (err) => runtimeErrors.push(err.message));
      page.on("console", (msg) => {
        if (msg.type() === "error") runtimeErrors.push(msg.text());
      });

      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status(), `${route} HTTP status`).toBe(200);

      // 1. Non-empty main content and no duplicated title suffix
      await expect(page.locator("main")).not.toBeEmpty();
      const title = await page.title();
      expect(title).not.toContain("| Sai Murugan Trust | Sai Murugan Trust");

      // 2. Canonical URL check (Batch 2)
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      const expectedCanonical =
        route === "/" ? "https://www.saimurugantrust.org" : `https://www.saimurugantrust.org${route}`;
      expect([expectedCanonical, `${expectedCanonical}/`]).toContain(canonical);

      // 3. Internal route and hash-anchor integrity (Batches 2 & 3)
      const hrefs = await page
        .locator('a[href^="/"], a[href^="#"]')
        .evaluateAll((anchors) => anchors.map((a) => a.getAttribute("href") || ""));

      for (const href of hrefs) {
        expect(href, `Empty '#' anchor on ${route}`).not.toBe("#");

        if (href.startsWith("#")) {
          expect(await page.locator(href).count(), `Missing anchor ${href} on ${route}`).toBeGreaterThan(0);
        } else {
          const [rawPath, targetHash] = href.split("#");
          const targetPath = rawPath || "/";
          expect(ROUTES, `Unknown internal route ${href} on ${route}`).toContain(targetPath);

          if (targetHash) {
            const targetRes = await request.get(targetPath);
            const html = await targetRes.text();
            expect(html, `Missing cross-page anchor #${targetHash} on ${targetPath}`).toContain(
              `id="${targetHash}"`
            );
          }
        }
      }

      // 4. Zero broken placeholder tel: links (Batch 3)
      const brokenTelCount = await page.locator('a[href*="XXXXXXXXXX"]').count();
      expect(brokenTelCount).toBe(0);

      expect(runtimeErrors, `Console/page errors on ${route}`).toEqual([]);
    });
  }

  test("serves valid robots.txt and sitemap.xml covering every listed route", async ({ request }) => {
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain("Sitemap: https://www.saimurugantrust.org/sitemap.xml");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();
    // /gallery stays reachable but is unlisted until it has photographs.
    expect(sitemapXml).not.toContain("/gallery");
    for (const route of ROUTES.filter((r) => r !== "/gallery")) {
      const expectedUrl =
        route === "/" ? "https://www.saimurugantrust.org" : `https://www.saimurugantrust.org${route}`;
      expect(sitemapXml).toMatch(new RegExp(`<loc>${expectedUrl}/?</loc>`));
    }
  });
});

test.describe("Batch 3 Specific Change Verification", () => {
  test("homepage fixes Upanyasams spelling", async ({ page }) => {
    await page.goto("/");
    const bodyText = await page.locator("main").innerText();
    expect(bodyText).toContain("Upanyasams");
    expect(bodyText).not.toMatch(/\bpanyasams\b/i);
  });

  test("hall-booking Hero CTAs are deduplicated", async ({ page }) => {
    await page.goto("/hall-booking");
    const heroLinks = await page
      .locator("main section")
      .first()
      .locator("a")
      .evaluateAll((els) => els.map((a) => a.getAttribute("href")));
    expect(heroLinks.length).toBeGreaterThan(0);
    expect(new Set(heroLinks).size).toBe(heroLinks.length);
  });

  test("sashtiapthapoorthi page links onward and normalizes spelling", async ({ page }) => {
    await page.goto("/vedic-functions/sashtiapthapoorthi");
    const mainText = await page.locator("main").innerText();
    expect(mainText).toContain("Sashtiapthapoorthi");
    expect(mainText).not.toContain("Sastiapthapoorthi");
    await expect(page.locator('main a[href="/hall-booking"]')).toHaveCount(1);
    await expect(page.locator('main a[href="/vedic-functions"]')).toHaveCount(1);
  });

  test("the old events address redirects to temple programs", async ({ page, request }) => {
    const response = await request.get("/events", { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers()["location"]).toBe("/temple#programs");

    await page.goto("/events");
    await expect(page).toHaveURL(/\/temple#programs$/);
    await expect(page.locator("#programs")).toBeInViewport();
  });

  test("ceremony pages label their pictures as illustrations", async ({ page }) => {
    for (const name of ["sashtiapthapoorthi", "sathabishegam", "seemantham"]) {
      await page.goto(`/vedic-functions/${name}`);
      const figure = page.locator("main figure");
      await expect(figure.locator("figcaption")).toHaveText("Illustration");
      await expect(figure.locator("img")).toHaveAttribute("alt", /^Illustration of/);
      await expect(figure.locator("img")).toHaveAttribute("src", new RegExp(`${name}-illustration`));
    }
  });

  test("gallery asks not to be indexed", async ({ page }) => {
    await page.goto("/gallery");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("only the top block of each page has buttons, 11 in all", async ({ page }) => {
    let total = 0;
    for (const route of ROUTES) {
      await page.goto(route);
      const all = await page.locator("main a.rounded-lg").count();
      const top = await page.locator("main section").first().locator("a.rounded-lg").count();
      expect(all, `Buttons below the top block on ${route}`).toBe(top);
      total += all;
    }
    expect(total).toBe(11);
  });
});
