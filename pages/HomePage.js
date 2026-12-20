import { BasePage } from './BasePage.js'
import { expect } from '@playwright/test'
export class HomePage extends BasePage {
    constructor(page) {
        super(page) //parent oda constructor call 
        this.demoLink = page.getByRole('link', {
            name: 'https://tutorialsninja.com/demo'
        })
    }
    async openWebsite() {
        console.log('Opening Main Website')
        await this.navigateTo('https://tutorialsninja.com/')
        console.log('Main Website URL:', this.page.url())
    }
    async clickDemoLink() {
        console.log('Clicking Demo Store Link')
        await this.demoLink.click()
        console.log('Demo Store Opened Successfully')
    }
    async verifyHomePageTitle() {
        const actualTitle = await this.getPageTitle()
        const expectedTitle = 'Your Store'
        console.log('Expected Title:', expectedTitle)
        console.log('Actual Title:', actualTitle)
        await expect(this.page).toHaveTitle(expectedTitle)
        console.log('Title Verification Passed')
    }
    async verifyHomePageURL() {
        const actualURL = await this.getCurrentURL()
        const expectedURL = 'https://tutorialsninja.com/demo/'
        console.log('Expected URL:', expectedURL)
        console.log('Actual URL:', actualURL)
        await expect(this.page).toHaveURL(expectedURL)
        console.log('URL Verification Passed')
    }
}
