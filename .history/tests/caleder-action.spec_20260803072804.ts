import {test,expect} from "@playwright/test";

test.describe("date selection",() => {
     test('pick the correct date', async({page}) => {
              await page.waitForLoadState('load');
          await page.goto("https://testautomationpractice.blogspot.com/");
          console.log("https://testautomationpractice.blogspot.com/");
          await page.waitForLoadState('domcontentloaded');
          await page.locator('//input[@id="datepicker"]').clear();
          await page.waitForTimeout(5000);
          await page.locator('//input[@id="datepicker"]').click();
          
         const july = page.locator("//div[@class='ui-datepicker-title']//span[text()='December']");
const nextButton = page.locator('//a[@class="ui-datepicker-next ui-corner-all"]');

for (let i = 0; i < 12; i++) {
    if (await july.isVisible()) {
        break;
    }

    await nextButton.click();
}


          await page.locator('//td[@data-month="11" and @data-year="2026"]//a[@data-date="20"]').click();
          await page.waitForTimeout(5000);
          await expect(page.locator('//input[@id="datepicker"]')).toHaveValue("12/20/2026");
      })
})