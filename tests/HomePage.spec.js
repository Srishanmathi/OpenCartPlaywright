import { test, expect } from '../fixtures/customFixtures.js';

test('Verify OpenCart HomePage', async ({ homePage }) => {

    console.log('Step 1: Opening Website');
    await homePage.openWebsite();

    console.log('Step 2: Clicking Demo Link');
    await homePage.clickDemoLink();

    console.log('Step 3: Verifying Page Title');
    await homePage.verifyHomePageTitle();

    console.log('Step 4: Verifying Page URL');
    await homePage.verifyHomePageURL();

    console.log('Home Page Test Passed');

});