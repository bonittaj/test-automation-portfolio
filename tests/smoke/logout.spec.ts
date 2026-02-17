import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { USERS } from '../../config/testData';
import { BASE_URL } from '../../config/constants';

test('Smoke: Logout after login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(USERS.valid.username, USERS.valid.password);
  await loginPage.logout();
  await expect(page).toHaveURL(BASE_URL);
});
