import { test, expect } from "@playwright/test";

test("TC_Signup_001 - Signup with valid credentials", async ({ page }) => {
  test.setTimeout(60000);

  const email = `user${Date.now()}@test.com`;

  await page.goto("https://automationexercise.com/login");

  await page.fill('[data-qa="signup-name"]', "Ice Man");
  await page.fill('[data-qa="signup-email"]', email);

  await page.click('[data-qa="signup-button"]');

  await page.check("#id_gender1");

  await page.fill("#password", "password123");

  await page.selectOption("#days", "1");
  await page.selectOption("#months", "1");
  await page.selectOption("#years", "2000");

  await page.fill("#first_name", "Ice");
  await page.fill("#last_name", "Man");
  await page.fill("#address1", "301 Test Street");

  await page.selectOption("#country", "United States");

  await page.fill("#state", "Tottenham");
  await page.fill("#city", "London");
  await page.fill("#zipcode", "012123");
  await page.fill("#mobile_number", "00441216767770");

  await page.click('[data-qa="create-account"]');

  await expect(page.locator('h2:has-text("Account Created!")')).toBeVisible();
});
