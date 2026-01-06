const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardLogoutPage } = require('../pages/DashboardLogoutPage');
const { AdminUsersPage } = require('../pages/AdminUsersPage');
const { readUsersFromExcel, orderInvalidFirst } = require('../utils/readUsersFromExcel');

const users = orderInvalidFirst(readUsersFromExcel());

for (const user of users) {
  test(`Excel flow: ${user.name}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboard = new DashboardLogoutPage(page);
    const adminUsers = new AdminUsersPage(page);

    // Login (from Excel)
    await loginPage.goto();
    await loginPage.login(user.username, user.password);

    if (user.expected === 'error') {
      // Invalid users: assert error and STOP
      await loginPage.assertLoginError(user.errorMessage || 'Invalid credentials');
      await expect(page).toHaveURL(/\/auth\/login/);
      return;
    }

    // Valid users only: continue to search + logout
    await dashboard.assertLoggedIn();
    
// Admin search (always search Admin)
await adminUsers.goto();
await adminUsers.searchByUsername('Admin');
await adminUsers.assertResultsOrNoRecords();
await expect(adminUsers.resultsTable).toBeVisible();
    // Logout
    await dashboard.logout();
  });
}