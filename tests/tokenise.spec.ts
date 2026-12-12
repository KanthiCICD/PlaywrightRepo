import { test, expect } from '@playwright/test';
test("Put Example", async function ({ request }) {
  const authdata = {
    username: "admin",
    password: "password123",
  };

  const response = await request.post(
    "https://restful-booker.herokuapp.com/auth",
    {
      headers: { "Content-Type": "application/json" },
      data: authdata,               // <- the fix: send the body
    }
  );

  const jsonresp = await response.json();   // was response.json()

  const authtoken = jsonresp.token;
  console.log("Authtoken is " + authtoken);  // was console.log("Token
 
const newbookingdata = {
  "firstname": "Lilly",
  "lastname": "Rose",
  "totalprice": 300,
  "depositpaid": true,
  "bookingdates": {
    "checkin": "2026-01-01",
    "checkout": "2026-02-02"
  },
  "additionalneeds": "Dinner"
}

const newbookingresponse = await request.post("https://restful-booker.herokuapp.com/booking", 
  {
     headers: { "Content-Type": "application/json" }, data: newbookingdata 
    })

const newbookingresponsejson = await newbookingresponse.json()

const bookingID = newbookingresponsejson.bookingid
console.log("Booking id is " + bookingID );

const updatebookingdata = {
  "firstname": "Lilly",
  "lastname": "Rose",
  "totalprice": 500,
  "depositpaid": true,
  "bookingdates": {
    "checkin": "2026-03-01",
    "checkout": "2026-04-02"
  },
  "additionalneeds": "Lunch"
}

const updatebookingresponse = await request.put(`https://restful-booker.herokuapp.com/booking/${bookingID}`, {
  headers: {
    "Content-Type": "application/json","Accept": "application/json", "Cookie": `token=${authtoken}`}, data: updatebookingdata
  })
  
  const updatebookingresponsejson = await updatebookingresponse.json()
console.log("Updated booking response is " + JSON.stringify(updatebookingresponsejson));

});