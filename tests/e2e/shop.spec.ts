import { expect, test, type Page } from "@playwright/test";

const routes = ["/", "/categories", "/product", "/cart", "/wishlist", "/journal", "/support", "/profile"];
type Diagnostics = { consoleErrors: string[]; pageErrors: string[]; failedRequests: string[]; badResponses: string[] };
const diagnostics = new WeakMap<object, Diagnostics>();
const visit = (page: Page, route: string) => page.goto(route, { waitUntil: "domcontentloaded" });
const navLabels: Record<string, string> = {
  "/categories": "Categories",
  "/product": "Shop",
  "/journal": "Journal",
  "/support": "Support",
};

test.beforeEach(async ({ page }) => {
  const info: Diagnostics = { consoleErrors: [], pageErrors: [], failedRequests: [], badResponses: [] };
  diagnostics.set(page, info);
  page.on("console", (message) => { if (message.type() === "error") info.consoleErrors.push(message.text()); });
  page.on("pageerror", (error) => info.pageErrors.push(error.stack ?? error.message));
  page.on("requestfailed", (request) => info.failedRequests.push(`${request.method()} ${request.url()} — ${request.failure()?.errorText ?? "request failed"}`));
  page.on("response", (response) => { if (response.status() >= 400) info.badResponses.push(`${response.status()} ${response.url()}`); });
  await visit(page, "/");
  await page.evaluate(() => {
    localStorage.removeItem("apex-labs-cart-v1");
    localStorage.removeItem("apex-labs-wishlist-v1");
  });
});

test.afterEach(async ({ page }, testInfo) => {
  const info = diagnostics.get(page);
  if (info) await testInfo.attach("browser-diagnostics", { body: JSON.stringify(info, null, 2), contentType: "application/json" });
});

test("header, logo, mobile navigation, footer, and responsive width", async ({ page }) => {
  await visit(page, "/");
  const logo = page.locator('header a[aria-label$="APEX LABS home"]');
  await expect(logo).toBeVisible();
  await expect(logo.getByText("APEX")).toBeVisible();
  await expect(logo.getByText("LABS")).toBeVisible();
  await expect(logo.locator("img")).toHaveAttribute("src", "/apex-labs-emblem.svg");
  await expect(page.getByRole("link", { name: "Search products" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Shopping bag, 0 items/ })).toBeVisible();

  const geometry = await page.evaluate(() => {
    const brand = document.querySelector('header a[aria-label$="APEX LABS home"]')!.getBoundingClientRect();
    return { brandLeft: brand.left, documentWidth: document.documentElement.scrollWidth, viewportWidth: innerWidth };
  });
  expect(geometry.brandLeft).toBeLessThan(geometry.viewportWidth / 2);
  expect(geometry.documentWidth).toBeLessThanOrEqual(geometry.viewportWidth);

  const mobileMenu = page.getByRole("button", { name: "Open navigation menu" });
  if ((await page.evaluate(() => innerWidth)) < 1024) {
    await expect(mobileMenu).toBeVisible();
    await mobileMenu.click();
    const menu = page.getByRole("navigation", { name: "Mobile navigation" });
    await expect(menu).toBeVisible();
    for (const label of ["Home", "Shop", "Categories", "About Us", "Contact", "Journal", "Support"]) {
      await expect(menu.getByRole("link", { name: label, exact: true })).toBeVisible();
    }
    await page.getByRole("button", { name: "Close navigation menu" }).click();
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeHidden();
  } else {
    await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
    for (const label of ["Home", "Shop", "Categories", "About Us", "Contact", "Journal", "Support"]) {
      await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: label, exact: true })).toBeVisible();
    }
  }

  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect(page.locator('footer a[aria-label="Footer: APEX LABS home"]')).toBeVisible();
  await expect(page.locator("footer").getByRole("link", { name: "Privacy Policy" })).toBeVisible();
  await expect(page.locator("footer").getByRole("link", { name: "Terms and Conditions" })).toBeVisible();
  await expect(page.locator("footer").getByRole("link", { name: "Return/Refund Policy" })).toBeVisible();
});

