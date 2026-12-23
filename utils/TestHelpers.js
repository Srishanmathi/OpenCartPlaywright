export class TestHelpers {

    static async refreshPage(page) {
        console.log('Refreshing Page');
        await page.reload();
    }

    static async getCurrentURL(page) {
        return page.url();
    }

    static async takeScreenshot(page, fileName) {
        console.log('Taking Screenshot:', fileName);

        await page.screenshot({
            path: `test-results/${fileName}.png`,
            fullPage: true
        });
    }
}