import { Given, When, Then } from '@cucumber/cucumber';
import { page } from '../config/hooks.ts';
import { loginpage } from '../pages/loginpage.ts';

Given('I am an administrator', async function () {
  this.userRole = 'administrator';
});

// When('I enter the URL', async function () {
//   const orangeHRMPage = new loginpage(page);
//   await orangeHRMPage.open();
// });

When('I enter the valid credentials', async function () {
  const orangeHRMPage = new loginpage(page);
  await orangeHRMPage.login('Admin', 'admin123');
});

Then('I access the dashboard', async function () {
  const orangeHRMPage = new loginpage(page);
  await orangeHRMPage.waitForDashboard();
});