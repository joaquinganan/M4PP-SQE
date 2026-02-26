import { test, expect } from '@playwright/test';
import LoginPage from '../../../pages/LoginPage.js';
import LandingPage from '../../../pages/LandingPage.js';

test.describe('Landing Tests', { tag: ['@auth', '@regression'] }, () => {

  let landingPage;
  let loginPage;

  test.beforeEach(async ({ page }) => {
    landingPage = new LandingPage(page);
    loginPage = new LoginPage(page);
    await landingPage.goto();
  });

    test('has title @regression', async () => {
      
      await landingPage.expectTitle('M4PP');

    });

    test('navigate to login page @regression', async ({ page }) => {

      await page.getByRole('button', { name: 'Iniciar sesión'}).click();
      await loginPage.expectURL('/login/password');

    });

    test.describe('Visual Tests', { tag: '@visual' }, () => {

      test('landing page visual baseline', async ({ page }) => {

        await expect(page).toHaveScreenshot('landing-default.png', {
          animations: 'disabled'
        });

      });
    });

});