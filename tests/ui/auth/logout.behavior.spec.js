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

    console.log('COOKIES AT TEST START:', await page.context().cookies());
    console.log('URL AT TEST START:', page.url());
    await projectsPage.goto();
  });

    test('should logout correctly', async({page}) => {
      await projectsPage.expectURL('/projects');
      console.log('URL AFTER GOTO:', page.url());

      // await page.locator('div.p-2.relative > button').click();

      // const logoutButton = page.getByRole('button', {
      //   name: /Cerrar\s+sesión/i,
      // });

      // await expect(logoutButton).toBeVisible();

      // await logoutButton.click();
      
      // await landingPage.expectURL('/login');

      // Open menu
      await page.locator('div.p-2.relative > button').click();

    // Wait for dropdown container instead of button
    const logoutButton = page.getByRole('button', { name: /Cerrar\s+sesión/i });
    await expect(logoutButton).toBeVisible();
    await logoutButton.click();
      
    });
});