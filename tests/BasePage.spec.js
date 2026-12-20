import { test, expect } from '@playwright/test'
import { BasePage } from '../pages/BasePage.js'
test('Verify BasePage methods', async ({ page }) => {
    const base = new BasePage(page)
    console.log('Opening Main Website')
    await base.navigateTo('https://tutorialsninja.com/')
    console.log('Clicking Demo Store Link')
    await page.getByRole('link', {
        name: 'https://tutorialsninja.com/demo'
    }).click()
    await base.verifyPageTitle('Your Store')
    await base.verifyPageUrl('https://tutorialsninja.com/demo/')
})