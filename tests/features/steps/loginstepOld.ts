import { Before, After, Given, When, Then } from '@cucumber/cucumber';
import { chromium, type Browser, type Page } from 'playwright';
import { page } from '../config/hooks.ts';
let browser: Browser;
//let page: Page;
// Before({ timeout: 30_000 }, async function () {
//   browser = await chromium.launch({ headless: false });
  
//   page = await browser.newPage();
// });

// After(async function () {
//   await page?.close();
//   await browser?.close();
// });



Given('I am an administrator', async function () {
    this.userRole = 'administrator';
});

When('I enter the URL', async function () {
  //await page.waitForTimeout(5000);
  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
  );
});

When('I enter the valid credentials', async function () {
  await page.fill('input[placeholder="Username"]', 'Admin');
  await page.fill('input[type="password"]', 'admin123');
  await page.click('button[type="submit"]');
});

Then('I access the dashboard', async function () {
  await page.waitForURL('**/dashboard/index');
});