import { test } from '@playwright/test';
import LoginPage from '../../../pages/LoginPage.js';

let loginPage;

test.describe('Storage State File Creation', () => {

    test('creating storage state file', async({page}) => {
        loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.expectURL('/login/password');
        await page.getByPlaceholder('tu@email.com').fill('joaquinganan95@gmail.com');
        await page.getByPlaceholder('••••••••').fill('@zTop010V2');
        await page.getByRole('button', { name: 'Entrar' }).click();
        await page.waitForLoadState('networkidle');

        // Save Storage State
        await page.context().storageState({path:'storage/auth.json'});
    });
});