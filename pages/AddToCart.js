import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';
export class AddToCartPage extends BasePage {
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
        this.addToCartButton = page.getByRole('button', {
            name: 'Add to Cart'
        });
        this.cartButton = page.getByRole('button', {
            name: /item\(s\)/
        })
        this.cartHeading = page.getByRole('heading', {
            name: 'Shopping Cart'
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
    async addProductToCart() {
        console.log('Adding Product to Cart');
        await this.addToCartButton.click();
        console.log('Add to Cart Button Clicked');
    }
    async openCart() {
    console.log('Opening Shopping Cart');

    await this.cartButton.click();

    console.log('Clicking View Cart');

    const viewCartLink = this.page.locator(
        '#cart a[href*="route=checkout/cart"]'
    );

    await expect(viewCartLink).toBeVisible();

    await viewCartLink.click();

    await expect(this.cartHeading).toBeVisible();

    console.log('Shopping Cart Opened');
}
    async verifyProductInCart(productName) {
        console.log('Verifying Product in Cart');

        const productRow = this.page.getByRole('row')
            .filter({ hasText: productName });

        const productInCart = productRow.getByText(productName, {
            exact: true
        });

        await expect(productInCart).toBeVisible();

        console.log('Expected Product:', productName);
        console.log('Actual Product:', await productInCart.textContent());
        console.log('Product Successfully Added to Cart');
    }
}