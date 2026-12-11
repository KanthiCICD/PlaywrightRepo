import { test, expect } from '@playwright/test';
test('Modal testcase', async ({ page }) => {
   test.setTimeout(45_000); 
  await page.goto('https://practice-automation.com/modals/');
  await page.getByRole('button',{name:'Simple Modal'}).click();
  await expect(page.locator("//div[normalize-space(.)='Simple Modal']")).toHaveText('Simple Modal');
});

test('New Tab testcase', async ({ browser }) => {
   test.setTimeout(45_000); 
   const context=await browser.newContext();
   const page=await context.newPage();
   const pageTitle="automateNow | The Best FREE Software Online Training Platform";
  await page.goto('https://practice-automation.com/window-operations/');
  const [Newpage] = await Promise.all([ 
  page.waitForEvent('popup'),
   await page.getByRole('button',{name:'New Tab'}).click(),
   
   ])
  //await expect(page.title).toMatch(pageTitle);
  await expect(Newpage).toHaveTitle(pageTitle);
//   await expect(
//   Newpage.getByRole('heading', { name: 'This is a sample page' })
// ).toHaveText('This is a sample page');
  
});

test('VerifyNewtabText', async ({ page }) => {
  await page.goto('https://demoqa.com/browser-windows');

  const [Newpage] = (await Promise.all([
    page.getByRole('button', { name: 'New Tab' }).click(),
  ])) as [any];

  await expect(
    Newpage.getByRole('heading', { name: 'This is a sample page' })
  ).toHaveText('This is a sample page');
});


test('New Window testcase', async ({ browser }) => {
   test.setTimeout(45_000); 
   const context=await browser.newContext();
   const page=await context.newPage();
   const pageTitle="automateNow | The Best FREE Software Online Training Platform";
  await page.goto('https://practice-automation.com/window-operations/');
  const [Newpage] = await Promise.all([ 
  page.waitForEvent('popup'),
   await page.getByRole('button',{name:'New Window'}).click(),
   ])
  //await expect(page.title).toMatch(pageTitle);
  await expect(Newpage.locator("//strong[text()='Start learning']")).toHaveText("Start learning");
  //await expect(Newpage).toHaveTitle(pageTitle);
});
test('Frames testcase', async ({ page }) => {
   test.setTimeout(45_000); 
  await page.goto('https://practice-automation.com/iframes/');
 const frameElement= await page.locator('#iframe-1');
 await frameElement.contentFrame().locator("//a[text()='Get started']").click();
  await expect(frameElement.contentFrame().getByRole('heading',{name:'Installation'})).toHaveText("Installation");
  //await expect(frameElement.getByRole()).toHaveText();
});