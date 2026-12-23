import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';
export class LogoutPage extends BasePage {
    constructor(page) {
        super(page);
        this.myAccount = page.getByRole('link', {
            name: 'My Account',
            exact: true
        }).first();
        this.logoutLink = page.getByRole('link', {
            name: 'Logout',
            exact: true
        });
        this.continueButton = page.getByRole('link', {
            name: 'Continue',
            exact: true
        });
    }
    async navigateToLogout() {
        console.log('Clicking My Account');
        await this.myAccount.click();
        console.log('Clicking Logout Link');
        await this.logoutLink.click();
    }
    async verifyLogoutSuccess() {
        console.log('Verifying Logout Success');
        const expectedHeading = 'Account Logout';
        const actualHeading = this.page.getByRole('heading', {
            name: expectedHeading,
            exact: true
        });
        await expect(actualHeading).toBeVisible();
        console.log('Expected Heading:', expectedHeading);
        console.log('Actual Heading:', await actualHeading.textContent());
        await expect(actualHeading).toHaveText(expectedHeading);
        await expect(this.continueButton).toBeVisible();
        console.log('Logout Success Verification Passed');
    }
    async clickContinue() {
        console.log('Clicking Continue Button');
        await this.continueButton.click();
    }
}