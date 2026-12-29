import { test, expect } from '../testSetUps/testSetUp';
import { newUser } from '../data/users';

test.describe('Login', { tag: '@R1' }, () => {
  test('User navigates to the login page from the dashboard', async ({ page, loginPage }) => {
    await loginPage.open();

    await expect(page).toHaveURL('/#/login');
    await expect(loginPage.email).toBeVisible();
  });

  test('User successfully logs in', async ({ page, loginPage, registeredUser }) => {
    await loginPage.open();
    await loginPage.login(registeredUser.email, registeredUser.password);

    await expect(page).not.toHaveURL('/#/login');
    await loginPage.accountMenu.click();
    await expect(loginPage.logoutButton).toBeVisible();
  });

  test('User tries to login with the right email but wrong password', async ({ page, loginPage, registeredUser }) => {
    await loginPage.open();
    await loginPage.login(registeredUser.email, newUser().password);

    
    await expect(page.getByText('Invalid email or password')).toBeVisible();
  });

  test('User tries to login with the wrong email but right password', async ({ page, loginPage, registeredUser }) => {
    await loginPage.open();
    await loginPage.login(newUser().email, registeredUser.password);

    await expect(page.getByText('Invalid email or password')).toBeVisible();
  });

  test('User tries to login with the wrong email and wrong password', async ({ page, loginPage }) => {
    const unRegisteredUser = newUser(); 

    await loginPage.open();
    await loginPage.login(unRegisteredUser.email, unRegisteredUser.password);

   await expect(page.getByText('Invalid email or password')).toBeVisible();
  });
});
