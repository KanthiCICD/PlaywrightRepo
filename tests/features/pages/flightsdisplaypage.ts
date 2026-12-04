import type { Page } from 'playwright';
export class flightsdisplaypage {
  //private readonly page: Page;
    private readonly tableID;
    private readonly rows;



  constructor(page: Page) {
  this.tableID=page.locator("//table");
  this.rows=this.tableID.locator('//tr');
     

  }
  async chooseFlight(){
    let rowCount=await this.rows.count();
    if(rowCount>1){
        const button=this.rows.nth(1).locator('td').nth(0).getByRole('button',{name:'Choose This Flight'});
        await button.click();
        
    }
}
  
  
    async waitForPurchase(): Promise<void> {
   // await this.page.waitForURL('**/purchase.php');
  }

}