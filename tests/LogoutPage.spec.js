import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { LogoutPage } from '../pages/LogoutPage.js';
import { loginData } from '../utils/TestData.js';
test('Verify User Logout', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);
    const logout = new LogoutPage(page);
    console.log('Step 1: Opening Website');
    await home.openWebsite();
    console.log('Step 2: Opening Demo Store');
    await home.clickDemoLink();
    console.log('Step 3: Navigating to Login Page');
    await login.navigateToLogin();
    console.log('Step 4: Entering Login Details');
    await login.enterLoginDetails(
        loginData.email,
        loginData.password
    );
    console.log('Step 5: Submitting Login Details');
    await login.submitLogin();
    console.log('Step 6: Verifying Login Success');
    await login.verifyLoginSuccess();
    console.log('Step 7: Navigating to Logout');
    await logout.navigateToLogout();
    console.log('Step 8: Verifying Logout Success');
    await logout.verifyLogoutSuccess();
    console.log('User Logout Test Passed');
});