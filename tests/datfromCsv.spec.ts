import { test, expect } from '@playwright/test';
import * as fs from 'node:fs';
import { parse } from 'csv-parse/sync';
import path from 'node:path';

const csvPath = path.resolve(__dirname, 'utils\\testdata.csv');
const records = parse(fs.readFileSync(csvPath), {
  columns: true,
  skip_empty_lines: true
}) as Record<string, string>[];
for (const [index, data] of records.entries()) {
  test(`Locators test ${index + 1}`, async ({ page }) => {
    // const context = await browser.newContext();
    // const page = await context.newPage();

    await page.goto('https://demoqa.com/text-box');

    console.log('Number of Iterations: ', index + 1);
    console.log('Full Name: ', data['Full Name']);

    await page.getByRole('textbox', { name: 'Full Name' }).fill(data['Full Name']);
    await page.locator('input[id="userEmail"]').fill(data['Email']);
    await page.getByPlaceholder('Current Address').fill(data['Current Address']);
    //await page.locator('textarea[id="permanentAddress"]').fill(data['Permanent Address']);

    await page.getByRole('button', { name: 'Submit' }).click();
  });
}