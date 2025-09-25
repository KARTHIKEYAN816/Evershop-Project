import { expect } from "@playwright/test";
import { BasePage } from "./basePage";
import { applocators } from "../tests/locators/subscription.locator";

export class CSignupPage extends BasePage {
async openNewCustomerForm() {
await this.locator(applocators.navSignup).nth(1).click();
await expect(this.locator(applocators.linkCreateAccount)).toBeEnabled();
await this.locator(applocators.linkCreateAccount).click();
}
async registerNewUser(name: string, Email: string, Password: string) {
await this.locator(applocators.fullNameInput).fill(name);
await this.locator(applocators.emailInput).fill(Email);
await this.locator(applocators.passwordInput).fill(Password);
await this.locator(applocators.signupButton).click();
}
}