import { test } from '@playwright/test';
import LoginPage from '../../../pages/LoginPage.js';
import ProjectsPage from '../../../pages/ProjectsPage.js';

test.describe('Login - Authenticated', { tag: ['@auth', '@regression'] }, () => {
  let loginPage;
  let projectsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    projectsPage = new ProjectsPage(page);

    await loginPage.goto();
  });

    test('should navigate to projects landing page', async ({ page }) => {
      await page.waitForLoadState('networkidle');
      await projectsPage.expectURL('/projects');
  
    });

});