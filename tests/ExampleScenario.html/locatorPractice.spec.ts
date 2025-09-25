import { test, expect } from '@playwright/test';
import * as path from 'path';


test.describe('Playwright gajanan Practice Tests', () => {

const baseURL = 'file:///D:/Automation/locator2.html';   

test.beforeEach(async ({ page }) => {
  await page.goto(baseURL);
});

// Locator by Role
test("locator by Role", async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Playwright Locator Training' })).toBeVisible();
});

});
