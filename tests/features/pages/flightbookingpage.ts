import type { Page } from 'playwright';
export class flightbookingpage {
  private readonly page: Page;
  private readonly nammeInput;
  private readonly addressInput;
  private readonly cityInput;
   private readonly stateInput;
    private readonly cardNumberInput;
 private readonly zipCodeInput;
 private readonly nameOncardInput;
  private readonly purchaseFlight;


  constructor(page: Page) {
    this.page=page;
    //this.nammeInput=page.getByRole('textbox',{name:'Name'});
    this.nammeInput=page.locator('input[name="inputName"]');
    this.addressInput=page.getByRole('textbox',{name:'Address'});
    this.cityInput=page.getByRole('textbox',{name:'City'});
    this.stateInput=page.getByRole('textbox',{name:'State'});
    this.zipCodeInput=page.getByRole('textbox',{name:'Zip Code'});
    //this.cardNumberInput=page.getByRole('textbox',{name:'Credit Card Number'});
    this.cardNumberInput=page.locator('input[name="creditCardNumber"]');
    this.nameOncardInput=page.locator('input[name="nameOnCard"]');
    //this.nameOncardInput=page.getByRole('textbox',{name:'Name on Card'});
    this.purchaseFlight=page.getByRole('button',{name:'Purchase Flight'});
   

  }
  async enterDetails(){
    await this.nammeInput.fill('Gomathi');
    await this.addressInput.fill('123 Main Street');
    await this.cityInput.fill('Vellore');
    await this.stateInput.fill('Tamil Nadu');
    await this.zipCodeInput.fill('123456');
    await this.cardNumberInput.fill('34562176890');
    await this.nameOncardInput.fill('Gomathi P');
  


  }
  async purchseFlightTicket(){
      await this.purchaseFlight.click();

  }
    async waitForConfirmation(): Promise<void> {
    await this.page.waitForURL('**/confirmation.php');
  }

}