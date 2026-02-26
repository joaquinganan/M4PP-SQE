import { test, expect } from '@playwright/test';
import { createUser } from '../../../utils/testDataFactory.js'
import LoginPage from '../../../pages/LoginPage.js';
import LandingPage from '../../../pages/LandingPage.js';
import ProjectsPage from '../../../pages/ProjectsPage.js';

test.describe('Login - Password Page', { tag: ['@auth', '@regression'] }, () => {

  let loginPage;
  let landingPage;
  let projectsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    landingPage = new LandingPage(page);
    projectsPage = new ProjectsPage(page);

    await loginPage.goto();
    await loginPage.expectURL('/login/password');
  });

    test('should login correctly', async ({ page }) => {
      await loginPage.expectTitle('M4PP');

      // Filling out the form
      await page.getByPlaceholder('tu@email.com').fill('joaquinganan95@gmail.com');
      await page.getByPlaceholder('••••••••').fill('@zTop010V2');
      await page.getByRole('button', { name: 'Entrar' }).click();
      await page.waitForLoadState('networkidle');
      await projectsPage.expectURL('/projects');
  
    });

    test('should send password reset link to email', async ({ page }) => {
      const user = createUser();
      
      await page.getByPlaceholder('tu@email.com').fill(user.email);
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