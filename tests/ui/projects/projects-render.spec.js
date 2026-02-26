import { test, expect } from '@playwright/test';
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

    test('should list all available projects', async ({ page }) => {
      await loginPage.expectTitle('M4PP');

      // Filling out the form
      await page.getByPlaceholder('tu@email.com').fill('joaquinganan95@gmail.com');
      await page.getByPlaceholder('••••••••').fill('@zTop010V2');
      await page.getByRole('button', { name: 'Entrar' }).click();
      await page.waitForLoadState('networkidle');
      await projectsPage.expectURL('/projects');

      const projectsList = await page.locator('.bg-card span').allTextContents();
      console.log(projectsList.join('\n'));
  
    });

});