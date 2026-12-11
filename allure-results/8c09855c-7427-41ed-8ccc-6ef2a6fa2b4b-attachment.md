# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: skipLogin.spec.ts >> Skip Login
- Location: tests\skipLogin.spec.ts:14:1

# Error details

```
Error: webContext not initialized
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { BrowserContext } from '@playwright/test';
  3  | let webContext: BrowserContext | null = null;
  4  | 
  5  | // test("Skip Login",async ({ page }) => {
  6  | //     await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');  
  7  | //     await page.waitForTimeout(30000);
  8  | //     await page.locator("//a[contains(@href,'time')]").click();
  9  | //     //await page.getByRole('link', { name: 'Time' }).click();
  10 | //     await page.waitForTimeout(30000);
  11 | // });
  12 | 
  13 | 
  14 | test("Skip Login", async ({ browser }) => {
  15 |     // const context = await browser.newContext({
  16 |     //     storageState: 'tests/test-data/state.json'   // LOAD the saved cookies
  17 |     // });
  18 | 
  19 |     // const page = await context.newPage();
  20 |     // await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
  21 |     // await page.waitForLoadState('networkidle');
  22 | 
  23 |     // await page.locator("//a[contains(@href,'time')]").first().click();
> 24 |      if (!webContext) throw new Error('webContext not initialized');
     |                             ^ Error: webContext not initialized
  25 | const page = await webContext.newPage();    // authenticated context
  26 |     await page.goto('https://practicetestautomation.com/practice/');
  27 |     //await page.waitForLoadState('networkidle');
  28 | await page.waitForTimeout(5000);
  29 | });
```