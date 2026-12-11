import { test, expect } from '@playwright/test';

let webContext: BrowserContext | null = null;

// test("Skip Login",async ({ page }) => {
//     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');  
//     await page.waitForTimeout(30000);
//     await page.locator("//a[contains(@href,'time')]").click();
//     //await page.getByRole('link', { name: 'Time' }).click();
//     await page.waitForTimeout(30000);
// });


test("Skip Login", async ({ browser }) => {
    // const context = await browser.newContext({
    //     storageState: 'tests/test-data/state.json'   // LOAD the saved cookies
    // });

    // const page = await context.newPage();
    // await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    // await page.waitForLoadState('networkidle');

    // await page.locator("//a[contains(@href,'time')]").first().click();
     if (!webContext) throw new Error('webContext not initialized');
const page = await webContext.newPage();    // authenticated context
    await page.goto('https://practicetestautomation.com/practice/');
    //await page.waitForLoadState('networkidle');
await page.waitForTimeout(5000);
});