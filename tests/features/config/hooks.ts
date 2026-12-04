import { Before, After } from '@cucumber/cucumber';
import { chromium, type Browser, type Page } from 'playwright';
import { landingpage } from '../pages/landingpage.ts';
import { flightsdisplaypage } from '../pages/flightsdisplaypage.ts';
import { flightbookingpage } from '../pages/flightbookingpage.ts';
import { confirmationpage } from '../pages/confirmationpage.ts';
let browser: Browser;
export let page: Page;

export interface TestWorld {
  browser: Browser;
  page: Page;
  landingPage: landingpage;
  flightsdisplayPage:flightsdisplaypage;
   flightbookingPage:flightbookingpage;
   confirmationPage:confirmationpage;
}

Before({ timeout: 30_000 }, async function () {
  browser = await chromium.launch({ headless: false });
  
  page = await browser.newPage();
  this.page = page;
    //this.page = await this.browser.newPage();
  // await this.page.goto(
  //     'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
  //   );
  //  await page.goto(
  //   'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
  // );
  this.landingPage = new landingpage(this.page);
  this.flightsdisplayPage = new flightsdisplaypage(this.page);
  this.flightbookingPage = new flightbookingpage(this.page);
   this.confirmationPage = new confirmationpage(this.page);
   await page.goto('https://blazedemo.com/');
    
});

After(async function () {
  await page?.close();
  await browser?.close();
});