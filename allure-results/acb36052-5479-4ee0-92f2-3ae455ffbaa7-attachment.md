# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: apiChaining.spec.ts >> API Chaining
- Location: tests\apiChaining.spec.ts:5:1

# Error details

```
Error: apiRequestContext.post: self-signed certificate in certificate chain
Call log:
  - → POST https://demoqa.com/Account/v1/User
    - user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.8154.6 Safari/537.36
    - accept: */*
    - accept-encoding: gzip,deflate,br
    - content-type: application/json
    - content-length: 62

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | const BASE_URL = 'https://demoqa.com';
  4  | 
  5  | test('API Chaining', async ({ request }) => {
  6  |   // Unique credentials so the test can run repeatedly
  7  |   const userName = `pw_user_${Date.now()}`;
  8  |   const password = 'Password@123';
  9  | 
  10 |   // 1. Create a new user and extract userID
> 11 |   const createUserRes = await request.post(`${BASE_URL}/Account/v1/User`, {
     |                                       ^ Error: apiRequestContext.post: self-signed certificate in certificate chain
  12 |     data: { userName, password },
  13 |   });
  14 |   expect(createUserRes.status()).toBe(201);
  15 |   const { userID } = await createUserRes.json();
  16 |   expect(userID).toBeTruthy();
  17 | 
  18 |   // 2. Generate an auth token using the same credentials
  19 |   const tokenRes = await request.post(`${BASE_URL}/Account/v1/GenerateToken`, {
  20 |     data: { userName, password },
  21 |   });
  22 |   expect(tokenRes.status()).toBe(200);
  23 |   const { token } = await tokenRes.json();
  24 |   expect(token).toBeTruthy();
  25 | 
  26 |   // 3. Fetch available books and extract the first ISBN
  27 |   const booksRes = await request.get(`${BASE_URL}/BookStore/v1/Books`);
  28 |   expect(booksRes.status()).toBe(200);
  29 |   const { books } = await booksRes.json();
  30 |   const firstIsbn: string = books[0].isbn;
  31 | 
  32 |   // 4. Chain userID, token, and isbn to add the book to the user's collection
  33 |   const addBookRes = await request.post(`${BASE_URL}/BookStore/v1/Books`, {
  34 |     headers: {
  35 |       Authorization: `Bearer ${token}`,
  36 |     },
  37 |     data: {
  38 |       userId: userID,
  39 |       collectionOfIsbns: [{ isbn: firstIsbn }],
  40 |     },
  41 |   });
  42 |   expect(addBookRes.status()).toBe(201);
  43 |   const addBookBody = await addBookRes.json();
  44 |   expect(addBookBody.books[0].isbn).toBe(firstIsbn);
  45 | 
  46 |   // 5. Verify the book appears in the user's profile
  47 |   const getUserRes = await request.get(`${BASE_URL}/Account/v1/User/${userID}`, {
  48 |     headers: {
  49 |       Authorization: `Bearer ${token}`,
  50 |     },
  51 |   });
  52 |   expect(getUserRes.status()).toBe(200);
  53 |   const userProfile = await getUserRes.json();
  54 |   expect(userProfile.books).toContainEqual(
  55 |     expect.objectContaining({ isbn: firstIsbn })
  56 |   );
  57 | 
  58 |   // 6. Clean up by deleting the created user
  59 |   const deleteUserRes = await request.delete(`${BASE_URL}/Account/v1/User/${userID}`, {
  60 |     headers: {
  61 |       Authorization: `Bearer ${token}`,
  62 |     },
  63 |   });
  64 |   expect(deleteUserRes.status()).toBe(204);
  65 | });
  66 | 
```