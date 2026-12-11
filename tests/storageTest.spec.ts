import { test, expect } from '@playwright/test';
import { BrowserContext } from '@playwright/test';

let webContext: BrowserContext | null = null;

test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await page.getByRole('textbox',{name:'Username'}).fill("student");
       await page.getByRole('textbox',{name:'Password'}).fill("Password123");
       await page.getByRole('button',{name:'Submit'}).click;
    await page.waitForLoadState('networkidle');

    await context.storageState({ path: 'tests/test-data/state.json' });   // save
    webContext = await browser.newContext({ storageState: 'tests/test-data/state.json' }); // load
});

test('Skip Login', async () => {
   if (!webContext) throw new Error('webContext not initialized');
const page = await webContext.newPage();    // authenticated context
    await page.goto('https://practicetestautomation.com/practice/');
    //await page.waitForLoadState('networkidle');
await page.waitForTimeout(5000);
    //await page.locator("//a[contains(@href,'time')]").first().click();
});