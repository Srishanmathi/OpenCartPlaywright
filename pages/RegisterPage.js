import { BasePage } from './BasePage.js'
export class RegisterPage extends BasePage {
    constructor(page) {
        super(page)
        this.myAccount = page.getByRole('link', {
            name: 'My Account',
            exact: true
        }).first()
        this.registerLink = page.getByRole('link', {
            name: 'Register'
        })
        this.firstName = page.getByRole('textbox', {
            name: 'First Name'
        })
        this.lastName = page.getByRole('textbox', {
            name: 'Last Name'
        })
        this.email = page.getByRole('textbox', {
            name: 'E-Mail'
        })
        this.telephone = page.getByRole('textbox', {
            name: 'Telephone'
        })
        this.password = page.locator('#input-password')
        this.confirmPassword = page.locator('#input-confirm')
        this.privacyPolicy = page.getByRole('checkbox')
        this.continueButton = page.getByRole('button', {
            name: 'Continue'
        })
        this.successHeading = page.getByRole('heading', {
            name: 'Your Account Has Been Created!'
        })
        this.successContinueButton = page.getByRole('link', {
            name: 'Continue'
        })
    }
    async navigateToRegister() {
        console.log('Clicking My Account')
        await this.myAccount.click()
        console.log('Clicking Register')
        await this.registerLink.click()
    }
    async enterRegistrationDetails(firstName, lastName, email, telephone, password) {
        console.log('Entering First Name:', firstName)
        await this.firstName.fill(firstName)
        console.log('Entering Last Name:', lastName)
        await this.lastName.fill(lastName)
        console.log('Entering Email:', email)
        await this.email.fill(email)
        console.log('Entering Telephone:', telephone)
        await this.telephone.fill(telephone)
        console.log('Entering Password')
        await this.password.fill(password)
        console.log('Confirming Password')
        await this.confirmPassword.fill(password)
    }
    async acceptPrivacyPolicy() {
        console.log('Accepting Privacy Policy')
        await this.privacyPolicy.check()
    }
    async submitRegistration() {
        console.log('Clicking Continue Button')
        await this.continueButton.click()
    }
    async verifyRegistrationSuccess() {
        console.log('Verifying Registration Success')
        const expectedHeading = 'Your Account Has Been Created!'
        await this.successHeading.waitFor({
            state: 'visible'
        })
        const actualHeading = await this.successHeading.textContent();
        console.log('Expected Heading:', expectedHeading)
        console.log('Actual Heading:', actualHeading)
        await this.successHeading.isVisible()
        console.log('Registration Success Heading Verified')
        await this.successContinueButton.waitFor({
            state: 'visible'
        })
        console.log('Continue Button Verified')
    }
}