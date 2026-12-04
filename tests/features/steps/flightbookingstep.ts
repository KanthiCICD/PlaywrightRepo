import { Given, When, Then } from '@cucumber/cucumber';
import { page } from '../config/hooks.ts';
//import { flightbookingpage } from '../pages/flightbookingpage.ts';
//const bookingPage=new flightbookingpage(page);
import type { TestWorld } from '../config/hooks.ts';
When('I enter the details on Purchase Flight Ticket page', async function(this:TestWorld){
await this.flightbookingPage.enterDetails();
} );

When('I click on the Purchase Flight button', async function(this:TestWorld){
    await this.flightbookingPage.purchseFlightTicket();

} ); 

Then('I am navigated to the Purchase Confirmation page', async function(this:TestWorld){
    await this.flightbookingPage.waitForConfirmation();

} ); 