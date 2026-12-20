import { test } from '@playwright/test'
import { HomePage } from '../pages/HomePage.js'
import { RegisterPage } from '../pages/RegisterPage.js'
import { SearchPage } from '../pages/SearchPage.js'
test('Verify Registration and Product Search Functionality', async ({ page }) => {
    const home = new HomePage(page)
    const register = new RegisterPage(page)
    const search = new SearchPage(page)
    await home.openWebsite()
    await home.clickDemoLink()
    await home.verifyHomePageTitle()
    await home.verifyHomePageURL()
    await register.navigateToRegister()
    const email = `test${Date.now()}@gmail.com`
    console.log('Generated Test Email: ', email)
    await register.enterRegistrationDetails(
        'Test',
        'User',
        email,
        '9876543210',
        'Test@12345'
    )
    await register.acceptPrivacyPolicy()
    await register.submitRegistration()
    await register.verifyRegistrationSuccess()
    await search.searchProduct('MacBook')
    await search.verifySearchResults('MacBook')
    console.log('Registration and Product Search Test Passed')
})