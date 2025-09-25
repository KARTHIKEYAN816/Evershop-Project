import { test, expect, Page } from "@playwright/test";
    import { getLocator, applocators } from "./locators/subscription.locator";
    import testData from "./data/testData.json";
    import * as helper from "./utils/helper";
    import { ENV } from "./utils/env";
    import { error } from "console";
 
    test.beforeEach(async({page})=>
    {
        await page.goto(ENV.adminURL);
        await getLocator(page, applocators.adminEmailInput).fill(testData.admin.email);
        await getLocator(page, applocators.adminPasswordInput).fill(testData.admin.password);
        await getLocator(page, applocators.adminSigninButton).click();
    });
    
    test("search data ", async ({ page }) => {
        await getLocator(page, applocators.customersLink).click();
        await helper.findRecordAndClick(page, 'testuser+1756572371054@example.com');
    });
 
    test("handle dates", async ({ page }) => {
 
        // click on the new coupon
        await getLocator(page, applocators.coupon1).click();
        await applocators.newCouponLink(page).click();
        await page.getByRole('textbox', { name: 'Start date' }).click();
        await helper.selectdate(page, 10, true, ".flatpickr-calendar.open");
        await page.getByRole('textbox', { name: 'End date' }).click();
        await helper.selectdate(page, 30, false, ".flatpickr-calendar.open");
 
    });
