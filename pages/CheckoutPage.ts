import { Page } from '@playwright/test';

export class CheckoutPage {
  private readonly page: Page;
  private readonly firstNameInput = '[data-test="firstName"]';
  private readonly lastNameInput = '[data-test="lastName"]';
  private readonly postalCodeInput = '[data-test="postalCode"]';
  private readonly continueBtn = '[data-test="continue"]';
  private readonly finishBtn = '[data-test="finish"]';
  private readonly confirmationHeader = '.complete-header';

  constructor(page: Page) {
    this.page = page;
  }

  async fillInfo(firstName: string, lastName: string, postalCode: string) {
    await this.page.locator(this.firstNameInput).fill(firstName);
    await this.page.locator(this.lastNameInput).fill(lastName);
    await this.page.locator(this.postalCodeInput).fill(postalCode);
    await this.page.locator(this.continueBtn).click();
  }

  async finish() {
    await this.page.locator(this.finishBtn).click();
  }

  async getConfirmation() {
    return this.page.locator(this.confirmationHeader);
  }
}
