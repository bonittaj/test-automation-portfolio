import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test('Regression: Login to saucedemo.com', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/.*inventory/);
  await expect(page.locator('.inventory_list')).toBeVisible();
  // Add more detailed checks for regression
  await expect(page.locator('.inventory_item')).toHaveCount(6);
});
