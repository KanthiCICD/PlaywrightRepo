import { test, expect } from '@playwright/test';

test("Creating the storage state",async ({ page }) => {
 await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
 await page.waitForLoadState('networkidle');
 await page.getByRole('textbox',{name:'Username'}).fill("Admin");
       await page.getByRole('textbox',{name:'Password'}).fill("admin123");
       await page.getByRole('button',{name:'Login'}).click;

//await page.context().storageState({ path: 'state.json' });
await page.context().storageState({ path: 'tests/test-data/state.json' });


});