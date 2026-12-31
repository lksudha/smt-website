import { test, expect } from "@playwright/test";
import sitemap from "../src/app/sitemap";

const ROUTES = sitemap().map((entry) => new URL(entry.url).pathname);

test("every page has its own title and description", async ({ page }) => {
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();

  for (const route of ROUTES) {
    await page.goto(route);
    const title = (await page.title()).trim();
    const description =
      (await page.locator('meta[name="description"]').getAttribute("content"))?.trim() ?? "";

    expect(title, `Missing title on ${route}`).not.toBe("");
    expect(description, `Missing description on ${route}`).not.toBe("");
    expect(titles.get(title), `${route} repeats the title of another page`).toBeUndefined();
    expect(
      descriptions.get(description),
      `${route} repeats the description of another page`
    ).toBeUndefined();

    titles.set(title, route);
    descriptions.set(description, route);
  }
});

test("unknown address returns the 404 page", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByText("This page could not be found")).toBeVisible();
});

test.describe("phone layout", () => {
  for (const width of [320, 375]) {
    test(`no page scrolls sideways at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });

      for (const route of ROUTES) {
        await page.goto(route);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect.soft(overflow, `${route} is ${overflow}px too wide`).toBeLessThanOrEqual(0);
      }
    });
  }

  test("page heading is larger than section headings", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/about");
    const size = (selector: string) =>
      page.locator(selector).first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(await size("main h1")).toBeGreaterThan(await size("main h2"));
  });

  test("header marks the current page", async ({ page }) => {
    for (const [route, label, value] of [
      ["/temple", "Temple", "page"],
      ["/vedic-functions/seemantham", "Vedic Functions", "true"],
    ]) {
      await page.goto(route);
      const current = page.locator("header nav a[aria-current]");
      await expect(current).toHaveText(label);
      await expect(current).toHaveAttribute("aria-current", value);
    }
  });

  test("all header links are on screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto("/");

    const links = page.locator("header nav a");
    await expect(links).toHaveCount(6);
    for (const link of await links.all()) {
      await expect(link).toBeInViewport({ ratio: 1 });
    }
  });
});

test("contact page lists the trust's address and phone numbers", async ({ page }) => {
  await page.goto("/contact");
  const main = page.locator("main");

  await expect(main).toContainText("Vathiyar Thottam, Main Rd,");
  await expect(main.locator("li", { hasText: "Vathiyar Thottam" })).toHaveCount(0);
  for (const number of ["+914424840773", "+919962456725", "+919841164222"]) {
    await expect(main.locator(`a[href="tel:${number}"]`).first()).toBeVisible();
  }
  expect(await main.innerText()).not.toMatch(/\[[^\]]*(Number|Plot)[^\]]*\]/);
});

test("every listed page has a share address and a title and description that fit", async ({ page }) => {
  for (const route of ROUTES) {
    await page.goto(route);
    const expected = `https://www.saimurugantrust.org${route === "/" ? "" : route}`;
    const url = await page.locator('meta[property="og:url"]').getAttribute("content");
    expect.soft(url?.replace(/\/$/, ""), route).toBe(expected);
    expect.soft((await page.title()).length, `${route} title`).toBeLessThanOrEqual(60);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect.soft(description?.length, `${route} description`).toBeLessThanOrEqual(160);
  }
});

test("ceremony pages share their picture", async ({ page, request }) => {
  for (const name of ["sashtiapthapoorthi", "sathabishegam", "seemantham"]) {
    await page.goto(`/vedic-functions/${name}`);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      `https://www.saimurugantrust.org/share/${name}.jpg`
    );
    expect((await request.get(`/share/${name}.jpg`)).status()).toBe(200);
  }
});

test("opening hours are on the temple and contact pages", async ({ page }) => {
  for (const route of ["/temple", "/contact"]) {
    await page.goto(route);
    await expect(page.locator("main")).toContainText("6:30–10:30 AM and 5:30–8:30 PM");
  }
});

test("structured data names the trust, the temple and the ceremony trail", async ({ page }) => {
  const read = async (route: string) => {
    await page.goto(route);
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    return blocks.map((block) => JSON.parse(block));
  };
  const find = (blocks: { "@type": string }[], type: string) => blocks.filter((b) => b["@type"] === type);

  type Org = { "@id": string; foundingDate?: string; contactPoint?: { telephone: string }[] };
  const [home] = find(await read("/"), "Organization") as unknown as Org[];
  expect(home.foundingDate).toBe("1997");

  const [contact, ...others] = find(await read("/contact"), "Organization") as unknown as Org[];
  expect(others).toHaveLength(0);
  expect(contact["@id"]).toBe(home["@id"]);
  expect(contact.contactPoint?.map((c) => c.telephone)).toEqual([
    "+914424840773",
    "+919962456725",
    "+919841164222",
  ]);

  const [temple] = find(await read("/temple"), "HinduTemple") as unknown as {
    openingHoursSpecification: { dayOfWeek: string[]; opens: string; closes: string }[];
  }[];
  expect(temple.openingHoursSpecification.map((h) => `${h.dayOfWeek.length} ${h.opens}-${h.closes}`)).toEqual([
    "7 06:30-10:30",
    "7 17:30-20:30",
  ]);

  for (const name of ["sashtiapthapoorthi", "sathabishegam", "seemantham"]) {
    const [trail] = find(await read(`/vedic-functions/${name}`), "BreadcrumbList") as unknown as {
      itemListElement: { item: string }[];
    }[];
    expect(trail.itemListElement.map((entry) => entry.item)).toEqual([
      "https://www.saimurugantrust.org",
      "https://www.saimurugantrust.org/vedic-functions",
      `https://www.saimurugantrust.org/vedic-functions/${name}`,
    ]);
  }
});

test("footer lists the landline and both mobiles", async ({ page }) => {
  await page.goto("/");
  const numbers = await page
    .locator('footer a[href^="tel:"]')
    .evaluateAll((links) => links.map((a) => a.getAttribute("href")));
  expect(numbers).toEqual(["tel:+914424840773", "tel:+919841164222", "tel:+919962456725"]);
});
