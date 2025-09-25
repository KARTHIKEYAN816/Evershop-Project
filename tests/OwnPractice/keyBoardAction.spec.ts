import{test, expect} from '@playwright/test'
test('Copy&Paste',async({page})=>{
    await page.goto('file:///D:/Automation/locator2.html');
const source =page.getByTestId('input-name');
const target =page.getByTestId('search-input');
  await source.fill('Test Text');
  await page.keyboard.press('Control+A');
  await page.keyboard.press('Control+C');
  await target.click();
  await page.keyboard.press('Control+V');
  
});