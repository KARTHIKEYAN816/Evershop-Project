import { expect } from "@playwright/test";
import { BasePage } from "./basePage";
import { applocators } from "../tests/locators/subscription.locator";
import testData from "../tests/data/testData.json";
import { ENV } from "../tests/utils/env";
import * as helper from "../tests/utils/helper";

export class newProductPage extends BasePage {
  
  //Navigating to new product page
  async navigateToNewProduct(): Promise<void> {
    await this.click(applocators.product.newProductLink);
  }

  //Generating unique product data
  private generateUniqueProductData(baseData: typeof testData.product) {
    const uniqueSuffix = Date.now().toString();
    return {
      ...baseData,
      Name: `${baseData.Name}_${uniqueSuffix}`,
      SKU: `${baseData.SKU}_${uniqueSuffix}`,
      urlKeyInput: `${baseData.urlKeyInput}${uniqueSuffix}`,
      metaTitleInput: `${baseData.metaTitleInput}${uniqueSuffix}`,
      metaKeywordsInput: `${baseData.metaKeywordsInput}${uniqueSuffix}`,
      metaDescriptionInput: `${baseData.metaDescriptionInput}_${uniqueSuffix}`,
    };
  }

  //Fill basic product information
  async fillBasicProductInfo(productData: {
    Name: string;
    SKU: string;
    Price: string;
    Weight: string;
  }): Promise<void> {
    await this.fill(applocators.product.nameInput, productData.Name);
    await this.fill(applocators.product.skuInput, productData.SKU);
    await this.fill(applocators.product.priceInput, productData.Price);
    await this.fill(applocators.product.weightInput, productData.Weight);
  }

  //Select product category
  async selectCategory(categorySelector: (page: any) => any): Promise<void> {
    await this.click(applocators.product.categoryLink);
    await categorySelector(this.page).click();
  }

  //Set product status (enabled/disabled)
  async setProductStatus(enabled: boolean): Promise<void> {
    if (enabled) {
      await this.click(applocators.product.enabledToggle);
    } else {
      await this.click(applocators.product.disabledToggle);
    }
  }

  //Set product visibility
  async setProductVisibility(visible: boolean): Promise<void> {
    if (visible) {
      await this.click(applocators.product.visibleToggle);
    } else {
      await this.click(applocators.product.NotVisibleToggle);
    }
  }

  //Set product stock availability
  async setStockAvailability(available: boolean): Promise<void> {
    if (available) {
      await this.click(applocators.product.StockAvailabilityToggle);
    } else {
      await this.click(applocators.product.NoStockAvailabilityToggle);
    }
  }

  //Configure product inventory
  async setProductQuantity(quantity: string): Promise<void> {
    await this.fill(applocators.product.quantityInput, quantity);
  }

  //Select product variants (colors and sizes)
  async selectProductVariants(): Promise<void> {
    await helper.selectEachColorSizeCombination(
      applocators.product.selectColor(this.page),
      applocators.product.selectSize(this.page)
    );
  }

  //Upload product images
  async uploadProductImages(imagePaths: string[]): Promise<void> {
    for (const imagePath of imagePaths) {
      await helper.selectImage(this.locator(applocators.product.Image), imagePath);
    }
  }

  //Fill SEO meta information
  async fillSEOInformation(metaData: {
    urlKey: string;
    metaTitle: string;
    metaKeywords: string;
    metaDescription: string;
  }): Promise<void> {
    await this.locator(applocators.product.urlKeyInput).fill(metaData.urlKey);
    await this.locator(applocators.product.metaTitleInput).fill(metaData.metaTitle);
    await this.locator(applocators.product.metaKeywordsInput).fill(metaData.metaKeywords);
    await this.fill(applocators.product.metaDescriptionInput, metaData.metaDescription);
  }

  //Save the product and verify success
  async saveProduct(): Promise<void> {
    await this.click(applocators.product.saveButton);
    await helper.ProductSaveToaster(this.page);
  }

  //Complete workflow to add a new product with all details
  async addingNewProduct(): Promise<void> {
    const uniqueProduct = this.generateUniqueProductData(testData.product);

    // Navigate to new product page
    await this.navigateToNewProduct();

    // Fill basic product information
    await this.fillBasicProductInfo({
      Name: uniqueProduct.Name,
      SKU: uniqueProduct.SKU,
      Price: uniqueProduct.Price,
      Weight: uniqueProduct.Weight,
    });

    // Select category
    await this.selectCategory(applocators.product.CategoryMen);

    // Configure product settings
    await this.setProductStatus(true);
    await this.setProductVisibility(true);
    await this.setStockAvailability(true);

    // Set inventory
    await this.setProductQuantity(uniqueProduct.Quantity);

    // Configure variants
    await this.selectProductVariants();

    // Upload images
    await this.uploadProductImages([ENV.filePath1, ENV.filepath2]);

    // Fill SEO information
    await this.fillSEOInformation({
      urlKey: uniqueProduct.urlKeyInput,
      metaTitle: uniqueProduct.metaTitleInput,
      metaKeywords: uniqueProduct.metaKeywordsInput,
      metaDescription: uniqueProduct.metaDescriptionInput,
    });

    // Save and verify
    await this.saveProduct();
  }

  //Add a product with custom data
  async addCustomProduct(productData: Partial<typeof testData.product>): Promise<void> {
    const mergedData = { ...testData.product, ...productData };
    const uniqueProduct = this.generateUniqueProductData(mergedData);

    await this.navigateToNewProduct();
    await this.fillBasicProductInfo({
      Name: uniqueProduct.Name,
      SKU: uniqueProduct.SKU,
      Price: uniqueProduct.Price,
      Weight: uniqueProduct.Weight,
    });

    await this.selectCategory(applocators.product.CategoryMen);
    await this.setProductStatus(true);
    await this.setProductVisibility(true);
    await this.setStockAvailability(true);
    await this.setProductQuantity(uniqueProduct.Quantity);
    await this.selectProductVariants();
    await this.uploadProductImages([ENV.filePath1, ENV.filepath2]);
    await this.fillSEOInformation({
      urlKey: uniqueProduct.urlKeyInput,
      metaTitle: uniqueProduct.metaTitleInput,
      metaKeywords: uniqueProduct.metaKeywordsInput,
      metaDescription: uniqueProduct.metaDescriptionInput,
    });
    await this.saveProduct();
  }
}