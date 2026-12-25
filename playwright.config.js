import { defineConfig } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({

    testDir: './tests',

    fullyParallel: true,
    workers: 1,

    forbidOnly: !!process.env.CI,

    retries: process.env.CI ? 2 : 0,

    workers: process.env.CI ? 1 : undefined,

    reporter: [
        ['list'],
        ['html', {
            outputFolder: 'playwright-report',
            open: 'never'
        }],
        ['allure-playwright']
    ],

    use: {
        baseURL: process.env.BASE_URL || 'https://tutorialsninja.com/demo/',

        browserName: 'chromium',

        headless: false,

        viewport: null,

        launchOptions: {
            args: ['--start-maximized']
        },

        screenshot: 'only-on-failure',

        video: 'retain-on-failure',

        trace: 'on-first-retry',
    },

    projects: [
        {
            name: 'chromium',
            use: {
                browserName: 'chromium',
            },
        },
    ],

    timeout: 90000,

    outputDir: 'test-results/',

});