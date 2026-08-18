import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.waitForTimeout(5000);
  await page.goto('https://demoqa.com/');
  await page.waitForTimeout(5000);
 await page.locator("//*[text()='Elements']/ancestor::a").click();
   await page.waitForTimeout(5000);
   await page.locator("//*[contains(text(),'Web Tables')]/ancestor::a").click();
await page.waitForTimeout(5000);
   await page.locator("//table//tbody//tr[1]//td[7]//span[@title='Edit']").click();
   await page.pause();

   await expect(page.getByText("Registration Form")).toBeVisible();
});


