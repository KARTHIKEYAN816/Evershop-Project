import { test, expect } from "@playwright/test";
import { getLocator } from "C:/Automation/Playwright-Karthikeyan-/tests/locators/subscription.locator";
import testData from "C:/Automation/Playwright-Karthikeyan-/tests/data/testData.json";
import * as helper from "C:/Automation/Playwright-Karthikeyan-/tests/utils/helper";
import { ENV } from "C:/Automation/Playwright-Karthikeyan-/tests/utils/env";
 
const randomEmail = helper.generateRandomEmail(testData.user.email);

test('Slider',async({page})=>{
      await page.goto("file:///D:/Automation/locator2.html");
      const value='3';

      await page.getByTestId('input-range').fill(value);
      //await expect(page.locator('#ratingValue')).toHaveAttribute('3')
      //await console.log(value);
      
      await expect(page.getByTestId('add-form').getByText(value)).toBeVisible();
      await page.pause();
});