test("homepage hero, categories, promotions, and contact use the required real content", async ({ page }) => {
  await visit(page, "/");
  await expect(page.getByRole("heading", { name: "FUEL YOUR PERFORMANCE." })).toBeVisible();
  await expect(page.getByText("Premium sports nutrition and supplements to support your fitness journey.")).toBeVisible();
  await expect(page.getByRole("link", { name: /SHOP NOW/ })).toHaveAttribute("href", "/product");
  await expect(page.getByRole("link", { name: /EXPLORE PRODUCTS/ })).toHaveAttribute("href", "/categories");
  await expect(page.getByRole("heading", { name: "FIND YOUR FUEL" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "FROM OUR CATALOG" })).toBeVisible();
  await expect(page.getByRole("heading", { name: /YOUR FITNESS JOURNEY STARTS HERE\./ })).toBeVisible();
  await expect(page.getByText("Discover nutrition products that fit your goals.")).toBeVisible();
  await expect(page.getByRole("link", { name: /EXPLORE ALL PRODUCTS/ })).toHaveAttribute("href", "/product");
  await expect(page.locator("#contact").getByText("support@apexlabs.in")).toBeVisible();
  await expect(page.locator("#contact").getByRole("link", { name: /WhatsApp support/ })).toHaveAttribute("href", "https://wa.me/919746993714");
  await expect(page.getByText("1,420 Verified Athlete Reviews")).toHaveCount(0);
  await expect(page.getByText("APEX25")).toHaveCount(0);
});

test("navigation links visit every primary route and anchor sections", async ({ page }) => {
  await visit(page, "/");
  for (const route of routes) {
    if (route === "/") {
      await visit(page, route);
      continue;
    }
    if (navLabels[route]) {
      if ((await page.evaluate(() => innerWidth)) < 1024) {
        await page.getByRole("button", { name: "Open navigation menu" }).click();
        await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: navLabels[route], exact: true }).click();
      } else {
        await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: navLabels[route], exact: true }).click();
      }
    } else {
      await visit(page, route);
    }
    await expect(page).toHaveURL(new RegExp(`${route.replace("/", "\\/")}$`));
    await expect(page.locator("header").first()).toBeVisible();
  }

  await visit(page, "/");
  await page.locator("footer").getByRole("link", { name: "About Us" }).click();
  await expect(page).toHaveURL(/#about$/);
  await expect(page.locator("#about")).toBeVisible();
  await page.locator("footer").getByRole("link", { name: "Contact", exact: true }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator("#contact")).toBeVisible();
});

