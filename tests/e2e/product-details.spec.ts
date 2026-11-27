import { expect, test, type Page } from "@playwright/test";

const products = [
  { name: "ISO-BURST 100% Whey Isolate", slug: "iso-burst-100-whey-isolate" },
  { name: "Apex Organic Fuel Oats", slug: "apex-organic-fuel-oats" },
  { name: "Ultra Multivitamin & Omega-3", slug: "ultra-multivitamin-omega-3" },
  { name: "Omega Elite Fish Oil", slug: "omega-elite-fish-oil" },
  { name: "Ready-To-Drink Isolate 12x Pack", slug: "ready-to-drink-isolate-12x-pack" },
  { name: "Prebiotic Gut Matrix", slug: "prebiotic-gut-matrix" },
];

const visit = (page: Page, route: string) => page.goto(route, { waitUntil: "domcontentloaded" });

test.beforeEach(async ({ page }) => {
  await visit(page, "/");
  await page.evaluate(() => {
    localStorage.removeItem("apex-labs-cart-v1");
    localStorage.removeItem("apex-labs-wishlist-v1");
  });
  await page.reload({ waitUntil: "domcontentloaded" });
});

test("every product card opens its matching detail page and direct URLs survive refresh", async ({ page }) => {
  for (const product of products) {
    await visit(page, "/product");
    const card = page.locator("article").filter({ hasText: product.name }).first();
    await card.getByRole("link", { name: `View ${product.name}` }).click();
    await expect(page).toHaveURL(new RegExp(`/products/${product.slug}$`));
    await expect(page.getByRole("heading", { name: product.name, level: 1 })).toBeVisible();

    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: product.name, level: 1 })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toBeVisible();
  }
});

test("gallery switches images and only configured variants are shown", async ({ page }) => {
  await visit(page, "/products/iso-burst-100-whey-isolate");
  const image = page.locator('section[aria-label="ISO-BURST 100% Whey Isolate images"] img').first();
  const original = await image.getAttribute("src");
  await page.getByRole("button", { name: "View image 2 of 3" }).click();
  await expect(image).not.toHaveAttribute("src", original ?? "");
  await expect(page.getByRole("button", { name: "View image 2 of 3" })).toHaveAttribute("aria-pressed", "true");

  await expect(page.getByRole("group", { name: "Select flavour" })).toBeVisible();
  await expect(page.getByRole("group", { name: "Select pack size" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Café Mocha" })).toBeVisible();
  await expect(page.getByText("1,420 Verified Athlete Reviews")).toHaveCount(0);
  await expect(page.getByText("APEX25")).toHaveCount(0);

  await visit(page, "/products/prebiotic-gut-matrix");
  await expect(page.getByRole("group", { name: "Select flavour" })).toHaveCount(0);
  await expect(page.getByRole("group", { name: "Select pack size" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "View image 2 of 3" })).toHaveCount(0);
});

test("selected variant and quantity reach the cart and buy now opens WhatsApp checkout", async ({ page }) => {
  await visit(page, "/products/iso-burst-100-whey-isolate");
  await page.getByRole("button", { name: "Café Mocha" }).click();
  await page.getByRole("button", { name: /^4 kg Giant Athlete Tub/ }).click();
  await page.getByRole("button", { name: "Increase quantity of ISO-BURST 100% Whey Isolate" }).click();
  await expect(page.locator("output")).toHaveText("2");

  await page.getByRole("button", { name: /^Add to cart/ }).click();
  await expect(page.getByText("ADDED TO CART")).toBeVisible();
  await expect(page.getByRole("link", { name: /Shopping bag, 2 items/ })).toBeVisible();

  const lines = await page.evaluate(() => JSON.parse(localStorage.getItem("apex-labs-cart-v1") ?? "[]"));
  expect(lines).toHaveLength(1);
  expect(lines[0].id).toBe("whey:4kg:Café Mocha");
  expect(lines[0].price).toBe(8499);
  expect(lines[0].qty).toBe(2);
  expect(lines[0].meta).toContain("Café Mocha");
  expect(lines[0].meta).toContain("4 kg Giant Athlete Tub");

  await page.getByRole("button", { name: "Buy now" }).click();
  await expect(page).toHaveURL(/\/cart$/);
  await expect(page.getByText(/Café Mocha/).first()).toBeVisible();
  await expect(page.getByRole("button", { name: /VIA WHATSAPP/ })).toBeEnabled();
});

test("related products navigate and unknown product slugs show not found", async ({ page }) => {
  await visit(page, "/products/iso-burst-100-whey-isolate");
  const section = page.locator('section[aria-labelledby="related-heading"]');
  await expect(section.getByRole("heading", { name: "You may also like" })).toBeVisible();
  const first = section.locator("a").first();
  const href = await first.getAttribute("href");
  expect(href).toMatch(/^\/products\/[a-z0-9-]+$/);
  await first.click();
  await expect(page).toHaveURL(new RegExp(`${href}$`));
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  await visit(page, "/products/unknown-formula");
  await expect(page.getByRole("heading", { name: "Product not found" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Browse products" })).toBeVisible();
});

test("detail pages stay within viewport and keep purchase actions visible", async ({ page }) => {
  for (const route of ["/products/iso-burst-100-whey-isolate", "/products/prebiotic-gut-matrix"]) {
    await visit(page, route);
    const geometry = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: innerWidth,
    }));
    expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth);
    await expect(page.getByRole("button", { name: /^Add to cart/ })).toBeVisible();
    await expect(page.getByRole("button", { name: "Buy now" })).toBeVisible();
  }
});
