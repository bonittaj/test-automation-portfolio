import { Page } from '@playwright/test';
import { BASE_URL } from '../config/constants';

export class LoginPage {
  private readonly page: Page;
  private readonly usernameInput = '[data-test="username"]';
  private readonly passwordInput = '[data-test="password"]';
  private readonly loginBtn = '[data-test="login-button"]';
  private readonly menuBtn = '#react-burger-menu-btn';
  private readonly logoutLink = '#logout_sidebar_link';
  // Use BASE_URL from config/constants

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(BASE_URL);
  }

  async login(username: string, password: string) {
    await this.page.locator(this.usernameInput).fill(username);
    await this.page.locator(this.passwordInput).fill(password);
    await this.page.locator(this.loginBtn).click();
  }

  async logout() {
    await this.page.locator(this.menuBtn).click();
    await this.page.locator(this.logoutLink).click();
  }
}
