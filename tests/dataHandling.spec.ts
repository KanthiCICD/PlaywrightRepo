 import { test, expect } from '@playwright/test';
 

 import dataset = require('./utils/testdata.json');
 for (const [index, data] of dataset.entries()) {
 test(`Locators test ${index + 1}`, async ({page}) => {
// const context=await browser.newContext();
// const page=await context.newPage();
await page.goto('https://demoqa.com/text-box');

await page.getByRole('textbox', { name: 'Full Name' }).fill('Full Name');
console.log("Number of Iterations: ", index + 1);
console.log('Full Name: ', data['Full Name']);
await page.locator('input[id="userEmail"]').fill('Email');
console.log('Email: ', data['Email']);
await page.getByPlaceholder('Current Address').fill('Current Address');
console.log('Current Address: ', data['Current Address']);
await page.locator('textarea[id="permanentAddress"]').fill('Permanent Address');
console.log('Permanent Address: ', data['Permanent Address']);

await page.getByRole('button', { name: 'Submit' }).click();
 
 });
 
 }
