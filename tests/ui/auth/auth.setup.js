import { test as setup } from '@playwright/test';
import LoginPage from '../../../pages/LoginPage.js';
import ProjectsPage from '../../../pages/ProjectsPage.js';

let loginPage;
let projectsPage;

setup('authenticate', async ({ page }) => {
    loginPage = new LoginPage(page);
    projectsPage = new ProjectsPage(page);

        await loginPage.goto();

        await page.getByPlaceholder('tu@email.com').fill('joaquinganan95@gmail.com');
        await page.getByPlaceholder('••••••••').fill('@zTop010V2');
        console.log('COOKIES:', await page.context().cookies());
        console.log('URL:', page.url());
        await page.getByRole('button', { name: 'Entrar' }).click();

        await projectsPage.expectURL('/projects');

        await page.context().storageState({ path: `storage/auth.json` });
});