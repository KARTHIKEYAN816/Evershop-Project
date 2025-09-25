import{test,expect, Page} from '@playwright/test';

test('tab handling',async({browser,page})=>{
    
const context = await browser.newContext();
const mainPage = await context.newPage();
 await mainPage.goto("file:///D:/Automation/locator2.html");   
 const [page1,page2]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      mainPage.locator('#multiPopupBtn').click()
   
   ])//new page is opened
  
await page1.bringToFront();
await page1.getByRole('link', { name: 'More information...' }).click();
console.log(await page1.title());
console.log(await page1.getByRole('link',{name:'Domains'}).textContent());
await page1.getByRole('link',{name:'Domains'}).click();
    
      // Get count of all links in firstTab
      const links = await page1.locator('a')
      const linkCount = await links.count();
      console.log(`Number of links in page1: ${linkCount}`);
      for (let i = 0; i < linkCount; i++) {
        const link = await links.nth(i).textContent();
        console.log(`Link ${i + 1}: ${link}`);
      }
      console.log(`Lin`)
})