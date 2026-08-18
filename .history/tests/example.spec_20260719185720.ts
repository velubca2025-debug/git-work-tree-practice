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
   const text = "[text()='Kierra']";

   for(let i=1;i<=3;i++){
       let string = before_xpath + i + after_xpath + text;
       const username = await page.locator(string).textContent();
        if(username?.trim().match("Kierra")){
             await page.locator(before_xpath+i+"]//td[7]").click();
             break;
        }
   }
   
   await page.pause();
   await expect(page.getByText("Registration Form")).toBeVisible();
});


