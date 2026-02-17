import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { USERS, PRODUCTS, MESSAGES } from '../../config/testData';

test('Place order for Sauce Labs Backpack (POM)', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // 1. Login
  await loginPage.goto();
  await loginPage.login(USERS.valid.username, USERS.valid.password);

  // 2. Add Sauce Labs Backpack to cart
  await inventoryPage.addToCart(PRODUCTS.backpack);

  // 3. Go to cart
  await inventoryPage.goToCart();

  // 4. Checkout
  await cartPage.checkout();
  await checkoutPage.fillInfo(USERS.valid.firstName, USERS.valid.lastName, USERS.valid.postalCode);

  // 5. Finish order
  await checkoutPage.finish();

  // 6. Verify order confirmation
  await expect(await checkoutPage.getConfirmation()).toHaveText(MESSAGES.orderConfirmation);
});
