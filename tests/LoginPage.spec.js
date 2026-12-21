import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';
test('Verify User Login', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);
    await home.openWebsite();
    await home.clickDemoLink();
    await login.navigateToLogin();
    await login.enterLoginDetails(
        'yourregisteredemail@gmail.com',
        'YourPassword'
    );
    await login.submitLogin();
    await login.verifyLoginSuccess();
});