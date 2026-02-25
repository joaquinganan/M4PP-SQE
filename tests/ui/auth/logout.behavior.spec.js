import { test, expect } from '@playwright/test';
import LoginPage from '../../../pages/LoginPage.js';
import LandingPage from '../../../pages/LandingPage.js';
import ProjectsPage from '../../../pages/ProjectsPage.js';

test.describe('Logout - Password Page', { tag: ['@auth', '@regression'] }, () => {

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

    test('should logout correctly', async({page}) => {
        await loginPage.expectTitle('M4PP');

      // Filling out the form
      await page.getByPlaceholder('tu@email.com').fill('joaquinganan95@gmail.com');
      await page.getByPlaceholder('••••••••').fill('@zTop010V2');
      await page.getByRole('button', { name: 'Entrar' }).click();

      await projectsPage.expectURL('/projects');

      const profileContainer = page.locator('div.p-2.relative');
    
      await profileContainer.getByRole('button').click();
      await page.getByRole('button', { name: 'Cerrar sesión '}).click();
      await landingPage.expectURL('/login');
    });
});