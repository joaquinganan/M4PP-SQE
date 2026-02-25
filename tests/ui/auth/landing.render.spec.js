import { test, expect } from '@playwright/test';
import LoginPage from '../../../pages/LoginPage.js';
import LandingPage from '../../../pages/LandingPage.js';

test.describe('Landing Tests', () => {

  let landingPage;
  let loginPage;

  test.beforeEach(async ({ page }) => {
    landingPage = new LandingPage(page);
    loginPage = new LoginPage(page);
  });

    test('has title @regression', async () => {
      await landingPage.goto();
      await landingPage.expectTitle('M4PP');
    });

    test('navigate to login page @regression', async ({ page }) => {
      await landingPage.goto();
      await page.getByRole('button', { name: 'Iniciar sesión'}).click();
      await loginPage.expectURL('/login/password');
    });
});