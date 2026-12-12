# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tokenise.spec.ts >> Put Example
- Location: tests\tokenise.spec.ts:2:1

# Error details

```
TypeError: apiRequestContext.post: Invalid URL
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | test("Put Example", async function ({ request }) {
  3  |   const authdata = {
  4  |     username: "admin",
  5  |     password: "password123",
  6  |   };
  7  | 
> 8  |   const response = await request.post(
     |                                  ^ TypeError: apiRequestContext.post: Invalid URL
  9  |     "[https://restful-booker.herokuapp.com/auth",
  10 |     {
  11 |       headers: { "Content-Type": "application/json" },
  12 |       data: authdata,               // <- the fix: send the body
  13 |     }
  14 |   );
  15 | 
  16 |   const jsonresp = await response.json();   // was response.json()
  17 | 
  18 |   const authtoken = jsonresp.token;
  19 |   console.log("Authtoken is " + authtoken);  // was console.log("Token
  20 | });
```