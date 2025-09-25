import{test, expect} from '@playwright/test';
test('Drag&Drop',async({page})=>{
    await page.goto("file:///D:/Automation/locator2.html");
    const source =  page.locator('#dragBox')
    const target = page.locator('#dropZone');
    await source.dragTo(target);
  await expect(page.locator("#dropResult")).toHaveText("Dropped successfully!");
     const Text=await page.locator("#dropResult").textContent()
     console.log(Text);
})