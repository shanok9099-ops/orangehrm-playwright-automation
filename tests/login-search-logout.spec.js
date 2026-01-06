const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardLogoutPage } = require('../pages/DashboardLogoutPage');
const { AdminUsersPage } = require('../pages/AdminUsersPage');

test('OrangeHRM - Login -> Search User -> Logout (POM)', async ({ page }) => {
  const loginPage = new LoginPage(page);
 const dashboard = new DashboardLogoutPage(page);
  const adminUsers = new AdminUsersPage(page);

  // Login
  await loginPage.goto();
  await loginPage.login('Admin', 'admin123');
  await dashboard.assertLoggedIn();

  // Admin -> Search user
  await adminUsers.goto();
  await adminUsers.searchByUsername('Admin');
  await adminUsers.assertResultsOrNoRecords();

  // Basic assertion (table visible after search)
  await expect(adminUsers.resultsTable).toBeVisible();

  // Logout
  await dashboard.logout();
});