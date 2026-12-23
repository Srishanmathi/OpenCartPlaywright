import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';

export const test = base.extend({

    homePage: async ({ page }, use) => {
        const home = new HomePage(page);
        await use(home);
    },

    loginPage: async ({ page }, use) => {
        const login = new LoginPage(page);
        await use(login);
    }

});

export { expect } from '@playwright/test';