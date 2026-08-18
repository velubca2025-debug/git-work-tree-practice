import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://demoqa.com/');
   await page.locator("xpath:*[text()='Elements']/ancestor::a").click();
   await page.locator("xpath:*[contains(text(),'Web Tables')]/ancestor::a").click();
   
});


//table//tbody//tr[1]//td[7]//span[@title="Edit"]