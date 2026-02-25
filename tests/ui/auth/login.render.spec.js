import { test, expect } from '@playwright/test';
import LoginPage from '../../../pages/LoginPage.js';

test.describe('Login - Password Page', { tag: ['@auth', '@regression'] }, () => {

  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.expectURL('/login/password'); // guard, not a test
  });

    test('should display page title', async () => {
      await loginPage.expectTitle('M4PP');
    });

    test('should render login page correctly', async ({ page }) => {

      // Header validation
      await expect(page.locator('header svg')).toBeVisible();
      await expect(page.locator('header', { hasText: 'M4PP' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Enlace mágico' })).toBeEnabled();

      // Form validation
      await expect(page.getByPlaceholder('tu@email.com')).toBeVisible();
      await expect(page.getByPlaceholder('••••••••')).toBeVisible();
      await expect(page.getByRole('button', { name: 'Entrar' })).toBeEnabled();
      
      await expect(page.getByText('¿Olvidaste tu contraseña?')).toBeVisible();
      await expect(page.getByRole('button', { name: 'Restablecer.' })).toBeEnabled();
      await expect(page.getByText('Acceso solo por invitación.')).toBeVisible();
      
      // Footer validation
      const footer = page.locator('footer');

      await expect(footer).toContainText('M4PP © 2026');
      await expect(footer).toContainText('carlosm.art');
      await expect(footer).toContainText('Todos los derechos reservados.');
    });

  test.describe('Visual Tests', { tag: '@visual' }, () => {

    test('login page visual baseline', async ({ page }) => {

      await expect(page).toHaveScreenshot('login-default.png', {
        animations: 'disabled'
      });
    });

  });

});