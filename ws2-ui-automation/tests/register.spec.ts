import { test, expect } from '../testSetUps/testSetUp';
import { newUser } from '../data/users';

test.describe('Registration', { tag: '@R1' }, () => {
  test('User navigates to the register page from the login page', async ({ page, loginPage, registerPage }) => {
    await loginPage.open();
    await loginPage.registerLink.click();

    await expect(page).toHaveURL('/#/register');
    await expect(registerPage.email).toBeVisible();
  });

  test('User successfully registers', async ({ page, registerPage }) => {
    await registerPage.open();
    await registerPage.fillForm(newUser());
    await registerPage.submit();

    await expect(registerPage.successMessage).toBeVisible();
    await expect(page).toHaveURL('/#/login');
  });

  test('User tries to register with an email that already exists', async ({ registerPage, registeredUser }) => {
    await registerPage.open();
    await registerPage.fillForm(registeredUser);
    await registerPage.submit();

    await expect(registerPage.duplicateEmailError).toBeVisible();
  });

  test('User tries to register with an invalid email', async ({ registerPage }) => {
    await registerPage.open();
    await registerPage.fillForm({ ...newUser(), email: 'not-an-email' });

    await expect(registerPage.registerButton).toBeDisabled();
  });

  test('User tries to register with passwords that do not match', async ({ registerPage }) => {
    await registerPage.open();
    await registerPage.fillForm({ ...newUser(), repeatPassword: newUser().password });

    await expect(registerPage.registerButton).toBeDisabled();
  });

  test('User tries to register with a password that is too short', async ({ registerPage }) => {
    await registerPage.open();
    await registerPage.fillForm({ ...newUser(), password: '1234' }); // minimum is 5

    await expect(registerPage.registerButton).toBeDisabled();
  });

  test('User tries to register with an empty form', async ({ registerPage }) => {
    await registerPage.open();

    await expect(registerPage.registerButton).toBeDisabled();
  });
});
