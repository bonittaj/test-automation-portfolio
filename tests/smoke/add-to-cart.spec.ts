import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { USERS, PRODUCTS } from '../../config/testData';

test('Add Sauce Labs Backpack to cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login(USERS.valid.username, USERS.valid.password);

  await inventoryPage.addToCart(PRODUCTS.backpack);

  // Verify cart badge shows 1 item
  await expect(await inventoryPage.getCartBadge()).toHaveText('1');
});
