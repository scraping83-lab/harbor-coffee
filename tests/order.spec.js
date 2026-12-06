//@ts-check
import { expect, test } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.goto("/");
});
test("the ordering page lists three blends", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "Harbor Coffee" })).toBeVisible();
  await expect(page.locator(".blend")).toHaveCount(3);
});
test("adding a blend updates the cart", async ({ page }) => {
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await expect(page.locator("#count")).toHaveText("1");
  await expect(page.locator("#total")).toHaveText("$17");
  });
test("three blends earn free shipping", async ({ page }) => {
  for (const button of await page.getByRole("button", { name: "Add to cart"}).all()) {
    await button.click();
  }
  await expect(page.locator("#total")).toHaveText("$51");
  await expect(page.locator("#shipping")).toHaveText("Free shipping");
});
  
