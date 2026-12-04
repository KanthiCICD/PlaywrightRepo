import { Given, When, Then } from '@cucumber/cucumber';
import { page } from '../config/hooks.ts';
import type { TestWorld } from '../config/hooks.ts';
//import { confirmationpage } from '../pages/confirmationpage.ts';
//const confirmationPage=new confirmationpage(page);

Then('the customer details are shown on the Confirmation page', async function(this:TestWorld){
    await this.confirmationPage.waitForConfirm();

} ); 