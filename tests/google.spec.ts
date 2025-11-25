import { test, expect } from "@playwright/test";

test("Google search shows results", async ({ page }) => {
    await page.goto("https://www.google.com");

    const agreeBtn = page.getByRole("button", { name: /accept/i });
    if (await agreeBtn.isVisible().catch(() => false)) {
        await agreeBtn.click();
    }

    await page.locator("textarea[name='q']").fill("Playwright testing");

    await page.keyboard.press("Enter");

    const results = page.locator("#search");
    await expect(results).toBeVisible();

    await expect(page.locator("text=Playwright")).toBeVisible();
});