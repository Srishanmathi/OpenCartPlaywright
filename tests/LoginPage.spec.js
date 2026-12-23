import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { loginData } from '../utils/TestData.js';
import loginDetails from '../test-data/loginData.json' with { type: 'json' };

test('Verify User Login', async ({ page }) => {

    const home = new HomePage(page);
    const login = new LoginPage(page);

    console.log('Step 1: Opening Website');
    await home.openWebsite();

    console.log('Step 2: Opening Demo Store');
    await home.clickDemoLink();

    console.log('Step 3: Navigating to Login Page');
    await login.navigateToLogin();

    console.log('Step 4: Entering Login Details');

    console.log('JSON Test Data Available:', loginDetails.validUser.email);

    await login.enterLoginDetails(
        loginData.email,
        loginData.password
    );

    console.log('Step 5: Submitting Login Form');
    await login.submitLogin();

    console.log('Step 6: Verifying Login Success');
    await login.verifyLoginSuccess();

    console.log('User Login Test Passed');
});