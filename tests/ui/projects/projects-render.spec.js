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
  });

    test('should list all available projects', async ({ page }) => {
      await projectsPage.expectURL('/projects');

      const projectsList = await page.locator('.bg-card span').allTextContents();
      console.log(projectsList.join('\n'));
  
    });

});