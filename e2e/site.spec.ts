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

  test("all header links are on screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto("/");

    const links = page.locator("header nav a");
    await expect(links).toHaveCount(9);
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
