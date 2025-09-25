import { test, expect } from "@playwright/test";
import { BasePage } from "./basePage";
import { applocators } from "../tests/locators/subscription.locator";
import testData from "../tests/data/testData.json";
import { ENV } from "../tests/utils/env";
import * as helper from "../tests/utils/helper.ts";

export class newProductPage extends BasePage{

  async addingNewProduct(): Promise<void> {
    // Generate a unique suffix for each execution
    const uniqueSuffix = Date.now().toString();
    const uniqueProduct = {
      ...testData.product,
      Name: `${testData.product.Name}_${uniqueSuffix}`,
      SKU: `${testData.product.SKU}_${uniqueSuffix}`,
      urlKeyInput: `shirt${uniqueSuffix}`,
      metaTitleInput: `newShirt${uniqueSuffix}`,
      metaKeywordsInput: `YellowShirt${uniqueSuffix}`,
      metaDescriptionInput: `Mens shirt${uniqueSuffix}`,
    };

    await this.click(applocators.product.newProductLink);
    await this.locator(applocators.product.nameInput).fill(uniqueProduct.Name);
    await this.locator(applocators.product.skuInput).fill(uniqueProduct.SKU);
    await this.locator(applocators.product.priceInput).fill(uniqueProduct.Price);
    await this.locator(applocators.product.weightInput).fill(uniqueProduct.Weight);
    await this.locator(applocators.product.categoryLink).click();
    await applocators.product.CategoryMen(this.page).click();
    await this.locator(applocators.product.disabledToggle).click();
    await this.locator(applocators.product.enabledToggle).click();
    await this.locator(applocators.product.NotVisibleToggle).click();
    await this.locator(applocators.product.visibleToggle).click();
    await this.locator(applocators.product.NoStockAvailabilityToggle).click();
    await this.locator(applocators.product.StockAvailabilityToggle).click();
    await this.locator(applocators.product.quantityInput).fill(uniqueProduct.Quantity);
    await helper.selectEachColorSizeCombination(
      applocators.product.selectColor(this.page),
      applocators.product.selectSize(this.page)
    );
    await helper.selectImage(this.locator(applocators.product.Image), ENV.filePath1);
    await helper.selectImage(this.locator(applocators.product.Image), ENV.filepath2);
    await this.locator(applocators.product.urlKeyInput).fill(uniqueProduct.urlKeyInput);
    await this.locator(applocators.product.metaTitleInput).fill(uniqueProduct.metaTitleInput);
    await this.locator(applocators.product.metaKeywordsInput).fill(uniqueProduct.metaKeywordsInput);
    await this.locator(applocators.product.metaDescriptionInput).fill(uniqueProduct.metaDescriptionInput);
    await this.locator(applocators.product.saveButton).click();
    await helper.ProductSaveToaster(this.page);







  }
}