import { test, expect } from '@playwright/test';

test('ShadowRoot', async ({ page }) => {
  await page.goto('https://selectorshub.com/xpath-practice-page/');
  //page.locator("div[id='userName'] #input").fill('testuser');
  
  await page.locator('input[id="kils"]').fill('testuser');
  await page.waitForTimeout(10000);
  
});