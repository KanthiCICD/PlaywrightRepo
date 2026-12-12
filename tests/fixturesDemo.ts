const {test,expect}=require('@playwright/test');
const customtest=require('../utils/fixtures.js');

customtest("Fixtures Demo",async ({authenticatedPage})=>{
    await authenticatedPage.goto('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');'['