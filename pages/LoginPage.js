const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
    this.loginHeading = page.getByRole('heading', { name: 'Login' });

    // Error message (OrangeHRM)
    this.errorAlertText = page.locator('.oxd-alert-content-text');
    this.errorAlertContainer = page.locator('.oxd-alert');
  }

  async goto() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await this.loginHeading.waitFor({ state: 'visible' });
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // ✅ ADD THIS
  async assertLoginError(expectedText = 'Invalid credentials') {
    await expect(this.errorAlertContainer).toBeVisible();

    // if specific text element exists, assert on it
    if (await this.errorAlertText.count()) {
      await expect(this.errorAlertText).toContainText(expectedText);
    } else {
      await expect(this.errorAlertContainer).toContainText(expectedText);
    }
  }
}

module.exports = { LoginPage };