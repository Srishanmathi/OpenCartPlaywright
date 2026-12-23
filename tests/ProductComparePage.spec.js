
import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { ProductComparePage } from '../pages/ProductComparePage.js';

test('Verify Product Compare Functionality', async ({ page }) => {

    const home = new HomePage(page);
    const compare = new ProductComparePage(page);

    console.log('Step 1: Opening Website');
    await home.openWebsite();

    console.log('Step 2: Opening Demo Store');
    await home.clickDemoLink();

    console.log('Step 3: Searching MacBook');
    await compare.searchProduct('MacBook');

    console.log('Step 4: Opening MacBook Product');
    await compare.openProduct();

    console.log('Step 5: Adding Product to Comparison');
    await compare.addProductToCompare();

    console.log('Step 6: Opening Product Comparison');
    await compare.openProductComparison();

    console.log('Step 7: Verifying Product in Comparison');
    await compare.verifyProductInComparison('MacBook');

    console.log('Product Compare Test Passed');
});
