import { BasePage } from './BasePage.js'
import { expect } from '@playwright/test'
export class SearchPage extends BasePage {
    constructor(page) {
        super(page)
        this.searchBox = page.getByRole('textbox', {
            name: 'Search'
        })
        this.searchButton = page.locator('#search button')
    }
    async searchProduct(productName) {
        console.log('Entering Product Name:', productName)
        await this.searchBox.fill(productName)
        console.log('Clicking Search Button')
        await this.searchButton.click()
    }
    async verifySearchResults(productName) {
        console.log('Verifying Search Results')
        const expectedHeading = `Search - ${productName}`
        const searchHeading = this.page.getByRole('heading', {
            name: expectedHeading
        });
        await expect(searchHeading).toBeVisible()
        const actualHeading = await searchHeading.textContent()
        console.log('Expected Heading:', expectedHeading)
        console.log('Actual Heading:', actualHeading)
        await expect(searchHeading).toHaveText(expectedHeading)
        console.log('Search Results Verification Passed')
    }
}