test("homepage category cards open the matching real category", async ({ page }) => {
  await visit(page, "/");
  await page.locator("main").getByRole("link", { name: /Protein Powders/ }).first().click();
  await expect(page).toHaveURL(/\/categories\?category=protein$/);
  await expect(page.getByRole("heading", { name: "Protein Powders" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Oats & Superfoods" })).toHaveCount(0);
});

test("homepage flavor selection and quantity sync with the cart", async ({ page }) => {
  await visit(page, "/");
  const card = page.locator("article").filter({ hasText: "ISO-BURST 100% Whey Isolate" });
  await card.getByRole("button", { name: "Vanilla Blast" }).click();
  await expect(card.getByRole("button", { name: "Vanilla Blast" })).toHaveAttribute("aria-pressed", "true");
  await card.getByRole("button", { name: "Add ISO-BURST 100% Whey Isolate Vanilla Blast to cart" }).click();
  await expect(page.getByRole("link", { name: /Shopping bag, 1 items/ })).toBeVisible();
  await card.getByRole("button", { name: "Increase quantity of ISO-BURST 100% Whey Isolate" }).click();
  await expect(page.getByRole("link", { name: /Shopping bag, 2 items/ })).toBeVisible();

  await visit(page, "/cart");
  await expect(page.getByText("2 ITEMS IN CARGO")).toBeVisible();
  await expect(page.getByText(/Vanilla Blast/).first()).toBeVisible();
});

test("cart add, quantity, remove, clear, zero totals, and persistence", async ({ page }) => {
  await visit(page, "/");
  const card = page.locator("article").filter({ hasText: "Apex Organic Fuel Oats" });
  await card.getByRole("button", { name: "Add Apex Organic Fuel Oats to cart" }).click();
  await expect(page.getByRole("link", { name: /Shopping bag, 1 items/ })).toBeVisible();

  await visit(page, "/cart");
  await expect(page.getByText("1 ITEM IN CARGO")).toBeVisible();
  await page.getByRole("button", { name: /Increase quantity of Apex Organic Fuel Oats/ }).click();
  await expect(page.getByText("2 ITEMS IN CARGO")).toBeVisible();
  await page.getByRole("button", { name: /Decrease quantity of Apex Organic Fuel Oats/ }).click();
  await expect(page.getByText("1 ITEM IN CARGO")).toBeVisible();
  await page.getByRole("button", { name: /Remove Apex Organic Fuel Oats from cart/ }).click();
  await expect(page.getByText("0 ITEMS IN CARGO")).toBeVisible();
  await expect(page.getByRole("link", { name: "Shopping bag" })).toBeVisible();
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByText("0 ITEMS IN CARGO")).toBeVisible();

  await visit(page, "/");
  await page.locator("article").filter({ hasText: "Apex Organic Fuel Oats" }).getByRole("button", { name: "Add Apex Organic Fuel Oats to cart" }).click();
  await visit(page, "/cart");
  await page.getByRole("button", { name: /CLEAR ALL/ }).click();
  await expect(page.getByText("0 ITEMS IN CARGO")).toBeVisible();
  const stored = await page.evaluate(() => localStorage.getItem("apex-labs-cart-v1"));
  expect(stored).toBe("[]");
});

test("WhatsApp checkout opens with the current cart", async ({ page }) => {
  await visit(page, "/cart");
  await expect(page.getByRole("button", { name: /VIA WHATSAPP/ })).toBeDisabled();

  await visit(page, "/");
  await page.locator("article").filter({ hasText: "Apex Organic Fuel Oats" }).getByRole("button", { name: "Add Apex Organic Fuel Oats to cart" }).click();
  await visit(page, "/cart");
  const checkout = page.getByRole("button", { name: /VIA WHATSAPP/ });
  await expect(checkout).toBeEnabled();
  const popupPromise = page.waitForEvent("popup");
  await checkout.click();
  const popup = await popupPromise;
  expect(popup.url()).toContain("https://wa.me/919746993714");
  expect(decodeURIComponent(popup.url())).toContain("Apex Organic Fuel Oats");
  await popup.close();
});

test("wishlist toggle, count, remove, empty state, and persistence", async ({ page }) => {
  await visit(page, "/");
  await page.getByRole("button", { name: "Add to wishlist" }).first().click();
  await expect(page.getByRole("link", { name: /Wishlist, 1 items/ })).toBeVisible();
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.getByRole("link", { name: /Wishlist, 1 items/ })).toBeVisible();
  await visit(page, "/wishlist");
  await expect(page.getByRole("heading", { name: /ISO-BURST/ })).toBeVisible();
  await page.getByRole("button", { name: /Remove .* from wishlist/ }).click();
  await expect(page.getByText("No saved formulas yet.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Wishlist", exact: true })).toBeVisible();
  await page.reload({ waitUntil: "domcontentloaded" });
  const stored = await page.evaluate(() => localStorage.getItem("apex-labs-wishlist-v1"));
  expect(stored).toBe("[]");
});

