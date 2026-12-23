
import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';

export class CategoryPage extends BasePage {

    constructor(page) {
        super(page);

        this.desktopsMenu = page.getByRole('link', {
            name: 'Desktops',
            exact: true
        });

        this.showAllDesktops = page.locator(
    'a[href*="path=20"]'
).filter({ hasText: 'Show All' });

        this.categoryHeading = page.getByRole('heading', {
            name: 'Desktops',
            exact: true
        });

        this.productItems = page.locator(
            '#content .product-thumb'
        );
    }

    async openDesktopsCategory() {
        console.log('Hovering Desktops Category')
        await this.desktopsMenu.hover()
        await expect(this.showAllDesktops).toBeVisible()
        console.log('Desktops Submenu Displayed')
    }

    async clickShowAllDesktops() {
        console.log('Clicking Show All Desktops');
        await this.showAllDesktops.click()

        console.log('All Desktops Page Opened');
    }

    async verifyCategoryHeading() {
        console.log('Verifying Category Heading');

        await expect(this.categoryHeading).toBeVisible();

        console.log(
            'Actual Heading:',
            await this.categoryHeading.textContent()
        );

        console.log('Category Heading Verification Passed');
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
