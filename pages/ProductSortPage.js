
import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';

export class ProductSortPage extends BasePage {

    constructor(page) {
        super(page);

        this.desktopsMenu = page.getByRole('link', {
            name: 'Desktops',
            exact: true
        });

        this.showAllDesktops = page.locator(
    'a[href*="path=20"]'
).filter({ hasText: 'Show All' });

        this.sortDropdown = page.locator('#input-sort');

        this.productItems = page.locator(
            '#content .product-thumb'
        );
    }

    async openDesktopsCategory() {
        console.log('Opening Desktops Category');

        await this.desktopsMenu.hover()
        await expect(this.showAllDesktops).toBeVisible()

        console.log('Desktops Submeny Displayed');
    }

    async clickShowAllDesktops() {
        console.log('Hovering Desktops Menu')
        
        await this.showAllDesktops.click();

        console.log('All Desktops Page Opened');
    }

    async sortProductsByPriceLowToHigh() {
        console.log('Selecting Price Low to High');

        await this.sortDropdown.selectOption({
            label: 'Price (Low > High)'
        });

        console.log('Price Sorting Selected');
    }

    async verifySortingSelection() {
        console.log('Verifying Product Sorting');

        await expect(this.sortDropdown).toHaveValue(
            /sort=p\.price&order=ASC/
        );

        console.log('Expected Sorting: Price (Low > High)');
        console.log('Actual Sorting: ', await this.sortDropdown.inputValue());

        console.log('Sorting Verification Passed');
    }

    async verifyProductsDisplayed() {
        console.log('Verifying Products Displayed');

        await expect(this.productItems.first()).toBeVisible();

        const productCount = await this.productItems.count();

        console.log('Total Products Displayed:', productCount);

        await expect(this.productItems).not.toHaveCount(0);

        console.log('Product Display Verification Passed');
    }
}
