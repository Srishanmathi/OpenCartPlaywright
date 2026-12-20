import { test } from '@playwright/test'
import { HomePage } from '../pages/HomePage.js'
import { RegisterPage } from '../pages/RegisterPage.js'
test('Verify User Registration', async ({ page }) => {
    const home = new HomePage(page)
    const register = new RegisterPage(page)
    await home.openWebsite()
    await home.clickDemoLink()
    await register.navigateToRegister()
    const email = `test${Date.now()}@gmail.com`
    console.log('Generated Test Email:', email)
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
});