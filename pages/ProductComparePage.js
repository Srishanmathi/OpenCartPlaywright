
import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';

export class ProductComparePage extends BasePage {

    constructor(page) {
        super(page);

        this.searchBox = page.getByRole('textbox', {
            name: 'Search'
        });

        this.searchButton = page.locator('#search button');

        this.productLink = page.getByRole('heading', {
            name: 'MacBook',
            exact: true
        }).getByRole('link', {
            name: 'MacBook',
            exact: true
        });

        this.compareButton = page.locator(
            'button[onclick*="compare.add"]'
        );

        this.compareLink = page.getByRole('link', {
            name: 'product comparison'
        });
    }

    async searchProduct(productName) {
        console.log('Searching Product:', productName);

        await this.searchBox.fill(productName);
        await this.searchButton.click();

        console.log('Product Search Completed');
    }

    async openProduct() {
        console.log('Opening MacBook Product');

        await this.productLink.click();

        console.log('Product Page Opened');
    }

    async addProductToCompare() {
        console.log('Adding Product to Comparison');

        await this.compareButton.click();

        console.log('Compare Button Clicked');
    }

    async openProductComparison() {
        console.log('Opening Product Comparison Page');

        await expect(this.compareLink).toBeVisible();
        await this.compareLink.click();

        await expect(this.page).toHaveURL(
            /route=product\/compare/
        );

        console.log('Product Comparison Page Opened');
    }

    async verifyProductInComparison(productName) {
    console.log('Verifying Product in Comparison');

    const productRow = this.page.getByRole('row')
        .filter({ hasText: productName });

    const product = productRow.getByText(productName, {
        exact: true
    });

    await expect(product).toBeVisible();

    console.log('Expected Product:', productName);
    console.log('Actual Product:', await product.textContent());

    console.log('Product Comparison Verification Passed');
}
}
