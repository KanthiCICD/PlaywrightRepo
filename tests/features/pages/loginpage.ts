import type { Page } from 'playwright';

export class loginpage {
  private readonly page: Page;

  private readonly usernameInput;
  private readonly passwordInput;
  private readonly loginButton;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('input[placeholder="Username"]');
    this.passwordInput = page.locator('input[type="password"]');
    this.loginButton = page.locator('button[type="submit"]');
  }

  // async open(): Promise<void> {
  //   await this.page.goto(
  //     'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
  //   );
  // }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async waitForDashboard(): Promise<void> {
    await this.page.waitForURL('**/dashboard/index');
  }
}