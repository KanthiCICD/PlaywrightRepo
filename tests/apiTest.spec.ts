const { test, expect, request: apiRequest } = require('@playwright/test');
import {APIRequestContext} from '@playwright/test';

const BASE_URL = 'https://petstore.swagger.io/v2';

test.describe('API CRUD Operations with Playwright', () => {
  test('POSTTest', async () => {
    const apiContext = await apiRequest.newContext({
      ignoreHTTPSErrors: true
    });

    const response = await apiContext.post(`${BASE_URL}/store/order`, {
      data: {
        id: 1,
        petId: 2,
        quantity: 10,
        shipDate: '2026-10-25T19:44:40.326Z',
        status: 'placed',
        complete: true
      },
      headers: {
        'Content-Type': 'application/json'
      }
    });

    expect(response.status()).toBe(200);
 
    const responseBody = await response.json();
    expect(responseBody.id).toBe(1); 
      expect(responseBody.petId).toBe(2);
        expect(responseBody.status).toBe('placed');
    console.log('POST Response:', responseBody);
  });
});
test('PUTTest', async () => {
    const apiContext = await apiRequest.newContext({
      ignoreHTTPSErrors: true
    });
    //const response = await request.get('https://petstore.swagger.io/v2/pet/10');

    const response = await apiContext.put(`${BASE_URL}/pet`, {
      data: {
      "id": 1,
  "category": {
    "id": 0,
    "name": "string"
  },
  "name": "doggie",
  "photoUrls": [
    "string"
  ],
  "tags": [
    {
      "id": 0,
      "name": "string"
    }
  ],
  "status": "available"
      },
      headers: {
        'Content-Type': 'application/json'
      }
    });

    // Assertions
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    //expect(responseBody.title).toBe('Updated Playwright Title');
    //expect(responseBody.body).toBe('This resource has been completely replaced.');
    console.log('PUT Response:', responseBody);
  });

  // 2. GET Request (Read a resource)
  // test('GETTest', async ({ request }) => {
  //   const response = await request.get(`https://petstore.swagger.io/v2/pet/2`);

  //   // Assertions
  //   expect(response.ok()).toBeTruthy(); // Status code 200-299
  //   expect(response.status()).toBe(200);

  //   const responseBody = await response.json();
  //   expect(responseBody.id).toBe(1);
  //   expect(responseBody).toHaveProperty('title');
  //   console.log('GET Response:', responseBody);
  // });
  // --- certificate handling: must be BEFORE any import/require ---
// process.env.NODE_TLS = "1";
// process.env.NODE_TLS_VERIFY = "NEVER"; // dev only: skip cert verification
// --- end certificate handling ---

// test('GETTest', async ({ request }) => {
  
  test('GETTest', async ({request}: { request: APIRequestContext }) => {
    const apiContext = await apiRequest.newContext({
         rejuna: false,   
      ignoreHTTPSErrors: true
    });
   // const response = await request.get('[https://petstore.swagger.io/v2/pet/2]');
  const response = await request.get('https://petstore.swagger.io/v2/pet/10');
  
    // Assertions
  expect(response.ok()).toBeTruthy(); // Status code 200-299
  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  expect(responseBody.id).toBe(10);
  expect(responseBody).toHaveProperty('name');
  console.log('GET Response:', responseBody);
});

  // 3. PUT Request (Update/Replace a resource)
  

  // 4. DELETE Request (Remove a resource)
//   test('DELETE - Remove a post', async () => {
//     const apiContext = await apiRequest.newContext({
//       ignoreHTTPSErrors: true
//     });
    
// const response = await apiContext.delete(`${BASE_URL}/posts/1`, {
//     // Assertions
//     expect(response.status()).toBe(200); // jsonplaceholder returns 200, some APIs return 204
    
//     const responseBody = await response.json();
//     console.log('DELETE Response (Empty Object expected):', responseBody);
//   });
test('DELETETest', async () => {
    const apiContext = await apiRequest.newContext({
      ignoreHTTPSErrors: true
    });
    const response = await apiContext.post(`${BASE_URL}/pet`, {
      data: {
        id: 1,
        category: {
          id: 1,
          name: "string"
        },
        name: "cat",
        photoUrls: [
          "string"
        ],
        tags: [
          {
            id: 0,
            name: "string"
          }
        ],
        status: "available"
      },
      headers: {
        'Content-Type': 'application/json'
      }
    });
    const resp=await response.json();
    console.log('POST Response:', resp);

    const responseD = await apiContext.delete(`${BASE_URL}/pet/1`, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    // Assertions
    //expect(response.status()).toBe(200); // jsonplaceholder returns 200, some APIs return 204

    const responseBody = await responseD.json(); // was: await response.json()
    console.log('DELETE Response (Empty Object expected):', responseBody);
});

