import { test, expect } from '@playwright/test';
let webContext:any;

test("Creating the storage state",async ({ browser }) => {
      const context = await browser.newContext();
      const page = await context.newPage();
 await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
 await page.waitForLoadState('networkidle');
 await page.getByRole('textbox',{name:'Username'}).fill("Admin");
       await page.getByRole('textbox',{name:'Password'}).fill("admin123");
       await page.getByRole('button',{name:'Login'}).click;

//await page.context().storageState({ path: 'state.json' });
 webContext=browser.newContext({ storageState: 'tests/test-data/state.json' });
//const webcontext = await page.context().storageState({ path: 'tests/test-data/state.json' });


});
test("Skip Login", async () => {
    const page=await webContext.newPage();
      await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');

    });