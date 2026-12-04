import { Given, When, Then } from '@cucumber/cucumber';
import { page } from '../config/hooks.ts';
//import { landingpage } from '../pages/landingpage.ts';
import type { TestWorld } from '../config/hooks.ts';
//const landingPage=new landingpage(page);
Given('I am on BlazeDemo', async function () {
    console.log("User navugated to blazedmo site");
  //this.userRole = 'administrator';
});

When('I select the From State', async function(this:TestWorld){
await this.landingPage.selectFromState();

}) ;
When('I select the To State', async function(){
    await this.landingPage.selectToState();

} );

When('I click on the Find Flights button', async function(){
await this.landingPage.searchFlight();
} );

Then('I am navigated to Choose Flights page', async function(){
    await this.landingPage.waitForReserve();

} ); 
 
