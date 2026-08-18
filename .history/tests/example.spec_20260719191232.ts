import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
    await page.waitForTimeout(5000);
  await page.goto('https://demoqa.com/');
  await page.waitForTimeout(5000);
 await page.locator("//*[text()='Elements']/ancestor::a").click();
   await page.waitForTimeout(5000);
   await page.locator("//*[contains(text(),'Web Tables')]/ancestor::a").click();
   await page.waitForTimeout(5000);

   const before_xpath = "//table/tbody/tr[";
   const after_xpath = "]//td[1]";

   for(let i=1;i<=3;i++){
       let string = before_xpath + i + after_xpath;
       const username = await page.locator(string).textContent();
        if(username?.trim().match("Kierra")){
             await page.locator("//table/tbody/tr[3]//td[7]//span[@title='Edit']").click();
             break;
        }
   }
   await expect(page.getByText("Registration Form")).toBeVisible();
});


