import { Given, When, Then } from '@cucumber/cucumber';
import { page } from '../config/hooks.ts';

import type { TestWorld } from '../config/hooks.ts';
//const displayPage=new flightsdisplaypage(page);
When('I select the Choose flight button', async function(this:TestWorld){
await  this.flightsdisplayPage.chooseFlight();
} );

Then('I am navigated to Purchase Flight Ticket page', async function(this:TestWorld){
    await this.flightsdisplayPage.waitForPurchase();

} ); 