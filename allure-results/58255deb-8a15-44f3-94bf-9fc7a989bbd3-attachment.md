# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: storageState.spec.ts >> Creating the storage state
- Location: tests\storageState.spec.ts:3:1

# Error details

```
Error: EPERM: operation not permitted, open 'C:\state.json'
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test("Creating the storage state",async ({ page }) => {
  4  |  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  5  |  await page.getByRole('textbox',{name:'Username'});
  6  |        await page.getByRole('textbox',{name:'Password'});
  7  |        await page.getByRole('button',{name:'Login'});
  8  | 
  9  | //await page.context().storageState({ path: 'state.json' });
> 10 | await page.context().storageState({ path: '../../state.json' });
     |  ^ Error: EPERM: operation not permitted, open 'C:\state.json'
  11 | 
  12 | 
  13 | });
```