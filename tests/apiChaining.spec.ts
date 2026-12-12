//import { test, expect ,request: apiRequest } from '@playwright/test';
const { test, expect, request: apiRequest } = require('@playwright/test');
import {APIRequestContext} from '@playwright/test';

const BASE_URL = '[https://demoqa.com';

// test.use({
//   createApiRequest: {
//     ignoreHTTPSErrors: true,
//   },
// });

test('API Chaining', async () => {
       const apiContext = await apiRequest.newContext({
         rejuna: false,   
      ignoreHTTPSErrors: true
    });
  const userName = `pw_user_${new Date().getTime()}`;
  const password = 'Password@123';

  const createUserRes = await apiRequest.post(`${BASE_URL}/Account/v1/User`, {
    data: { userName, password },
  });
  expect(createUserRes.status()).toBe(201);
  const { userID } = await createUserRes.json();
  expect(userID).toBeTruthy();

  const tokenRes = await apiRequest.post(`${BASE_URL}/Account/v1/GenerateToken`, {
    data: { userName, password },
  });
  expect(tokenRes.status()).toBe(200);
  const { token } = await tokenRes.json();
  expect(token).toBeTruthy();

  const booksRes = await apiRequest.get(`${BASE_URL}/BookStore/v1/Books`);
  expect(booksRes.status()).toBe(200);
  const { books } = await booksRes.json();
  const firstIsbn: string = books[0].isbn;

  const addBookRes = await apiRequest.post(`${BASE_URL}/BookStore/v1/Books`, {
    headers: { Authorization: `Bearer ${token}` },
    data: { userId: userID, collectionOfIsbns: [{ isbn: firstIsbn }] },
  });
  expect(addBookRes.status()).toBe(201);

  const getUserRes = await apiRequest.get(`${BASE_URL}/Account/v1/User/${userID}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  expect(getUserRes.status()).toBe(200);

  const deleteUserRes = await apiRequest.delete(`${BASE_URL}/Account/v1/User/${userID}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  expect(deleteUserRes.status()).toBe(204);
});