
import { test as base, expect } from '@playwright/test';

import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { RegisterPage } from '../pages/RegisterPage.js';
import { SearchPage } from '../pages/SearchPage.js';

import { Logger } from '../utils/Logger.js';

export const test = base.extend({

    // Home Page Fixture
    homePage: async ({ page }, use) => {
        Logger.info('Initializing Home Page');

        const home = new HomePage(page);

        await use(home);

        Logger.info('Home Page Fixture Completed');
    },

    // Login Page Fixture
    loginPage: async ({ page, homePage }, use) => {
        Logger.info('Initializing Login Page');

        const login = new LoginPage(page);

        await use(login);

        Logger.info('Login Page Fixture Completed');
    },

    // Register Page Fixture
    registerPage: async ({ page }, use) => {
        Logger.info('Initializing Register Page');

        const register = new RegisterPage(page);

        await use(register);

        Logger.info('Register Page Fixture Completed');
    },

    // Search Page Fixture
    searchPage: async ({ page }, use) => {
        Logger.info('Initializing Search Page');

        const search = new SearchPage(page);

        await use(search);

        Logger.info('Search Page Fixture Completed');
    },

    // Automatic Logging Fixture
    autoLogger: [async ({}, use, testInfo) => {

        Logger.info(`Starting Test: ${testInfo.title}`);

        await use();

        if (testInfo.status === 'passed') {
            Logger.success(`Test Passed: ${testInfo.title}`);
        } else {
            Logger.error(`Test Failed: ${testInfo.title}`);
        }

    }, { auto: true }],

    // Automatic Screenshot Fixture
    autoScreenshot: [async ({ page }, use, testInfo) => {

        await use();

        if (testInfo.status !== testInfo.expectedStatus) {

            const screenshotPath =
                `test-results/${testInfo.title.replace(/[<>:"/\\|?*]/g, '-')}.png`;

            Logger.error('Test Failed - Taking Screenshot');

            await page.screenshot({
                path: screenshotPath,
                fullPage: true
            });

            Logger.info(`Screenshot Saved: ${screenshotPath}`);
        }

    }, { auto: true }],

    // Automatic Test Duration Fixture
    autoDuration: [async ({}, use, testInfo) => {

        const startTime = Date.now();

        await use();

        const endTime = Date.now();

        const duration = ((endTime - startTime) / 1000).toFixed(2);

        Logger.info(
            `Test Duration: ${testInfo.title} - ${duration} seconds`
        );

    }, { auto: true }],

    customContext: async({browser}, use)=>{
        Logger.info('Creating New Browser Context')
        const context = await browser.newContext()
        await use(context)
        await context.close()
        Logger.info('Browser Context Closed')
    },

    customPage: async({customContext}, use) =>{
        Logger.info('Creating New Browser Page')
        const page = await customContext.newPage()
        await use(page)
        Logger.info('Custom Browser Page Completed')
    }

});

export { expect };
