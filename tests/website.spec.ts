import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const pages = [
  "/",
  "/about",
  "/project-management",
  "/our-approach",
  "/contact",
];
test("internal page navigation settles at the top and preserves enquiry anchors", async ({
  page,
}) => {
  await page.setViewportSize({ width: 650, height: 650 });
  await page.goto("/");
  await page
    .getByRole("link", { name: "Explore project management", exact: true })
    .click();
  await expect(page).toHaveURL(/\/project-management$/);
  // Catch a delayed smooth scroll left over from the previous page's focused CTA.
  await page.waitForTimeout(1200);
  expect(await page.evaluate(() => scrollY)).toBeLessThan(5);
  await page
    .getByRole("link", { name: "Discuss your project", exact: true })
    .click();
  await expect(page).toHaveURL(/\/contact#enquiry$/);
  await expect
    .poll(() =>
      page.locator("#enquiry").evaluate((el) => {
        const top = el.getBoundingClientRect().top;
        return top > 80 && top < 300;
      }),
    )
    .toBe(true);
});
test("all five routes render accessible, honest content and real destinations", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const route of pages) {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main")).toBeVisible();
    expect(await page.locator("body").innerText()).not.toMatch(
      /carbon neutral|net.zero|certified green|coming soon|fish farming|mining services|award.winning/i,
    );
    const links = await page
      .locator('a[href^="/"]')
      .evaluateAll((elements) =>
        elements.map((el) => el.getAttribute("href")!.split("#")[0]),
      );
    expect(links.every((link) => pages.includes(link))).toBe(true);
    const accessibility = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      accessibility.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
  }
  expect(errors).toEqual([]);
});
test("responsive matrix has no document overflow, clipped headings or failed images", async ({
  page,
}) => {
  for (const width of [320, 360, 375, 390, 430, 768, 1024, 1366, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of pages) {
      await page.goto(route);
      await page.emulateMedia({ reducedMotion: "reduce" });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        `${route} overflow at ${width}`,
      ).toBe(true);
      const clipped = await page.locator("h1,h2,h3").evaluateAll((nodes) =>
        nodes
          .filter((n) => {
            const r = n.getBoundingClientRect();
            return (
              r.left < -1 ||
              r.right > innerWidth + 1 ||
              n.scrollWidth > n.clientWidth + 2
            );
          })
          .map((n) => n.textContent),
      );
      expect(clipped, `${route} clipped headings at ${width}`).toEqual([]);
      await page.evaluate(async () => {
        await Promise.all(
          Array.from(document.images)
            .filter((i) => i.loading !== "lazy")
            .map((i) => i.decode().catch(() => {})),
        );
      });
      const bad = await page
        .locator("img")
        .evaluateAll((nodes) =>
          nodes
            .filter(
              (i) =>
                i instanceof HTMLImageElement &&
                i.complete &&
                i.naturalWidth === 0,
            )
            .map((i) => (i as HTMLImageElement).src),
        );
      expect(bad).toEqual([]);
      if ([390, 1366].includes(width)) {
        await page.screenshot({
          path: `../../work/qa/${route === "/" ? "home" : route.slice(1)}-${width}.png`,
          fullPage: true,
        });
      }
    }
  }
});
test("mobile menu is keyboard accessible, closes with Escape and follows navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Open navigation" }),
  ).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "About" })
    .click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("dialog")).not.toBeVisible();
});
test("enquiry validates and downloads a draft without a fake send", async ({
  page,
}) => {
  await page.goto("/contact");
  const form = page.locator("form");
  await form.getByRole("button", { name: "Download enquiry draft" }).click();
  await expect(form.getByRole("alert")).toContainText(
    "check the highlighted fields",
  );
  await expect(page.locator("#name")).toHaveAttribute("aria-invalid", "true");
  await page.getByLabel("Full name", { exact: true }).fill("Website Test");
  await page
    .getByLabel("Phone number", { exact: true })
    .fill("+263 770 000 000");
  await page
    .getByLabel("Email address", { exact: true })
    .fill("test@example.com");
  await page
    .getByLabel("Project location", { exact: true })
    .fill("Test location");
  await page
    .getByLabel("Project type", { exact: true })
    .selectOption("Residential");
  await page
    .getByLabel("Project description", { exact: true })
    .fill("A test project enquiry for validating the local draft download.");
  await page.getByRole("checkbox").check();
  const downloadPromise = page.waitForEvent("download");
  await form.getByRole("button", { name: "Download enquiry draft" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("Greensolve-Project-Enquiry.txt");
  await expect(form.getByRole("status")).toContainText("has not been sent");
});
test("server rejects invalid enquiries and reports missing delivery honestly", async ({
  request,
}) => {
  const bad = await request.post("/api/enquiry", { data: { name: "x" } });
  expect(bad.status()).toBe(422);
  const valid = {
    name: "Website Test",
    phone: "+263770000000",
    email: "test@example.com",
    location: "Test location",
    projectType: "Residential",
    description:
      "This is an automated test of the missing configuration response.",
    consent: true,
  };
  const unconfigured = await request.post("/api/enquiry", { data: valid });
  expect(unconfigured.status()).toBe(503);
  expect(await unconfigured.json()).toHaveProperty(
    "error",
    expect.stringContaining("has not been sent"),
  );
  const cross = await request.post("/api/enquiry", {
    data: valid,
    headers: { origin: "https://unrelated.example" },
  });
  expect(cross.status()).toBe(403);
  const honeypot = await request.post("/api/enquiry", {
    data: { ...valid, website: "spam" },
  });
  expect(honeypot.status()).toBe(422);
});
test("gallery manual control and keyboard movement work, reduced motion pauses autoplay", async ({
  page,
}) => {
  await page.goto("/");
  await page.emulateMedia({ reducedMotion: "reduce" });
  const track = page.getByLabel("Photographs, swipe or use arrow keys");
  await track.scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Next photograph" }).click();
  await expect
    .poll(() => track.evaluate((el) => el.scrollLeft))
    .toBeGreaterThan(100);
  await expect(
    page.getByRole("button", { name: "Play slideshow" }),
  ).toBeDisabled();
  await track.focus();
  await page.keyboard.press("ArrowLeft");
  await expect
    .poll(() => track.evaluate((el) => el.scrollLeft))
    .toBeLessThan(50);
});
test("project scope details expand and navigation responds to scroll reversal", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByText("Project Planning", { exact: true }).click();
  await expect(page.locator("details").first()).toHaveAttribute("open", "");
  await page.evaluate(() => window.scrollTo(0, 1800));
  await expect(page.locator("header")).toHaveClass(/is-hidden/);
  await page.evaluate(() => window.scrollTo(0, 1500));
  await expect(page.locator("header")).not.toHaveClass(/is-hidden/);
});
