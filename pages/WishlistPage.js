import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';
export class WishlistPage extends BasePage {
    constructor(page) {
        super(page);
        this.searchBox = page.getByRole('textbox', {
            name: 'Search'
        });
        this.searchButton = page.locator('#search button');
        this.productLink = page.getByRole('heading', {
            name: 'MacBook',
            exact: true
        }).getByRole('link',{
            name: 'MacBook',
            exact: true
        });
        this.addToWishlistButton = page.locator(
            'button[onclick*="wishlist.add"]'
        );
        this.wishlistLink = page.locator('#wishlist-total')
    }
    async searchProduct(productName) {
        console.log('Searching Product:', productName);
        await this.searchBox.fill(productName);
        await this.searchButton.click();
    }
    async openProduct() {
        console.log('Opening MacBook Product');
        await this.productLink.click();
    }
    async addProductToWishlist() {
        console.log('Adding Product to Wishlist');
        await this.addToWishlistButton.click();
    }
    async openWishlist() {
        console.log('Opening Wishlist Page');
        await this.wishlistLink.click();
        console.log('Current URL:', this.page.url());
        await expect(this.page).toHaveURL(/route=account\/wishlist/);
        console.log('Wishlist Page Opened Successfully');
    }
    async verifyProductInWishlist(productName) {
        console.log('Verifying Product in Wishlist');
        const product = this.page.locator('#content').getByRole('link', {
            name: 'MacBook',
            exact: true
        }).first();
        await expect(product).toBeVisible();
        console.log('Product Found in Wishlist:', await product.textContent());
        console.log('Wishlist Verification Passed');
    }
}