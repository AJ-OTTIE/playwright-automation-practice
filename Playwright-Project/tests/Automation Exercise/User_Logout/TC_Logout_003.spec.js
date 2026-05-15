import { test, expect } from "@playwright/test";

test("TC_Logout_001 - Logout successfully", async ({ page }) => {
  test.setTimeout(60000);

  // Open login page
  await page.goto("https://automationexercise.com/login");

  // Login with existing account
  await page.fill('[data-qa="login-email"]', "user1778828181042@test.com");
  await page.fill('[data-qa="login-password"]', "password123");

  // Click login button
  await page.click('[data-qa="login-button"]');

  // Verify login worked
  await expect(page.locator("text=Logged in as")).toBeVisible();

  // Click logout
  await page.click("text=Logout");

  // Verify user returned to login page
  await expect(page).toHaveURL(/login/);

  // Optional stronger assertion
  await expect(page.locator('text="Login to your account"')).toBeVisible();
});
