import {test,expect} from "@playwright/test";

test.describe("date selection",() => {
     test('pick the correct date', async({page}) => {
          await page.goto("https://testautomationpractice.blogspot.com/");
          await page.waitForLoadState('networkidle');
          await page.locator('//input[@id="datepicker"]').clear();
          await page.locator('//input[@id="datepicker"]').fill('07/08/2026');
          await expect(page.locator('//input[@id="datepicker"]')).toHaveValue("07/08/2026");
      })
})