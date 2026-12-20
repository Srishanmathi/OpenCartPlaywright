import { test } from '@playwright/test'
import { HomePage } from '../pages/HomePage.js'
test('Verify OpenCart HomePage', async ({ page }) => {
    const home = new HomePage(page)
    console.log('Step 1: Opening Main Website')
    await home.openWebsite()
    console.log('Step 2: Clicking Demo Link')
    await home.clickDemoLink()
    console.log('Step 3: Verifying Page Title')
    await home.verifyHomePageTitle()
    console.log('Step 4: Verifying Page URL')
    await home.verifyHomePageURL()
    console.log('HomePage Verification Passed')
})