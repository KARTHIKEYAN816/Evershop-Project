import { expect } from '@playwright/test';
import { BasePage } from './basePage';
import testData from '../tests/data/testData.json';
import * as helper from '../tests/utils/helper';
import { ENV } from "../tests/utils/env";
import { applocators } from '../tests/locators/subscription.locator';

//Page Object Model for New Coupon Page - Handles all coupon creation and management operations
export class newCouponPage extends BasePage {

  //Navigate to new coupon page
  async navigateToNewCoupon(): Promise<void> {
    await this.click(applocators.Coupon.newCouponLink);
  }

  //Verify new coupon page title
  async verifyNewCouponPageTitle(): Promise<void> {
    await expect(this.locator(applocators.Coupon.title)).toContainText("Create a new coupon");
  }

  //Fill basic coupon information
  async fillBasicCouponInfo(couponData: {
    code: string;
    description: string;
  }): Promise<void> {
    // Log placeholder values for debugging
    const codePlaceholder = await this.locator(applocators.Coupon.couponCode).getAttribute('placeholder');
    const descPlaceholder = await this.locator(applocators.Coupon.Description).getAttribute('placeholder');
    console.log(`Coupon code placeholder: ${codePlaceholder}`);
    console.log(`Description placeholder: ${descPlaceholder}`);

    await this.fill(applocators.Coupon.couponCode, couponData.code);
    await this.fill(applocators.Coupon.Description, couponData.description);
  }

  //Set coupon status (enabled/disabled)
  async setCouponStatus(enabled: boolean): Promise<void> {
    if (enabled) {
      // Verify current status and toggle if needed
      await expect(this.locator(applocators.Coupon.OnStatusToggle)).toHaveClass(/enabled/);
      await this.click(applocators.Coupon.OnStatusToggle);
      await expect(this.locator(applocators.Coupon.OffStatusToggle)).toHaveClass(/disabled/);
      await this.click(applocators.Coupon.OffStatusToggle);
    }
  }

  //Set discount amount for the coupon
  async setDiscountAmount(amount: string): Promise<void> {
    await this.fill(applocators.Coupon.DiscountAmmount, amount);
  }

  //Set coupon validity dates
  async setCouponDates(startDays: number, endDays: number): Promise<void> {
    // Set start date
    await this.click(applocators.Coupon.StartDate);
    await helper.selectdate(this.page, startDays, false, ".flatpickr-calendar.open");

    // Set end date
    await this.click(applocators.Coupon.EndDate);
    await helper.selectdate(this.page, endDays, true, ".flatpickr-calendar.open");
  }

  //Configure free shipping option
  async setFreeShipping(enableFreeShipping: boolean): Promise<void> {
    if (enableFreeShipping) {
      await this.click(applocators.Coupon.FreeShipping);
      await expect(this.locator(applocators.Coupon.FreeShipping)).toBeChecked();
    }
  }

  //Set discount type to fixed discount
  async setFixedDiscountType(): Promise<void> {
    await this.click(applocators.Coupon.FixedDiscountToEntireOrder);
  }

  //Configure minimum purchase requirements
  async setMinimumPurchaseRequirements(purchaseData: {
    amount: string;
    quantity: string;
  }): Promise<void> {
    await this.fill(applocators.Coupon.MinimumPurchaseAmount, purchaseData.amount);
    await this.fill(applocators.Coupon.MinimumPurchaseQty, purchaseData.quantity);
  }

  //Add product category restriction to coupon
  async addProductCategoryRestriction(
    categorySelector: (page: any) => any,
    minimumQuantity: string
  ): Promise<void> {
    await this.click(applocators.Coupon.AddProductLink);
    await this.click(applocators.Coupon.CategoryPopup);
    await categorySelector(this.page).click();
    await this.locator(applocators.Coupon.MinimumQuantity).fill(minimumQuantity);
  }

  //Configure customer group dropdown
  async selectCustomerGroup(): Promise<void> {
    await this.click(applocators.Coupon.selectDefaultDropDown);
    await this.click(applocators.Coupon.selectDropDownOption);
  }

  //Set customer restrictions
  async setCustomerRestrictions(customerData: {
    email: string;
    purchaseAmount: string;
  }): Promise<void> {
    await this.fill(applocators.Coupon.CustomerEmail, customerData.email);
    await this.fill(applocators.Coupon.CustomerPurchase, customerData.purchaseAmount);
  }

  //Save the coupon
  async saveCoupon(): Promise<void> {
    await this.click(applocators.Coupon.CouponSave);
  }

  //Complete workflow to create a new coupon with all details
  async newCoupon(): Promise<void> {
    // Navigate and verify
    await this.navigateToNewCoupon();
    await this.verifyNewCouponPageTitle();

    // Fill basic information
    await this.fillBasicCouponInfo({
      code: testData.Coupon.Code,
      description: testData.Coupon.Description,
    });

    // Configure status
    await this.setCouponStatus(true);

    // Set discount amount
    await this.setDiscountAmount(testData.Coupon.DiscountAmount);

    // Set validity dates
    await this.setCouponDates(10, 50);

    // Configure free shipping
    await this.setFreeShipping(true);

    // Set discount type
    await this.setFixedDiscountType();

    // Set minimum purchase requirements
    await this.setMinimumPurchaseRequirements({
      amount: testData.Coupon.MinimumPurchaseAmount,
      quantity: testData.Coupon.MinimumPurchaseQty,
    });

    // Add product category restriction
    await this.addProductCategoryRestriction(
      applocators.Coupon.CategoryType.Kids,
      testData.Coupon.MinimumQuantity
    );

    // Select customer group
    await this.selectCustomerGroup();

    // Set customer restrictions
    await this.setCustomerRestrictions({
      email: testData.Coupon.CustomerEmail,
      purchaseAmount: testData.Coupon.CustomerPurchase,
    });

    // Save coupon
    await this.saveCoupon();
  }

  //Create a coupon with custom data
  async createCustomCoupon(couponData: Partial<typeof testData.Coupon>): Promise<void> {
    const mergedData = { ...testData.Coupon, ...couponData };

    await this.navigateToNewCoupon();
    await this.verifyNewCouponPageTitle();

    await this.fillBasicCouponInfo({
      code: mergedData.Code,
      description: mergedData.Description,
    });

    await this.setCouponStatus(true);
    await this.setDiscountAmount(mergedData.DiscountAmount);
    await this.setCouponDates(10, 50);
    await this.setFreeShipping(true);
    await this.setFixedDiscountType();

    await this.setMinimumPurchaseRequirements({
      amount: mergedData.MinimumPurchaseAmount,
      quantity: mergedData.MinimumPurchaseQty,
    });

    await this.addProductCategoryRestriction(
      applocators.Coupon.CategoryType.Kids,
      mergedData.MinimumQuantity
    );

    await this.selectCustomerGroup();

    await this.setCustomerRestrictions({
      email: mergedData.CustomerEmail,
      purchaseAmount: mergedData.CustomerPurchase,
    });

    await this.saveCoupon();
  }

  //Create a simple coupon with minimal configuration
  async createSimpleCoupon(code: string, amount: string): Promise<void> {
    await this.navigateToNewCoupon();
    await this.fillBasicCouponInfo({
      code: code,
      description: `Simple coupon with ${amount} discount`,
    });
    await this.setDiscountAmount(amount);
    await this.saveCoupon();
  }
}
