import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { USERS } from '../../config/testData';

test('Smoke: Login to saucedemo.com', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  await loginPage.goto();
  await loginPage.login(USERS.valid.username, USERS.valid.password);
  await expect(page).toHaveURL(/.*inventory/);
  await expect(await inventoryPage.isInventoryListVisible()).toBeTruthy();
});
