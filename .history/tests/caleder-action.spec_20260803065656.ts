import {test,expect} from "@playwright/test";

test.describe("date selection",() => {
     test('pick the correct date', async({page}) => {
          await page.goto("https://testautomationpractice.blogspot.com/");
          console.log("https://testautomationpractice.blogspot.com/");
          await page.waitForLoadState('domcontentloaded');
          await page.locator('//input[@id="datepicker"]').clear();
          await page.waitForTimeout(5000);
          await page.locator('//input[@id="datepicker"]').click();
          await page.locator('//td[@data-month="6" and @data-year="2026"]//a[@data-date="20"]').click();
          await page.waitForTimeout(5000);
          await expect(page.locator('//input[@id="datepicker"]')).toHaveValue("07/20/2026");
      })
})