test("catalog configurator only shows real flavors and preserves flavor and size variants", async ({ page }) => {
  await visit(page, "/categories");
  await page.getByRole("button", { name: /Instant Configure/ }).first().click();
  const dialog = page.getByRole("dialog", { name: "Instant product configurator" });
  const vanilla = dialog.getByRole("button", { name: /^Vanilla Blast/ });
  await vanilla.click();
  await expect(vanilla).toHaveAttribute("aria-pressed", "true");
  await expect(dialog.getByText("Selected flavor: Vanilla Blast")).toBeAttached();
  await dialog.getByRole("button", { name: /1 kg \(2.2 lbs\)/ }).click();
  await dialog.getByRole("button", { name: /Increase quantity/ }).click();
  await expect(dialog.getByText("2", { exact: true })).toBeVisible();
  await dialog.getByRole("button", { name: /Add .* Vanilla Blast flavor to cart/ }).click();

  await visit(page, "/categories");
  await page.getByRole("button", { name: /Instant Configure/ }).first().click();
  const secondDialog = page.getByRole("dialog", { name: "Instant product configurator" });
  const doubleDutch = secondDialog.getByRole("button", { name: /^Double Dutch Chocolate/ });
  await expect(doubleDutch).toHaveAttribute("aria-pressed", "true");
  await secondDialog.getByRole("button", { name: /Add .* Double Dutch Chocolate flavor to cart/ }).click();

  await visit(page, "/cart");
  await expect(page.getByText("3 ITEMS IN CARGO")).toBeVisible();
  await expect(page.getByText(/Vanilla Blast/).first()).toBeVisible();
  await expect(page.getByText(/1 kg \(2.2 lbs\)/).first()).toBeVisible();
  await expect(page.getByText(/Double Dutch Chocolate/).first()).toBeVisible();
  await expect(page.getByText(/9,897/).first()).toBeVisible();
  expect(await page.locator("main .rounded-xl.bg-surface-container").count()).toBeGreaterThanOrEqual(2);
});

test("unflavored fiber configurator omits flavor options and adds directly", async ({ page }) => {
  await visit(page, "/categories");
  await page.getByPlaceholder("Search formula, compound or category...").fill("Prebiotic Dietary Fiber");
  await page.getByRole("button", { name: /Instant Configure/ }).click();
  const dialog = page.getByRole("dialog", { name: "Instant product configurator" });
  await expect(dialog.getByText("Batch Flavor Variant")).toHaveCount(0);
  await expect(dialog.getByRole("button", { name: /flavor to cart/i })).toHaveCount(0);
  await dialog.getByRole("button", { name: /Add Prebiotic Gut Matrix 50B to cart/ }).click();
  await visit(page, "/cart");
  await expect(page.getByText(/50B CFU/)).toBeVisible();
});

test("category search and all internal route links resolve", async ({ page, request, baseURL }) => {
  await visit(page, "/categories");
  const search = page.getByPlaceholder("Search formula, compound or category...");
  await search.fill("omega");
  await expect(page.getByRole("heading", { name: /Vitamins & Daily Minerals/ })).toBeVisible();
  await search.fill("no-such-formula");
  await expect(page.getByText("No categories match your search. Try a different term.")).toBeVisible();

  const hrefs = await page.locator('a[href^="/"]').evaluateAll((links) => Array.from(new Set(links.map((link) => (link as HTMLAnchorElement).getAttribute("href")!.split("#")[0]))));
  const invalid: string[] = [];
  for (const href of hrefs) {
    if (!href || href.startsWith("//")) continue;
    const response = await request.get(new URL(href, baseURL).toString());
    if (response.status() >= 400) invalid.push(`${response.status()} ${href}`);
  }
  expect(invalid).toEqual([]);
});

test("product and site routes render without uncaught JavaScript exceptions", async ({ page }) => {
  for (const route of routes) {
    await visit(page, route);
    await expect(page.locator("header").first()).toBeVisible();
    await expect(page.locator("main")).toBeVisible();
    const width = await page.evaluate(() => ({ body: document.documentElement.scrollWidth, view: innerWidth }));
    expect(width.body, `horizontal overflow on ${route}`).toBeLessThanOrEqual(width.view);
  }
  const info = diagnostics.get(page);
  expect(info?.pageErrors, "uncaught page errors").toEqual([]);
});
