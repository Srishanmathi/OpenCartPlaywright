
import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { CategoryPage } from '../pages/CategoryPage.js';

test('Verify Category Navigation Functionality', async ({ page }) => {

    const home = new HomePage(page);
    const category = new CategoryPage(page);

    console.log('Step 1: Opening Website');
    await home.openWebsite();

    console.log('Step 2: Opening Demo Store');
    await home.clickDemoLink();

    console.log('Step 3: Opening Desktops Category');
    await category.openDesktopsCategory();

    console.log('Step 4: Clicking Show All Desktops');
    await category.clickShowAllDesktops();

    console.log('Step 5: Verifying Category Heading');
    await category.verifyCategoryHeading();

    console.log('Step 6: Verifying Products Displayed');
    await category.verifyProductsDisplayed();

    console.log('Category Navigation Test Passed');
});
