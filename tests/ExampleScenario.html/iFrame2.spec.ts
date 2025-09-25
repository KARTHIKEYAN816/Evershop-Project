import{test,expect} from '@playwright/test'
test.describe('Handling Frames & Popup',()=>{
const baseURL="file:///D:/Automation/locator2.html";
test.beforeEach(async({page})=>{
await page.goto(baseURL);

})

test('IFrame',async({page})=>{
   const frameElementHandle = await page.locator('[data-testid="iframe-demo"]').elementHandle();
   if (frameElementHandle) {
     const frame = await frameElementHandle.contentFrame();
     if (frame) {
       console.log(await frame.locator("#iframeInput").getAttribute('placeholder'));
      
       await frame.locator("#iframeInput").fill("Test 5");
       // Scroll down by 200 pixels inside the iframe
       await page.frameLocator('[data-testid="iframe-demo"]').locator('body').evaluate(body => body.scrollBy(0, 400));
     }
   }
  await page.pause();
})


})
