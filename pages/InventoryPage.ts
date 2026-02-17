import { Page } from '@playwright/test';

export class InventoryPage {
  private readonly addToCartBtnBase = '[data-test="add-to-cart-';
  private readonly cartIcon = '.shopping_cart_link';
  private readonly removeFromCartBtnBase = '[data-test="remove-';
  private readonly cartBadge = '.shopping_cart_badge';
  private readonly inventoryList = '.inventory_list';
  private readonly page: Page;
  async isInventoryListVisible() {
    return this.page.locator(this.inventoryList).isVisible();
  }

  constructor(page: Page) {
    this.page = page;
  }

  async addToCart(productDataTestId: string) {
    const selector = `${this.addToCartBtnBase}${productDataTestId}"]`;
    await this.page.locator(selector).click();
  }

  async goToCart() {
    await this.page.locator(this.cartIcon).click();
  }

  async removeFromCart(productDataTestId: string) {
    const selector = `${this.removeFromCartBtnBase}${productDataTestId}"]`;
    await this.page.locator(selector).click();
  }

  async getCartBadge() {
    return this.page.locator(this.cartBadge);
  }
}
