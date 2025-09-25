import{test, expect} from '@playwright/test';
import { BasePage } from './basePage';
import testData from '../tests/data/testData.json';
import * as helper from '../tests/utils/helper'
import { ENV } from "../tests/utils/env";
import { applocators } from '../tests/locators/subscription.locator';

export class newCouponPage extends BasePage{

async newCoupon() {
await this.click(applocators.Coupon.newCouponLink);
await expect(this.locator(applocators.Coupon.title)).toContainText("Create a new coupon");
console.log(await this.locator(applocators.Coupon.couponCode).getAttribute('placeholder'));
await this.locator(applocators.Coupon.couponCode).fill(testData.Coupon.Code);
console.log(await this.locator(applocators.Coupon.Description).getAttribute('placeholder'));
await this.locator(applocators.Coupon.Description).fill(testData.Coupon.Description);
await expect(this.locator(applocators.Coupon.OnStatusToggle)).toHaveClass(/enabled/);
await this.locator(applocators.Coupon.OnStatusToggle).click();
await expect(this.locator(applocators.Coupon.OffStatusToggle)).toHaveClass(/disabled/);
await this.locator(applocators.Coupon.OffStatusToggle).click();
await this.locator(applocators.Coupon.DiscountAmmount).fill(testData.Coupon.DiscountAmount);
await this.locator(applocators.Coupon.StartDate).click();
await helper.selectdate(this.page, 10, false,".flatpickr-calendar.open");
await this.locator(applocators.Coupon.EndDate).click();
await helper.selectdate(this.page, 50, true,".flatpickr-calendar.open");
//checking & Unchecking the Checkbox
await this.locator(applocators.Coupon.FreeShipping).click();
await expect(this.locator(applocators.Coupon.FreeShipping)).toBeChecked();
//await this.locator(applocators.Coupon.FreeShipping).click();
//expect(await this.locator(applocators.Coupon.FreeShipping).isChecked).toBeFalsy();
await this.locator(applocators.Coupon.FixedDiscountToEntireOrder).click();
await this.locator(applocators.Coupon.MinimumPurchaseAmount).fill(testData.Coupon.MinimumPurchaseAmount)
await this.locator(applocators.Coupon.MinimumPurchaseQty).fill(testData.Coupon.MinimumPurchaseQty);
await this.locator(applocators.Coupon.AddProductLink).click();
await this.locator(applocators.Coupon.CategoryPopup).click();
await applocators.Coupon.CategoryType.Kids(this.page).click();
await this.locator(applocators.Coupon.MinimumQuantity).fill(testData.Coupon.MinimumQuantity);
await this.locator(applocators.Coupon.selectDefaultDropDown).click();
await this.locator(applocators.Coupon.selectDropDownOption).click();
await this.locator(applocators.Coupon.CustomerEmail).fill(testData.Coupon.CustomerEmail);
await this.locator(applocators.Coupon.CustomerPurchase).fill(testData.Coupon.CustomerPurchase);
await this.locator(applocators.Coupon.CouponSave).click();














 }
}
