import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { WishlistPage } from '../pages/WishlistPage.js';
import { loginData } from '../utils/TestData.js'
test('Verify Add To Wishlist Functionality', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);
    const wishlist = new WishlistPage(page);
    console.log('Step 1: Opening Website');
    await home.openWebsite();
    console.log('Step 2: Opening Demo Store');
    await home.clickDemoLink();
    console.log('Step 3: Navigating to Login Page');
    await login.navigateToLogin();
    console.log('Step 4: Entering Login Details');
    await login.enterLoginDetails(
        loginData.email,
        loginData.password
    );
    console.log('Step 5: Submitting Login Details');
    await login.submitLogin();
    console.log('Step 6: Verifying Login Success');
    await login.verifyLoginSuccess();
    console.log('Step 7: Searching MacBook');
    await wishlist.searchProduct('MacBook');
    console.log('Step 8: Opening MacBook Product');
    await wishlist.openProduct();
    console.log('Step 9: Adding Product To Wishlist');
    await wishlist.addProductToWishlist();
    console.log('Step 10: Opening Wishlist');
    await wishlist.openWishlist();
    console.log('Step 11: Verifying Product In Wishlist');
    await wishlist.verifyProductInWishlist('MacBook');
    console.log('Add To Wishlist Test Passed');
});