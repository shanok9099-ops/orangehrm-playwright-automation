// pages/AdminUsersPage.js
const { expect } = require('@playwright/test');

class AdminUsersPage {
  constructor(page) {
    this.page = page;

    // Left menu
    this.adminMenu = page.getByRole('link', { name: 'Admin' });

    // Page heading
    this.systemUsersHeading = page.getByRole('heading', { name: 'System Users' });

    // Search form
    // OrangeHRM: first input in the search area is usually "Username"
    this.usernameSearchInput = page.locator('form .oxd-input').first();
    this.searchButton = page.getByRole('button', { name: 'Search' });

    // Results
    this.resultsTable = page.locator('.oxd-table');
    this.noRecordsFound = page.getByText('No Records Found');
  }

  async goto() {
    await this.adminMenu.click();
    await expect(this.systemUsersHeading).toBeVisible();
  }

  async searchByUsername(username) {
    await this.usernameSearchInput.fill(username);
    await this.searchButton.click();
    await expect(this.resultsTable).toBeVisible();
  }

  async assertResultsOrNoRecords() {
    // Either table shows results OR No Records Found appears
    await Promise.race([
      this.resultsTable.waitFor({ state: 'visible' }),
      this.noRecordsFound.waitFor({ state: 'visible' }),
    ]);
  }
}

module.exports = { AdminUsersPage };