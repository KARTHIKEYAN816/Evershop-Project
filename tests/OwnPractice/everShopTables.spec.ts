import{test, expect}from '@playwright/test';
import { SignupPage as SignupPageClass } from '../../pages/signUpPage';
import { applocators } from '../locators/subscription.locator';

let signUpPage: SignupPageClass;
test('ProductTableValidation', async ({ page }) => {
	signUpPage = new SignupPageClass(page);
	await signUpPage.adminLogin();
	await page.getByRole('link', { name: 'Products', exact: true }).click();

    // Get all table rows
    const rows = await page.locator('.listing.sticky tbody tr:visible');
    const rowCount = await rows.count();
    for (let i = 0; i < rowCount; i++) {
        const columns = rows.nth(i).locator('td:visible');
        const columnCount=await columns.count();
        for(let j=0; j<columnCount;j++){
            const cellvalue=await columns.nth(j).textContent();
            console.log(cellvalue);
        if(cellvalue?.includes('shirt_1760851517004')){
            const shirtPrice=await columns.nth(3).textContent();
            console.log('shirt is available and its price is'+shirtPrice);
        }
        }
    }
});