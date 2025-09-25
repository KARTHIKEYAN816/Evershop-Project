import{test,expect} from '@playwright/test';
import { SignupPage as SignupPageClass } from '../pages/signUpPage';
import { newProductPage } from '../pages/newProductPage';
import { newCouponPage } from '../pages/newCouponPage';
import { BasePage } from '../pages/basePage';
import { ENV } from './utils/env';
import { getLocator, applocators } from "./locators/subscription.locator";
import testData from "./data/testData.json";
import * as helper from "./utils/helper";

let basePage: BasePage;
let NewProductPage : newProductPage;
let signupPage: SignupPageClass;
let NewCouponPage:newCouponPage;
test.describe('NewProduct&Coupen',()=>{

test.beforeEach(async({page})=>{
    
    signupPage = new SignupPageClass(page);
    await signupPage.adminLogin();
});

test('Adding NewProduct',async({page})=>{
    NewProductPage = new newProductPage(page);
    await NewProductPage.addingNewProduct();
    
});

test.only('Adding New Coupon',async ({page})=>{
    NewCouponPage = new newCouponPage(page);
    await NewCouponPage.newCoupon();
    // await page.pause();
})

});