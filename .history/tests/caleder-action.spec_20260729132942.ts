import {test,expect} from "@playwright/test";

test.describe("date selection",() => {
     test('pick the correct date', async({page}) => {
          await page.goto("https://testautomationpractice.blogspot.com/");
          await page.waitForTimeout(5000);
        //   await page.locator("//div[@id='blog-pager']//a[text()='Home']").scrollIntoViewIfNeeded();
        // Jump straight to the bottom of the page
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

      })
})