import { expect } from '@playwright/test';
import { newUser } from '../data/users';
import { Given, When, Then } from './bddSetUp';

// Asking for `registeredUser` is what creates the account.
Given('I am a registered customer', async ({ registeredUser }) => {
  expect(registeredUser.email).toBeTruthy();
});

When('I log in with the correct password', async ({ loginPage, registeredUser }) => {
  await loginPage.open();
  await loginPage.login(registeredUser.email, registeredUser.password);
});

When('I log in with the wrong password', async ({ loginPage, registeredUser }) => {
  await loginPage.open();
  await loginPage.login(registeredUser.email, newUser().password);
});

Then('I should be logged in', async ({ page, loginPage }) => {
  await expect(page).not.toHaveURL('/#/login');
  await loginPage.accountMenu.click();
  await expect(loginPage.logoutButton).toBeVisible();
});

Then('I should see that my login details are wrong', async ({ page }) => {
  await expect(page.getByText('Invalid email or password')).toBeVisible();
});
