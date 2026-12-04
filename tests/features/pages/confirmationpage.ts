import type { Page } from 'playwright';
import { expect } from 'playwright/test';
export class confirmationpage {
  //private readonly page: Page;
  private readonly tableID;
  private readonly rows;
  private readonly confirmationMesage;
   private readonly status;
  private readonly cardNumber;




  constructor(page: Page) {
    this.tableID=page.locator("//table");
  this.rows=this.tableID.locator('//tr');
  this.confirmationMesage=page.getByRole('heading',{name:'Thank you for your purchase today!'});
this.cardNumber=page.locator("//td[text()='Card Number']/following-sibling::td");
this.status=page.locator("//td[text()='Status']/following-sibling::td");

  }
 
    async waitForConfirm(): Promise<void> {
        await expect(this.confirmationMesage).toHaveText('Thank you for your purchase today!');
        //await expect(this.cardNumber).toHaveText('34562176890');
        await expect(this.status).toHaveText('PendingCapture');

    }

}