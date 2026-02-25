import { test, expect } from '@playwright/test';
import LoginPage from '../../../pages/LoginPage';
import LandingPage from '../../../pages/LandingPage';

test.describe('Landing Tests', () => {

  let landingPage;
  let loginPage;

  test.beforeEach(async ({ page }) => {
    landingPage = new LandingPage(page);
    loginPage = new LoginPage(page);
  });

    test('has title', async () => {
      await landingPage.goto();
      await landingPage.expectTitle('M4PP');
    });

    test('navigate to login page', async ({ page }) => {
      await landingPage.goto();
      await page.getByRole('button', { name: 'Iniciar sesión'}).click();
      await loginPage.expectURL('/login/password');
    });
});