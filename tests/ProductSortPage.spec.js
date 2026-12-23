
import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { ProductSortPage } from '../pages/ProductSortPage.js';

test('Verify Product Sorting Functionality', async ({ page }) => {

    const home = new HomePage(page);
    const sort = new ProductSortPage(page);

    console.log('Step 1: Opening Website');
    await home.openWebsite();

    console.log('Step 2: Opening Demo Store');
    await home.clickDemoLink();

    console.log('Step 3: Opening Desktops Category');
    await sort.openDesktopsCategory();

    console.log('Step 4: Clicking Show All Desktops');
    await sort.clickShowAllDesktops();

    console.log('Step 5: Sorting Products by Price Low to High');
    await sort.sortProductsByPriceLowToHigh();

    console.log('Step 6: Verifying Sorting Selection');
    await sort.verifySortingSelection();

    console.log('Step 7: Verifying Products Displayed');
    await sort.verifyProductsDisplayed();

    console.log('Product Sorting Test Passed');
});
