// pages/DashboardLogoutPage.js
const { expect } = require('@playwright/test');

class DashboardLogoutPage {
  constructor(page) {
    this.page = page;
    this.userDropdown = page.locator('.oxd-userdropdown');
    this.logoutItem = page.getByRole('menuitem', { name: 'Logout' });
    this.loginHeading = page.getByRole('heading', { name: 'Login' });
  }

  async assertLoggedIn() {
    await expect(this.page).toHaveURL(/\/dashboard/);
    await expect(this.userDropdown).toBeVisible();
  }

  async logout() {
    await this.userDropdown.click();
    await this.logoutItem.click();
    await this.loginHeading.waitFor({ state: 'visible' });
  }
}

module.exports = { DashboardLogoutPage };