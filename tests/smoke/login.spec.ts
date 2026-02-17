import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { USERS } from '../../config/testData';

test('Smoke: Login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(USERS.valid.username, USERS.valid.password);
  await expect(page).toHaveURL(/.*inventory/);
});
