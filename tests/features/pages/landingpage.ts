import type { Page } from 'playwright';
export class landingpage {
  private readonly page: Page;
  private readonly fromPort;
  private readonly toPort;
  private readonly findFlights;



  constructor(page: Page) {
    this.page=page;
    this.fromPort=page.locator('select[name="fromPort"]');;
    this.toPort=page.locator('select[name="toPort"]');
    this.findFlights=page.locator('input[type="submit"]');

  }

  async selectFromState(){
 await this.fromPort.selectOption('Boston');
  }
  async selectToState(){
    await this.toPort.selectOption('London');

  }
  async searchFlight(){
    await this.findFlights.click();
  }
    async waitForReserve(): Promise<void> {
    await this.page.waitForURL('**/reserve.php');
  }

}