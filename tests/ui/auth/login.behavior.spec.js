import { test, expect } from '@playwright/test';
import { createUser } from '../../../utils/testDataFactory.js'
import LoginPage from '../../../pages/LoginPage.js';
import LandingPage from '../../../pages/LandingPage.js';

test.describe('Login - Public Flows', () => {
  test.use({ storageState: undefined });
  let loginPage;
  let landingPage;
  

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    landingPage = new LandingPage(page);
    await loginPage.goto();
  });

    test('should send password reset link to email', async ({ page }) => {
      const user = createUser();

      await page.getByRole('textbox', { name: 'tu@email.com' }).fill(user.email);
      await page.getByRole('button', { name: 'Restablecer.' }).click();

      await expect(
      page.getByText('Si el correo existe y está invitado, te enviaremos un enlace para restablecer tu contraseña.'))
      .toBeVisible();
    });

    test('should send back to landing page with magic link', async ({page}) => {
      await page.getByRole('button', { name: 'Enlace Mágico' }).click();

      await landingPage.expectURL('/login');

    });

});