import { Given,When, Then, Before,After } from "@cucumber/cucumber";
import { chromium,Browser,Page } from "@playwright/test";
import { CSignupPage } from "../../pages/cucumberSignupPage";
import { ENV } from "../utils/env";
import testData from "../data/testData.json";
import { generateRandomEmail } from "../utils/helper";


let browser:Browser;
let page:Page;
let signupPage:CSignupPage;

// Before(async function () {
// 	browser = await chromium.launch({ headless: false });
// 	const context = await browser.newContext();
// 	page = await context.newPage();
// });

// Given('I open the signin page', async function () {
//   // Add code to navigate to the signin page using Playwright
//   await this.page.goto('https://your-app-url/signin');
// });


Given("I navigate to the homepage", async function () {
  browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  page = await context.newPage();
    signupPage = new CSignupPage(page);
  await signupPage.navigateTo(ENV.baseURL);
});

When ("I open new subs provide data name{string} ,email{string} , and password{string}",
async function(name: string, Email: string, Password: string){
const randomEmail = generateRandomEmail(testData.user.email);
await signupPage.openNewCustomerForm();
await signupPage.registerNewUser(name, randomEmail, Password);
});
Then ("I should be regesterwd as new user.", async function(){

await signupPage.verifyUrl(ENV.baseURL)
});