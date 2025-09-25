import { test, expect } from "@playwright/test";
import { getLocator, applocators } from "./locators/subscription.locator.ts";
import testData from "./data/testData.json";
import * as helper from "./utils/helper.ts";
import { ENV } from "./utils/env.ts";
    
test("AddingNewProduct", async ({page}) => {
      await page.goto(ENV.adminURL);
      await getLocator(page, applocators.adminEmailInput).fill(
        testData.admin.email
      );
      await getLocator(page, applocators.adminPasswordInput).fill(
        testData.admin.password
      );
      await getLocator(page, applocators.adminSigninButton).click();

      await expect(
        getLocator(page, applocators.customersLink)
      ).toBeVisible();
      await expect(page).toHaveURL(ENV.baseURL + "/admin");

      const EnableRadio  =page.locator('label[for ="status1"]');
      const DisableRadio = page.locator('label[for ="status0"]');      
      await page.getByRole('link', { name: 'Products', exact: true }).click();
      await page.locator('div').filter({ hasText: /^New Product$/ }).getByRole('link').click();
      await page.getByRole('textbox', { name: 'Name' }).fill('New Shirt');
      await page.getByPlaceholder('SKU').fill('NS-7589');
      await page.getByPlaceholder('Price').fill('3.51');
      await page.getByPlaceholder('Weight').fill('0.5');
      await page.getByRole('link', { name: 'Select category' }).click();
      await page.locator('div').filter({ hasText: /^MenSelect$/ }).getByRole('button').click();
      await page.getByLabel('Tax class').selectOption('1');
      await page.locator('#images').getByRole('img').setInputFiles(ENV.filePath1);
       await page.locator('.h-5.w-5').setInputFiles(ENV.filepath2);
      //handling Radio buttons
      await DisableRadio.click();
      await EnableRadio.click();
      await expect(EnableRadio).toBeChecked();
      //adding quantity
      await page.getByPlaceholder('Quantity').fill('15');
      await expect(page.locator('#group_id')).toContainText('Default');
      
      //Colour selection
      // const colourSelect = page.locator("select[id='attributes[0][value]']");
      // const colourValueAttrs = await colourSelect.locator('option').evaluateAll(
      //   options => options.map(option => (option as HTMLOptionElement).value)
      // );

      // for (const value of colourValueAttrs) {
      //   if (value.trim() !== "") { // Skip empty values
      //     await colourSelect.selectOption(value);
      //   }
      // }

const colourSelect = page.locator("select[id='attributes[0][value]']");
const Allsizes= page.locator("select[id='attributes[1][value]']");
const colourValueAttrs = await colourSelect.evaluate(select =>
  Array.from((select as HTMLSelectElement).options)
    .map(option => option.value)
    .filter(value => value.trim() !== "")
);

for (const value of colourValueAttrs) {
  await colourSelect.selectOption(value);


//selecting all sizes

const size= await Allsizes.evaluate(select => Array.from((select as HTMLSelectElement).options)
.map(Option=>Option.value).filter(value=>value.trim() !==""));


for(const value of size){
  await Allsizes.selectOption(value);
  const SelectedSize= await Allsizes.inputValue();
  console.log("Value "+ SelectedSize +" is selected")
  await expect(Allsizes).toHaveValue(value);
}
}


//Search engine optimize
await page.locator('#urlKey').fill('Shirt Yellow');
await page.locator('#metaTitle').fill('Shirt');
await page.locator('#metaKeywords').fill('Yellow');
await page.locator('#meta_description').fill('Mens Yellow color full sleeve shirt');

//Saving New Product
await page.locator('.button.primary').click();

});