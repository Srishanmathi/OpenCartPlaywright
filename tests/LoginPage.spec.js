
import { test } from '../fixtures/customFixtures.js';
import { loginData } from '../utils/TestData.js';

test('Verify User Login', async ({ homePage, loginPage }) => {

    console.log('Step 1: Opening Website');
    await homePage.openWebsite();

    console.log('Step 2: Clicking Demo Link');
    await homePage.clickDemoLink();

    console.log('Step 3: Navigating to Login Page');
    await loginPage.navigateToLogin();

    console.log('Step 4: Entering Login Details');
    await loginPage.enterLoginDetails(
        loginData.email,
        loginData.password
    );

    console.log('Step 5: Submitting Login Form');
    await loginPage.submitLogin();

    console.log('Step 6: Verifying Login Success');
    await loginPage.verifyLoginSuccess();

    console.log('User Login Test Passed');

});
