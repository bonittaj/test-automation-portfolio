import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { USERS } from '../../config/testData';

test('Smoke: Inventory page loads after login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  await loginPage.goto();
  await loginPage.login(USERS.valid.username, USERS.valid.password);
  await expect(await inventoryPage.isInventoryListVisible()).toBeTruthy();
});
