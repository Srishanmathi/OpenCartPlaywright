import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';
export class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.myAccount = page.getByRole('link', {
            name: 'My Account',
            exact: true
        }).first();
        this.loginLink = page.getByRole('link', {
            name: 'Login',
            exact: true
        }).first();
        this.email = page.getByRole('textbox', {
            name: 'E-Mail Address'
        });
        this.password = page.locator('#input-password');
        this.loginButton = page.getByRole('button', {
            name: 'Login',
            exact: true
        });
        this.accountHeading = page.getByRole('heading', {
            name: 'My Account',
            exact: true
        });
    }
    async navigateToLogin() {
        console.log('Clicking My Account');
        await this.myAccount.click();
        console.log('Clicking Login Link');
        await this.loginLink.click();
        console.log('Login Page Opened Successfully');
    }
    async enterLoginDetails(email, password) {
        console.log('Entering Email:', email);
        await this.email.fill(email);
        console.log('Entering Password');
        await this.password.fill(password);
    }
    async submitLogin() {
        console.log('Clicking Login Button');
        await this.loginButton.click();
        console.log('Login Button Clicked Successfully');
    }
    async verifyLoginSuccess() {
        console.log('Verifying Login Success');
        const expectedHeading = 'My Account';
        await expect(this.accountHeading).toBeVisible();
        const actualHeading = await this.accountHeading.textContent();
        console.log('Expected Heading:', expectedHeading);
        console.log('Actual Heading:', actualHeading);
        await expect(this.accountHeading).toHaveText(expectedHeading);
        console.log('Login Success Verification Passed');
    }
}